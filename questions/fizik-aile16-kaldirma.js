// FİZİK · kaldırma kuvveti (10) — aile-16 kalıpları (K14 parti 13, 2026-12-07).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümlerle (tools/solvers-aile16-kaldirma.js) yeniden hesaplar.
//   Aile "kap-terazi" (sıvı kabı terazide, cisim daldırılıyor): kolay + açık uçlu
//   Aile "tasirma-arsimet" (taşırma kabı, taşan sıvı): kolay + açık uçlu
//   Aile "kap-seviye" (cisim batınca/yüzünce kaptaki seviye ve basınç): kolay + açık uçlu
// g = 10 m/s², d_su = 1 g/cm³ (kurgularda başka sıvılar özkütleleriyle verilir).
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const isInt = (x) => `abs((${x}) - round(${x})) < 0.000001`;
  // {if:kurgu == n|…} zinciri: dizi = 5 kurgunun metni (sonuncusu varsayılan)
  const chain = (a) => a.reduceRight((acc, s, i) => (i === a.length - 1 ? s : `{if:kurgu == ${i + 1}|${s}|${acc}}`));
  const K5 = (tr, en, de) => L3(chain(tr), chain(en), chain(de));
  const OLCEKSIZ = (f) => FC(f, "Şekil ölçekli değildir", "Figure not to scale", "Abbildung nicht maßstäblich");
  const SEC3 = [L3("Artar.", "It increases.", "Sie steigt."), L3("Azalır.", "It decreases.", "Sie sinkt."), L3("Değişmez.", "It does not change.", "Sie bleibt gleich.")];

  // ---- şekil: terazi üzerinde sıvı kabı; asılı (dinamometre / ip) ve yüzen ya da dipteki cisimler ----
  // o: {kind, cls, lh (sıvı yüksekliği px), ter (terazi yazısı), asili: [{x, cy, w, h, kind, et, din (dinamometre yazısı; yoksa ip)}], obj: [{cx, cy, w, h, kind, et}], not: [[yazı, y]] (kabın sağında)}
  function terFig(f, o) {
    const s = f.svg(340, 200), X0 = 40, W = 130, BY = 70, BH = 90, YB = BY + BH, lh = o.lh ?? 58;
    s.add(f.kapSivi(X0, BY, W, BH, lh, { kind: o.kind || "beher", cls: o.cls || "liq" }));
    for (const a of o.asili || []) {
      const top = a.cy - a.h / 2;
      s.add(a.din !== undefined ? f.dinamometre(a.x, 4, a.din, { uz: top - 64 }) : f.askiIpi(a.x, 10, top, 18), f.cisimSekli(a.x, a.cy, a.w, a.h, a.kind, { et: a.et }));
    }
    for (const b of o.obj || []) s.add(f.cisimSekli(b.cx, b.cy, b.w, b.h, b.kind, { et: b.et }));
    s.add(f.terazi(X0, YB, W, o.ter || "?"));
    (o.not || []).forEach(([t], i) => s.add(f.text(X0 + W + 14, 90 + 15 * i, t, { a: "start", halo: true })));
    return s;
  }

  // ---- şekil: taşırma kabı + ölçü silindiri (taşan sıvı) ----
  // o: {cls, obj: {kind, cx, cy, w, h, et} | [..], cyl: {max, adim, ince, v (okuma; yoksa bilinmiyor), dolu (okumasız sıvı düzeyi), cls}, not: [[yazı, x, y]]}
  function tasFig(f, o) {
    const s = f.svg(340, 200), cls = o.cls || "liq", cy = o.cyl || {};
    s.add(f.tasmaKabi(30, 22, 100, 74, { cls, damla: true }), f.ground(18, 142, 96));
    for (const b of [].concat(o.obj || [])) s.add(f.cisimSekli(b.cx, b.cy, b.w, b.h, b.kind, { et: b.et }));
    s.add(f.olcuSilindiri(128, 186, 44, 76, { max: cy.max || 120, adim: cy.adim || 50, ince: cy.ince || 10, kat: cy.v || cy.dolu ? [{ v: cy.v || cy.dolu, cls: cy.cls || cls }] : [], okuma: cy.v ? [{ v: cy.v, et: f.$(cy.var) + " cm³" }] : [] }), f.ground(110, 192, 186));
    (o.not || []).forEach(([t, x, y]) => s.add(f.text(x, y, t, { a: "start", halo: true })));
    return s;
  }

  // ---- şekil: kaptaki sıvı seviyesi (kesit alanı A), cisim; seviye yükselmesi çizgisi ----
  // o: {kind, cls, obj: [{cx, cy, w, h, kind, et}], asili: {x, cy, w, h, kind, et}, dh (px; Δh bilinmiyorsa 12), olcekli (true: Δh ölçekli), dhEt (etiket), A (etiket yazısı), not: [[yazı, x, y]]}
  function sevFig(f, o) {
    const s = f.svg(340, 190), X0 = 60, W = 140, BY = 32, BH = 112, YB = BY + BH, lh = o.lh ?? 70, yTop = YB - lh, dh = o.dh ?? 12;
    s.add(f.kapSivi(X0, BY, W, BH, lh, { kind: o.kind || "beher", cls: o.cls || "liq" }));
    if (o.asili) { const a = o.asili, top = a.cy - a.h / 2; s.add(f.askiIpi(a.x, 12, top, 18), f.cisimSekli(a.x, a.cy, a.w, a.h, a.kind, { et: a.yan ? undefined : a.et }), a.yan ? f.text(a.x, a.cy + a.h / 2 + 12, a.et, { halo: true }) : ""); }
    // yüzen cisim: yuz = batık oran; yüzeyden (1 - yuz) · h kadar yukarıda kalır. dib: dibe oturur.
    for (const b of o.obj || []) {
      const cy = b.yuz !== undefined ? yTop - (1 - b.yuz) * b.h + b.h / 2 : b.dib ? YB - b.h / 2 - 2 : b.cy;
      s.add(f.cisimSekli(b.cx, cy, b.w, b.h, b.kind, { et: b.yan ? undefined : b.et }));
      if (b.yan) s.add(f.text(b.cx, b.yan === "ust" ? cy - b.h / 2 - 9 : cy + b.h / 2 + 12, b.et, { halo: true }));
      if (b.dimx) s.add(f.dimV(b.cx - b.w / 2 - 6, yTop, cy + b.h / 2, b.dimx, true, true));
    }
    if (o.tekne) {   // yüzen tekne + içinde yük (taş)
      const t = o.tekne, hy = yTop - (1 - t.yuz) * t.h, hx = 130 - t.w / 2;
      s.add(f.gemiSekli(hx, hy, t.w, t.h, {}), f.cisimSekli(130, hy - t.sh / 2, t.sw, t.sh, "tas", { et: t.et }));
    }
    s.add(f.dashed(X0 + W, yTop, X0 + W + 30, yTop), f.dashed(X0 + W, yTop + dh, X0 + W + 30, yTop + dh), f.dimV(X0 + W + 26, yTop, yTop + dh, o.dhEt || "Δh", false, true));
    s.add(f.dimH(X0, X0 + W, YB + 14, o.A, true, true));
    if (!o.olcekli) s.add(f.text(336, 180, OLCEKSIZ(f), { cls: "mut", size: 11, a: "end" }));
    (o.not || []).forEach(([t, x, y]) => s.add(f.text(x, y, t, { a: "start", halo: true })));
    return s;
  }

  // ======================= AİLE A: kap-terazi =======================
  const AILE_A = "kap-terazi";

  // ---------- A1) KOLAY: terazinin okuması ----------
  {
    QB.add({
      id: "fiz10-kaldirma-terazi-okuma", subject: "fizik", topic: "kaldirma", grade: 10, level: 1,
      aile: AILE_A, unit: U("g"), decimals: 0,
      scenarios: [
        { // k1 yüzen tahta blok
          vars: { M0: { values: [450, 600, 750, 900] }, m: { values: [60, 80, 120, 150, 200] } },
          answer: "M0 + m",
          distractors: ["M0", "M0 - m", "m", "M0 + 2 * m", "M0 + m / 2"],
          figure: (v, f) => terFig(f, { lh: 58, obj: [{ cx: 105, cy: 106, w: 30 + 0.2 * v.m, h: 24, kind: "blok", et: f.$("m") + " g" }], not: [[FC(f, "kap + su:", "container + water:", "Gefäß + Wasser:"), 120], [f.$("M0") + " g", 138]] }),
          text: X((w) => w("Terazinin üzerinde içinde su bulunan bir kap duruyor; kap ve suyun toplam kütlesi {M0} g'dır (terazinin göstergesi şekilde gizlenmiştir). Kütlesi {m} g olan tahta bir blok suya bırakılıyor; blok yüzerek dengeye geliyor ve kaptan su taşmıyor. Terazinin son okuması kaç g olur?",
            "A container holding water stands on a balance; the container and the water together have a mass of {M0} g (the reading is hidden in the figure). A wooden block of mass {m} g is placed in the water; it floats at rest and no water spills over. What is the final reading of the balance, in g?",
            "Auf einer Waage steht ein mit Wasser gefülltes Gefäß; Gefäß und Wasser haben zusammen eine Masse von {M0} g (die Anzeige ist in der Abbildung verdeckt). Ein Holzklotz der Masse {m} g wird ins Wasser gelegt; er schwimmt in Ruhe und es läuft kein Wasser über. Wie groß ist die Anzeige der Waage am Ende, in g?")),
          steps: X((w) => [
            w("Yüzen cisimde kaldırma kuvveti cismin ağırlığına eşittir. Su bloğa yukarı doğru bu kuvveti uygularken blok da suya (dolayısıyla kaba ve teraziye) aynı büyüklükte aşağı doğru kuvvet uygular.",
              "For a floating object the buoyant force equals its weight. While the water pushes the block up with this force, the block pushes the water (and so the container and the balance) down with the same magnitude.",
              "Bei einem schwimmenden Körper ist der Auftrieb gleich seinem Gewicht. Das Wasser drückt den Klotz mit dieser Kraft nach oben, der Klotz drückt das Wasser (und damit Gefäß und Waage) mit gleich großer Kraft nach unten."),
            w("Terazi kap + su + blok sisteminin ağırlığını ölçer: okuma = {M0} + {m} = {=M0+m:0} g.", "The balance measures the weight of the container + water + block system: reading = {M0} + {m} = {=M0+m:0} g.", "Die Waage misst das Gewicht von Gefäß + Wasser + Klotz: Anzeige = {M0} + {m} = {=M0+m:0} g."),
          ]),
        },
        { // k2 asılı metal küre, tuzlu su
          vars: { M0: { values: [500, 600, 800, 1000] }, V: { values: [40, 50, 60, 80, 100] }, m: "8 * V" },
          answer: "M0 + 1.2 * V",
          distractors: ["M0 + m", "M0", "M0 + V", "M0 - 1.2 * V", "M0 + 0.6 * V"],
          figure: (v, f) => terFig(f, { lh: 60, cls: "liq", kind: "beher", asili: [{ x: 105, cy: 128, w: 22 + 0.2 * v.V, h: 22 + 0.2 * v.V, kind: "kure", din: "" }], not: [[FC(f, "tuzlu su", "salt water", "Salzwasser"), 112], ["d = " + f.n(1.2) + " g/cm³", 130], ["V = " + f.$("V") + " cm³", 150], [f.$("m") + " g", 168]] }),
          text: X((w) => w("Terazinin üzerindeki tuzlu su dolu kabın (kap + tuzlu su) kütlesi {M0} g'dır. Hacmi {V} cm³, kütlesi {m} g olan metal bir küre, şekildeki gibi dinamometreye asılıp tuzlu suya tamamen daldırılıyor; küre kaba ve kabın dibine değmiyor, sıvı taşmıyor. Tuzlu suyun özkütlesi 1,2 g/cm³ ise terazinin okuması kaç g olur?",
            "The container with salt water on the balance (container + salt water) has a mass of {M0} g. A metal sphere of volume {V} cm³ and mass {m} g is hung from a spring scale and completely immersed in the salt water as shown; the sphere touches neither the container nor its bottom, and no liquid spills. If the density of the salt water is 1.2 g/cm³, what does the balance read, in g?",
            "Das Gefäß mit Salzwasser auf der Waage (Gefäß + Salzwasser) hat eine Masse von {M0} g. Eine Metallkugel mit {V} cm³ Volumen und {m} g Masse wird wie abgebildet an einen Kraftmesser gehängt und vollständig ins Salzwasser getaucht; sie berührt weder das Gefäß noch den Boden, und es läuft nichts über. Wenn das Salzwasser die Dichte 1,2 g/cm³ hat, was zeigt die Waage an, in g?")),
          steps: X((w) => [
            w("Küre sıvıya, sıvının ona uyguladığı kaldırma kuvvetine eşit büyüklükte aşağı yönlü kuvvet uygular. Bu kuvvet yer değiştiren sıvının ağırlığına eşittir: kütle karşılığı d · V = 1,2 · {V} = {=1.2*V:0} g.",
              "The sphere pushes the liquid down with a force equal to the buoyant force the liquid exerts on it. That force equals the weight of the displaced liquid: mass equivalent d · V = 1.2 · {V} = {=1.2*V:0} g.",
              "Die Kugel drückt die Flüssigkeit mit einer Kraft nach unten, die dem Auftrieb entspricht. Er ist gleich dem Gewicht der verdrängten Flüssigkeit: Massenäquivalent d · V = 1,2 · {V} = {=1.2*V:0} g."),
            w("Okuma = {M0} + {=1.2*V:0} = {=M0+1.2*V:0} g. (Kürenin kendi kütlesi {m} g dinamometre tarafından taşınır, terazide görünmez.)",
              "Reading = {M0} + {=1.2*V:0} = {=M0+1.2*V:0} g. (The sphere's own mass of {m} g is carried by the spring scale and does not show on the balance.)",
              "Anzeige = {M0} + {=1.2*V:0} = {=M0+1.2*V:0} g. (Die eigene Masse der Kugel von {m} g trägt der Kraftmesser; sie erscheint nicht auf der Waage.)"),
          ]),
        },
        { // k3 ters: okuma artışından hacim, zeytinyağı
          vars: { M0: { values: [600, 700, 800] }, V: { values: [50, 60, 75, 80, 100, 120] }, m: "8 * V", M1: "M0 + 0.8 * V" },
          unit: U("cm³"),
          answer: "V",
          distractors: ["M1 - M0", "0.8 * (M1 - M0)", "m / 7.2", "(M1 - M0) / 1.2", "m / 8.8"],
          figure: (v, f) => terFig(f, { lh: 62, cls: "liq2", kind: "beher", asili: [{ x: 105, cy: 130, w: 24 + 0.2 * v.V, h: 22 + 0.15 * v.V, kind: "blok", et: f.$("m") + " g" }], ter: f.$("M1") + " g", not: [[FC(f, "zeytinyağı", "olive oil", "Olivenöl"), 120], ["d = " + f.n(0.8) + " g/cm³", 138], [FC(f, "önce:", "before:", "vorher:"), 160], [f.$("M0") + " g", 178]] }),
          text: X((w) => w("Zeytinyağı dolu bir kabın (kap + yağ) kütlesi terazide {M0} g okunuyor. Kütlesi {m} g olan bir demir parça bir iple tutularak yağa tamamen daldırılıyor (parça kaba değmiyor, yağ taşmıyor) ve terazi {M1} g gösteriyor. Zeytinyağının özkütlesi 0,8 g/cm³ ise demir parçanın hacmi kaç cm³'tür?",
            "A container with olive oil (container + oil) reads {M0} g on a balance. An iron piece of mass {m} g is held on a string and completely immersed in the oil (it does not touch the container, no oil spills) and the balance now reads {M1} g. If the density of the olive oil is 0.8 g/cm³, what is the volume of the iron piece, in cm³?",
            "Ein Gefäß mit Olivenöl (Gefäß + Öl) zeigt auf der Waage {M0} g. Ein Eisenstück der Masse {m} g wird an einem Faden gehalten und vollständig ins Öl getaucht (es berührt das Gefäß nicht, es läuft kein Öl über); die Waage zeigt nun {M1} g. Wenn Olivenöl die Dichte 0,8 g/cm³ hat, wie groß ist das Volumen des Eisenstücks, in cm³?")),
          steps: X((w) => [
            w("Terazideki artış, yağın parçaya uyguladığı kaldırma kuvvetinin kütle karşılığıdır: {M1} − {M0} = {=M1-M0:0} g = d · V.",
              "The increase on the balance is the mass equivalent of the buoyant force of the oil on the piece: {M1} − {M0} = {=M1-M0:0} g = d · V.",
              "Die Zunahme der Waagenanzeige ist das Massenäquivalent des Auftriebs des Öls auf das Stück: {M1} − {M0} = {=M1-M0:0} g = d · V."),
            w("V = {=M1-M0:0} / 0,8 = {V} cm³. (Parçanın kütlesi bu hesapta gerekmez.)", "V = {=M1-M0:0} / 0.8 = {V} cm³. (The mass of the piece is not needed.)", "V = {=M1-M0:0} / 0,8 = {V} cm³. (Die Masse des Stücks wird nicht gebraucht.)"),
          ]),
        },
        { // k4 dinamometre okumalarından terazi artışı
          vars: { G: { values: [5, 6, 8, 10] }, F: { values: [2, 3, 4, 5, 6] } },
          where: ["G - F >= 1", "G - F <= 5"],
          answer: "(G - F) * 100",
          distractors: ["G * 100", "F * 100", "(G - F) * 10", "G - F", "(G + F) * 100"],
          figure: (v, f) => terFig(f, { lh: 64, kind: "akvaryum", asili: [{ x: 105, cy: 124, w: 36, h: 36, kind: "silindir", din: f.$("F") + " N" }], not: [[FC(f, "havada:", "in air:", "in Luft:"), 118], [f.$("G") + " N", 136]] }),
          text: X((w) => w("Bir dinamometreye asılan cisim havada {G} N gösteriyor. Cisim, terazinin üzerinde duran su dolu bir kaba, kaba ve dibe değmeden tamamen daldırılınca dinamometre {F} N gösteriyor (su taşmıyor). Cisim bu konumdayken terazinin okuması, daldırmadan öncekine göre kaç g artar? (g = 10 m/s²)",
            "A body hung on a spring scale reads {G} N in air. When it is completely immersed in a container of water standing on a balance, touching neither the container nor its bottom, the scale reads {F} N (no water spills). By how many g does the reading of the balance increase compared with before the immersion? (g = 10 m/s²)",
            "Ein an einen Kraftmesser gehängter Körper zeigt in Luft {G} N an. Wird er vollständig in ein mit Wasser gefülltes Gefäß auf einer Waage getaucht, ohne Gefäß oder Boden zu berühren, zeigt der Kraftmesser {F} N an (es läuft kein Wasser über). Um wie viel g nimmt die Anzeige der Waage gegenüber vorher zu? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Dinamometre okumasındaki azalma kaldırma kuvvetidir: F_k = {G} − {F} = {=G-F:0} N.", "The drop in the spring scale reading is the buoyant force: F_b = {G} − {F} = {=G-F:0} N.", "Die Abnahme der Kraftmesseranzeige ist der Auftrieb: F_A = {G} − {F} = {=G-F:0} N."),
            w("Cisim suya bu kadar aşağı yönlü kuvvet uygular; terazi bunu {=G-F:0} / 10 = {=(G-F)/10:1} kg = {=(G-F)*100:0} g daha fazla gösterir.", "The body pushes the water down with this same force; the balance shows {=G-F:0} / 10 = {=(G-F)/10:1} kg = {=(G-F)*100:0} g more.", "Der Körper drückt das Wasser mit derselben Kraft nach unten; die Waage zeigt {=G-F:0} / 10 = {=(G-F)/10:1} kg = {=(G-F)*100:0} g mehr an."),
          ]),
        },
        { // k5 iki cisim birden: yüzen blok + asılı küre
          vars: { M0: { values: [600, 800, 1000] }, m: { values: [60, 80, 100, 120] }, V: { values: [40, 50, 60, 80] } },
          answer: "M0 + m + V",
          distractors: ["M0 + m", "M0 + V", "M0", "M0 + m - V", "M0 + m + 8 * V"],
          figure: (v, f) => terFig(f, { lh: 62, kind: "beher", obj: [{ cx: 76, cy: 102, w: 28 + 0.2 * v.m, h: 22, kind: "blok", et: f.$("m") + " g" }], asili: [{ x: 138, cy: 126, w: 28 + 0.3 * v.V, h: 28 + 0.3 * v.V, kind: "kure" }], not: [[FC(f, "kap + su:", "container + water:", "Gefäß + Wasser:"), 108], [f.$("M0") + " g", 126], ["V = " + f.$("V") + " cm³", 150]] }),
          text: X((w) => w("Su dolu bir kap terazide duruyor; kap ve suyun kütlesi toplam {M0} g'dır. Suya kütlesi {m} g olan bir tahta blok bırakılınca blok yüzüyor. Ayrıca hacmi {V} cm³ olan metal bir küre bir iple sarkıtılıp suya tamamen daldırılıyor (küre kaba değmiyor, su taşmıyor). Terazinin son okuması kaç g olur?",
            "A container of water stands on a balance; the container and water have a total mass of {M0} g. A wooden block of mass {m} g is dropped into the water and floats. In addition, a metal sphere of volume {V} cm³ is lowered on a string until it is completely immersed (it does not touch the container, no water spills). What is the final reading of the balance, in g?",
            "Ein mit Wasser gefülltes Gefäß steht auf einer Waage; Gefäß und Wasser haben zusammen {M0} g. Ein Holzklotz der Masse {m} g wird ins Wasser gelegt und schwimmt. Zusätzlich wird eine Metallkugel mit {V} cm³ Volumen an einem Faden vollständig eingetaucht (sie berührt das Gefäß nicht, es läuft kein Wasser über). Wie groß ist die Anzeige der Waage am Ende, in g?")),
          steps: X((w) => [
            w("Yüzen blok teraziye kendi ağırlığı kadar etki eder: {m} g. Asılı küre suya yer değiştirdiği suyun ağırlığı kadar etki eder: 1 · {V} = {V} g (kendi kütlesini ip taşır).",
              "The floating block loads the balance with its own weight: {m} g. The hanging sphere loads it with the weight of the displaced water: 1 · {V} = {V} g (the string carries its own mass).",
              "Der schwimmende Klotz belastet die Waage mit seinem eigenen Gewicht: {m} g. Die hängende Kugel belastet sie mit dem Gewicht des verdrängten Wassers: 1 · {V} = {V} g (ihre eigene Masse trägt der Faden)."),
            w("Okuma = {M0} + {m} + {V} = {=M0+m+V:0} g.", "Reading = {M0} + {m} + {V} = {=M0+m+V:0} g.", "Anzeige = {M0} + {m} + {V} = {=M0+m+V:0} g."),
          ]),
        },
      ],
    });
  }

  // ---------- A2) AÇIK UÇLU: asılı cisim, kaldırma kuvveti, dinamometre ve terazi ----------
  {
    QB.add({
      id: "yazili-kaldirma-terazi-dinamometre", subject: "fizik", topic: "kaldirma", grade: 10, level: 2,
      aile: AILE_A, type: "yazili", outcome: "FİZ.9.3.5",
      parts: [
        { kind: "number", points: 2, unit: U("N"), answer: "Fk", decimals: 2,
          text: L3("Cisim sıvıya tamamen daldırılmışken ona etki eden kaldırma kuvveti kaç N'dur? (g = 10 m/s²)", "How large is the buoyant force on the body while it is completely immersed in the liquid, in N? (g = 10 m/s²)", "Wie groß ist der Auftrieb auf den Körper, solange er vollständig eingetaucht ist, in N? (g = 10 m/s²)"),
          solution: L3("F_k = d · V · g = {=d*1000:0} kg/m³ · {=V/1000000:6} m³ · 10 m/s² = {Fk} N.", "F_b = d · V · g = {=d*1000:0} kg/m³ · {=V/1000000:6} m³ · 10 m/s² = {Fk} N.", "F_A = d · V · g = {=d*1000:0} kg/m³ · {=V/1000000:6} m³ · 10 m/s² = {Fk} N.") },
        { kind: "number", points: 2, unit: U("N"), answer: "F", decimals: 2,
          text: L3("Dinamometre bu konumda kaç N gösterir?", "What does the spring scale read in this position, in N?", "Was zeigt der Kraftmesser in dieser Stellung an, in N?"),
          solution: L3("Cismin ağırlığı G = m · g = {=m/1000:3} · 10 = {=m/100:2} N. Okuma = G − F_k = {=m/100:2} − {Fk} = {F} N.", "Weight of the body G = m · g = {=m/1000:3} · 10 = {=m/100:2} N. Reading = G − F_b = {=m/100:2} − {Fk} = {F} N.", "Gewicht des Körpers G = m · g = {=m/1000:3} · 10 = {=m/100:2} N. Anzeige = G − F_A = {=m/100:2} − {Fk} = {F} N.") },
        { kind: "number", points: 2, unit: U("g"), answer: "Tz", decimals: 0,
          text: L3("Terazinin okuması kaç g olur?", "What does the balance read, in g?", "Was zeigt die Waage an, in g?"),
          solution: L3("Cisim sıvıya F_k kadar aşağı yönlü kuvvet uygular; bu, d · V = {=d*V:0} g'lık ek yüke denk gelir. Okuma = {M0} + {=d*V:0} = {Tz} g.", "The body pushes the liquid down with F_b; this corresponds to an extra load of d · V = {=d*V:0} g. Reading = {M0} + {=d*V:0} = {Tz} g.", "Der Körper drückt die Flüssigkeit mit F_A nach unten; das entspricht einer Zusatzlast von d · V = {=d*V:0} g. Anzeige = {M0} + {=d*V:0} = {Tz} g.") },
        { kind: "select", points: 1,
          text: K5(
            ["Dinamometrenin ipi kesilir ve cisim kabın dibine oturursa terazinin okuması nasıl değişir?", "Cisim sıvıdan tamamen çıkarılırsa terazinin okuması nasıl değişir?", "Cisim, kabın dibine değmeden sıvı içinde biraz daha aşağı indirilirse terazinin okuması nasıl değişir?", "Cismin yarısı sıvıdan dışarı çıkarılırsa terazinin okuması nasıl değişir?", "Hacmi aynı, kütlesi iki kat büyük başka bir cisim asılıp aynı biçimde daldırılsaydı terazinin okuması, bu cisme göre nasıl olurdu?"],
            ["If the string is cut and the body settles on the bottom, how does the reading of the balance change?", "If the body is lifted completely out of the liquid, how does the reading of the balance change?", "If the body is lowered a little deeper into the liquid without touching the bottom, how does the reading of the balance change?", "If half of the body is lifted out of the liquid, how does the reading of the balance change?", "If another body of the same volume but twice the mass were hung and immersed in the same way, how would the reading of the balance compare with this body?"],
            ["Wie ändert sich die Anzeige der Waage, wenn der Faden durchgeschnitten wird und der Körper auf dem Boden liegt?", "Wie ändert sich die Anzeige der Waage, wenn der Körper ganz aus der Flüssigkeit gehoben wird?", "Wie ändert sich die Anzeige der Waage, wenn der Körper etwas tiefer in die Flüssigkeit gesenkt wird, ohne den Boden zu berühren?", "Wie ändert sich die Anzeige der Waage, wenn die Hälfte des Körpers aus der Flüssigkeit gehoben wird?", "Wie wäre die Anzeige der Waage im Vergleich zu diesem Körper, wenn ein anderer Körper gleichen Volumens, aber doppelter Masse auf dieselbe Weise eingetaucht würde?"]),
          options: SEC3, answer: "dd",
          solution: K5(
            ["Cisim dibe oturunca tüm ağırlığını (m = {m} g) kaba verir; okuma {M0} + {m} olur. {m} g, d · V = {=d*V:0} g'dan büyük olduğundan okuma artar.", "Cisim çıkarılınca yer değiştirdiği sıvının ek yükü kalkar; okuma {M0} g'a düşer, yani azalır.", "Yer değiştiren sıvı hacmi cismin hacmine eşit kalır (V sabit); kaldırma kuvveti derinliğe bağlı değildir, okuma değişmez.", "Daldırılan hacim yarıya inince kaldırma kuvveti ve teraziye aktarılan ek yük yarıya iner; okuma azalır.", "Okuma yalnız d · V'ye bağlıdır; hacim ve sıvı aynı olduğundan kütlenin iki katı olması okumayı değiştirmez."],
            ["Once the body rests on the bottom its entire weight (m = {m} g) acts on the container; the reading becomes {M0} + {m}. Since {m} g is greater than d · V = {=d*V:0} g, the reading increases.", "When the body is removed the extra load from the displaced liquid disappears; the reading drops to {M0} g, so it decreases.", "The displaced volume stays equal to the body's volume (V is constant); the buoyant force does not depend on depth, so the reading does not change.", "With half the volume immersed, the buoyant force and the extra load on the balance are halved; the reading decreases.", "The reading depends only on d · V; with the same volume and liquid, doubling the mass does not change it."],
            ["Liegt der Körper auf dem Boden, wirkt sein ganzes Gewicht (m = {m} g) auf das Gefäß; die Anzeige wird {M0} + {m}. Da {m} g größer ist als d · V = {=d*V:0} g, steigt sie.", "Wird der Körper entfernt, entfällt die Zusatzlast der verdrängten Flüssigkeit; die Anzeige fällt auf {M0} g, sie sinkt also.", "Das verdrängte Volumen bleibt gleich dem Körpervolumen (V konstant); der Auftrieb hängt nicht von der Tiefe ab, die Anzeige bleibt gleich.", "Bei halbem eingetauchtem Volumen halbieren sich der Auftrieb und die Zusatzlast auf der Waage; die Anzeige sinkt.", "Die Anzeige hängt nur von d · V ab; bei gleichem Volumen und gleicher Flüssigkeit ändert doppelte Masse nichts."]) },
        { kind: "text", points: 3,
          text: L3("Cismin sıvıya daldırılması dinamometre okumasını azaltırken terazi okumasını artırıyor. Bunu etki–tepki ilkesini ve kaldırma kuvvetini kullanarak açıklayınız; iki değişimin büyüklükleri arasındaki ilişkiyi yazınız.", "Immersing the body lowers the spring scale reading but raises the balance reading. Explain this using the action–reaction principle and the buoyant force, and state how the sizes of the two changes are related.", "Das Eintauchen verringert die Anzeige des Kraftmessers, erhöht aber die Anzeige der Waage. Erklären Sie das mit dem Wechselwirkungsprinzip und dem Auftrieb und geben Sie an, wie die Beträge beider Änderungen zusammenhängen."),
          model: L3("Sıvı cisme yukarı yönlü F_k kaldırma kuvvetini uygular; bu yüzden dinamometrenin taşıdığı kuvvet F_k kadar azalır. Etki–tepki ilkesine göre cisim de sıvıya aynı büyüklükte, aşağı yönlü bir kuvvet uygular ve bu kuvvet sıvı ile kap aracılığıyla teraziye iletilir; terazinin okuması F_k / g kadar artar. Dinamometredeki azalma (N) ile terazideki artışın ağırlığı (N) birbirine eşittir.", "The liquid exerts an upward buoyant force F_b on the body, so the force carried by the spring scale decreases by F_b. By the action–reaction principle the body exerts a downward force of the same magnitude on the liquid, which is transmitted to the balance through the liquid and the container; the reading rises by F_b / g. The decrease at the spring scale (in N) equals the weight corresponding to the increase at the balance (in N).", "Die Flüssigkeit übt auf den Körper den Auftrieb F_A nach oben aus; daher nimmt die vom Kraftmesser getragene Kraft um F_A ab. Nach dem Wechselwirkungsprinzip übt der Körper auf die Flüssigkeit eine gleich große Kraft nach unten aus, die über Flüssigkeit und Gefäß auf die Waage übertragen wird; die Anzeige steigt um F_A / g. Die Abnahme am Kraftmesser (in N) ist gleich der Gewichtskraft zur Zunahme an der Waage (in N)."),
          rubric: [
            { points: 1, text: L3("Sıvının cisme yukarı yönlü kaldırma kuvveti uyguladığını ve dinamometre okumasının bu kadar azaldığını belirtir.", "States that the liquid exerts an upward buoyant force and the scale reading drops by that amount.", "Gibt an, dass die Flüssigkeit einen Auftrieb nach oben ausübt und die Anzeige um diesen Betrag sinkt.") },
            { points: 1, text: L3("Etki–tepki ilkesiyle cismin sıvıya (kaba) eşit büyüklükte aşağı kuvvet uyguladığını söyler.", "Uses action–reaction to say the body pushes the liquid (container) down with an equal force.", "Nennt mit dem Wechselwirkungsprinzip eine gleich große Kraft des Körpers nach unten auf die Flüssigkeit (Gefäß).") },
            { points: 1, text: L3("Dinamometredeki azalmanın (N) terazideki artışın ağırlığına eşit olduğunu yazar.", "Writes that the decrease at the scale (N) equals the weight of the increase at the balance.", "Schreibt, dass die Abnahme am Kraftmesser (N) dem Gewicht der Zunahme an der Waage entspricht.") },
          ] },
      ],
      scenarios: [
        { // k1 çelik küre, su; dibe bırakılırsa artar
          vars: { M0: { values: [500, 600, 700] }, V: { values: [40, 50, 60, 80] }, d: 1, m: "7.8 * V", Fk: "d * V / 100", F: "m / 100 - Fk", Tz: "M0 + d * V", dd: 1 },
          figure: (v, f) => terFig(f, { lh: 60, kind: "beher", asili: [{ x: 105, cy: 128, w: 34, h: 34, kind: "kure", din: "" }], not: [[FC(f, "su", "water", "Wasser"), 112], ["d = " + f.n(1) + " g/cm³", 130], ["V = " + f.$("V") + " cm³", 150], [FC(f, "kap + su:", "container + water:", "Gefäß + Wasser:"), 168], [f.$("M0") + " g", 186]] }),
          text: X((w) => w("Bir fizik laboratuvarında terazinin üzerindeki behere su konuyor; beher ve suyun kütlesi {M0} g okunuyor. Hacmi {V} cm³, kütlesi {m} g olan bir çelik küre dinamometreye asılıp suya tamamen daldırılıyor; küre beherin dibine ve çeperine değmiyor, su taşmıyor. Suyun özkütlesi 1 g/cm³'tür.",
            "In a physics lab, water is poured into a beaker on a balance; the beaker and water read {M0} g. A steel sphere of volume {V} cm³ and mass {m} g is hung from a spring scale and completely immersed in the water; it touches neither the bottom nor the wall of the beaker, and no water spills. The density of water is 1 g/cm³.",
            "In einem Physiklabor steht ein Becherglas mit Wasser auf einer Waage; Becherglas und Wasser zeigen {M0} g. Eine Stahlkugel mit {V} cm³ Volumen und {m} g Masse wird an einen Kraftmesser gehängt und vollständig ins Wasser getaucht; sie berührt weder Boden noch Wand des Becherglases, und es läuft kein Wasser über. Die Dichte von Wasser beträgt 1 g/cm³.")),
        },
        { // k2 alüminyum silindir, zeytinyağı; sudan çıkarılırsa azalır
          vars: { M0: { values: [400, 500, 600] }, V: { values: [50, 100, 150, 200] }, d: 0.8, m: "2.7 * V", Fk: "d * V / 100", F: "m / 100 - Fk", Tz: "M0 + d * V", dd: 2 },
          figure: (v, f) => terFig(f, { lh: 62, kind: "kova", cls: "liq2", asili: [{ x: 105, cy: 126, w: 34, h: 40, kind: "silindir" }], not: [[FC(f, "zeytinyağı", "olive oil", "Olivenöl"), 112], ["d = " + f.n(0.8) + " g/cm³", 130], ["V = " + f.$("V") + " cm³", 150], [FC(f, "kap + yağ:", "container + oil:", "Gefäß + Öl:"), 168], [f.$("M0") + " g", 186]] }),
          text: X((w) => w("Bir mutfak terazisinin üzerindeki kovada zeytinyağı var; kova ve yağın kütlesi {M0} g'dır. Hacmi {V} cm³, kütlesi {m} g olan alüminyum bir silindir bir iple tutulup yağa tamamen daldırılıyor (kovanın çeperine ve dibine değmiyor, yağ taşmıyor). Zeytinyağının özkütlesi 0,8 g/cm³'tür.",
            "A bucket of olive oil stands on a kitchen scale; the bucket and oil have a mass of {M0} g. An aluminium cylinder of volume {V} cm³ and mass {m} g is held on a string and completely immersed in the oil (it touches neither the wall nor the bottom, no oil spills). The density of olive oil is 0.8 g/cm³.",
            "Auf einer Küchenwaage steht ein Eimer mit Olivenöl; Eimer und Öl haben eine Masse von {M0} g. Ein Aluminiumzylinder mit {V} cm³ Volumen und {m} g Masse wird an einem Faden gehalten und vollständig ins Öl getaucht (er berührt weder Wand noch Boden, es läuft kein Öl über). Olivenöl hat die Dichte 0,8 g/cm³.")),
        },
        { // k3 granit parça, tuzlu su; biraz daha aşağı indirilirse değişmez
          vars: { M0: { values: [500, 700, 900] }, V: { values: [50, 60, 80, 100] }, d: 1.2, m: "2.6 * V", Fk: "d * V / 100", F: "m / 100 - Fk", Tz: "M0 + d * V", dd: 3 },
          figure: (v, f) => terFig(f, { lh: 66, kind: "akvaryum", asili: [{ x: 105, cy: 126, w: 38, h: 34, kind: "tas", din: "" }], not: [[FC(f, "tuzlu su", "salt water", "Salzwasser"), 112], ["d = " + f.n(1.2) + " g/cm³", 130], ["V = " + f.$("V") + " cm³", 150], [FC(f, "kap + sıvı:", "container + liquid:", "Gefäß + Flüssigkeit:"), 168], [f.$("M0") + " g", 186]] }),
          text: X((w) => w("Bir deniz biyolojisi deneyinde, terazinin üzerindeki akvaryumdaki tuzlu su ve akvaryum birlikte {M0} g gelir. Hacmi {V} cm³, kütlesi {m} g olan granit bir parça dinamometreyle tutularak tuzlu suya tamamen daldırılıyor; parça akvaryuma değmiyor ve su taşmıyor. Tuzlu suyun özkütlesi 1,2 g/cm³'tür.",
            "In a marine biology experiment the aquarium and the salt water in it, standing on a balance, have a mass of {M0} g. A piece of granite with a volume of {V} cm³ and a mass of {m} g is held by a spring scale and completely immersed in the salt water; it does not touch the aquarium and no water spills. The density of the salt water is 1.2 g/cm³.",
            "Bei einem meeresbiologischen Versuch haben das Aquarium und das Salzwasser darin zusammen auf der Waage eine Masse von {M0} g. Ein Granitstück mit {V} cm³ Volumen und {m} g Masse wird an einem Kraftmesser gehalten und vollständig ins Salzwasser getaucht; es berührt das Aquarium nicht, und es läuft kein Wasser über. Die Dichte des Salzwassers beträgt 1,2 g/cm³.")),
        },
        { // k4 bakır blok, su; yarısı çıkarılırsa azalır
          vars: { M0: { values: [600, 800, 1000] }, V: { values: [30, 40, 50, 60] }, d: 1, m: "8.9 * V", Fk: "d * V / 100", F: "m / 100 - Fk", Tz: "M0 + d * V", dd: 2 },
          figure: (v, f) => terFig(f, { lh: 56, kind: "havuz", asili: [{ x: 105, cy: 124, w: 12 + 0.4 * v.V, h: 12 + 0.4 * v.V, kind: "blok", din: "" }], not: [[FC(f, "su", "water", "Wasser"), 112], ["d = " + f.n(1) + " g/cm³", 130], ["V = " + f.$("V") + " cm³", 150], [FC(f, "kap + su:", "container + water:", "Gefäß + Wasser:"), 168], [f.$("M0") + " g", 186]] }),
          text: X((w) => w("Bir kuyumcu atölyesinde, terazinin üzerindeki su dolu kabın (kap + su) kütlesi {M0} g okunuyor. Hacmi {V} cm³, kütlesi {m} g olan bakır bir blok, ince bir iple dinamometreye bağlı olarak suya tamamen sokuluyor (kabın dibine ve çeperine değmiyor, su taşmıyor). Su için d = 1 g/cm³.",
            "In a jeweller's workshop a container of water on a balance (container + water) reads {M0} g. A copper block of volume {V} cm³ and mass {m} g, tied by a thin string to a spring scale, is lowered completely into the water (it touches neither the bottom nor the wall, no water spills). For water d = 1 g/cm³.",
            "In einer Goldschmiedewerkstatt zeigt ein mit Wasser gefülltes Gefäß auf einer Waage (Gefäß + Wasser) {M0} g. Ein Kupferblock mit {V} cm³ Volumen und {m} g Masse wird an einem dünnen Faden an einem Kraftmesser vollständig ins Wasser gesenkt (er berührt weder Boden noch Wand, es läuft kein Wasser über). Für Wasser gilt d = 1 g/cm³.")),
        },
        { // k5 alüminyum küp, gliserin; aynı hacimli iki kat kütleli cisim → değişmez
          vars: { M0: { values: [500, 700] }, V: { values: [40, 60, 80, 100] }, d: 1.25, m: "2.7 * V", Fk: "d * V / 100", F: "m / 100 - Fk", Tz: "M0 + d * V", dd: 3 },
          figure: (v, f) => terFig(f, { lh: 60, kind: "beher", cls: "liq3", asili: [{ x: 105, cy: 128, w: 12 + 0.25 * v.V, h: 12 + 0.25 * v.V, kind: "blok", din: "" }], not: [[FC(f, "gliserin", "glycerol", "Glyzerin"), 112], ["d = " + f.n(1.25) + " g/cm³", 130], ["V = " + f.$("V") + " cm³", 150], [FC(f, "kap + sıvı:", "container + liquid:", "Gefäß + Flüssigkeit:"), 168], [f.$("M0") + " g", 186]] }),
          text: X((w) => w("Bir kozmetik laboratuvarında terazideki geniş bir tüpün içinde gliserin var; tüp ve gliserin birlikte {M0} g gelir. Hacmi {V} cm³, kütlesi {m} g olan alüminyum bir küp dinamometreye asılıp gliserine tamamen daldırılıyor; küp tüpün dibine ve çeperine değmiyor, gliserin taşmıyor. Gliserinin özkütlesi 1,25 g/cm³'tür.",
            "In a cosmetics lab a wide tube on a balance contains glycerol; the tube and glycerol together have a mass of {M0} g. An aluminium cube of volume {V} cm³ and mass {m} g is hung from a spring scale and completely immersed in the glycerol; it touches neither the bottom nor the wall of the tube, and no glycerol spills. The density of glycerol is 1.25 g/cm³.",
            "In einem Kosmetiklabor enthält ein weites Rohr auf einer Waage Glyzerin; Rohr und Glyzerin haben zusammen {M0} g. Ein Aluminiumwürfel mit {V} cm³ Volumen und {m} g Masse wird an einen Kraftmesser gehängt und vollständig ins Glyzerin getaucht; er berührt weder Boden noch Wand des Rohrs, und es läuft kein Glyzerin über. Die Dichte von Glyzerin beträgt 1,25 g/cm³.")),
        },
      ],
    });
  }

  // ======================= AİLE B: tasirma-arsimet =======================
  const AILE_B = "tasirma-arsimet";

  // ---------- B1) KOLAY: taşan sıvının kütlesi / hacmi ----------
  {
    QB.add({
      id: "fiz10-kaldirma-tasirma-olcum", subject: "fizik", topic: "kaldirma", grade: 10, level: 1,
      aile: AILE_B, unit: U("g"), decimals: 0,
      scenarios: [
        { // k1 yüzen tahta: taşan su kütlesi = cismin kütlesi
          vars: { m: { values: [60, 90, 120, 150, 180] }, d: { values: [0.5, 0.6, 0.75] } },
          where: [isInt("m * d"), isInt("m * (1 - d)")],
          answer: "m",
          distractors: ["m / d", "m * d", "m / 2", "m * (1 - d)", "m + m / d"],
          figure: (v, f) => tasFig(f, { obj: { cx: 80, cy: 42, w: 30 + 0.18 * v.m, h: 22, kind: "blok", et: f.$("m") + " g" }, not: [[FC(f, "taşan su: ?", "overflow: ?", "Überlauf: ?"), 188, 120]] }),
          text: X((w) => w("Ağzına kadar su dolu bir taşırma kabına, kütlesi {m} g ve özkütlesi {d} g/cm³ olan tahta bir blok bırakılıyor. Blok yüzerek dengeye geliyor ve taşan su ölçü silindirinde toplanıyor. Silindirde biriken suyun kütlesi kaç g'dır?",
            "A wooden block of mass {m} g and density {d} g/cm³ is placed in an overflow can filled to the brim with water. The block floats at rest and the overflowing water is collected in a measuring cylinder. What is the mass of the water collected in the cylinder, in g?",
            "In ein bis zum Rand mit Wasser gefülltes Überlaufgefäß wird ein Holzklotz der Masse {m} g und der Dichte {d} g/cm³ gelegt. Der Klotz schwimmt in Ruhe und das überlaufende Wasser wird im Messzylinder gesammelt. Wie groß ist die Masse des im Zylinder gesammelten Wassers, in g?")),
          steps: X((w) => [
            w("Yüzen cismin ağırlığı, yer değiştirdiği (taşan) sıvının ağırlığına eşittir (Arşimet).", "The weight of a floating body equals the weight of the liquid it displaces (the overflow) (Archimedes).", "Das Gewicht eines schwimmenden Körpers ist gleich dem Gewicht der verdrängten (übergelaufenen) Flüssigkeit (Archimedes)."),
            w("Taşan suyun kütlesi = cismin kütlesi = {m} g. (Özkütle bu soruda gerekmez.)", "Mass of the overflow = mass of the body = {m} g. (The density is not needed here.)", "Masse des Überlaufs = Masse des Körpers = {m} g. (Die Dichte wird hier nicht gebraucht.)"),
          ]),
        },
        { // k2 batan taş, yağ: taşan yağın kütlesi = d · V
          vars: { V: { values: [40, 50, 60, 80, 100] }, m: "2.5 * V" },
          answer: "0.8 * V",
          distractors: ["V", "m", "0.8 * m", "V / 0.8", "m - 0.8 * V"],
          figure: (v, f) => tasFig(f, { cls: "liq2", obj: { cx: 80, cy: 78, w: 54 + 0.3 * v.V, h: 34, kind: "tas", et: f.$("V") + " cm³" }, cyl: { v: v.V, var: "V", cls: "liq2" } }),
          text: X((w) => w("Ağzına kadar zeytinyağı dolu bir taşırma kabına hacmi {V} cm³, kütlesi {m} g olan bir taş bırakılıyor; taş dibe batıyor ve taşan yağ ölçü silindirinde toplanıyor. Zeytinyağının özkütlesi 0,8 g/cm³ ise silindirde biriken yağın kütlesi kaç g'dır?",
            "A stone of volume {V} cm³ and mass {m} g is dropped into an overflow can filled to the brim with olive oil; it sinks and the overflowing oil is collected in a measuring cylinder. If the density of olive oil is 0.8 g/cm³, what is the mass of the oil collected, in g?",
            "In ein bis zum Rand mit Olivenöl gefülltes Überlaufgefäß wird ein Stein mit {V} cm³ Volumen und {m} g Masse gelegt; er sinkt und das überlaufende Öl wird im Messzylinder gesammelt. Wenn Olivenöl die Dichte 0,8 g/cm³ hat, wie groß ist die Masse des gesammelten Öls, in g?")),
          steps: X((w) => [
            w("Taş tamamen battığı için taşan yağın hacmi taşın hacmine eşittir: {V} cm³.", "The stone is fully submerged, so the volume of oil that overflows equals the stone's volume: {V} cm³.", "Der Stein ist vollständig untergetaucht, daher ist das Volumen des übergelaufenen Öls gleich seinem Volumen: {V} cm³."),
            w("Kütle = özkütle · hacim = 0,8 · {V} = {=0.8*V:0} g. (Taşın kütlesi gerekmez.)", "Mass = density · volume = 0.8 · {V} = {=0.8*V:0} g. (The mass of the stone is not needed.)", "Masse = Dichte · Volumen = 0,8 · {V} = {=0.8*V:0} g. (Die Masse des Steins wird nicht gebraucht.)"),
          ]),
        },
        { // k3 ters: taşan sıvı hacminden yüzen cismin kütlesi, tuzlu su
          vars: { Vs: { values: [50, 60, 70, 80, 90, 100] } },
          answer: "1.2 * Vs",
          distractors: ["Vs", "Vs / 1.2", "1.44 * Vs", "1.2 * Vs / 2", "2 * Vs"],
          figure: (v, f) => tasFig(f, { obj: { cx: 80, cy: 42, w: 46, h: 22, kind: "mantar", et: "?" }, cyl: { v: v.Vs, var: "Vs" }, not: [["d = " + f.n(1.2) + " g/cm³", 196, 60]] }),
          text: X((w) => w("Ağzına kadar tuzlu su (özkütlesi 1,2 g/cm³) dolu bir taşırma kabına bir mantar bırakılıyor; mantar yüzüyor ve taşan tuzlu su ölçü silindirinde {Vs} cm³ okunuyor. Mantarın kütlesi kaç g'dır?",
            "A cork is placed in an overflow can filled to the brim with salt water (density 1.2 g/cm³); the cork floats and the overflowing salt water reads {Vs} cm³ in the measuring cylinder. What is the mass of the cork, in g?",
            "In ein bis zum Rand mit Salzwasser (Dichte 1,2 g/cm³) gefülltes Überlaufgefäß wird ein Korken gelegt; er schwimmt und das übergelaufene Salzwasser zeigt im Messzylinder {Vs} cm³. Wie groß ist die Masse des Korkens, in g?")),
          steps: X((w) => [
            w("Taşan tuzlu suyun kütlesi = 1,2 · {Vs} = {=1.2*Vs:0} g.", "Mass of the overflowing salt water = 1.2 · {Vs} = {=1.2*Vs:0} g.", "Masse des übergelaufenen Salzwassers = 1,2 · {Vs} = {=1.2*Vs:0} g."),
            w("Mantar yüzdüğü için ağırlığı taşan sıvının ağırlığına eşittir; mantarın kütlesi {=1.2*Vs:0} g.", "Since the cork floats, its weight equals the weight of the overflow; the cork's mass is {=1.2*Vs:0} g.", "Da der Korken schwimmt, ist sein Gewicht gleich dem des Überlaufs; die Masse des Korkens beträgt {=1.2*Vs:0} g."),
          ]),
        },
        { // k4 batan cismin hacmi taşan sudan
          vars: { Vs: { values: [40, 50, 60, 70, 80, 90] }, m: "3 * Vs" },
          unit: U("cm³"),
          answer: "Vs",
          distractors: ["m", "m - Vs", "Vs / 2", "m + Vs"],
          figure: (v, f) => tasFig(f, { obj: { cx: 80, cy: 82, w: 36 + 0.3 * v.Vs, h: 28, kind: "blok", et: f.$("m") + " g" }, cyl: { v: v.Vs, var: "Vs" } }),
          text: X((w) => w("Ağzına kadar su dolu bir taşırma kabına kütlesi {m} g olan bir seramik parça bırakılıyor; parça dibe batıyor ve taşan su ölçü silindirinde {Vs} cm³ okunuyor. Seramik parçanın hacmi kaç cm³'tür?",
            "A ceramic piece of mass {m} g is placed in an overflow can filled to the brim with water; it sinks and the overflowing water reads {Vs} cm³ in the measuring cylinder. What is the volume of the ceramic piece, in cm³?",
            "In ein bis zum Rand mit Wasser gefülltes Überlaufgefäß wird ein Keramikstück der Masse {m} g gelegt; es sinkt und das übergelaufene Wasser zeigt im Messzylinder {Vs} cm³. Wie groß ist das Volumen des Keramikstücks, in cm³?")),
          steps: X((w) => [
            w("Parça tamamen battığı için yer değiştirdiği suyun hacmi parçanın hacmine eşittir.", "The piece is fully submerged, so the volume of water it displaces equals its own volume.", "Das Stück ist vollständig untergetaucht, daher ist das verdrängte Wasservolumen gleich seinem Volumen."),
            w("V = taşan su hacmi = {Vs} cm³. (Kütle bilgisi burada gerekmez.)", "V = volume of overflow = {Vs} cm³. (The mass is not needed here.)", "V = Volumen des Überlaufs = {Vs} cm³. (Die Masse wird hier nicht gebraucht.)"),
          ]),
        },
        { // k5 yüzen cismin sıvı dışında kalan hacmi
          vars: { Vt: { values: [100, 150, 200, 250] }, fr: { values: [0.6, 0.7, 0.8] }, Vs: "round(Vt * fr)" },
          unit: U("cm³"),
          answer: "Vt - Vs",
          distractors: ["Vs", "Vt", "Vt + Vs", "Vt / 2"],
          figure: (v, f) => tasFig(f, { obj: { cx: 80, cy: 44, w: 24 + 0.15 * v.Vt, h: 24, kind: "tahta" }, cyl: { v: v.Vs, var: "Vs", max: 250, adim: 100, ince: 50 }, not: [["V = " + f.$("Vt") + " cm³", 188, 80]] }),
          text: X((w) => w("Hacmi {Vt} cm³ olan bir ahşap blok, ağzına kadar su dolu bir taşırma kabına bırakılıyor; blok yüzüyor ve taşan su ölçü silindirinde {Vs} cm³ okunuyor. Bloğun su yüzeyinin üstünde kalan hacmi kaç cm³'tür?",
            "A wooden block of volume {Vt} cm³ is placed in an overflow can filled to the brim with water; the block floats and the overflowing water reads {Vs} cm³ in the measuring cylinder. What is the volume of the block above the water surface, in cm³?",
            "Ein Holzblock mit {Vt} cm³ Volumen wird in ein bis zum Rand mit Wasser gefülltes Überlaufgefäß gelegt; der Block schwimmt und das übergelaufene Wasser zeigt im Messzylinder {Vs} cm³. Wie groß ist das Volumen des Blocks über der Wasseroberfläche, in cm³?")),
          steps: X((w) => [
            w("Taşan su hacmi, bloğun suyun içinde kalan hacmine eşittir: {Vs} cm³.", "The overflow volume equals the part of the block below the water surface: {Vs} cm³.", "Das Überlaufvolumen ist gleich dem Teil des Blocks unter der Wasseroberfläche: {Vs} cm³."),
            w("Dışarıda kalan hacim = {Vt} − {Vs} = {=Vt-Vs:0} cm³.", "Volume above the surface = {Vt} − {Vs} = {=Vt-Vs:0} cm³.", "Volumen über der Oberfläche = {Vt} − {Vs} = {=Vt-Vs:0} Kubikzentimeter."),
          ]),
        },
      ],
    });
  }

  // ---------- B2) AÇIK UÇLU: yüzer mi, batar mı; taşan sıvı, kaldırma kuvveti, terazi ----------
  {
    QB.add({
      id: "yazili-kaldirma-tasirma-yuzer-batar", subject: "fizik", topic: "kaldirma", grade: 10, level: 2,
      aile: AILE_B, type: "yazili", outcome: "FİZ.9.3.5",
      parts: [
        { kind: "select", points: 1,
          text: L3("Cisim taşırma kabına bırakılıp dengeye geldiğinde ne olur? Özkütleleri karşılaştırarak karar veriniz.", "What happens when the body is placed in the overflow can and comes to rest? Decide by comparing the densities.", "Was geschieht, wenn der Körper ins Überlaufgefäß gelegt wird und zur Ruhe kommt? Entscheiden Sie durch Vergleich der Dichten."),
          options: [L3("Yüzer (bir kısmı sıvının dışında kalır).", "It floats (part of it stays above the liquid).", "Er schwimmt (ein Teil ragt aus der Flüssigkeit)."), L3("Sıvının içinde askıda kalır (tamamen batık, dibe değmez).", "It stays suspended in the liquid (completely immersed, not touching the bottom).", "Er schwebt in der Flüssigkeit (ganz eingetaucht, ohne den Boden zu berühren)."), L3("Dibe batar.", "It sinks to the bottom.", "Er sinkt auf den Boden.")],
          answer: "ds",
          solution: L3("Cismin özkütlesi = {m} / {V} = {=m/V:2} g/cm³; sıvının özkütlesi {dl} g/cm³. {if:ds == 1|Cismin özkütlesi sıvınınkinden küçük olduğundan cisim yüzer.|{if:ds == 2|Özkütleler eşit olduğundan cisim askıda kalır.|Cismin özkütlesi sıvınınkinden büyük olduğundan cisim batar.}}", "Density of the body = {m} / {V} = {=m/V:2} g/cm³; density of the liquid {dl} g/cm³. {if:ds == 1|The body is less dense than the liquid, so it floats.|{if:ds == 2|The densities are equal, so the body stays suspended.|The body is denser than the liquid, so it sinks.}}", "Dichte des Körpers = {m} / {V} = {=m/V:2} g/cm³; Dichte der Flüssigkeit {dl} g/cm³. {if:ds == 1|Der Körper ist weniger dicht als die Flüssigkeit, also schwimmt er.|{if:ds == 2|Die Dichten sind gleich, also schwebt der Körper.|Der Körper ist dichter als die Flüssigkeit, also sinkt er.}}") },
        { kind: "number", points: 2, unit: U("g"), answer: "h1", decimals: 0,
          text: L3("Kaptan taşan sıvının kütlesi kaç g'dır?", "What is the mass of the liquid that overflows, in g?", "Wie groß ist die Masse der übergelaufenen Flüssigkeit, in g?"),
          solution: L3("{if:ds == 3|Cisim tamamen battığından taşan sıvının hacmi cismin hacmine eşittir: {V} cm³. Kütle = {dl} · {V} = {h1} g.|Yüzen (ya da askıdaki) cismin ağırlığı taşan sıvının ağırlığına eşittir: taşan sıvının kütlesi cismin kütlesine eşittir, {h1} g.}", "{if:ds == 3|The body sinks completely, so the volume of overflow equals the body's volume: {V} cm³. Mass = {dl} · {V} = {h1} g.|The weight of a floating (or suspended) body equals the weight of the overflow: the overflow has the body's mass, {h1} g.}", "{if:ds == 3|Der Körper sinkt ganz, daher ist das Überlaufvolumen gleich seinem Volumen: {V} cm³. Masse = {dl} · {V} = {h1} g.|Das Gewicht eines schwimmenden (oder schwebenden) Körpers ist gleich dem Gewicht des Überlaufs: der Überlauf hat die Masse des Körpers, {h1} g.}") },
        { kind: "number", points: 2, unit: U("N"), answer: "Fk", decimals: 2,
          text: L3("Cisme etki eden kaldırma kuvveti kaç N'dur? (g = 10 m/s²)", "How large is the buoyant force on the body, in N? (g = 10 m/s²)", "Wie groß ist der Auftrieb auf den Körper, in N? (g = 10 m/s²)"),
          solution: L3("Kaldırma kuvveti, taşan sıvının ağırlığına eşittir: F_k = {=h1/1000:3} · 10 = {Fk} N.", "The buoyant force equals the weight of the overflow: F_b = {=h1/1000:3} · 10 = {Fk} N.", "Der Auftrieb ist gleich dem Gewicht des Überlaufs: F_A = {=h1/1000:3} · 10 = {Fk} N.") },
        { kind: "number", points: 2, unit: U("g"), answer: "Tf", decimals: 0,
          text: L3("Taşırma kabı, cisim bırakılmadan önce (ağzına kadar sıvıyla dolu) terazide {M0} g okunuyordu. Cisim bırakılıp taşan sıvı kaptan uzaklaştırıldıktan sonra terazinin okuması kaç g olur?", "Before the body is put in, the overflow can (filled to the brim) reads {M0} g on the balance. Once the body has been put in and the spilled liquid has been removed from the balance, what does the balance read, in g?", "Das Überlaufgefäß (randvoll) zeigte vor dem Einlegen des Körpers {M0} g auf der Waage. Was zeigt die Waage, nachdem der Körper eingelegt und der Überlauf entfernt wurde, in g?"),
          solution: L3("Kabın üzerindeki toplam kütle, eklenen cisim kadar artar, taşan sıvı kadar azalır: {M0} + {m} − {h1} = {Tf} g.", "The total mass on the can increases by the added body and decreases by the overflow: {M0} + {m} − {h1} = {Tf} g.", "Die Gesamtmasse auf der Waage nimmt um den eingelegten Körper zu und um den Überlauf ab: {M0} + {m} − {h1} = {Tf} g.") },
        { kind: "text", points: 3,
          text: L3("Yüzen bir cisimde ve batan bir cisimde taşan sıvının ağırlığı ile cismin ağırlığı arasındaki ilişkiyi karşılaştırarak açıklayınız.", "Compare and explain the relation between the weight of the overflow and the weight of the body for a floating body and for a sinking body.", "Vergleichen und erklären Sie den Zusammenhang zwischen dem Gewicht des Überlaufs und dem Gewicht des Körpers bei einem schwimmenden und bei einem sinkenden Körper."),
          model: L3("Her iki durumda da taşan sıvının ağırlığı, cisme etki eden kaldırma kuvvetine eşittir (Arşimet ilkesi). Yüzen cisimde kaldırma kuvveti cismin ağırlığına eşit olduğundan taşan sıvının ağırlığı da cismin ağırlığına eşittir. Batan cisimde ise cisim tamamen batmış olduğundan taşan sıvının hacmi cismin hacmine eşittir; kaldırma kuvveti cismin ağırlığından küçüktür, bu yüzden taşan sıvının ağırlığı cismin ağırlığından küçüktür.", "In both cases the weight of the overflow equals the buoyant force on the body (Archimedes' principle). For a floating body the buoyant force equals its weight, so the weight of the overflow equals the body's weight. For a sinking body, which is completely immersed, the overflow volume equals the body's volume; the buoyant force is smaller than its weight, so the weight of the overflow is smaller than the body's weight.", "In beiden Fällen ist das Gewicht des Überlaufs gleich dem Auftrieb auf den Körper (Archimedisches Prinzip). Beim schwimmenden Körper ist der Auftrieb gleich seinem Gewicht, daher ist auch das Gewicht des Überlaufs gleich dem Gewicht des Körpers. Beim sinkenden Körper, der ganz eingetaucht ist, ist das Überlaufvolumen gleich seinem Volumen; der Auftrieb ist kleiner als sein Gewicht, daher ist das Gewicht des Überlaufs kleiner als das des Körpers."),
          rubric: [
            { points: 1, text: L3("Taşan sıvının ağırlığının kaldırma kuvvetine eşit olduğunu belirtir.", "States that the weight of the overflow equals the buoyant force.", "Gibt an, dass das Gewicht des Überlaufs dem Auftrieb entspricht.") },
            { points: 1, text: L3("Yüzen cisimde taşan sıvının ağırlığının cismin ağırlığına eşit olduğunu yazar.", "Writes that for a floating body the overflow weighs the same as the body.", "Schreibt, dass der Überlauf beim schwimmenden Körper so schwer ist wie der Körper.") },
            { points: 1, text: L3("Batan cisimde taşan sıvının hacminin cismin hacmine eşit, ağırlığının ise cismin ağırlığından küçük olduğunu belirtir.", "States that for a sinking body the overflow has the body's volume but weighs less than the body.", "Gibt an, dass der Überlauf beim sinkenden Körper das Volumen des Körpers hat, aber weniger wiegt.") },
          ] },
      ],
      scenarios: [
        { // k1 tahta blok, su (yüzer)
          vars: { M0: { values: [800, 1000, 1200] }, m: { values: [90, 120, 150, 180] }, V: "m / 0.6", dl: 1, h1: "m", Fk: "h1 / 100", Tf: "M0 + m - h1", ds: 1 },
          figure: (v, f) => tasFig(f, { obj: { cx: 80, cy: 42, w: 20 + 0.14 * v.V, h: 22, kind: "tahta" }, not: [[FC(f, "su", "water", "Wasser"), 188, 110], ["m = " + f.$("m") + " g", 188, 128], ["V = " + f.$("V") + " cm³", 188, 146]] }),
          text: X((w) => w("Ağzına kadar su dolu bir taşırma kabı terazide {M0} g okunuyor. Kütlesi {m} g, hacmi {V} cm³ olan tahta bir blok kaba bırakılıyor; taşan su bir ölçü silindirine akıyor. Suyun özkütlesi 1 g/cm³'tür.",
            "An overflow can filled to the brim with water reads {M0} g on a balance. A wooden block of mass {m} g and volume {V} cm³ is lowered into it; the overflowing water runs into a measuring cylinder. The density of water is 1 g/cm³.",
            "Ein bis zum Rand mit Wasser gefülltes Überlaufgefäß zeigt auf einer Waage {M0} g. Ein Holzklotz der Masse {m} g und des Volumens {V} cm³ wird hineingelegt; das übergelaufene Wasser fließt in einen Messzylinder. Die Dichte von Wasser beträgt 1 g/cm³.")),
        },
        { // k2 taş, zeytinyağı (batar)
          vars: { M0: { values: [900, 1100, 1300] }, V: { values: [40, 50, 60, 80] }, m: "2.5 * V", dl: 0.8, h1: "0.8 * V", Fk: "h1 / 100", Tf: "M0 + m - h1", ds: 3 },
          figure: (v, f) => tasFig(f, { cls: "liq2", obj: { cx: 80, cy: 82, w: 26 + 0.2 * v.V, h: 26, kind: "tas" }, not: [[FC(f, "zeytinyağı", "olive oil", "Olivenöl"), 188, 110], ["m = " + f.$("m") + " g", 188, 128], ["V = " + f.$("V") + " cm³", 188, 146]] }),
          text: X((w) => w("Bir kimya laboratuvarında ağzına kadar zeytinyağı dolu bir taşırma kabı terazide {M0} g gösteriyor. Kütlesi {m} g, hacmi {V} cm³ olan bir taş kaba bırakılıyor; taşan yağ ölçü silindirinde toplanıyor. Zeytinyağının özkütlesi 0,8 g/cm³'tür.",
            "In a chemistry lab an overflow can filled to the brim with olive oil reads {M0} g on a balance. A stone of mass {m} g and volume {V} cm³ is lowered into it; the overflowing oil is collected in a measuring cylinder. The density of olive oil is 0.8 g/cm³.",
            "In einem Chemielabor zeigt ein bis zum Rand mit Olivenöl gefülltes Überlaufgefäß auf einer Waage {M0} g. Ein Stein der Masse {m} g und des Volumens {V} cm³ wird hineingelegt; das übergelaufene Öl wird im Messzylinder gesammelt. Olivenöl hat die Dichte 0,8 g/cm³.")),
        },
        { // k3 içi kum-su dolu kapalı şişe, su (askıda)
          vars: { M0: { values: [900, 1100, 1300] }, V: { values: [200, 250, 300, 400] }, m: "V", dl: 1, h1: "m", Fk: "h1 / 100", Tf: "M0 + m - h1", ds: 2 },
          figure: (v, f) => tasFig(f, { obj: { cx: 80, cy: 62, w: 18 + 0.04 * v.V, h: 24 + 0.05 * v.V, kind: "silindir" }, not: [[FC(f, "su", "water", "Wasser"), 188, 110], ["m = " + f.$("m") + " g", 188, 128], ["V = " + f.$("V") + " cm³", 188, 146]] }),
          text: X((w) => w("Bir ağırlıklı oyuncak dalgıç için içine kum ve su doldurulmuş kapalı plastik bir şişe, ağzına kadar su dolu taşırma kabına bırakılıyor (kap önce terazide {M0} g okunuyordu). Şişenin kütlesi {m} g, hacmi {V} cm³'tür; taşan su ölçü silindirinde toplanıyor. Suyun özkütlesi 1 g/cm³'tür.",
            "A closed plastic bottle filled with sand and water, serving as a weighted toy diver, is placed in an overflow can filled to the brim with water (the can read {M0} g on the balance beforehand). The bottle has a mass of {m} g and a volume of {V} cm³; the overflowing water is collected in a measuring cylinder. The density of water is 1 g/cm³.",
            "Eine verschlossene Plastikflasche, mit Sand und Wasser gefüllt (ein beschwerter Spielzeugtaucher), wird in ein bis zum Rand mit Wasser gefülltes Überlaufgefäß gelegt (das Gefäß zeigte vorher {M0} g auf der Waage). Die Flasche hat eine Masse von {m} g und ein Volumen von {V} cm³; das übergelaufene Wasser wird im Messzylinder gesammelt. Die Dichte von Wasser beträgt 1 g/cm³.")),
        },
        { // k4 buz, tuzlu su (yüzer)
          vars: { M0: { values: [1000, 1200, 1400] }, V: { values: [100, 150, 200, 250] }, m: "0.9 * V", dl: 1.2, h1: "m", Fk: "h1 / 100", Tf: "M0 + m - h1", ds: 1 },
          figure: (v, f) => tasFig(f, { obj: { cx: 80, cy: 44, w: 24 + 0.16 * v.V, h: 24, kind: "buz" }, not: [[FC(f, "tuzlu su", "salt water", "Salzwasser"), 188, 110], ["m = " + f.$("m") + " g", 188, 128], ["V = " + f.$("V") + " cm³", 188, 146]] }),
          text: X((w) => w("Ağzına kadar tuzlu su (özkütlesi 1,2 g/cm³) dolu bir taşırma kabı terazide {M0} g gösteriyor. Kütlesi {m} g, hacmi {V} cm³ olan bir buz parçası kaba bırakılıyor; taşan tuzlu su ölçü silindirinde toplanıyor.",
            "An overflow can filled to the brim with salt water (density 1.2 g/cm³) reads {M0} g on a balance. A piece of ice of mass {m} g and volume {V} cm³ is lowered into it; the overflowing salt water is collected in a measuring cylinder.",
            "Ein bis zum Rand mit Salzwasser (Dichte 1,2 g/cm³) gefülltes Überlaufgefäß zeigt auf einer Waage {M0} g. Ein Eisstück der Masse {m} g und des Volumens {V} cm³ wird hineingelegt; das übergelaufene Salzwasser wird im Messzylinder gesammelt.")),
        },
        { // k5 alüminyum silindir, su (batar)
          vars: { M0: { values: [800, 1000, 1200] }, V: { values: [50, 60, 80, 100] }, m: "2.7 * V", dl: 1, h1: "V", Fk: "h1 / 100", Tf: "M0 + m - h1", ds: 3 },
          figure: (v, f) => tasFig(f, { obj: { cx: 80, cy: 84, w: 18 + 0.2 * v.V, h: 16 + 0.18 * v.V, kind: "blok" }, not: [[FC(f, "su", "water", "Wasser"), 188, 110], ["m = " + f.$("m") + " g", 188, 128], ["V = " + f.$("V") + " cm³", 188, 146]] }),
          text: X((w) => w("Bir mühendislik öğrencisi, ağzına kadar su dolu taşırma kabını tartıyor: {M0} g. Sonra kütlesi {m} g, hacmi {V} cm³ olan alüminyum bir silindiri kaba bırakıyor; taşan su ölçü silindirinde toplanıyor. Suyun özkütlesi 1 g/cm³'tür.",
            "An engineering student weighs an overflow can filled to the brim with water: {M0} g. Then the student lowers an aluminium cylinder of mass {m} g and volume {V} cm³ into it; the overflowing water is collected in a measuring cylinder. The density of water is 1 g/cm³.",
            "Eine Ingenieurstudentin wiegt ein bis zum Rand mit Wasser gefülltes Überlaufgefäß: {M0} g. Dann legt sie einen Aluminiumzylinder der Masse {m} g und des Volumens {V} cm³ hinein; das übergelaufene Wasser wird im Messzylinder gesammelt. Die Dichte von Wasser beträgt 1 g/cm³.")),
        },
      ],
    });
  }

  // ======================= AİLE C: kap-seviye =======================
  const AILE_C = "kap-seviye";

  // ---------- C1) KOLAY: seviye yükselmesi ----------
  {
    QB.add({
      id: "fiz10-kaldirma-seviye-yukselmesi", subject: "fizik", topic: "kaldirma", grade: 10, level: 1,
      aile: AILE_C, unit: U("cm"), decimals: 2,
      scenarios: [
        { // k1 yüzen tahta: Δh = m / (d · A)
          vars: { m: { values: [100, 150, 200, 300, 400, 500] }, A: { values: [100, 200, 250, 400] } },
          where: [isInt("100 * m / A")],
          answer: "m / A",
          distractors: ["2 * m / A", "m / (2 * A)", "10 * m / A", "m / (10 * A)", "A / m"],
          figure: (v, f) => sevFig(f, { obj: [{ cx: 130, w: 30 + 0.07 * v.m, h: 16 + 0.04 * v.m, yuz: 0.6, kind: "blok", et: f.$("m") + " g" }], A: "A = " + f.$("A") + " cm²" }),
          text: X((w) => w("Taban alanı {A} cm² olan silindirik bir kapta su bulunuyor. Kütlesi {m} g olan tahta bir blok suya bırakılıyor; blok yüzüyor ve su taşmıyor. Kaptaki su seviyesi kaç cm yükselir? (d_su = 1 g/cm³)",
            "A cylindrical container with a base area of {A} cm² holds water. A wooden block of mass {m} g is placed in the water; it floats and no water spills. By how many cm does the water level in the container rise? (d_water = 1 g/cm³)",
            "In einem zylindrischen Gefäß mit {A} cm² Grundfläche befindet sich Wasser. Ein Holzklotz der Masse {m} g wird ins Wasser gelegt; er schwimmt und es läuft kein Wasser über. Um wie viel cm steigt der Wasserspiegel im Gefäß? (d_Wasser = 1 g/cm³)")),
          steps: X((w) => [
            w("Yüzen blok, ağırlığına eşit ağırlıkta su yer değiştirir: yer değiştiren hacim = {m} g / (1 g/cm³) = {m} cm³.", "A floating block displaces water of its own weight: displaced volume = {m} g / (1 g/cm³) = {m} cm³.", "Ein schwimmender Klotz verdrängt Wasser mit seinem Gewicht: verdrängtes Volumen = {m} g / (1 g/cm³) = {m} cm³."),
            w("Seviye yükselmesi Δh = hacim / taban alanı = {m} / {A} = {=m/A:2} cm.", "Rise of level Δh = volume / base area = {m} / {A} = {=m/A:2} cm.", "Anstieg des Wasserspiegels Δh = Volumen / Grundfläche = {m} / {A} = {=m/A:2} cm."),
          ]),
        },
        { // k2 batan taş: Δh = V / A
          vars: { V: { values: [100, 150, 200, 250, 300, 400] }, A: { values: [100, 200, 250, 300, 400] } },
          where: [isInt("100 * V / A")],
          answer: "V / A",
          distractors: ["2 * V / A", "V / (2 * A)", "10 * V / A", "V / (10 * A)", "A / V"],
          figure: (v, f) => sevFig(f, { kind: "akvaryum", obj: [{ cx: 130, dib: true, w: 22 + 0.06 * v.V, h: 18 + 0.05 * v.V, kind: "tas", et: f.$("V") + " cm³", yan: "ust" }], A: "A = " + f.$("A") + " cm²" }),
          text: X((w) => w("Bir akvaryumun tabanı, su seviyesinin altında kalan kısmı boyunca {A} cm² kesitli bir dikdörtgendir ve içinde su vardır. Hacmi {V} cm³ olan bir süs taşı akvaryuma bırakılıyor; taş dibe batıyor ve su taşmıyor. Su seviyesi kaç cm yükselir?",
            "An aquarium contains water and has a rectangular cross-section of {A} cm² up to the water level. A decorative stone of volume {V} cm³ is dropped in; it sinks and no water spills. By how many cm does the water level rise?",
            "Ein Aquarium enthält Wasser und hat bis zur Wasserhöhe einen rechteckigen Querschnitt von {A} cm². Ein Zierstein mit {V} cm³ Volumen wird hineingelegt; er sinkt und es läuft kein Wasser über. Um wie viel cm steigt der Wasserspiegel?")),
          steps: X((w) => [
            w("Taş tamamen battığı için yer değiştiren su hacmi taşın hacmine eşittir: {V} cm³.", "The stone is fully submerged, so the displaced water volume equals its volume: {V} cm³.", "Der Stein ist ganz untergetaucht, daher ist das verdrängte Wasservolumen gleich seinem Volumen: {V} cm³."),
            w("Δh = {V} / {A} = {=V/A:2} cm.", "Δh = {V} / {A} = {=V/A:2} cm.", "Δh = {V} / {A} = {=V/A:2} cm."),
          ]),
        },
        { // k3 ters: teknedeki yükün kütlesi (yüzen tekne + yük)
          vars: { dh: { values: [0.5, 1, 1.5, 2, 2.5] }, A: { values: [100, 200, 300, 400] } },
          unit: U("g"), decimals: 0,
          answer: "A * dh",
          distractors: ["A / dh", "dh / A", "A * dh / 2", "A * dh * 10", "A + dh"],
          figure: (v, f) => sevFig(f, { olcekli: true, dh: v.dh * 10, dhEt: "Δh = " + f.$("dh") + " cm", tekne: { w: 78, h: 20, yuz: 0.7, sw: 24, sh: 20, et: "?" }, A: "A = " + f.$("A") + " cm²" }),
          text: X((w) => w("Taban alanı {A} cm² olan silindirik bir kapta su dolu, içinde de oyuncak bir tekne yüzüyor. Tekneye kütlesi bilinmeyen bir taş konuyor; tekne yüzmeye devam ediyor, su taşmıyor ve su seviyesi {dh} cm yükseliyor. Taşın kütlesi kaç g'dır? (d_su = 1 g/cm³)",
            "A cylindrical container with a base area of {A} cm² is filled with water and a toy boat floats in it. A stone of unknown mass is put into the boat; the boat keeps floating, no water spills and the water level rises by {dh} cm. What is the mass of the stone, in g? (d_water = 1 g/cm³)",
            "Ein zylindrisches Gefäß mit {A} cm² Grundfläche ist mit Wasser gefüllt, darin schwimmt ein Spielzeugboot. In das Boot wird ein Stein unbekannter Masse gelegt; das Boot schwimmt weiter, es läuft kein Wasser über und der Wasserspiegel steigt um {dh} cm. Wie groß ist die Masse des Steins, in g? (d_Wasser = 1 g/cm³)")),
          steps: X((w) => [
            w("Yer değiştiren su hacmi = taban alanı · yükselme = {A} · {dh} = {=A*dh:0} cm³.", "Displaced water volume = base area · rise = {A} · {dh} = {=A*dh:0} cm³.", "Verdrängtes Wasservolumen = Grundfläche · Anstieg = {A} · {dh} = {=A*dh:0} cm³."),
            w("Tekne yüzmeye devam ettiği için taşın ağırlığı, ek olarak yer değiştirilen suyun ağırlığına eşittir: taşın kütlesi = {=A*dh:0} g.", "Since the boat keeps floating, the weight of the stone equals the weight of the extra displaced water: stone mass = {=A*dh:0} g.", "Da das Boot weiter schwimmt, ist das Gewicht des Steins gleich dem Gewicht des zusätzlich verdrängten Wassers: Masse des Steins = {=A*dh:0} g."),
          ]),
        },
        { // k4 asılı cisim: Δh mm cinsinden
          vars: { V: { values: [50, 60, 80, 100, 120] }, A: { values: [100, 150, 200, 250] } },
          where: [isInt("100 * V / A")],
          unit: U("mm"), decimals: 1,
          answer: "10 * V / A",
          distractors: ["V / A", "100 * V / A", "10 * V / (2 * A)", "A / V", "V * A / 10"],
          figure: (v, f) => sevFig(f, { cls: "liq2", asili: { x: 130, cy: 112, w: 22 + 0.1 * v.V, h: 24 + 0.2 * v.V, kind: "silindir", et: f.$("V") + " cm³" }, A: "A = " + f.$("A") + " cm²" }),
          text: X((w) => w("Taban alanı {A} cm² olan silindirik bir kapta yağ bulunuyor. Hacmi {V} cm³ olan metal bir silindir bir iple sarkıtılıp yağa tamamen daldırılıyor (kabın dibine değmiyor, yağ taşmıyor). Yağ seviyesi kaç mm yükselir?",
            "A cylindrical container with a base area of {A} cm² holds oil. A metal cylinder of volume {V} cm³ is lowered on a string until it is completely immersed in the oil (it does not touch the bottom, no oil spills). By how many mm does the oil level rise?",
            "In einem zylindrischen Gefäß mit {A} cm² Grundfläche befindet sich Öl. Ein Metallzylinder mit {V} cm³ Volumen wird an einem Faden vollständig ins Öl getaucht (er berührt den Boden nicht, es läuft kein Öl über). Um wie viel mm steigt der Ölspiegel?")),
          steps: X((w) => [
            w("Daldırılan cisim kendi hacmi kadar yağı yer değiştirir: {V} cm³. (Asılı olması bu hacmi değiştirmez.)", "The immersed body displaces oil equal to its own volume: {V} cm³. (Being suspended does not change this volume.)", "Der eingetauchte Körper verdrängt Öl in Höhe seines Volumens: {V} cm³. (Dass er hängt, ändert dieses Volumen nicht.)"),
            w("Δh = {V} / {A} = {=V/A:2} cm = {=10*V/A:1} mm.", "Δh = {V} / {A} = {=V/A:2} cm = {=10*V/A:1} mm.", "Δh = {V} / {A} = {=V/A:2} cm = {=10*V/A:1} mm."),
          ]),
        },
        { // k5 kısmen batık prizma: Δh = S · x / A
          vars: { S: { values: [50, 100, 150, 200] }, x: { values: [2, 3, 4, 5, 6] }, A: { values: [300, 400, 500, 600] } },
          where: [isInt("100 * S * x / A")],
          answer: "S * x / A",
          distractors: ["x * S / (2 * A)", "S / A", "x * A / S", "10 * S * x / A", "x"],
          figure: (v, f) => sevFig(f, { kind: "akvaryum", obj: [{ cx: 130, w: Math.round(5.7 * Math.sqrt(v.S)), h: Math.round(5 * v.x / 0.55), yuz: 0.55, kind: "blok", et: "S", dimx: "x" }], A: "A = " + f.$("A") + " cm²", not: [["S = " + f.$("S") + " cm², x = " + f.$("x") + " cm", 4, 12]] }),
          text: X((w) => w("Taban alanı {S} cm² olan dikdörtgenler prizması biçimli bir tahta blok, taban alanı {A} cm² olan bir kaptaki suya bırakılıyor; blok yüzüyor ve alt yüzünden itibaren {x} cm'lik kısmı suyun içinde kalıyor (su taşmıyor). Kaptaki su seviyesi kaç cm yükselir?",
            "A wooden block shaped like a rectangular prism with a base area of {S} cm² is placed in the water of a container with a base area of {A} cm²; the block floats with {x} cm of its height, measured from its bottom face, below the water (no water spills). By how many cm does the water level in the container rise?",
            "Ein quaderförmiger Holzklotz mit {S} cm² Grundfläche wird in das Wasser eines Gefäßes mit {A} cm² Grundfläche gelegt; er schwimmt, wobei {x} cm seiner Höhe, von der Unterseite gemessen, im Wasser liegen (es läuft kein Wasser über). Um wie viel cm steigt der Wasserspiegel im Gefäß?")),
          steps: X((w) => [
            w("Suya batan hacim = tabanı · batık derinlik = {S} · {x} = {=S*x:0} cm³; yer değiştiren su hacmi budur.", "Submerged volume = base · immersed depth = {S} · {x} = {=S*x:0} cm³; this is the displaced water volume.", "Eingetauchtes Volumen = Grundfläche · Eintauchtiefe = {S} · {x} = {=S*x:0} cm³; das ist das verdrängte Wasservolumen."),
            w("Δh = {=S*x:0} / {A} = {=S*x/A:2} cm.", "Δh = {=S*x:0} / {A} = {=S*x/A:2} cm.", "Δh = {=S*x:0} / {A} = {=S*x/A:2} cm."),
          ]),
        },
      ],
    });
  }

  // ---------- C2) AÇIK UÇLU: yüzen/batan cisim, seviye, taban basıncı artışı ----------
  {
    QB.add({
      id: "yazili-kaldirma-seviye-basinc", subject: "fizik", topic: "kaldirma", grade: 10, level: 2,
      aile: AILE_C, type: "yazili", outcome: "FİZ.9.3.6",
      parts: [
        { kind: "number", points: 2, unit: U("cm³"), answer: "Vb", decimals: 0,
          text: L3("Cismin sıvı içindeki (sıvıyı yer değiştiren) hacmi kaç cm³'tür?", "What is the volume of the body inside the liquid (the volume of liquid it displaces), in cm³?", "Wie groß ist das Volumen des Körpers in der Flüssigkeit (das verdrängte Flüssigkeitsvolumen), in cm³?"),
          solution: L3("{if:tur == 1|Cisim yüzdüğünden ağırlığı kadar sıvı yer değiştirir: Vb = m / d = {m} / {d} = {Vb} cm³.|Cisim tamamen sıvı içinde olduğundan yer değiştiren hacim cismin hacmine eşittir: Vb = {Vb} cm³.}", "{if:tur == 1|The body floats, so it displaces its own weight of liquid: Vb = m / d = {m} / {d} = {Vb} cm³.|The body is completely inside the liquid, so the displaced volume equals its volume: Vb = {Vb} cm³.}", "{if:tur == 1|Der Körper schwimmt und verdrängt Flüssigkeit in Höhe seines Gewichts: Vb = m / d = {m} / {d} = {Vb} cm³.|Der Körper liegt ganz in der Flüssigkeit, daher ist das verdrängte Volumen gleich seinem Volumen: Vb = {Vb} cm³.}") },
        { kind: "number", points: 2, unit: U("cm"), answer: "dh", decimals: 2,
          text: L3("Kaptaki sıvı seviyesi kaç cm yükselir?", "By how many cm does the liquid level in the container rise?", "Um wie viel cm steigt der Flüssigkeitsspiegel im Gefäß?"),
          solution: L3("Δh = Vb / A = {Vb} / {A} = {dh} cm.", "Δh = Vb / A = {Vb} / {A} = {dh} cm.", "Δh = Vb / A = {Vb} / {A} = {dh} cm.") },
        { kind: "number", points: 2, unit: U("Pa"), answer: "dP", decimals: 0,
          text: L3("Kabın tabanındaki sıvı basıncı kaç Pa artar? (g = 10 m/s²)", "By how many Pa does the liquid pressure at the bottom of the container increase? (g = 10 m/s²)", "Um wie viel Pa nimmt der Flüssigkeitsdruck am Gefäßboden zu? (g = 10 m/s²)"),
          solution: L3("ΔP = d · g · Δh = {=d*1000:0} · 10 · {=dh/100:4} = {dP} Pa.", "ΔP = d · g · Δh = {=d*1000:0} · 10 · {=dh/100:4} = {dP} Pa.", "ΔP = d · g · Δh = {=d*1000:0} · 10 · {=dh/100:4} = {dP} Pa.") },
        { kind: "select", points: 1,
          text: K5(
            ["Blok sudan çıkarılıp kaba hiç dokunmadan alınırsa su seviyesi, bloğun yüzdüğü duruma göre nasıl değişir?", "Buz yüzerken tamamen erirse kaptaki su seviyesi nasıl değişir? (Erime sırasında su taşmıyor, buharlaşma yok.)", "Buz tamamen erirse kaptaki tuzlu su seviyesi (buzun yüzdüğü seviyeye göre) nasıl değişir? (Erimiş buzun suyu tuzlu suyla karışır; karışımın hacmi toplam hacme eşit alınsın.)", "Taş kabın içindeki yağdan tamamen çıkarılırsa yağ seviyesi, taşın daldırılmış olduğu duruma göre nasıl değişir?", "Şişe, bir parmakla suyun içinde tamamen batacak biçimde bastırılırsa su seviyesi, şişenin yüzdüğü duruma göre nasıl değişir?"],
            ["If the block is lifted out of the water without touching the container, how does the water level change compared with the floating state?", "If the floating ice melts completely, how does the water level in the container change? (No water spills while melting, no evaporation.)", "If the ice melts completely, how does the salt-water level change (compared with the level while the ice floats)? (The melt water mixes with the salt water; take the volume of the mixture as the sum of the volumes.)", "If the stone is lifted completely out of the oil, how does the oil level change compared with the immersed state?", "If the bottle is pressed down with a finger until it is completely under water, how does the water level change compared with the floating state?"],
            ["Wie ändert sich der Wasserspiegel gegenüber dem Schwimmzustand, wenn der Klotz aus dem Wasser gehoben wird, ohne das Gefäß zu berühren?", "Wie ändert sich der Wasserspiegel im Gefäß, wenn das schwimmende Eis vollständig schmilzt? (Beim Schmelzen läuft nichts über, keine Verdunstung.)", "Wie ändert sich der Salzwasserspiegel (gegenüber dem Stand bei schwimmendem Eis), wenn das Eis vollständig schmilzt? (Das Schmelzwasser mischt sich mit dem Salzwasser; das Volumen der Mischung sei die Summe der Volumina.)", "Wie ändert sich der Ölspiegel gegenüber dem eingetauchten Zustand, wenn der Stein ganz aus dem Öl gehoben wird?", "Wie ändert sich der Wasserspiegel gegenüber dem Schwimmzustand, wenn die Flasche mit dem Finger ganz unter Wasser gedrückt wird?"]),
          options: [L3("Yükselir.", "It rises.", "Er steigt."), L3("Alçalır.", "It falls.", "Er sinkt."), L3("Değişmez.", "It does not change.", "Er bleibt gleich.")], answer: "dd",
          solution: K5(
            ["Blok çıkınca yer değiştirdiği {Vb} cm³ su yerini doldurur; seviye başlangıç değerine iner, yani alçalır.", "Buzun ağırlığı kadar su yer değiştirmiştir; eriyince buz aynı kütlede suya dönüşür ve aynı hacmi doldurur. Seviye değişmez.", "Buz, kendi ağırlığı kadar tuzlu suyu yer değiştirmişti (m / 1,2 hacim); erime suyunun hacmi ise m / 1 daha büyüktür. Yer değiştirenden fazla hacim eklenmiş olur, seviye yükselir.", "Taş çıkınca yer değiştirdiği {Vb} cm³ yağ hacmi geri döner; seviye alçalır.", "Tamamen batırılınca şişe, yüzerken yer değiştirdiğinden daha fazla (kendi hacmi kadar) sıvı yer değiştirir; seviye yükselir."],
            ["When the block is removed, the {Vb} cm³ it displaced is filled by water; the level drops back to its initial value, so it falls.", "The ice displaced water equal to its weight; when it melts, the ice turns into water of the same mass and fills the same volume. The level does not change.", "The ice displaced its own weight of salt water (a volume m / 1.2); the melt water has a larger volume m / 1. More volume is added than was displaced, so the level rises.", "When the stone is removed, the {Vb} cm³ of oil it displaced returns; the oil level falls.", "When fully pushed under, the bottle displaces more liquid (its whole volume) than it did while floating; the level rises."],
            ["Wird der Klotz entfernt, füllt Wasser die {Vb} cm³, die er verdrängt hatte; der Spiegel sinkt auf den Anfangswert, er sinkt also.", "Das Eis hatte Wasser in Höhe seines Gewichts verdrängt; beim Schmelzen wird es zu Wasser gleicher Masse und füllt dasselbe Volumen. Der Spiegel bleibt gleich.", "Das Eis hatte Salzwasser in Höhe seines Gewichts verdrängt (Volumen m / 1,2); das Schmelzwasser hat das größere Volumen m / 1. Es kommt mehr Volumen hinzu, als verdrängt war, der Spiegel steigt.", "Wird der Stein entfernt, kehrt das verdrängte Ölvolumen von {Vb} cm³ zurück; der Ölspiegel sinkt.", "Ganz untergetaucht verdrängt die Flasche mehr Flüssigkeit (ihr ganzes Volumen) als beim Schwimmen; der Spiegel steigt."]) },
        { kind: "text", points: 3,
          text: L3("Yüzen bir cismin kaptaki sıvı seviyesini yükseltmesini, yer değiştiren sıvı hacmi ve kaldırma kuvveti kavramlarıyla açıklayınız; seviye değişiminin tabandaki basıncı nasıl etkilediğini yazınız.", "Explain, using displaced liquid volume and buoyant force, why a floating body raises the liquid level in a container, and state how the change of level affects the pressure at the bottom.", "Erklären Sie mit verdrängtem Flüssigkeitsvolumen und Auftrieb, warum ein schwimmender Körper den Flüssigkeitsspiegel in einem Gefäß hebt, und geben Sie an, wie die Spiegeländerung den Druck am Boden beeinflusst."),
          model: L3("Cisim sıvıya girdiğinde bir miktar sıvıyı yer değiştirir; sıvı bu hacim kadar yukarı çıkar ve seviye Δh = yer değiştiren hacim / taban alanı kadar yükselir. Yüzen cisimde kaldırma kuvveti cismin ağırlığına eşit olduğundan yer değiştiren sıvının ağırlığı da cismin ağırlığına eşittir. Sıvı basıncı P = d · g · h bağıntısına göre derinliğe bağlıdır; seviye Δh kadar yükselince tabandaki basınç ΔP = d · g · Δh kadar artar.", "When a body enters the liquid it displaces some liquid; the liquid is pushed up by this volume and the level rises by Δh = displaced volume / base area. For a floating body the buoyant force equals its weight, so the weight of the displaced liquid equals the body's weight. Liquid pressure depends on depth by P = d · g · h; when the level rises by Δh, the pressure at the bottom increases by ΔP = d · g · Δh.", "Taucht ein Körper in die Flüssigkeit ein, verdrängt er Flüssigkeit; diese wird um dieses Volumen nach oben gedrängt und der Spiegel steigt um Δh = verdrängtes Volumen / Grundfläche. Beim schwimmenden Körper ist der Auftrieb gleich seinem Gewicht, also ist das Gewicht der verdrängten Flüssigkeit gleich dem Gewicht des Körpers. Der Flüssigkeitsdruck hängt nach P = d · g · h von der Tiefe ab; steigt der Spiegel um Δh, nimmt der Druck am Boden um ΔP = d · g · Δh zu."),
          rubric: [
            { points: 1, text: L3("Cismin kendi (batık) hacmi kadar sıvıyı yer değiştirdiğini ve seviyenin Δh = V / A kadar yükseldiğini belirtir.", "States that the body displaces liquid equal to its submerged volume and the level rises by Δh = V / A.", "Gibt an, dass der Körper Flüssigkeit in Höhe seines eingetauchten Volumens verdrängt und der Spiegel um Δh = V / A steigt.") },
            { points: 1, text: L3("Yüzen cisimde kaldırma kuvvetinin ağırlığa eşit olduğunu ve yer değiştiren sıvının ağırlığının cismin ağırlığına eşit olduğunu yazar.", "Writes that for a floating body the buoyant force equals its weight and the displaced liquid weighs the same as the body.", "Schreibt, dass beim schwimmenden Körper der Auftrieb dem Gewicht entspricht und die verdrängte Flüssigkeit so schwer ist wie der Körper.") },
            { points: 1, text: L3("Basınç artışını ΔP = d · g · Δh ile ilişkilendirir.", "Links the pressure increase to ΔP = d · g · Δh.", "Verknüpft die Druckzunahme mit ΔP = d · g · Δh.") },
          ] },
      ],
      scenarios: [
        { // k1 tahta blok (su); çıkarılırsa alçalır
          vars: { m: { values: [200, 300, 400, 500] }, A: { values: [200, 250, 400, 500] }, d: 1, tur: 1, Vb: "m / d", dh: "Vb / A", dP: "100 * d * dh", dd: 2 },
          where: [isInt("100 * dh")],
          figure: (v, f) => sevFig(f, { obj: [{ cx: 130, w: 58, h: 26, yuz: 0.6, kind: "blok", et: f.$("m") + " g" }], A: "A = " + f.$("A") + " cm²" }),
          text: X((w) => w("Taban alanı {A} cm² olan silindirik bir kapta su var (d = 1 g/cm³). Kütlesi {m} g olan bir tahta blok suya bırakılıyor; blok yüzüyor ve su taşmıyor.",
            "A cylindrical container with a base area of {A} cm² holds water (d = 1 g/cm³). A wooden block of mass {m} g is placed in the water; it floats and no water spills.",
            "In einem zylindrischen Gefäß mit {A} cm² Grundfläche befindet sich Wasser (d = 1 g/cm³). Ein Holzklotz der Masse {m} g wird ins Wasser gelegt; er schwimmt und es läuft kein Wasser über.")),
        },
        { // k2 buz (su); erirse değişmez
          vars: { m: { values: [180, 270, 360, 450] }, A: { values: [200, 300, 400, 500] }, d: 1, tur: 1, Vb: "m / d", dh: "Vb / A", dP: "100 * d * dh", dd: 3 },
          where: [isInt("100 * dh")],
          figure: (v, f) => sevFig(f, { kind: "akvaryum", obj: [{ cx: 130, w: 52, h: 30, yuz: 0.9, kind: "buz", et: f.$("m") + " g", yan: true }], A: "A = " + f.$("A") + " cm²" }),
          text: X((w) => w("Taban alanı {A} cm² olan silindirik bir bardakta su var (d = 1 g/cm³). Kütlesi {m} g olan bir buz parçası suya bırakılıyor; buz yüzüyor ve su taşmıyor.",
            "A cylindrical glass with a base area of {A} cm² holds water (d = 1 g/cm³). A piece of ice of mass {m} g is placed in the water; it floats and no water spills.",
            "In einem zylindrischen Glas mit {A} cm² Grundfläche befindet sich Wasser (d = 1 g/cm³). Ein Eisstück der Masse {m} g wird ins Wasser gelegt; es schwimmt und es läuft kein Wasser über.")),
        },
        { // k3 buz (tuzlu su); erirse yükselir
          vars: { m: { values: [240, 360, 480, 600] }, A: { values: [250, 300, 400, 500] }, d: 1.2, tur: 1, Vb: "m / d", dh: "Vb / A", dP: "100 * d * dh", dd: 1 },
          where: [isInt("100 * dh"), isInt("100 * d * dh")],
          figure: (v, f) => sevFig(f, { kind: "akvaryum", obj: [{ cx: 130, w: 52, h: 30, yuz: 0.75, kind: "buz", et: f.$("m") + " g", yan: true }], A: "A = " + f.$("A") + " cm²", not: [[FC(f, "tuzlu su", "salt water", "Salzwasser") + ", d = " + f.n(1.2) + " g/cm³", 4, 12]] }),
          text: X((w) => w("Taban alanı {A} cm² olan silindirik bir kapta tuzlu su var (d = 1,2 g/cm³). Kütlesi {m} g olan bir buz parçası kaba bırakılıyor; buz yüzüyor ve sıvı taşmıyor.",
            "A cylindrical container with a base area of {A} cm² holds salt water (d = 1.2 g/cm³). A piece of ice of mass {m} g is placed in it; the ice floats and no liquid spills.",
            "In einem zylindrischen Gefäß mit {A} cm² Grundfläche befindet sich Salzwasser (d = 1,2 g/cm³). Ein Eisstück der Masse {m} g wird hineingelegt; das Eis schwimmt und es läuft keine Flüssigkeit über.")),
        },
        { // k4 asılı taş (yağ); çıkarılırsa alçalır
          vars: { V: { values: [100, 150, 200, 250] }, A: { values: [250, 300, 400, 500] }, d: 0.8, tur: 2, Vb: "V", dh: "Vb / A", dP: "100 * d * dh", dd: 2 },
          where: [isInt("100 * dh"), isInt("100 * d * dh")],
          figure: (v, f) => sevFig(f, { cls: "liq2", asili: { x: 130, cy: 106, w: 24 + 0.06 * v.V, h: 20 + 0.05 * v.V, kind: "tas", et: f.$("V") + " cm³", yan: true }, A: "A = " + f.$("A") + " cm²", not: [[FC(f, "yağ", "oil", "Öl") + " d = " + f.n(0.8), 4, 12]] }),
          text: X((w) => w("Taban alanı {A} cm² olan silindirik bir kapta yağ var (d = 0,8 g/cm³). Hacmi {V} cm³ olan bir taş bir iple sarkıtılıp yağa tamamen daldırılıyor (kabın dibine değmiyor, yağ taşmıyor).",
            "A cylindrical container with a base area of {A} cm² holds oil (d = 0.8 g/cm³). A stone of volume {V} cm³ is lowered on a string until it is completely immersed in the oil (it does not touch the bottom, no oil spills).",
            "In einem zylindrischen Gefäß mit {A} cm² Grundfläche befindet sich Öl (d = 0,8 g/cm³). Ein Stein mit {V} cm³ Volumen wird an einem Faden vollständig ins Öl getaucht (er berührt den Boden nicht, es läuft kein Öl über).")),
        },
        { // k5 yüzen plastik şişe (su); tamamen batırılırsa yükselir
          vars: { m: { values: [120, 150, 180, 240] }, A: { values: [200, 300, 400, 500] }, d: 1, tur: 1, Vb: "m / d", dh: "Vb / A", dP: "100 * d * dh", dd: 1 },
          where: [isInt("100 * dh")],
          figure: (v, f) => sevFig(f, { obj: [{ cx: 130, w: 28, h: 40, yuz: 0.5, kind: "silindir", et: f.$("m") + " g", yan: true }], A: "A = " + f.$("A") + " cm²" }),
          text: X((w) => w("Taban alanı {A} cm² olan silindirik bir kapta su var (d = 1 g/cm³). Kütlesi {m} g olan içi hava dolu, kapalı bir plastik şişe suya bırakılıyor; şişe yüzüyor (hacmi, batık kısmından büyüktür) ve su taşmıyor.",
            "A cylindrical container with a base area of {A} cm² holds water (d = 1 g/cm³). A closed, air-filled plastic bottle of mass {m} g is placed in the water; it floats (its volume is larger than its submerged part) and no water spills.",
            "In einem zylindrischen Gefäß mit {A} cm² Grundfläche befindet sich Wasser (d = 1 g/cm³). Eine verschlossene, luftgefüllte Plastikflasche der Masse {m} g wird ins Wasser gelegt; sie schwimmt (ihr Volumen ist größer als der eingetauchte Teil) und es läuft kein Wasser über.")),
        },
      ],
    });
  }


  // ==================== aile-21 (K14 parti 18, #27): kaldırma ORTA (ters sorular) ====================
  const isDec = (x, d = 2) => `abs(${Math.pow(10, d)} * (${x}) - round(${Math.pow(10, d)} * (${x}))) < 0.000001`;

  // ---------- A3) ORTA (kap-terazi): terazi okumalarından sıvı/cisim özkütlesi ya da dinamometre okuması ----------
  {
    QB.add({
      id: "fiz10-kaldirma-terazi-ters-orta", subject: "fizik", topic: "kaldirma", grade: 10, level: 2,
      aile: AILE_A, unit: U("g/cm³"), decimals: 2,
      scenarios: [
        { // k1 bilinmeyen sıvı; ipe asılı küp tamamen batık, terazi artışı
          vars: { M0: { values: [600, 750, 900] }, a: { values: [2, 4, 5] }, d: { values: [0.8, 1.2, 1.5] }, M1: "M0 + d * a * a * a" },
          answer: "d",
          distractors: ["M1 / (a * a * a)", "(M1 - M0) / (a * a)", "(a * a * a) / (M1 - M0)", "(M1 - M0) / (6 * a * a)"],
          figure: (v, f) => terFig(f, { lh: 62, cls: "liq2", asili: [{ x: 105, cy: 126, w: 8 * v.a + 6, h: 8 * v.a + 6, kind: "blok" }], ter: f.$("M1") + " g", not: [[FC(f, "önce:", "before:", "vorher:"), 118], [f.$("M0") + " g", 136], ["a = " + f.$("a") + " cm", 160]] }),
          text: X((w) => w("Terazinin üzerindeki bir kapta özkütlesi bilinmeyen bir sıvı var; kap ve sıvı birlikte {M0} g geliyor. Kenar uzunluğu a = {a} cm olan küp biçimli bir metal parça bir iple sarkıtılıp sıvıya tamamen daldırılıyor (parça kaba değmiyor, sıvı taşmıyor) ve terazi {M1} g gösteriyor. Sıvının özkütlesi kaç g/cm³'tür?",
            "A container on a balance holds a liquid of unknown density; container and liquid together read {M0} g. A metal cube of edge a = {a} cm is lowered on a string until it is completely immersed in the liquid (it does not touch the container, no liquid spills), and the balance reads {M1} g. What is the density of the liquid, in g/cm³?",
            "In einem Gefäß auf einer Waage befindet sich eine Flüssigkeit unbekannter Dichte; Gefäß und Flüssigkeit zeigen zusammen {M0} g. Ein Metallwürfel mit der Kantenlänge a = {a} cm wird an einem Faden vollständig in die Flüssigkeit getaucht (er berührt das Gefäß nicht, es läuft nichts über), und die Waage zeigt {M1} g. Wie groß ist die Dichte der Flüssigkeit, in g/cm³?")),
          steps: X((w) => [
            w("Terazideki artış, sıvının küpe uyguladığı kaldırma kuvvetinin kütle karşılığıdır: {M1} − {M0} = {=M1-M0:1} g = d · V.", "The increase on the balance is the mass equivalent of the buoyant force on the cube: {M1} − {M0} = {=M1-M0:1} g = d · V.", "Die Zunahme der Anzeige ist das Massenäquivalent des Auftriebs auf den Würfel: {M1} − {M0} = {=M1-M0:1} g = d · V."),
            w("Küpün hacmi V = a³ = {=a*a*a:0} cm³; d = {=M1-M0:1} / {=a*a*a:0} = {d:2} g/cm³.", "The cube's volume is V = a³ = {=a*a*a:0} cm³; d = {=M1-M0:1} / {=a*a*a:0} = {d:2} g/cm³.", "Das Würfelvolumen ist V = a³ = {=a*a*a:0} cm³; d = {=M1-M0:1} / {=a*a*a:0} = {d:2} g/cm³."),
          ]),
        },
        { // k2 asılıyken ve ip kesilip dibe oturunca iki okuma → cismin özkütlesi
          vars: { M0: { values: [500, 600, 800] }, V: { values: [20, 30, 40, 50] }, dc: { values: [2.5, 2.7, 4, 8] }, M1: "M0 + V", M2: "M0 + dc * V" },
          answer: "dc",
          distractors: ["(M2 - M1) / (M1 - M0)", "(M1 - M0) / (M2 - M0)", "(M2 - M0) / (M1 - M0) + 1", "M2 / M1"],
          figure: (v, f) => terFig(f, { lh: 60, kind: "beher", obj: [{ cx: 105, cy: 158 - (14 + 0.3 * v.V) / 2, w: 14 + 0.3 * v.V, h: 14 + 0.3 * v.V, kind: "kure" }], ter: f.$("M2") + " g", not: [[FC(f, "önce:", "before:", "vorher:"), 108], [f.$("M0") + " g", 124], [FC(f, "asılıyken:", "hanging:", "hängend:"), 146], [f.$("M1") + " g", 162]] }),
          text: X((w) => w("Su dolu bir kap terazinin üzerinde duruyor ve terazi {M0} g gösteriyor. Bir ipe bağlı küçük bir metal cisim suya tamamen daldırılıyor (kaba değmiyor); terazi {M1} g gösteriyor. Sonra ip kesiliyor, cisim kabın dibine oturuyor ve terazi {M2} g gösteriyor. Su hiç taşmıyor. Cismin özkütlesi kaç g/cm³'tür? (d_su = 1 g/cm³)",
            "A container of water stands on a balance, which reads {M0} g. A small metal object on a string is completely immersed in the water (it does not touch the container); the balance reads {M1} g. Then the string is cut, the object settles on the bottom and the balance reads {M2} g. No water spills at any time. What is the density of the object, in g/cm³? (d_water = 1 g/cm³)",
            "Ein mit Wasser gefülltes Gefäß steht auf einer Waage, die {M0} g anzeigt. Ein kleiner Metallkörper an einem Faden wird vollständig ins Wasser getaucht (er berührt das Gefäß nicht); die Waage zeigt {M1} g. Dann wird der Faden durchgeschnitten, der Körper liegt auf dem Boden und die Waage zeigt {M2} g. Es läuft nie Wasser über. Wie groß ist die Dichte des Körpers, in g/cm³? (d_Wasser = 1 g/cm³)")),
          steps: X((w) => [
            w("Asılıyken terazi yalnız kaldırma kuvvetinin karşılığı kadar artar: {M1} − {M0} = {=M1-M0:0} g = 1 · V, yani V = {=M1-M0:0} cm³.", "While hanging, the balance rises only by the buoyant force: {M1} − {M0} = {=M1-M0:0} g = 1 · V, so V = {=M1-M0:0} cm³.", "Hängend steigt die Anzeige nur um den Auftrieb: {M1} − {M0} = {=M1-M0:0} g = 1 · V, also V = {=M1-M0:0} cm³."),
            w("Dipteyken cismin bütün ağırlığı teraziye biner: m = {M2} − {M0} = {=M2-M0:1} g. d = m / V = {=M2-M0:1} / {=M1-M0:0} = {dc:2} g/cm³.", "On the bottom, its whole weight rests on the balance: m = {M2} − {M0} = {=M2-M0:1} g. d = m / V = {=M2-M0:1} / {=M1-M0:0} = {dc:2} g/cm³.", "Am Boden lastet sein ganzes Gewicht auf der Waage: m = {M2} − {M0} = {=M2-M0:1} g. d = m / V = {=M2-M0:1} / {=M1-M0:0} = {dc:2} g/cm³."),
          ]),
        },
        { // k3 yüzen blok bilinmeyen sıvıda; batma derinliği ve terazi artışı → sıvı özkütlesi
          vars: { M0: { values: [700, 800, 1000] }, S: { values: [20, 25, 40, 50] }, x: { values: [2, 3, 4, 5] }, d: { values: [0.8, 0.9, 1.2, 1.25] }, m: "d * S * x", M1: "M0 + m" },
          where: [isInt("m")],
          answer: "d",
          distractors: ["S * x / (M1 - M0)", "(M1 - M0) / (2 * S * x)", "2 * (M1 - M0) / (S * x)", "(M1 - M0) / (S * (x + 1))"],
          figure: (v, f) => {
            const yTop = 160 - 58, h = 34, xp = 5 * v.x, cy = yTop + xp - h / 2, w = 24 + 0.6 * v.S;
            return terFig(f, { lh: 58, cls: "liq2", obj: [{ cx: 100, cy, w, h, kind: "tahta" }], ter: f.$("M1") + " g", not: [[FC(f, "önce:", "before:", "vorher:"), 104], [f.$("M0") + " g", 120], ["S = " + f.$("S") + " cm²", 142], ["x = " + f.$("x") + " cm", 158]] })
              .add(f.dimV(100 - w / 2 - 6, yTop, yTop + xp, "x", true, true));
          },
          text: X((w) => w("Terazinin üzerindeki kapta özkütlesi bilinmeyen bir sıvı var ve terazi {M0} g gösteriyor. Taban alanı S = {S} cm² olan dikdörtgenler prizması biçimli tahta bir blok sıvıya bırakılıyor; blok, alt yüzü sıvı yüzeyinin x = {x} cm altında kalacak biçimde dik yüzüyor ve sıvı taşmıyor. Terazi {M1} g gösteriyor. Sıvının özkütlesi kaç g/cm³'tür?",
            "A container on a balance holds a liquid of unknown density; the balance reads {M0} g. A wooden block shaped like a rectangular prism with base area S = {S} cm² is placed in the liquid; it floats upright with its bottom face x = {x} cm below the surface, and no liquid spills. The balance reads {M1} g. What is the density of the liquid, in g/cm³?",
            "In einem Gefäß auf einer Waage befindet sich eine Flüssigkeit unbekannter Dichte; die Waage zeigt {M0} g. Ein quaderförmiger Holzklotz mit der Grundfläche S = {S} cm² wird in die Flüssigkeit gelegt; er schwimmt aufrecht, seine Unterseite liegt x = {x} cm unter der Oberfläche, und es läuft nichts über. Die Waage zeigt {M1} g. Wie groß ist die Dichte der Flüssigkeit, in g/cm³?")),
          steps: X((w) => [
            w("Yüzen blok teraziye kendi kütlesi kadar biner: m = {M1} − {M0} = {=M1-M0:0} g. Yüzdüğü için bu, kaldırma kuvvetinin karşılığıdır: m = d · V_batan.", "The floating block adds its own mass to the reading: m = {M1} − {M0} = {=M1-M0:0} g. Since it floats, this equals the buoyant force: m = d · V_sub.", "Der schwimmende Klotz erhöht die Anzeige um seine Masse: m = {M1} − {M0} = {=M1-M0:0} g. Da er schwimmt, entspricht das dem Auftrieb: m = d · V_eing."),
            w("Batan hacim V = S · x = {S} · {x} = {=S*x:0} cm³; d = {=M1-M0:0} / {=S*x:0} = {d:2} g/cm³.", "Submerged volume V = S · x = {S} · {x} = {=S*x:0} cm³; d = {=M1-M0:0} / {=S*x:0} = {d:2} g/cm³.", "Eingetauchtes Volumen V = S · x = {S} · {x} = {=S*x:0} cm³; d = {=M1-M0:0} / {=S*x:0} = {d:2} g/cm³."),
          ]),
        },
        { // k4 terazi artışından dinamometre okuması (ters yön: kolaydaki k4'ün tersi)
          vars: { G: { values: [4, 5, 6, 8, 10] }, dM: { values: [100, 150, 200, 250, 300] } },
          where: ["100 * G - dM >= 100"],
          unit: U("N"), decimals: 1,
          answer: "G - dM / 100",
          distractors: ["G + dM / 100", "dM / 100", "G - dM / 1000", "G * dM / 1000"],
          figure: (v, f) => terFig(f, { lh: 64, kind: "akvaryum", asili: [{ x: 105, cy: 124, w: 34, h: 38, kind: "silindir", din: "?" }], ter: "+" + f.$("dM") + " g", not: [[FC(f, "havada:", "in air:", "in Luft:"), 118], [f.$("G") + " N", 136]] }),
          text: X((w) => w("Bir dinamometreye asılan metal silindir havada {G} N gösteriyor. Silindir, terazinin üzerinde duran su dolu bir akvaryuma, akvaryuma ve dibe değmeden tamamen daldırılıyor; su taşmıyor ve terazinin okuması {dM} g artıyor. Silindir bu konumdayken dinamometre kaç N gösterir? (g = 10 m/s²)",
            "A metal cylinder hung on a spring scale reads {G} N in air. It is completely immersed in a water-filled aquarium standing on a balance, touching neither the aquarium nor its bottom; no water spills and the reading of the balance rises by {dM} g. What does the spring scale read in this position, in N? (g = 10 m/s²)",
            "Ein Metallzylinder an einem Kraftmesser zeigt in Luft {G} N an. Er wird vollständig in ein mit Wasser gefülltes Aquarium auf einer Waage getaucht, ohne Aquarium oder Boden zu berühren; es läuft kein Wasser über und die Anzeige der Waage steigt um {dM} g. Was zeigt der Kraftmesser in dieser Lage an, in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Terazideki {dM} g'lık artış, suyun silindire uyguladığı kaldırma kuvvetinin karşılığıdır: F_k = {=dM/1000:2} kg · 10 = {=dM/100:1} N.", "The {dM} g rise on the balance corresponds to the buoyant force on the cylinder: F_b = {=dM/1000:2} kg · 10 = {=dM/100:1} N.", "Die Zunahme um {dM} g entspricht dem Auftrieb auf den Zylinder: F_A = {=dM/1000:2} kg · 10 = {=dM/100:1} N."),
            w("Dinamometre: G − F_k = {G} − {=dM/100:1} = {=G-dM/100:1} N.", "Spring scale: G − F_b = {G} − {=dM/100:1} = {=G-dM/100:1} N.", "Kraftmesser: G − F_A = {G} − {=dM/100:1} = {=G-dM/100:1} N."),
          ]),
        },
        { // k5 askıda kalan yumurta: terazi artışı yumurtanın kütlesi, askıda → d_sıvı = d_yumurta
          vars: { M0: { values: [500, 600, 700] }, V: { values: [50, 55, 60, 65] }, d: { values: [1.04, 1.05, 1.08, 1.1] }, m: "d * V", M1: "M0 + m" },
          where: [isDec("m", 1)],
          answer: "d",
          distractors: ["V / (M1 - M0)", "(M1 - M0) / V + 1", "(M1 - M0) / (2 * V)", "1"],
          figure: (v, f) => terFig(f, { lh: 62, kind: "beher", obj: [{ cx: 105, cy: 128, w: 26, h: 34, kind: "kure" }], ter: f.$("M1") + " g", not: [[FC(f, "tuzlu su", "salt water", "Salzwasser"), 104], [FC(f, "önce:", "before:", "vorher:"), 126], [f.$("M0") + " g", 142], ["V = " + f.$("V") + " cm³", 164]] }),
          text: X((w) => w("Terazinin üzerinde tuzlu su bulunan bir kap var; terazi {M0} g gösteriyor. Hacmi {V} cm³ olan bir yumurta kaba bırakılıyor; yumurta ne yüzeye çıkıyor ne dibe batıyor, sıvının içinde askıda kalıyor. Sıvı taşmıyor ve terazi {M1} g gösteriyor. Tuzlu suyun özkütlesi kaç g/cm³'tür?",
            "A container of salt water stands on a balance, which reads {M0} g. An egg of volume {V} cm³ is placed in it; the egg neither rises to the surface nor sinks but stays suspended inside the liquid. No liquid spills and the balance reads {M1} g. What is the density of the salt water, in g/cm³?",
            "Auf einer Waage steht ein Gefäß mit Salzwasser; die Waage zeigt {M0} g. Ein Ei mit {V} cm³ Volumen wird hineingelegt; es steigt weder an die Oberfläche noch sinkt es, sondern schwebt in der Flüssigkeit. Es läuft nichts über und die Waage zeigt {M1} g. Wie groß ist die Dichte des Salzwassers, in g/cm³?")),
          steps: X((w) => [
            w("Askıdaki yumurta teraziye kendi kütlesi kadar biner: m = {M1} − {M0} = {=M1-M0:1} g.", "The suspended egg adds its own mass to the reading: m = {M1} − {M0} = {=M1-M0:1} g.", "Das schwebende Ei erhöht die Anzeige um seine Masse: m = {M1} − {M0} = {=M1-M0:1} g."),
            w("Askıda kalan cisimde kaldırma kuvveti ağırlığa eşit ve batan hacim cismin tüm hacmidir: d_sıvı · V = m ⇒ d = {=M1-M0:1} / {V} = {d:2} g/cm³.", "For a suspended body the buoyant force equals the weight and the whole volume is submerged: d_liquid · V = m ⇒ d = {=M1-M0:1} / {V} = {d:2} g/cm³.", "Bei einem schwebenden Körper ist der Auftrieb gleich dem Gewicht und das ganze Volumen eingetaucht: d_Fl · V = m ⇒ d = {=M1-M0:1} / {V} = {d:2} g/cm³."),
          ]),
        },
      ],
    });
  }

  // ---------- B3) ORTA (tasirma-arsimet): taşan sıvıdan sıvı/cisim özkütlesi, hacim ya da ip gerilmesi ----------
  {
    QB.add({
      id: "fiz10-kaldirma-tasirma-ters-orta", subject: "fizik", topic: "kaldirma", grade: 10, level: 2,
      aile: AILE_B, unit: U("g/cm³"), decimals: 2,
      scenarios: [
        { // k1 küp dibe batıyor, taşan sıvı tartılıyor → sıvının özkütlesi
          vars: { a: { values: [3, 4, 5] }, d: { values: [0.8, 0.9, 1.2, 1.5] }, mt: "d * a * a * a" },
          answer: "d",
          distractors: ["(a * a * a) / mt", "mt / (a * a)", "mt / (6 * a * a)", "mt / (3 * a * a)"],
          figure: (v, f) => tasFig(f, { cls: "liq2", obj: { cx: 80, cy: 94 - (6 * v.a + 4) / 2, w: 6 * v.a + 4, h: 6 * v.a + 4, kind: "blok" }, cyl: { max: 150, dolu: v.a * v.a * v.a }, not: [["a = " + f.$("a") + " cm", 188, 60], [FC(f, "taşan sıvı:", "overflow:", "Überlauf:"), 188, 120], [f.$("mt") + " g", 188, 138]] }),
          text: X((w) => w("Ağzına kadar özkütlesi bilinmeyen bir sıvıyla dolu bir taşırma kabına, kenar uzunluğu a = {a} cm olan küp biçimli bir demir parça bırakılıyor; parça dibe batıyor. Taşan sıvı toplanıp tartılıyor ve kütlesi {mt} g bulunuyor. Sıvının özkütlesi kaç g/cm³'tür?",
            "An overflow can is filled to the spout with a liquid of unknown density. An iron cube of edge a = {a} cm is placed in it and sinks to the bottom. The liquid that overflows is collected and weighed; its mass is {mt} g. What is the density of the liquid, in g/cm³?",
            "Ein Überlaufgefäß ist bis zur Tülle mit einer Flüssigkeit unbekannter Dichte gefüllt. Ein Eisenwürfel mit der Kantenlänge a = {a} cm wird hineingelegt und sinkt auf den Boden. Die übergelaufene Flüssigkeit wird aufgefangen und gewogen; ihre Masse ist {mt} g. Wie groß ist die Dichte der Flüssigkeit, in g/cm³?")),
          steps: X((w) => [
            w("Batan küp kendi hacmi kadar sıvıyı taşırır: V_taşan = a³ = {=a*a*a:0} cm³.", "The sunken cube pushes out its own volume of liquid: V_over = a³ = {=a*a*a:0} cm³.", "Der versunkene Würfel verdrängt sein eigenes Volumen: V_über = a³ = {=a*a*a:0} cm³."),
            w("d = m_taşan / V_taşan = {mt} / {=a*a*a:0} = {d:2} g/cm³.", "d = m_over / V_over = {mt} / {=a*a*a:0} = {d:2} g/cm³.", "d = m_über / V_über = {mt} / {=a*a*a:0} = {d:2} g/cm³."),
          ]),
        },
        { // k2 yüzen blok, sonra çubukla tamamen batırılıyor → tahtanın özkütlesi
          vars: { V1: { values: [60, 80, 90, 120] }, dV: { values: [20, 30, 40, 60] }, dc: "V1 / (V1 + dV)" },
          where: [isDec("dc"), "dc >= 0.5", "dc <= 0.85"],
          answer: "dc",
          distractors: ["dV / (V1 + dV)", "(V1 + dV) / V1", "dV / V1", "V1 / (V1 + 2 * dV)"],
          figure: (v, f) => tasFig(f, { obj: { cx: 80, cy: 40, w: 54, h: 22, kind: "tahta" }, cyl: { v: v.V1, var: "V1", max: 150, adim: 50, ince: 10 }, not: [[FC(f, "bastırınca:", "pushed under:", "untergetaucht:"), 188, 50], ["+" + f.$("dV") + " cm³", 188, 68]] }),
          text: X((w) => w("Ağzına kadar su dolu bir taşırma kabına tahta bir blok bırakılıyor; blok yüzüyor ve taşan su ölçü silindirinde {V1} cm³ okunuyor. Ardından blok ince bir çubukla bastırılarak tamamen suya batırılıyor; bu sırada kaptan {dV} cm³ su daha taşıyor. Tahtanın özkütlesi kaç g/cm³'tür? (d_su = 1 g/cm³)",
            "An overflow can is filled to the spout with water. A wooden block is placed in it; it floats and the overflow reads {V1} cm³ in the measuring cylinder. The block is then pushed completely under water with a thin rod, and another {dV} cm³ of water overflows. What is the density of the wood, in g/cm³? (d_water = 1 g/cm³)",
            "Ein Überlaufgefäß ist bis zur Tülle mit Wasser gefüllt. Ein Holzklotz wird hineingelegt; er schwimmt und im Messzylinder stehen {V1} cm³ übergelaufenes Wasser. Danach wird der Klotz mit einem dünnen Stab ganz untergetaucht; dabei laufen weitere {dV} cm³ Wasser über. Wie groß ist die Dichte des Holzes, in g/cm³? (d_Wasser = 1 g/cm³)")),
          steps: X((w) => [
            w("Yüzerken taşan suyun kütlesi bloğun kütlesine eşittir: m = 1 · {V1} = {V1} g. Tamamen batınca toplam taşan hacim bloğun hacmidir: V = {V1} + {dV} = {=V1+dV:0} cm³.", "While floating, the overflowed water has the block's mass: m = 1 · {V1} = {V1} g. Fully submerged, the total overflow is the block's volume: V = {V1} + {dV} = {=V1+dV:0} cm³.", "Beim Schwimmen hat das übergelaufene Wasser die Masse des Klotzes: m = 1 · {V1} = {V1} g. Ganz untergetaucht ist der gesamte Überlauf das Klotzvolumen: V = {V1} + {dV} = {=V1+dV:0} cm³."),
            w("d = m / V = {V1} / {=V1+dV:0} = {dc:2} g/cm³.", "d = m / V = {V1} / {=V1+dV:0} = {dc:2} g/cm³.", "d = m / V = {V1} / {=V1+dV:0} = {dc:2} g/cm³."),
          ]),
        },
        { // k3 yüzen buz: taşan su → buzun hacmi
          vars: { Vs: { values: [45, 54, 72, 90] }, V: "Vs / 0.9" },
          unit: U("cm³"), decimals: 0,
          answer: "V",
          distractors: ["Vs", "0.9 * Vs", "1.1 * Vs", "Vs / 0.8"],
          figure: (v, f) => tasFig(f, { obj: { cx: 80, cy: 38, w: 26 + 0.1 * v.Vs, h: 26 + 0.1 * v.Vs, kind: "buz" }, cyl: { v: v.Vs, var: "Vs" }, not: [[FC(f, "buz", "ice", "Eis") + ": " + f.n(0.9) + " g/cm³", 188, 60]] }),
          text: X((w) => w("Ağzına kadar su dolu bir taşırma kabına bir buz kalıbı bırakılıyor; buz yüzüyor ve taşan su ölçü silindirinde {Vs} cm³ okunuyor. Buzun özkütlesi 0,9 g/cm³ ise buz kalıbının hacmi kaç cm³'tür? (d_su = 1 g/cm³)",
            "An overflow can is filled to the spout with water. An ice block is placed in it; the ice floats and the overflow reads {Vs} cm³ in the measuring cylinder. If the density of ice is 0.9 g/cm³, what is the volume of the ice block, in cm³? (d_water = 1 g/cm³)",
            "Ein Überlaufgefäß ist bis zur Tülle mit Wasser gefüllt. Ein Eisblock wird hineingelegt; er schwimmt und im Messzylinder stehen {Vs} cm³ übergelaufenes Wasser. Wenn Eis die Dichte 0,9 g/cm³ hat, wie groß ist das Volumen des Eisblocks, in cm³? (d_Wasser = 1 g/cm³)")),
          steps: X((w) => [
            w("Yüzen buzun kütlesi taşan suyun kütlesine eşittir: m = 1 · {Vs} = {Vs} g. (Taşan hacim buzun yalnız batan kısmıdır.)", "The floating ice has the mass of the overflowed water: m = 1 · {Vs} = {Vs} g. (The overflow volume is only the submerged part.)", "Das schwimmende Eis hat die Masse des übergelaufenen Wassers: m = 1 · {Vs} = {Vs} g. (Der Überlauf ist nur der eingetauchte Teil.)"),
            w("V = m / d_buz = {Vs} / 0,9 = {V:0} cm³.", "V = m / d_ice = {Vs} / 0.9 = {V:0} cm³.", "V = m / d_Eis = {Vs} / 0,9 = {V:0} cm³."),
          ]),
        },
        { // k4 aynı top iki ayrı taşırma kabında yüzüyor (su ve X sıvısı) → X'in özkütlesi
          vars: { V1: { values: [60, 72, 90, 120] }, d: { values: [0.8, 0.9, 1.2, 1.5] }, V2: "V1 / d" },
          where: [isInt("V2")],
          answer: "d",
          distractors: ["V2 / V1", "V1 / (V1 + V2)", "(V1 + V2) / V1", "2 * V1 / V2"],
          figure: (v, f) => tasFig(f, { cls: "liq3", obj: { cx: 80, cy: 34, w: 34, h: 34, kind: "top" }, cyl: { v: v.V2, var: "V2", cls: "liq3", max: 150, adim: 50, ince: 10 }, not: [[FC(f, "X sıvısı", "liquid X", "Flüssigkeit X"), 188, 40], [FC(f, "suda taşan:", "in water:", "in Wasser:"), 188, 62], [f.$("V1") + " cm³", 188, 80]] }),
          text: X((w) => w("Aynı plastik top, biri su, öteki X sıvısıyla ağzına kadar doldurulmuş iki taşırma kabına ayrı ayrı bırakılıyor ve iki kapta da yüzüyor. Su dolu kaptan {V1} cm³ su, X sıvısı dolu kaptan {V2} cm³ X sıvısı taşıyor. X sıvısının özkütlesi kaç g/cm³'tür? (d_su = 1 g/cm³)",
            "The same plastic ball is placed in turn in two overflow cans filled to the spout, one with water and one with liquid X, and it floats in both. {V1} cm³ of water overflows from the water can and {V2} cm³ of liquid X from the other. What is the density of liquid X, in g/cm³? (d_water = 1 g/cm³)",
            "Derselbe Plastikball wird nacheinander in zwei bis zur Tülle gefüllte Überlaufgefäße gelegt, eines mit Wasser, eines mit Flüssigkeit X, und schwimmt in beiden. Aus dem Wassergefäß laufen {V1} cm³ Wasser über, aus dem anderen {V2} cm³ Flüssigkeit X. Wie groß ist die Dichte von X, in g/cm³? (d_Wasser = 1 g/cm³)")),
          steps: X((w) => [
            w("Top iki sıvıda da yüzdüğü için taşan sıvıların kütlesi topun kütlesine eşittir: 1 · {V1} = d_X · {V2}.", "Since the ball floats in both, each overflow has the ball's mass: 1 · {V1} = d_X · {V2}.", "Da der Ball in beiden schwimmt, hat jeder Überlauf die Masse des Balls: 1 · {V1} = d_X · {V2}."),
            w("d_X = {V1} / {V2} = {d:2} g/cm³.", "d_X = {V1} / {V2} = {d:2} g/cm³.", "d_X = {V1} / {V2} = {d:2} g/cm³."),
          ]),
        },
        { // k5 ipe bağlı taş tamamen batık: taşan sudan ip gerilmesi
          vars: { G: { values: [2, 2.5, 3, 4, 5] }, Vs: { values: [80, 100, 120, 150, 200] } },
          where: ["100 * G / Vs >= 2.2", "100 * G / Vs <= 3", "G - Vs / 100 >= 1"],
          unit: U("N"), decimals: 1,
          answer: "G - Vs / 100",
          distractors: ["G + Vs / 100", "Vs / 100", "G - Vs / 1000", "G * Vs / 100"],
          figure: (v, f) => tasFig(f, { obj: { cx: 80, cy: 70, w: 26 + 0.1 * v.Vs, h: 22 + 0.06 * v.Vs, kind: "tas" }, cyl: { v: v.Vs, var: "Vs", max: 250, adim: 100, ince: 50 }, not: [["G = " + f.$("G") + " N", 188, 60]] }).add(f.askiIpi(80, 4, 70 - (22 + 0.06 * v.Vs) / 2, 18)),
          text: X((w) => w("Havadaki ağırlığı G = {G} N olan bir taş bir ipe bağlanıyor ve ağzına kadar su dolu bir taşırma kabına tamamen daldırılıyor; taş kabın dibine ve kenarlarına değmiyor. Taşan su ölçü silindirinde {Vs} cm³ okunuyor. Taş bu konumda dengedeyken ipteki gerilme kuvveti kaç N'dur? (g = 10 m/s², d_su = 1 g/cm³)",
            "A stone that weighs G = {G} N in air is tied to a string and completely immersed in an overflow can filled to the spout with water; it touches neither the bottom nor the sides. The overflow reads {Vs} cm³ in the measuring cylinder. With the stone at rest in this position, what is the tension in the string, in N? (g = 10 m/s², d_water = 1 g/cm³)",
            "Ein Stein, der in Luft G = {G} N wiegt, wird an einen Faden gebunden und vollständig in ein bis zur Tülle mit Wasser gefülltes Überlaufgefäß getaucht; er berührt weder Boden noch Wände. Im Messzylinder stehen {Vs} cm³ übergelaufenes Wasser. Wie groß ist die Fadenkraft, wenn der Stein in dieser Lage ruht, in N? (g = 10 m/s², d_Wasser = 1 g/cm³)")),
          steps: X((w) => [
            w("Kaldırma kuvveti taşan suyun ağırlığıdır: m = {Vs} g = {=Vs/1000:2} kg ⇒ F_k = {=Vs/100:1} N.", "The buoyant force is the weight of the overflowed water: m = {Vs} g = {=Vs/1000:2} kg ⇒ F_b = {=Vs/100:1} N.", "Der Auftrieb ist das Gewicht des übergelaufenen Wassers: m = {Vs} g = {=Vs/1000:2} kg ⇒ F_A = {=Vs/100:1} N."),
            w("Denge: T + F_k = G ⇒ T = {G} − {=Vs/100:1} = {=G-Vs/100:1} N.", "Equilibrium: T + F_b = G ⇒ T = {G} − {=Vs/100:1} = {=G-Vs/100:1} N.", "Gleichgewicht: T + F_A = G ⇒ T = {G} − {=Vs/100:1} = {=G-Vs/100:1} N."),
          ]),
        },
      ],
    });
  }

  // ---------- C3) ORTA (kap-seviye): seviye değişiminden özkütle, hacim, kütle ya da kap kesiti ----------
  {
    QB.add({
      id: "fiz10-kaldirma-seviye-ters-orta", subject: "fizik", topic: "kaldirma", grade: 10, level: 2,
      aile: AILE_C, unit: U("g/cm³"), decimals: 2,
      scenarios: [
        { // k1 dibe batan taş: Δh ve kütleden taşın özkütlesi
          vars: { A: { values: [100, 150, 200, 250] }, dh: { values: [0.2, 0.4, 0.5, 0.8] }, d: { values: [2.5, 2.7, 3] }, m: "d * A * dh" },
          where: [isInt("m")],
          decimals: 1,
          answer: "d",
          distractors: ["A * dh / m", "m / A", "m / (10 * A * dh)", "m / (A * dh) + 1"],
          figure: (v, f) => sevFig(f, { obj: [{ cx: 130, dib: true, w: 22 + 0.1 * v.A * v.dh, h: 18 + 0.06 * v.A * v.dh, kind: "tas", et: f.$("m") + " g", yan: "ust" }], dhEt: "Δh = " + f.$("dh") + " cm", A: "A = " + f.$("A") + " cm²" }),
          text: X((w) => w("Taban alanı A = {A} cm² olan silindirik bir kapta su var. Kütlesi {m} g olan bir taş suya bırakılınca dibe batıyor ve su seviyesi {dh} cm yükseliyor; su taşmıyor. Taşın özkütlesi kaç g/cm³'tür?",
            "A cylindrical container with base area A = {A} cm² holds water. A stone of mass {m} g is dropped in; it sinks to the bottom and the water level rises by {dh} cm, with no water spilling. What is the density of the stone, in g/cm³?",
            "Ein zylindrisches Gefäß mit der Grundfläche A = {A} cm² enthält Wasser. Ein Stein der Masse {m} g wird hineingelegt; er sinkt auf den Boden und der Wasserspiegel steigt um {dh} cm, ohne dass Wasser überläuft. Wie groß ist die Dichte des Steins, in g/cm³?")),
          steps: X((w) => [
            w("Batan taşın hacmi, yükselen su hacmidir: V = A · Δh = {A} · {dh} = {=A*dh:0} cm³.", "The sunken stone's volume equals the volume by which the water rises: V = A · Δh = {A} · {dh} = {=A*dh:0} cm³.", "Das Volumen des versunkenen Steins ist das Anstiegsvolumen: V = A · Δh = {A} · {dh} = {=A*dh:0} cm³."),
            w("d = m / V = {m} / {=A*dh:0} = {d:1} g/cm³.", "d = m / V = {m} / {=A*dh:0} = {d:1} g/cm³.", "d = m / V = {m} / {=A*dh:0} = {d:1} g/cm³."),
          ]),
        },
        { // k2 bardağa atılan yüzen buz küpü: seviye artışından buzun hacmi
          vars: { A: { values: [40, 50, 60] }, Vb: { values: [20, 25, 30, 40] }, m: "0.9 * Vb", dhmm: "10 * m / A" },
          where: [isDec("dhmm", 1)],
          unit: U("cm³"), decimals: 0,
          answer: "Vb",
          distractors: ["A * dhmm / 10", "0.9 * A * dhmm / 10", "A * dhmm / 90", "A * dhmm / 8"],
          figure: (v, f) => sevFig(f, { obj: [{ cx: 130, w: 30, h: 30, yuz: 0.9, kind: "buz" }], dhEt: "Δh = " + f.$("dhmm") + " mm", A: "A = " + f.$("A") + " cm²", not: [[FC(f, "buz", "ice", "Eis") + ": " + f.n(0.9) + " g/cm³", 4, 12]] }),
          text: X((w) => w("Taban alanı A = {A} cm² olan silindirik bir su bardağına bir buz küpü atılıyor; buz yüzüyor ve su seviyesi {dhmm} mm yükseliyor (su taşmıyor). Buzun özkütlesi 0,9 g/cm³ ise buz küpünün hacmi kaç cm³'tür? (d_su = 1 g/cm³)",
            "An ice cube is dropped into a cylindrical glass of water with base area A = {A} cm²; the ice floats and the water level rises by {dhmm} mm (no water spills). If the density of ice is 0.9 g/cm³, what is the volume of the ice cube, in cm³? (d_water = 1 g/cm³)",
            "Ein Eiswürfel wird in ein zylindrisches Wasserglas mit der Grundfläche A = {A} cm² gegeben; er schwimmt und der Wasserspiegel steigt um {dhmm} mm (es läuft nichts über). Wenn Eis die Dichte 0,9 g/cm³ hat, wie groß ist das Volumen des Eiswürfels, in cm³? (d_Wasser = 1 g/cm³)")),
          steps: X((w) => [
            w("Δh = {dhmm} mm = {=dhmm/10:2} cm. Yer değiştiren su V_su = A · Δh = {=A*dhmm/10:1} cm³; yüzen buzun kütlesi bu suyun kütlesidir: m = {=m:1} g.", "Δh = {dhmm} mm = {=dhmm/10:2} cm. Displaced water V = A · Δh = {=A*dhmm/10:1} cm³; the floating ice has this water's mass: m = {=m:1} g.", "Δh = {dhmm} mm = {=dhmm/10:2} cm. Verdrängtes Wasser V = A · Δh = {=A*dhmm/10:1} cm³; das schwimmende Eis hat dessen Masse: m = {=m:1} g."),
            w("V_buz = m / 0,9 = {=m:1} / 0,9 = {Vb:0} cm³.", "V_ice = m / 0.9 = {=m:1} / 0.9 = {Vb:0} cm³.", "V_Eis = m / 0,9 = {=m:1} / 0,9 = {Vb:0} cm³."),
          ]),
        },
        { // k3 teknedeki taş suya atılınca seviye alçalıyor → taşın kütlesi
          vars: { A: { values: [100, 200, 300, 400] }, m: { values: [60, 90, 120, 150, 180, 240] }, dhmm: "6 * m / A" },
          where: [isDec("dhmm", 1)],
          unit: U("g"), decimals: 0,
          answer: "m",
          distractors: ["A * dhmm / 10", "A * dhmm / 4", "2.5 * A * dhmm / 10", "A * dhmm / 60"],
          figure: (v, f) => sevFig(f, { dhEt: "Δh = " + f.$("dhmm") + " mm ↓", tekne: { w: 82, h: 20, yuz: 0.65, sw: 22, sh: 18, et: "?" }, A: "A = " + f.$("A") + " cm²", not: [[FC(f, "taş", "stone", "Stein") + ": " + f.n(2.5) + " g/cm³", 4, 12]] }),
          text: X((w) => w("Taban alanı A = {A} cm² olan silindirik bir kapta su var ve içinde oyuncak bir tekne yüzüyor. Teknenin içindeki, özkütlesi 2,5 g/cm³ olan bir taş alınıp suya bırakılıyor; taş dibe batıyor, tekne yüzmeye devam ediyor. Bu sırada kaptaki su seviyesi {dhmm} mm alçalıyor. Taşın kütlesi kaç g'dır? (d_su = 1 g/cm³)",
            "A cylindrical container with base area A = {A} cm² holds water with a toy boat floating in it. A stone of density 2.5 g/cm³ is taken out of the boat and dropped into the water; the stone sinks and the boat keeps floating. Meanwhile the water level in the container falls by {dhmm} mm. What is the mass of the stone, in g? (d_water = 1 g/cm³)",
            "Ein zylindrisches Gefäß mit der Grundfläche A = {A} cm² enthält Wasser, auf dem ein Spielzeugboot schwimmt. Ein Stein der Dichte 2,5 g/cm³ wird aus dem Boot genommen und ins Wasser gelegt; er sinkt, das Boot schwimmt weiter. Dabei sinkt der Wasserspiegel um {dhmm} mm. Wie groß ist die Masse des Steins, in g? (d_Wasser = 1 g/cm³)")),
          steps: X((w) => [
            w("Taş teknedeyken kütlesi kadar su yer değiştirir: m cm³. Dipteyken yalnız kendi hacmi kadar: m / 2,5 = 0,4·m cm³. Yer değiştiren su hacmi 0,6·m kadar azalır.", "In the boat the stone displaces its mass in water: m cm³. On the bottom it displaces only its own volume: m / 2.5 = 0.4·m cm³. The displaced volume drops by 0.6·m.", "Im Boot verdrängt der Stein seine Masse an Wasser: m cm³. Am Boden nur sein Volumen: m / 2,5 = 0,4·m cm³. Das verdrängte Volumen nimmt um 0,6·m ab."),
            w("0,6·m = A · Δh = {A} · {=dhmm/10:2} = {=A*dhmm/10:0} cm³ ⇒ m = {=A*dhmm/10:0} / 0,6 = {m} g.", "0.6·m = A · Δh = {A} · {=dhmm/10:2} = {=A*dhmm/10:0} cm³ ⇒ m = {=A*dhmm/10:0} / 0.6 = {m} g.", "0,6·m = A · Δh = {A} · {=dhmm/10:2} = {=A*dhmm/10:0} cm³ ⇒ m = {=A*dhmm/10:0} / 0,6 = {m} g."),
          ]),
        },
        { // k4 ipe bağlı silindir batırılıyor: ip gerilmesindeki azalma ve Δh → kabın taban alanı
          vars: { dF: { values: [0.5, 0.8, 1, 1.2, 1.5, 2] }, dh: { values: [0.4, 0.5, 0.8, 1, 1.25] }, A: "100 * dF / dh" },
          where: [isInt("A"), "A >= 80", "A <= 400"],
          unit: U("cm²"), decimals: 0,
          answer: "A",
          distractors: ["10 * dF / dh", "1000 * dF / dh", "100 * dh / dF", "100 * dF * dh"],
          figure: (v, f) => sevFig(f, { asili: { x: 130, cy: 108, w: 26, h: 32, kind: "silindir" }, dhEt: "Δh = " + f.$("dh") + " cm", A: "A = ?", not: [["ΔT = " + f.$("dF") + " N", 4, 12]] }),
          text: X((w) => w("Silindirik bir kapta su var. Bir ipe bağlı metal silindir, kabın dibine değmeden suya tamamen daldırılıyor; su taşmıyor. Bu sırada ipteki gerilme kuvveti {dF} N azalıyor, su seviyesi ise {dh} cm yükseliyor. Kabın taban alanı kaç cm²'dir? (g = 10 m/s², d_su = 1 g/cm³)",
            "A cylindrical container holds water. A metal cylinder on a string is lowered until it is completely under water without touching the bottom; no water spills. Meanwhile the tension in the string decreases by {dF} N and the water level rises by {dh} cm. What is the base area of the container, in cm²? (g = 10 m/s², d_water = 1 g/cm³)",
            "Ein zylindrisches Gefäß enthält Wasser. Ein Metallzylinder an einem Faden wird vollständig untergetaucht, ohne den Boden zu berühren; es läuft nichts über. Dabei nimmt die Fadenkraft um {dF} N ab, und der Wasserspiegel steigt um {dh} cm. Wie groß ist die Grundfläche des Gefäßes, in cm²? (g = 10 m/s², d_Wasser = 1 g/cm³)")),
          steps: X((w) => [
            w("İpteki azalma kaldırma kuvvetidir: F_k = {dF} N ⇒ yer değiştiren su {=dF/10:2} kg = {=100*dF:0} g, yani V = {=100*dF:0} cm³.", "The drop in tension is the buoyant force: F_b = {dF} N ⇒ displaced water {=dF/10:2} kg = {=100*dF:0} g, so V = {=100*dF:0} cm³.", "Die Abnahme der Fadenkraft ist der Auftrieb: F_A = {dF} N ⇒ verdrängtes Wasser {=dF/10:2} kg = {=100*dF:0} g, also V = {=100*dF:0} cm³."),
            w("V = A · Δh ⇒ A = {=100*dF:0} / {dh} = {A:0} cm².", "V = A · Δh ⇒ A = {=100*dF:0} / {dh} = {A:0} cm².", "V = A · Δh ⇒ A = {=100*dF:0} / {dh} = {A:0} cm²."),
          ]),
        },
        { // k5 akvaryumda bilinmeyen sıvı, yüzen kutu: Δh ve kütleden sıvının özkütlesi
          vars: { A: { values: [100, 200, 250, 400] }, m: { values: [80, 100, 120, 150, 200] }, d: { values: [0.8, 1.2, 1.25] }, dh: "m / (d * A)" },
          where: [isDec("dh")],
          answer: "d",
          distractors: ["A * dh / m", "m / (10 * A * dh)", "2 * m / (A * dh)", "m / (2 * A * dh)"],
          figure: (v, f) => sevFig(f, { kind: "akvaryum", cls: "liq2", obj: [{ cx: 130, w: 34 + 0.08 * v.m, h: 24, yuz: 0.55, kind: "blok", et: f.$("m") + " g", yan: "ust" }], dhEt: "Δh = " + f.$("dh") + " cm", A: "A = " + f.$("A") + " cm²" }),
          text: X((w) => w("Taban alanı A = {A} cm² olan bir akvaryumda özkütlesi bilinmeyen bir sıvı var. Kütlesi {m} g olan kapalı plastik bir kutu sıvıya bırakılıyor; kutu yüzüyor ve sıvı seviyesi {dh} cm yükseliyor (sıvı taşmıyor). Sıvının özkütlesi kaç g/cm³'tür?",
            "An aquarium with base area A = {A} cm² holds a liquid of unknown density. A closed plastic box of mass {m} g is placed in it; the box floats and the liquid level rises by {dh} cm (no liquid spills). What is the density of the liquid, in g/cm³?",
            "Ein Aquarium mit der Grundfläche A = {A} cm² enthält eine Flüssigkeit unbekannter Dichte. Eine verschlossene Plastikdose der Masse {m} g wird hineingelegt; sie schwimmt und der Flüssigkeitsspiegel steigt um {dh} cm (es läuft nichts über). Wie groß ist die Dichte der Flüssigkeit, in g/cm³?")),
          steps: X((w) => [
            w("Kutunun batan hacmi, sıvının yükseldiği hacimdir: V = A · Δh = {A} · {dh} = {=A*dh:0} cm³.", "The box's submerged volume equals the rise volume: V = A · Δh = {A} · {dh} = {=A*dh:0} cm³.", "Das eingetauchte Volumen der Dose ist das Anstiegsvolumen: V = A · Δh = {A} · {dh} = {=A*dh:0} cm³."),
            w("Yüzen kutu: d · V = m ⇒ d = {m} / {=A*dh:0} = {d:2} g/cm³.", "Floating box: d · V = m ⇒ d = {m} / {=A*dh:0} = {d:2} g/cm³.", "Schwimmende Dose: d · V = m ⇒ d = {m} / {=A*dh:0} = {d:2} g/cm³."),
          ]),
        },
      ],
    });
  }

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
