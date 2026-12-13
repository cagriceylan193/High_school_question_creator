// FİZİK · dalga (12. sınıf) — aile42-12 (#90): renk filtreleri ve görünen renk (FİZ.12.3.6), kırınımın belirginliği (FİZ.12.3.1),
//   ortamda Young deneyi (FİZ.12.3.3), iki hoparlörle ses girişimi (FİZ.12.3.2), CD/DVD/Blu-ray izlerinde kırınım (FİZ.12.3.4),
//   elektromanyetik sinyal gecikmesi (GPS, uydu, Ay lazeri, radar, Mars) (FİZ.12.3.7).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile42-12.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  // adım adım çözüm: st([tr, en, de], [tr, en, de], …)
  const st = (...rows) => X((w) => rows.map((r) => w(r[0], r[1], r[2])));
  // k ondalığa tam inen değer (yuvarlama artığı yok)
  const ex = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;
  // x'in kesir kısmı tam sayıya yakın değil (sayım / taban sorularında sınır belirsizliği olmasın)
  const ortada = (x, a) => `${x} - floor(${x}) > ${a} and ${x} - floor(${x}) < ${1 - a}`;
  const SINIF = { celdiriciIsaret: true, subject: "fizik", topic: "dalga", grade: 12 };
  const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
  const olceksiz = (f, x, y, a) => f.text(x, y, FC(f, "(ölçekli değildir)", "(not to scale)", "(nicht maßstäblich)"), { a: a || "end", cls: "mut", size: 10 });

  // ======================================================================================
  // fiz12-dalga-renk-filtre-kolay: renk filtreleri, renkli ışık ve cisimlerin görünen rengi → ulaşan ışığın dalga boyu
  //   Renk kodu = r + 2g + 4b (1 kırmızı, 2 yeşil, 3 sarı, 4 mavi, 5 magenta, 6 cyan, 7 beyaz); filtre/boya ideal.
  //   Cevap: göze/kameraya ulaşan tek ana rengin dalga boyu (kurgunun verdiği kırmızı/yeşil/mavi dalga boylarından).
  // ======================================================================================
  {
    const NM = { tr: ["kırmızı", "yeşil", "sarı", "mavi", "magenta", "cyan", "beyaz"], en: ["red", "green", "yellow", "blue", "magenta", "cyan", "white"],
      de: ["Rot", "Grün", "Gelb", "Blau", "Magenta", "Cyan", "Weiß"] };
    const ad = (k, l) => NM[l].map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");
    const T = (k) => ad(k, "tr"), E = (k) => ad(k, "en"), D = (k) => ad(k, "de");
    const RF = (f, c) => FC(f, NM.tr[c - 1], NM.en[c - 1], NM.de[c - 1]);
    const Rb = (c) => `(${c} % 2)`, Gb = (c) => `(floor(${c} / 2) % 2)`, Bb = (c) => `(floor(${c} / 4) % 2)`;
    const DL = { lR: { values: [620, 630, 640, 650, 660] }, lG: { values: [520, 530, 540, 550] }, lB: { values: [450, 460, 470] } };
    const SON = (bit) => ({ r: bit(Rb), g: bit(Gb), b: bit(Bb), M: "r + 2 * g + 4 * b", lam: "r * lR + g * lG + b * lB" });
    const C17 = { values: [1, 2, 3, 4, 5, 6, 7] }, C16 = { values: [1, 2, 3, 4, 5, 6] };
    const TEK = "r + g + b == 1";
    const DIS = ["lR", "lG", "lB", "(lR + lG) / 2", "(lG + lB) / 2"];
    const TAB = [" Kırmızı, yeşil ve mavi ışığın dalga boylarını sırasıyla {lR} nm, {lG} nm ve {lB} nm alınız; filtreleri ve boyaları ideal kabul ediniz.",
      " Take the wavelengths of red, green and blue light as {lR} nm, {lG} nm and {lB} nm respectively; treat filters and dyes as ideal.",
      " Nimm für rotes, grünes und blaues Licht die Wellenlängen {lR} nm, {lG} nm und {lB} nm an; Filter und Farbstoffe gelten als ideal."];
    const KAR = ["Sarı = kırmızı + yeşil, magenta = kırmızı + mavi, cyan = yeşil + mavi; beyaz üç ana rengin toplamıdır.",
      "Yellow = red + green, magenta = red + blue, cyan = green + blue; white is the sum of the three primary colours.",
      "Gelb = Rot + Grün, Magenta = Rot + Blau, Cyan = Grün + Blau; Weiß ist die Summe der drei Grundfarben."];
    const LAM = [" Dalga boyu {lam} nm'dir.", " Its wavelength is {lam} nm.", " Seine Wellenlänge beträgt {lam} nm."];
    const etK = (f, x, y, bas, c, o) => f.text(x, y, bas + ": " + RF(f, c), Object.assign({ halo: true, size: 12 }, o || {}));
    const lamSor = (f, x, y, o) => f.text(x, y, "λ = ?", Object.assign({ halo: true, cls: "b" }, o || {}));

    QB.add({
      ...SINIF, id: "fiz12-dalga-renk-filtre-kolay", level: 1, aile: "dalga-renk-filtre", outcome: "FİZ.12.3.6",
      unit: "nm", decimals: 0,
      scenarios: [
        { // k1: tiyatro — iki beyaz spot, önlerinde farklı jelatin filtreler; ışıklar kostümde toplanır (toplamalı karışım)
          vars: { ...DL, F1: C16, F2: C16, O: C17,
            Lc: `max(${Rb("F1")}, ${Rb("F2")}) + 2 * max(${Gb("F1")}, ${Gb("F2")}) + 4 * max(${Bb("F1")}, ${Bb("F2")})`,
            ...SON((h) => `max(${h("F1")}, ${h("F2")}) * ${h("O")}`) },
          where: ["F1 < F2", TEK],
          answer: "lam", distractors: DIS,
          figure: (v, f) => {
            const s = f.svg(340, 212), sp = (x) => f.rect(x - 17, 22, 34, 20, "obj", 4) + f.rect(x - 13, 42, 26, 6, "obj", 1);
            s.add(sp(50), sp(290), f.line(50, 50, 160, 124, "dash"), f.line(290, 50, 180, 124, "dash"),
              etK(f, 50, 10, FC(f, "filtre", "filter", "Filter"), v.F1), etK(f, 290, 10, FC(f, "filtre", "filter", "Filter"), v.F2),
              f.kisi(170, 182, 74, 1), etK(f, 170, 198, FC(f, "kostüm", "costume", "Kostüm"), v.O),
              f.kisi(306, 182, 44, -1), f.text(306, 198, FC(f, "seyirci", "audience", "Publikum"), { cls: "mut", size: 11, halo: true }),
              f.arrow(186, 140, 286, 150, "acc", 8), lamSor(f, 240, 130));
            return s;
          },
          text: X((w) => w("Bir tiyatro sahnesinde iki beyaz spot lambasından birinin önüne " + T("F1") + " renkli, diğerinin önüne " + T("F2") + " renkli jelatin filtre takılmıştır. İki spotun ışığı, beyaz ışıkta " + T("O") + " görünen bir kostüm giymiş oyuncunun üzerinde örtüşüyor; salonda başka ışık yoktur." + TAB[0] + " Buna göre kostümden yansıyıp seyirciye ulaşan ışığın dalga boyu kaç nm'dir?",
            "On a theatre stage one of two white spotlights has a " + E("F1") + " gel filter in front of it and the other a " + E("F2") + " one. The light of both spotlights overlaps on an actor wearing a costume that looks " + E("O") + " in white light; there is no other light in the hall." + TAB[1] + " What is the wavelength, in nm, of the light that is reflected from the costume and reaches the audience?",
            "Auf einer Theaterbühne steht vor einem von zwei weißen Scheinwerfern eine Farbfolie der Farbe " + D("F1") + ", vor dem anderen eine der Farbe " + D("F2") + ". Das Licht beider Scheinwerfer überlagert sich auf einem Schauspieler, dessen Kostüm im weißen Licht die Farbe " + D("O") + " hat; sonst ist es im Saal dunkel." + TAB[2] + " Welche Wellenlänge in nm hat das Licht, das vom Kostüm reflektiert wird und das Publikum erreicht?")),
          steps: st([KAR[0] + " Kostüme iki filtreden geçen ışıkların toplamı düşer: " + T("Lc") + " ışık.", KAR[1] + " The costume receives the sum of the two filtered beams: " + E("Lc") + " light.", KAR[2] + " Auf das Kostüm fällt die Summe der beiden gefilterten Lichtbündel: Licht der Farbe " + D("Lc") + "."],
            ["Kostüm (beyaz ışıkta " + T("O") + ") yalnız kendi renk bileşenlerini yansıtır; gelen ışıkla ortak bileşeni yalnız " + T("M") + " ışıktır." + LAM[0], "The costume (" + E("O") + " in white light) reflects only its own colour components; the only one it shares with the incoming light is " + E("M") + " light." + LAM[1], "Das Kostüm (im weißen Licht " + D("O") + ") reflektiert nur seine eigenen Farbanteile; mit dem einfallenden Licht gemeinsam ist nur Licht der Farbe " + D("M") + "." + LAM[2]]),
        },
        { // k2: fotoğraf — beyaz lamba, objektif önünde üst üste iki filtre (çıkarmalı süzme), kamera
          vars: { ...DL, F1: C16, F2: C16, ...SON((h) => `${h("F1")} * ${h("F2")}`) },
          where: ["F1 != F2", TEK],
          answer: "lam", distractors: DIS,
          figure: (v, f) => {
            const s = f.svg(340, 180), yc = 90;
            s.add(f.ampul(34, yc, 13), f.text(34, yc + 26, FC(f, "beyaz ışık", "white light", "weißes Licht"), { cls: "mut", size: 11, halo: true }),
              f.arrow(50, yc, 120, yc, "acc", 8), f.rect(122, yc - 40, 10, 80, "obj", 1), f.arrow(134, yc, 174, yc, "acc", 8), f.rect(176, yc - 40, 10, 80, "obj", 1),
              etK(f, 127, yc - 54, FC(f, "1. filtre", "filter 1", "Filter 1"), v.F1), etK(f, 181, yc + 54, FC(f, "2. filtre", "filter 2", "Filter 2"), v.F2),
              f.arrow(188, yc, 254, yc, "acc", 8), lamSor(f, 222, yc - 14),
              f.rect(266, yc - 18, 56, 36, "obj", 4), f.circle(262, yc, 10, "obj"), f.rect(298, yc - 26, 14, 8, "obj", 2),
              f.text(294, yc + 32, FC(f, "kamera", "camera", "Kamera"), { cls: "mut", size: 11, halo: true }));
            return s;
          },
          text: X((w) => w("Bir fotoğrafçı, beyaz ışık veren bir lambanın karşısına kamerasını yerleştiriyor ve objektifin önüne üst üste iki filtre takıyor: lambaya yakın olan birinci filtre " + T("F1") + ", kameraya yakın olan ikinci filtre " + T("F2") + " renklidir." + TAB[0] + " Buna göre iki filtreden de geçip kameraya ulaşan ışığın dalga boyu kaç nm'dir?",
            "A photographer places a camera facing a lamp that gives white light and puts two filters one behind the other in front of the lens: the first filter, nearer the lamp, is " + E("F1") + ", and the second, nearer the camera, is " + E("F2") + "." + TAB[1] + " What is the wavelength, in nm, of the light that passes through both filters and reaches the camera?",
            "Eine Fotografin stellt ihre Kamera einer Lampe mit weißem Licht gegenüber und setzt zwei Filter hintereinander vor das Objektiv: Der erste Filter (näher an der Lampe) hat die Farbe " + D("F1") + ", der zweite (näher an der Kamera) die Farbe " + D("F2") + "." + TAB[2] + " Welche Wellenlänge in nm hat das Licht, das durch beide Filter geht und die Kamera erreicht?")),
          steps: st([KAR[0] + " Birinci filtre beyaz ışıktan yalnız kendi renk bileşenlerini (" + T("F1") + ") geçirir; ikinci filtre bunlardan da yalnız kendi bileşenlerini geçirir.", KAR[1] + " The first filter lets through only its own colour components of the white light (" + E("F1") + "); the second filter then passes only its own components of these.", KAR[2] + " Der erste Filter lässt vom weißen Licht nur seine eigenen Farbanteile durch (" + D("F1") + "); der zweite lässt davon nur seine eigenen Anteile durch."],
            ["İki filtrenin ortak bileşeni yalnız " + T("M") + " ışıktır; kameraya bu ışık ulaşır." + LAM[0], "The only component common to both filters is " + E("M") + " light; this reaches the camera." + LAM[1], "Gemeinsam ist beiden Filtern nur Licht der Farbe " + D("M") + "; es erreicht die Kamera." + LAM[2]]),
        },
        { // k3: karanlık oda — tek renkli lamba, iki şeritli bayrak; üst şeritten yansıyan ışık
          vars: { ...DL, L: C16, O1: C17, O2: C17, ...SON((h) => `${h("L")} * ${h("O1")}`) },
          where: ["O1 != O2", "O1 != L", TEK],
          answer: "lam", distractors: DIS,
          figure: (v, f) => {
            const s = f.svg(340, 210);
            s.add(f.rect(6, 6, 328, 198, "ghost"), f.ampul(62, 46, 13), f.line(62, 33, 62, 6), etK(f, 62, 76, FC(f, "lamba", "lamp", "Lampe"), v.L),
              f.line(76, 52, 246, 70, "dash"), f.line(250, 40, 250, 190, "ln thick"), f.rect(252, 44, 70, 24, "obj"), f.rect(252, 68, 70, 24, "obj"),
              f.text(287, 56, RF(f, v.O1), { halo: true, size: 12 }), f.text(287, 80, RF(f, v.O2), { halo: true, size: 12 }),
              f.text(287, 32, FC(f, "(beyaz ışıkta)", "(in white light)", "(im weißen Licht)"), { cls: "mut", size: 10, halo: true }),
              f.kisi(140, 192, 52, 1), f.arrow(248, 58, 152, 146, "acc", 8), lamSor(f, 214, 112),
              f.text(140, 202, FC(f, "gözlemci", "observer", "Beobachter"), { cls: "mut", size: 10, halo: true }));
            return s;
          },
          text: X((w) => w("Karanlık bir odadaki tek ışık kaynağı " + T("L") + " ışık veren bir lambadır. Odada, beyaz ışıkta üst şeridi " + T("O1") + ", alt şeridi " + T("O2") + " görünen iki şeritli bir bayrak asılıdır ve bir gözlemci bayrağa bakmaktadır." + TAB[0] + " Buna göre bayrağın üst şeridinden yansıyıp gözlemciye ulaşan ışığın dalga boyu kaç nm'dir?",
            "The only light source in a dark room is a lamp giving " + E("L") + " light. A two-striped flag hangs in the room; in white light its upper stripe looks " + E("O1") + " and its lower stripe " + E("O2") + ", and an observer is looking at the flag." + TAB[1] + " What is the wavelength, in nm, of the light that is reflected from the upper stripe and reaches the observer?",
            "Die einzige Lichtquelle in einem dunklen Raum ist eine Lampe mit Licht der Farbe " + D("L") + ". Im Raum hängt eine Fahne mit zwei Streifen; im weißen Licht hat der obere Streifen die Farbe " + D("O1") + ", der untere die Farbe " + D("O2") + ". Ein Beobachter schaut auf die Fahne." + TAB[2] + " Welche Wellenlänge in nm hat das Licht, das vom oberen Streifen reflektiert wird und den Beobachter erreicht?")),
          steps: st([KAR[0] + " Bayrağa yalnız lambanın " + T("L") + " ışığı düşer.", KAR[1] + " Only the lamp's " + E("L") + " light falls on the flag.", KAR[2] + " Auf die Fahne fällt nur das Licht der Lampe (" + D("L") + ")."],
            ["Üst şerit (beyaz ışıkta " + T("O1") + ") gelen ışıktan yalnız kendi bileşenleriyle ortak olanı yansıtır: " + T("M") + " ışık." + LAM[0], "The upper stripe (" + E("O1") + " in white light) reflects only the part of the incoming light it shares with its own components: " + E("M") + " light." + LAM[1], "Der obere Streifen (im weißen Licht " + D("O1") + ") reflektiert vom einfallenden Licht nur den Anteil, den er selbst enthält: Licht der Farbe " + D("M") + "." + LAM[2]]),
        },
        { // k4: akvaryum — renkli lamba, balık, renkli ön cam (filtre); balıktan yansıyıp camdan geçen ışık
          vars: { ...DL, L: { values: [3, 4, 5, 6, 7] }, O: C17, G: C16, ...SON((h) => `${h("L")} * ${h("O")} * ${h("G")}`) },
          where: ["L != G", TEK],
          answer: "lam", distractors: DIS,
          figure: (v, f) => {
            const s = f.svg(340, 212), x0 = 40, x1 = 250, y0 = 62, y1 = 172;
            s.add(f.rect(x0, y0, x1 - x0, y1 - y0, "liq"), f.line(x0, y0 - 8, x0, y1), f.line(x0, y1, x1, y1), f.line(x1, y0 - 8, x1, y1, "screen"),
              f.rect(90, 40, 110, 12, "lamp", 3), etK(f, 145, 24, FC(f, "lamba", "lamp", "Lampe"), v.L),
              f.poly([[96, 118], [118, 104], [146, 106], [160, 118], [146, 130], [118, 132]], "obj"), f.poly([[96, 118], [80, 106], [80, 130]], "obj"), f.dot(146, 115, 2),
              etK(f, 122, 150, FC(f, "balık", "fish", "Fisch"), v.O),
              etK(f, x1, 190, FC(f, "ön cam", "front glass", "Frontscheibe"), v.G),
              f.kisi(312, 180, 52, -1), f.arrow(164, 116, 296, 138, "acc", 8), lamSor(f, 214, 98));
            return s;
          },
          text: X((w) => w("Bir akvaryum yalnız " + T("L") + " ışık veren bir lambayla aydınlatılıyor; odada başka ışık yoktur. Akvaryumda beyaz ışıkta " + T("O") + " görünen bir balık yüzüyor. Akvaryumun ön camı " + T("G") + " renkli saydam bir camdır ve bir filtre gibi davranır." + TAB[0] + " Buna göre balıktan yansıyıp ön camdan geçerek gözlemciye ulaşan ışığın dalga boyu kaç nm'dir?",
            "An aquarium is lit only by a lamp giving " + E("L") + " light; there is no other light in the room. A fish that looks " + E("O") + " in white light swims in the aquarium. The front pane of the aquarium is " + E("G") + " transparent glass and acts as a filter." + TAB[1] + " What is the wavelength, in nm, of the light that is reflected from the fish, passes through the front pane and reaches the observer?",
            "Ein Aquarium wird nur von einer Lampe mit Licht der Farbe " + D("L") + " beleuchtet; sonst ist es im Raum dunkel. Im Aquarium schwimmt ein Fisch, der im weißen Licht die Farbe " + D("O") + " hat. Die Frontscheibe des Aquariums ist durchsichtiges Glas der Farbe " + D("G") + " und wirkt wie ein Filter." + TAB[2] + " Welche Wellenlänge in nm hat das Licht, das vom Fisch reflektiert wird, durch die Frontscheibe geht und den Beobachter erreicht?")),
          steps: st([KAR[0] + " Balığa " + T("L") + " ışık düşer; balık (beyaz ışıkta " + T("O") + ") bundan yalnız kendi renk bileşenlerini yansıtır.", KAR[1] + " " + E("L") + " light falls on the fish; the fish (" + E("O") + " in white light) reflects only its own colour components of it.", KAR[2] + " Auf den Fisch fällt Licht der Farbe " + D("L") + "; der Fisch (im weißen Licht " + D("O") + ") reflektiert davon nur seine eigenen Farbanteile."],
            ["Yansıyan ışıktan ön cam (" + T("G") + ") yalnız kendi bileşenlerini geçirir; geriye yalnız " + T("M") + " ışık kalır." + LAM[0], "Of the reflected light the front pane (" + E("G") + ") passes only its own components; only " + E("M") + " light is left." + LAM[1], "Vom reflektierten Licht lässt die Frontscheibe (" + D("G") + ") nur ihre eigenen Anteile durch; übrig bleibt nur Licht der Farbe " + D("M") + "." + LAM[2]]),
        },
        { // k5: vitrin — gün ışığı renkli vitrin camından girer, üründen yansır, aynı camdan yeniden geçip yayaya ulaşır
          vars: { ...DL, G: C16, O: C17, ...SON((h) => `${h("G")} * ${h("O")}`) },
          where: ["O != G", TEK],
          answer: "lam", distractors: DIS,
          figure: (v, f) => {
            const s = f.svg(340, 212), xg = 160, yf = 184;
            s.add(f.gezegen(34, 34, 13, "", { yildiz: true }), f.text(58, 16, FC(f, "Güneş", "Sun", "Sonne"), { a: "start", cls: "mut", size: 11 }),
              f.line(xg, 54, 330, 54), f.line(330, 54, 330, yf), f.line(xg, 54, xg, yf, "screen"), f.line(8, yf, 332, yf),
              etK(f, xg, 42, FC(f, "vitrin camı", "shop window", "Schaufensterglas"), v.G, { a: "middle" }),
              f.rect(250, 132, 56, 52, "obj", 2), etK(f, 278, 198, FC(f, "ürün", "product", "Ware"), v.O),
              f.arrow(48, 46, 252, 140, "acc", 8), f.kisi(70, yf, 54, 1), f.arrow(250, 158, 84, 142, "acc", 8), lamSor(f, 118, 162),
              f.text(70, 198, FC(f, "yaya", "passer-by", "Passant"), { cls: "mut", size: 10, halo: true }));
            return s;
          },
          text: X((w) => w("Bir mağazanın vitrin camı " + T("G") + " renkli saydam bir camdır. Vitrine giren tek ışık, bu camdan geçen gün ışığıdır. Vitrindeki ürün beyaz ışıkta " + T("O") + " görünür. Ürünün yansıttığı ışık aynı camdan yeniden geçerek dışarıdaki bir yayaya ulaşıyor." + TAB[0] + " Buna göre yayaya ulaşan ışığın dalga boyu kaç nm'dir?",
            "The display window of a shop is made of " + E("G") + " transparent glass. The only light entering the display is sunlight passing through this glass. The product in the display looks " + E("O") + " in white light. The light reflected by the product passes through the same glass again and reaches a passer-by outside." + TAB[1] + " What is the wavelength, in nm, of the light that reaches the passer-by?",
            "Das Schaufenster eines Geschäfts besteht aus durchsichtigem Glas der Farbe " + D("G") + ". Das einzige Licht im Schaufenster ist Sonnenlicht, das durch dieses Glas fällt. Die ausgestellte Ware hat im weißen Licht die Farbe " + D("O") + ". Das von ihr reflektierte Licht geht wieder durch dasselbe Glas und erreicht einen Passanten draußen." + TAB[2] + " Welche Wellenlänge in nm hat das Licht, das den Passanten erreicht?")),
          steps: st([KAR[0] + " Gün ışığı beyazdır; camdan yalnız camın renk bileşenleri geçer ve ürüne " + T("G") + " ışık düşer.", KAR[1] + " Sunlight is white; only the glass's own colour components pass, so " + E("G") + " light falls on the product.", KAR[2] + " Sonnenlicht ist weiß; durch das Glas gehen nur seine eigenen Farbanteile, auf die Ware fällt also Licht der Farbe " + D("G") + "."],
            ["Ürün (beyaz ışıkta " + T("O") + ") bundan yalnız ortak bileşeni yansıtır: " + T("M") + " ışık. Bu bileşen camın geçirdiği bileşenlerden biri olduğu için camdan yeniden geçer." + LAM[0], "The product (" + E("O") + " in white light) reflects only the common component: " + E("M") + " light. This component is one that the glass passes, so it gets through the glass again." + LAM[1], "Die Ware (im weißen Licht " + D("O") + ") reflektiert davon nur den gemeinsamen Anteil: Licht der Farbe " + D("M") + ". Diesen Anteil lässt das Glas durch, also gelangt er wieder hinaus." + LAM[2]]),
        },
      ],
    });
  }

  // ======================================================================================
  // fiz12-dalga-kirinim-belirginlik-kolay: λ = v/f (ya da v·T, c/f) ile dalga boyu; kırınımın belirginliği λ/a oranıyla ölçülür
  // ======================================================================================
  {
    const OR = ["Kırınım, dalga boyu engel ya da yarık genişliğine göre ne kadar büyükse o kadar belirgindir; bunun ölçüsü λ/a oranıdır.",
      "Diffraction is the more pronounced the larger the wavelength is compared with the width of the gap or obstacle; its measure is the ratio λ/a.",
      "Beugung ist umso deutlicher, je größer die Wellenlänge im Vergleich zur Breite der Öffnung oder des Hindernisses ist; ihr Maß ist das Verhältnis λ/a."];
    QB.add({
      ...SINIF, id: "fiz12-dalga-kirinim-belirginlik-kolay", level: 1, aile: "dalga-kirinim-belirginlik", outcome: "FİZ.12.3.1",
      unit: "", decimals: 2,
      scenarios: [
        { // k1: dalga leğeni — üretecin frekansı ve dalga sürati verilir; öğretmen yarık genişliğini üç değere ayarlar, en belirgin kırınım
          vars: { f: { values: [5, 6, 8, 10, 12] }, v: { values: [18, 20, 24, 30, 36] }, lam: "v / f",
            a1: { values: [1, 1.5, 2, 2.5] }, a2: { values: [3, 3.5, 4] }, a3: { values: [5, 6] }, q: "lam / a1" },
          where: [ex("lam", 2), ex("q", 2), "q >= 0.5", "q <= 2.5"],
          answer: "q", distractors: ["lam / a3", "lam / a2", "a1 / lam", "lam / (2 * a1)"],
          figure: (v, f) => {
            const s = f.svg(340, 200), k = 12, yc = 104;
            s.add(f.rect(14, 18, 316, 172, "liq"), f.rect(14, 18, 316, 172, "ghost"));
            s.add(f.kirinimDuzenek({ x2: 326, yc, xk: 40, kaynak: "uretec", kaynakEt: "f = " + f.$("f") + " Hz", lamPx: k * v.lam, xb: 150, engel: "yarik", ny: 72, aPx: k * v.a1,
              aEt: "a", kirinimArk: 4, ytop: 22 }));
            s.add(f.text(326, 32, "v = " + f.$("v") + " cm/s", { a: "end", halo: true, size: 12 }),
              f.text(326, 176, "a: " + f.$("a1") + " cm, " + f.$("a2") + " cm, " + f.$("a3") + " cm", { a: "end", halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Bir dalga leğeninde düz dalga üreteci {f} Hz frekansla titreşiyor ve su dalgalarının sürati {v} cm/s'dir. Dalgaların önüne tek yarıklı bir engel konuyor. Öğretmen yarık genişliğini sırasıyla a = {a1} cm, {a2} cm ve {a3} cm yapıyor. " + OR[0] + " Kırınımın en belirgin olduğu ayarda λ/a oranı kaçtır?",
            "In a ripple tank a straight-wave generator vibrates at {f} Hz and the speed of the water waves is {v} cm/s. A barrier with a single slit is placed in front of the waves. The teacher sets the slit width to a = {a1} cm, {a2} cm and {a3} cm in turn. " + OR[1] + " What is the ratio λ/a for the setting with the most pronounced diffraction?",
            "In einer Wellenwanne schwingt ein Erreger für gerade Wellen mit {f} Hz; die Wasserwellen haben die Geschwindigkeit {v} cm/s. Vor die Wellen wird ein Hindernis mit einem Spalt gestellt. Die Lehrerin stellt die Spaltbreite nacheinander auf a = {a1} cm, {a2} cm und {a3} cm ein. " + OR[2] + " Wie groß ist λ/a bei der Einstellung mit der deutlichsten Beugung?")),
          steps: st(["λ = v / f = {v} / {f} = {lam} cm.", "λ = v / f = {v} / {f} = {lam} cm.", "λ = v / f = {v} / {f} = {lam} cm."],
            ["λ aynı kaldığından kırınım en dar yarıkta (a = {a1} cm) en belirgindir: λ/a = {lam} / {a1} = {q:2}.", "λ stays the same, so diffraction is most pronounced for the narrowest slit (a = {a1} cm): λ/a = {lam} / {a1} = {q:2}.", "λ bleibt gleich, also ist die Beugung beim schmalsten Spalt (a = {a1} cm) am deutlichsten: λ/a = {lam} / {a1} = {q:2}."]),
        },
        { // k2: liman ağzı — açık deniz dalgalarının periyodu ve sürati; liman ağzından geçen dalga
          vars: { v: { values: [8, 10, 12, 15] }, T: { values: [6, 8, 10, 12] }, lam: "v * T", a: { values: [40, 50, 60, 80, 100, 120, 150, 200] }, q: "lam / a" },
          where: [ex("q", 2), "q >= 0.4", "q <= 3"],
          answer: "q", distractors: ["v / T / a", "a / lam", "lam / (2 * a)", "2 * lam / a"],
          figure: (v, f) => {
            const s = f.svg(340, 200), k = 70 / Math.max(v.lam, v.a), yc = 100, xb = 170, a2 = (k * v.a) / 2;
            s.add(f.rect(10, 14, 320, 176, "liq"));
            for (let x = 22; x < xb - 6; x += k * v.lam) { if (x > xb - 104 && x < xb - 16) s.add(f.line(x, 22, x, yc - 11, "thin"), f.line(x, yc + 11, x, 182, "thin")); else s.add(f.line(x, 22, x, 182, "thin")); }
            s.add(f.rect(xb - 6, 14, 12, yc - a2 - 14, "obj"), f.rect(xb - 6, yc + a2, 12, 190 - yc - a2, "obj"),
              f.dimV(xb - 18, yc - a2, yc + a2, "a = " + f.$("a") + " m", true, true));
            for (let i = 1; i <= 3; i++) { const R = i * k * v.lam; if (xb + R < 326 && R * 0.866 < 84) s.add(f.path(`M ${xb + R * 0.5} ${yc - R * 0.866} A ${R} ${R} 0 0 1 ${xb + R * 0.5} ${yc + R * 0.866}`, "thin")); }
            s.add(f.text(70, 28, FC(f, "açık deniz", "open sea", "offenes Meer"), { halo: true, size: 12 }), f.text(270, 28, FC(f, "liman", "harbour", "Hafen"), { halo: true, size: 12 }),
              f.text(90, 176, "v = " + f.$("v") + " m/s ,  T = " + f.$("T") + " s", { halo: true, size: 12 }), f.arrow(30, 100, 64, 100, "acc", 8));
            return s;
          },
          text: X((w) => w("Açık denizden gelen düz dalgalar {v} m/s süratle ilerliyor ve bir şamandıra her {T} s'de bir tam salınım yapıyor. Dalgalar, iki dalgakıran arasındaki a = {a} m genişliğindeki liman ağzından limana giriyor. " + OR[0] + " Liman ağzındaki kırınım için λ/a oranı kaçtır?",
            "Straight waves from the open sea travel at {v} m/s, and a buoy makes one complete oscillation every {T} s. The waves enter the harbour through the harbour mouth, a gap of width a = {a} m between two breakwaters. " + OR[1] + " What is the ratio λ/a for the diffraction at the harbour mouth?",
            "Gerade Wellen vom offenen Meer laufen mit {v} m/s, und eine Boje führt alle {T} s eine volle Schwingung aus. Die Wellen gelangen durch die Hafeneinfahrt, eine Lücke der Breite a = {a} m zwischen zwei Wellenbrechern, in den Hafen. " + OR[2] + " Wie groß ist λ/a für die Beugung an der Hafeneinfahrt?")),
          steps: st(["Şamandıranın salınım süresi dalganın periyodudur: λ = v · T = {v} · {T} = {lam} m.", "The buoy's oscillation time is the wave period: λ = v · T = {v} · {T} = {lam} m.", "Die Schwingungsdauer der Boje ist die Periode der Welle: λ = v · T = {v} · {T} = {lam} m."],
            ["λ/a = {lam} / {a} = {q:2}.", "λ/a = {lam} / {a} = {q:2}.", "λ/a = {lam} / {a} = {q:2}."]),
        },
        { // k3: kapı aralığı — bas ve tiz ses aynı açık kapıdan geçer; kırınımı belirgin olan sesin λ/a oranı
          vars: { f1: { values: [85, 100, 125, 136, 170, 200] }, f2: { values: [1000, 1700, 2000, 3400] }, a: { values: [0.8, 0.85, 0.9, 1] }, lam: "340 / f1", q: "lam / a" },
          where: [ex("q", 2), "q >= 1", "q <= 5"],
          answer: "q", distractors: ["340 / (f2 * a)", "a / lam", "lam / (2 * a)", "340 / f1 / a / 10"],
          figure: (v, f) => {
            const s = f.svg(340, 200), yc = 96, xb = 150, k = 60, a2 = (k * v.a) / 2;
            s.add(f.kirinimDuzenek({ x2: 326, yc, xk: 54, kaynak: "hoparlor", xb, engel: "kapi", ny: 80, aPx: 2 * a2 }), f.dimV(xb + 12, yc - a2, yc + a2, "a = " + f.$("a") + " m", false, true));
            s.add(f.arrow(62, yc, 120, yc, "acc", 8), f.text(60, 36, "f_1 = " + f.$("f1") + " Hz", { halo: true, size: 12 }), f.text(60, 156, "f_2 = " + f.$("f2") + " Hz", { halo: true, size: 12 }),
              f.text(54, 120, FC(f, "müzik seti", "speaker", "Lautsprecher"), { cls: "mut", size: 11, halo: true }),
              f.kisi(250, 48, 34, -1), f.text(250, 60, FC(f, "öğrenci", "student", "Schüler"), { cls: "mut", size: 10, halo: true }),
              f.text(240, 150, FC(f, "koridor", "corridor", "Flur"), { cls: "mut", size: 11 }), f.text(80, 186, FC(f, "sınıf", "classroom", "Klassenzimmer"), { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Bir sınıftaki müzik setinden aynı anda frekansı f<sub>1</sub> = {f1} Hz olan bir bas ses ile frekansı f<sub>2</sub> = {f2} Hz olan bir tiz ses çıkıyor. Sesler a = {a} m genişliğindeki açık kapıdan koridora geçiyor; koridorda kapının tam karşısında değil, yan duvarın önünde duran bir öğrenci sesleri dinliyor. Sesin havadaki sürati 340 m/s'dir. " + OR[0] + " Kapıda kırınımı daha belirgin olan ses için λ/a oranı kaçtır?",
            "A sound system in a classroom plays a bass note of frequency f<sub>1</sub> = {f1} Hz and a treble note of frequency f<sub>2</sub> = {f2} Hz at the same time. The sounds pass into the corridor through the open door of width a = {a} m; a student standing in the corridor in front of the side wall, not opposite the door, listens to them. The speed of sound in air is 340 m/s. " + OR[1] + " What is the ratio λ/a for the sound whose diffraction at the door is more pronounced?",
            "Aus einer Musikanlage in einem Klassenzimmer kommen gleichzeitig ein tiefer Ton der Frequenz f<sub>1</sub> = {f1} Hz und ein hoher Ton der Frequenz f<sub>2</sub> = {f2} Hz. Die Töne gelangen durch die offene Tür der Breite a = {a} m in den Flur; ein Schüler steht im Flur vor der Seitenwand, nicht gegenüber der Tür, und hört zu. Die Schallgeschwindigkeit in Luft beträgt 340 m/s. " + OR[2] + " Wie groß ist λ/a für den Ton, dessen Beugung an der Tür deutlicher ist?")),
          steps: st(["λ<sub>1</sub> = 340 / {f1} = {=lam:2} m, λ<sub>2</sub> = 340 / {f2} = {=340/f2:3} m; bas sesin dalga boyu daha büyük olduğundan kırınımı daha belirgindir.", "λ<sub>1</sub> = 340 / {f1} = {=lam:2} m, λ<sub>2</sub> = 340 / {f2} = {=340/f2:3} m; the bass note has the longer wavelength, so it diffracts more.", "λ<sub>1</sub> = 340 / {f1} = {=lam:2} m, λ<sub>2</sub> = 340 / {f2} = {=340/f2:3} m; der tiefe Ton hat die größere Wellenlänge, also wird er stärker gebeugt."],
            ["λ<sub>1</sub>/a = {=lam:2} / {a} = {q:2}.", "λ<sub>1</sub>/a = {=lam:2} / {a} = {q:2}.", "λ<sub>1</sub>/a = {=lam:2} / {a} = {q:2}."]),
        },
        { // k4: orta dalga radyo istasyonu ve tepe — dalga tepenin arkasındaki köye kırınarak ulaşır
          vars: { f: { values: [500, 600, 750, 1000, 1200, 1500] }, lam: "300000 / f", a: { values: [150, 200, 250, 300, 400, 500, 600] }, q: "lam / a" },
          where: [ex("q", 2), "q >= 0.4", "q <= 3"],
          answer: "q", distractors: ["a / lam", "lam / (2 * a)", "2 * lam / a", "300 / f"],
          figure: (v, f) => {
            const s = f.svg(340, 214), yg = 168, k = 150 / v.a, hx = 175, hw = (k * v.a) / 2;
            s.add(f.line(8, yg, 332, yg));
            s.add(f.line(36, yg, 46, 60), f.line(56, yg, 46, 60), f.line(40, 130, 52, 130, "thin"), f.line(43, 100, 49, 100, "thin"), f.circle(46, 56, 4, "obj"));
            for (const R of [12, 22]) s.add(f.path(`M ${46 + R * 0.7} ${56 - R * 0.7} A ${R} ${R} 0 0 1 ${46 + R * 0.7} ${56 + R * 0.7}`, "thin"));
            s.add(f.path(`M ${hx - hw} ${yg} Q ${hx} ${yg - 150} ${hx + hw} ${yg}`, "obj"), f.dimH(hx - hw, hx + hw, yg + 16, "a = " + f.$("a") + " m", true));
            s.add(f.rect(hx + hw + 22, yg - 16, 22, 16, "obj"), f.poly([[hx + hw + 19, yg - 16], [hx + hw + 33, yg - 28], [hx + hw + 47, yg - 16]], "obj"),
              f.path(`M 70 70 Q ${hx} ${yg - 110} ${hx + hw + 30} ${yg - 36}`, "dash"), f.arrow(hx + hw + 24, yg - 44, hx + hw + 32, yg - 34, "ln", 6),
              f.text(46, 186, "f = " + f.$("f") + " kHz", { halo: true, size: 12 }), f.text(hx + hw + 33, yg + 14, FC(f, "köy", "village", "Dorf"), { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Orta dalga bandında yayın yapan bir radyo istasyonunun frekansı {f} kHz'dir. İstasyon ile bir köy arasında, yayın doğrultusundaki genişliği a = {a} m olan bir tepe bulunuyor; radyo dalgaları köye tepenin üzerinden kırınarak ulaşıyor. Elektromanyetik dalgaların sürati 3·10⁸ m/s'dir. " + OR[0] + " Tepedeki kırınım için λ/a oranı kaçtır?",
            "A radio station broadcasting on the medium-wave band has a frequency of {f} kHz. Between the station and a village there is a hill whose width along the direction of the broadcast is a = {a} m; the radio waves reach the village by diffracting over the hill. The speed of electromagnetic waves is 3·10⁸ m/s. " + OR[1] + " What is the ratio λ/a for the diffraction at the hill?",
            "Ein Mittelwellensender hat die Frequenz {f} kHz. Zwischen dem Sender und einem Dorf liegt ein Hügel, dessen Breite in Ausbreitungsrichtung a = {a} m beträgt; die Radiowellen erreichen das Dorf, indem sie über den Hügel gebeugt werden. Elektromagnetische Wellen breiten sich mit 3·10⁸ m/s aus. " + OR[2] + " Wie groß ist λ/a für die Beugung am Hügel?")),
          steps: st(["λ = c / f = 3·10⁸ / ({f}·10³) = {lam} m.", "λ = c / f = 3·10⁸ / ({f}·10³) = {lam} m.", "λ = c / f = 3·10⁸ / ({f}·10³) = {lam} m."],
            ["λ/a = {lam} / {a} = {q:2}; dalga boyu tepenin genişliğiyle aynı mertebede olduğundan kırınım belirgindir.", "λ/a = {lam} / {a} = {q:2}; the wavelength is of the same order as the width of the hill, so diffraction is pronounced.", "λ/a = {lam} / {a} = {q:2}; die Wellenlänge liegt in derselben Größenordnung wie die Hügelbreite, daher ist die Beugung deutlich."]),
        },
        { // k5: ışık ve ince yarık — frekansı verilen lazer ışığı mikrometre mertebesinde bir yarıktan geçer
          vars: { f: { values: [4, 4.8, 5, 6, 7.5] }, lam: "3000 / f", a: { values: [0.5, 0.8, 1, 1.2, 1.5, 2, 2.5] }, q: "lam / (1000 * a)" },
          where: [ex("q", 2), "q >= 0.2", "q <= 1.5"],
          answer: "q", distractors: ["1000 * a / lam", "lam / (100 * a)", "lam / (2000 * a)", "2 * lam / (1000 * a)"],
          figure: (v, f) => {
            const s = f.svg(340, 190), yc = 92;
            s.add(f.kirinimDuzenek({ x2: 326, yc, xk: 40, kaynak: "lazer", kaynakEt: "f = " + f.$("f") + "·10¹⁴ Hz", xb: 176, engel: "yarik", ny: 70, aPx: 6 + 8 * v.a,
              aEt: "a = " + f.$("a") + " µm", perde: 300, perdeEt: FC(f, "perde", "screen", "Schirm") }));
            const pts = []; const w = 30 * v.q;
            for (let y = 26; y <= 158; y++) { const u = (y - yc) / w, I = Math.abs(u) < 1e-6 ? 1 : Math.pow(Math.sin(Math.PI * u) / (Math.PI * u), 2); pts.push([296 - 26 * I, y]); }
            s.add(f.polyline(pts, "plot"), f.dashed(182, yc, 268, yc));
            return s;
          },
          text: X((w) => w("Frekansı {f}·10¹⁴ Hz olan tek renkli lazer ışığı, genişliği a = {a} µm olan ince bir yarıktan geçerek perdeye düşüyor. Işığın havadaki sürati 3·10⁸ m/s'dir. " + OR[0] + " Bu yarıktaki kırınım için λ/a oranı kaçtır? (1 µm = 1000 nm)",
            "Monochromatic laser light of frequency {f}·10¹⁴ Hz passes through a narrow slit of width a = {a} µm and falls on a screen. The speed of light in air is 3·10⁸ m/s. " + OR[1] + " What is the ratio λ/a for the diffraction at this slit? (1 µm = 1000 nm)",
            "Einfarbiges Laserlicht der Frequenz {f}·10¹⁴ Hz geht durch einen schmalen Spalt der Breite a = {a} µm und fällt auf einen Schirm. Die Lichtgeschwindigkeit in Luft beträgt 3·10⁸ m/s. " + OR[2] + " Wie groß ist λ/a für die Beugung an diesem Spalt? (1 µm = 1000 nm)")),
          steps: st(["λ = c / f = 3·10⁸ / ({f}·10¹⁴) m = {lam}·10⁻⁹ m = {lam} nm.", "λ = c / f = 3·10⁸ / ({f}·10¹⁴) m = {lam}·10⁻⁹ m = {lam} nm.", "λ = c / f = 3·10⁸ / ({f}·10¹⁴) m = {lam}·10⁻⁹ m = {lam} nm."],
            ["a = {a} µm = {=1000*a} nm → λ/a = {lam} / {=1000*a} = {q:2}.", "a = {a} µm = {=1000*a} nm → λ/a = {lam} / {=1000*a} = {q:2}.", "a = {a} µm = {=1000*a} nm → λ/a = {lam} / {=1000*a} = {q:2}."]),
        },
      ],
    });
  }

  // ======================================================================================
  // fiz12-dalga-young-ortam-zor: (a) ortamda dalga boyu λ' = λ/n (frekans değişmez), (b) yeni saçak konumu / aralığı / sayısı / kayması
  // ======================================================================================
  {
    const YC = 100, XB = 116;
    // Young düzeneği (yandan): lazer, çift yarık S₁ S₂, perde, cos² deseni; isteğe bağlı sıvı tankı, S₁ önünde sıvı tabakası
    // o: {xs (perde x), per (saçak aralığı px), tank (sıvı sınıfı), tankEt, lamEt, dEt, LEt, perdeEt, film (true: S₁ önünde tabaka), kayma (desen kayması px)}
    const young = (f, o) => {
      const s = f.svg(340, 226), xs = o.xs, g = 12, y1 = 30, y2 = 172;
      if (o.tank) s.add(f.rect(XB - 30, 26, xs - XB + 46, 150, o.tank), f.rect(XB - 30, 26, xs - XB + 46, 150, "ghost"));
      s.add(f.rect(10, YC - 9, 44, 18, "obj", 4), f.rect(54, YC - 4, 5, 8, "obj", 1), f.arrow(60, YC, XB - 5, YC, "acc", 8));
      s.add(f.line(XB, y1, XB, YC - g - 3, "ln thick"), f.line(XB, YC - g + 3, XB, YC + g - 3, "ln thick"), f.line(XB, YC + g + 3, XB, y2, "ln thick"));
      s.add(f.text(XB + 12, YC - g, "S_1", { a: "start", size: 11, halo: true }), f.text(XB + 12, YC + g, "S_2", { a: "start", size: 11, halo: true }));
      if (o.film) s.add(f.rect(XB - 9, YC - g - 6, 6, 12, "liq3"), f.rect(XB - 9, YC - g - 6, 6, 12, "ghost"));
      s.add(f.line(xs, y1, xs, y2, "screen"));
      const c0 = YC - (o.kayma || 0), pts = [];
      for (let y = y1 + 2; y <= y2 - 2; y++) { const c = Math.cos((Math.PI * (y - c0)) / o.per); pts.push([xs - 4 - 22 * c * c, y]); }
      s.add(f.polyline(pts, "plot"), f.dashed(XB, YC, xs - 28, YC), f.text(xs + 9, c0, "O", { a: "start", size: 12, halo: true }));
      if (o.dEt) s.add(f.text(XB - 6, 18, o.dEt, { a: "end", halo: true, size: 12 }));
      if (o.lamEt) s.add(f.text(34, YC - 22, o.lamEt, { halo: true, size: 12 }));
      if (o.LEt) s.add(f.dimH(XB, xs, 196, o.LEt));
      if (o.perdeEt) s.add(f.text(xs + 6, 170, o.perdeEt, { a: "start", cls: "mut", size: 11, halo: true }));
      if (o.tankEt) s.add(f.text(XB + 8, 40, o.tankEt, { a: "start", halo: true, size: 11 }));
      return s;
    };
    const DX = (L, lam, d) => `${L} * ${lam} / (${d} * 1000)`; // mm (L m, λ nm, d mm)
    QB.add({
      ...SINIF, id: "fiz12-dalga-young-ortam-zor", level: 3, aile: "dalga-young-ortam", outcome: "FİZ.12.3.3",
      unit: "mm", decimals: 2,
      scenarios: [
        { // k1: havada kurulan düzenek suya (n = 4/3) daldırılır → m. aydınlık saçağın O'ya uzaklığı
          vars: { lam: { values: [480, 540, 600, 660, 720] }, d: { values: [0.2, 0.3, 0.4, 0.5] }, L: { values: [1, 1.2, 1.5, 2] }, m: { values: [2, 3, 4] },
            lw: "0.75 * lam", y: `m * ${DX("L", "lw", "d")}` },
          where: [ex("y", 2), ex("lw", 0), "y <= 20"],
          answer: "y", distractors: [`m * ${DX("L", "lam", "d")}`, `m * ${DX("L", "lam", "d")} * 4 / 3`, `(m - 0.5) * ${DX("L", "lw", "d")}`, `${DX("L", "lw", "d")}`],
          figure: (v, f) => young(f, { xs: 210 + 40 * v.L, per: 9 + 2 * v.d * 10, tank: "liq", tankEt: FC(f, "su, n = 4/3", "water, n = 4/3", "Wasser, n = 4/3"),
            lamEt: "λ = " + f.$("lam") + " nm", dEt: "d = " + f.$("d") + " mm", LEt: "L = " + f.$("L") + " m", perdeEt: FC(f, "perde", "screen", "Schirm") }),
          text: X((w) => w("Havada kurulan bir Young düzeneğinde yarıklar arası uzaklık d = {d} mm, yarıklar ile perde arası uzaklık L = {L} m'dir; havadaki dalga boyu {lam} nm olan tek renkli lazer ışığı kullanılıyor. Düzenek, hiçbir uzaklık değiştirilmeden kırıcılık indisi 4/3 olan suyla dolu büyük bir cam tankın içine yerleştiriliyor; lazer ışığı suya dik giriyor. Su içindeyken {m}. aydınlık saçağın ortası, merkezî aydınlık saçağın ortası O'dan kaç mm uzakta olur?",
            "In a Young set-up built in air the slit separation is d = {d} mm and the slit–screen distance is L = {L} m; monochromatic laser light of wavelength {lam} nm in air is used. Without changing any distance, the set-up is placed in a large glass tank filled with water of refractive index 4/3; the laser light enters the water perpendicularly. With the set-up in water, how far from O, the middle of the central bright fringe, is the middle of bright fringe no. {m}, in mm?",
            "In einer in Luft aufgebauten Young-Anordnung beträgt der Spaltabstand d = {d} mm und der Abstand zwischen Spalten und Schirm L = {L} m; verwendet wird einfarbiges Laserlicht der Wellenlänge {lam} nm in Luft. Ohne einen Abstand zu ändern, wird die Anordnung in einen großen, mit Wasser der Brechzahl 4/3 gefüllten Glastank gestellt; das Laserlicht tritt senkrecht ins Wasser ein. Wie weit ist im Wasser die Mitte des {m}. hellen Streifens von O, der Mitte des zentralen hellen Streifens, entfernt (in mm)?")),
          steps: st(["Frekansı kaynak belirler, ortam değişince değişmez; suda sürat c/n olduğundan λ<sub>su</sub> = λ / n = {lam} · 3/4 = {lw} nm.", "The source fixes the frequency, which does not change in a new medium; in water the speed is c/n, so λ<sub>water</sub> = λ / n = {lam} · 3/4 = {lw} nm.", "Die Frequenz legt die Quelle fest, sie ändert sich im neuen Medium nicht; im Wasser ist die Geschwindigkeit c/n, also λ<sub>Wasser</sub> = λ / n = {lam} · 3/4 = {lw} nm."],
            ["Su içinde n. aydınlık saçak: y = n·L·λ<sub>su</sub> / d = {m} · {L} · {lw}·10⁻⁹ / ({d}·10⁻³) m = {y:2} mm.", "Bright fringe no. n in water: y = n·L·λ<sub>water</sub> / d = {m} · {L} · {lw}·10⁻⁹ / ({d}·10⁻³) m = {y:2} mm.", "Heller Streifen Nr. n im Wasser: y = n·L·λ<sub>Wasser</sub> / d = {m} · {L} · {lw}·10⁻⁹ / ({d}·10⁻³) m = {y:2} mm."]),
        },
        { // k2: yarıklar ve perde yağ dolu kapta → perdenin O'dan h genişliğindeki bölümünde kaç aydınlık saçak (sayım)
          unit: "", decimals: 0,
          vars: { lam: { values: [450, 500, 600, 630] }, n: { values: [1.4, 1.5, 1.6] }, d: { values: [0.2, 0.25, 0.3, 0.4] }, L: { values: [0.8, 1, 1.2, 1.5] }, h: { values: [6, 8, 10, 12, 15] },
            lo: "lam / n", dx: `${DX("L", "lo", "d")}`, q: "h / dx", N: "floor(q)" },
          where: [ortada("q", 0.1), "N >= 2", "N <= 14", ortada("q / n", 0.05)],
          answer: "N", distractors: ["floor(q / n)", "2 * N + 1", "N + 1", "N - 1"],
          figure: (v, f) => {
            const s = young(f, { xs: 220 + 30 * v.L, per: 6 + 0.9 * v.dx * 4, tank: "liq2", tankEt: FC(f, "yağ, n = ", "oil, n = ", "Öl, n = ") + f.$("n"),
              lamEt: "λ = " + f.$("lam") + " nm", dEt: "d = " + f.$("d") + " mm", LEt: "L = " + f.$("L") + " m", perdeEt: FC(f, "perde", "screen", "Schirm") });
            const xs = 220 + 30 * v.L;
            s.add(f.dimV(xs + 30, 34, YC, ""), f.text(336, 22, "h = " + f.$("h") + " mm", { a: "end", halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Bir Young düzeneğinde çift yarık ve perde, kırıcılık indisi {n} olan saydam bir yağla dolu bir kabın içine sabitlenmiştir. Kabın dışındaki lazerden çıkan, havadaki dalga boyu {lam} nm olan ışık yağa dik girerek yarıkları arasındaki uzaklık d = {d} mm olan çift yarığa ulaşıyor; perde yarıklardan L = {L} m uzaktadır. Perdenin, merkezî aydınlık saçağın ortası O'nun bir yanında kalan bölümünün genişliği h = {h} mm'dir. Perdenin bu bölümünde (O'daki merkezî saçak hariç) kaç aydınlık saçağın ortası bulunur?",
            "In a Young set-up the double slit and the screen are fixed inside a container filled with a transparent oil of refractive index {n}. Light of wavelength {lam} nm in air from a laser outside the container enters the oil perpendicularly and reaches the double slit, whose slits are d = {d} mm apart; the screen is L = {L} m from the slits. The part of the screen on one side of O, the middle of the central bright fringe, is h = {h} mm wide. How many bright-fringe middles lie on this part of the screen (not counting the central fringe at O)?",
            "In einer Young-Anordnung sind Doppelspalt und Schirm in einem Behälter befestigt, der mit einem durchsichtigen Öl der Brechzahl {n} gefüllt ist. Licht der Wellenlänge {lam} nm (in Luft) aus einem Laser außerhalb des Behälters tritt senkrecht ins Öl und erreicht den Doppelspalt mit dem Spaltabstand d = {d} mm; der Schirm ist L = {L} m von den Spalten entfernt. Der Teil des Schirms auf einer Seite von O, der Mitte des zentralen hellen Streifens, ist h = {h} mm breit. Wie viele Mitten heller Streifen liegen auf diesem Teil des Schirms (ohne den zentralen Streifen bei O)?")),
          steps: st(["Yağda frekans aynı, sürat c/n: λ<sub>yağ</sub> = λ / n = {lam} / {n} = {=lo:1} nm.", "In the oil the frequency is the same and the speed is c/n: λ<sub>oil</sub> = λ / n = {lam} / {n} = {=lo:1} nm.", "Im Öl bleibt die Frequenz gleich, die Geschwindigkeit ist c/n: λ<sub>Öl</sub> = λ / n = {lam} / {n} = {=lo:1} nm."],
            ["Δx = L·λ<sub>yağ</sub> / d = {=dx:3} mm; h / Δx = {h} / {=dx:3} ≈ {=q:2} → O'nun bir yanında {N} aydınlık saçak vardır.", "Δx = L·λ<sub>oil</sub> / d = {=dx:3} mm; h / Δx = {h} / {=dx:3} ≈ {=q:2} → there are {N} bright fringes on one side of O.", "Δx = L·λ<sub>Öl</sub> / d = {=dx:3} mm; h / Δx = {h} / {=dx:3} ≈ {=q:2} → auf einer Seite von O liegen {N} helle Streifen."]),
        },
        { // k3: havada ölçülen saçak aralığı; düzenek suya konup yarık aralığı azaltılır ve ışık değiştirilir (L bilinmiyor, oranla)
          vars: { l1: { values: [450, 480, 500, 520] }, d1: { values: [0.4, 0.5, 0.6] }, x1: { values: [1.2, 1.5, 1.8, 2, 2.4] }, d2: { values: [0.2, 0.25, 0.3] }, l2: { values: [600, 640, 660, 700] },
            lw: "0.75 * l2", x2: "x1 * (lw / l1) * (d1 / d2)" },
          where: [ex("x2", 2), "x2 <= 8", "d2 < d1"],
          answer: "x2", distractors: ["x1 * (l2 / l1) * (d1 / d2)", "x1 * (l2 / l1) * (d1 / d2) * 4 / 3", "x1 * (lw / l1) * (d2 / d1)", "x1 * (lw / l1)"],
          figure: (v, f) => {
            const s = young(f, { xs: 268, per: 8 + 3 * v.x1, tank: "liq", tankEt: FC(f, "su, n = 4/3", "water, n = 4/3", "Wasser, n = 4/3"),
              lamEt: "λ_2 = " + f.$("l2") + " nm", dEt: "d_2 = " + f.$("d2") + " mm", perdeEt: FC(f, "perde", "screen", "Schirm") });
            s.add(f.text(330, 204, FC(f, "önce (havada): ", "before (in air): ", "vorher (Luft): ") + "λ_1 = " + f.$("l1") + " nm, d_1 = " + f.$("d1") + " mm, Δx_1 = " + f.$("x1") + " mm", { a: "end", cls: "mut", size: 10, halo: true }));
            return s;
          },
          text: X((w) => w("Havada yapılan bir Young deneyinde dalga boyu λ<sub>1</sub> = {l1} nm olan ışık ve yarıklar arası uzaklığı d<sub>1</sub> = {d1} mm olan çift yarık kullanılıyor; perdede saçak aralığı Δx<sub>1</sub> = {x1} mm ölçülüyor. Sonra düzenek, perde uzaklığı değiştirilmeden kırıcılık indisi 4/3 olan suyla dolu bir tanka konuyor, çift yarık yerine yarıklar arası uzaklığı d<sub>2</sub> = {d2} mm olan bir çift yarık takılıyor ve ışık kaynağı havadaki dalga boyu λ<sub>2</sub> = {l2} nm olan bir lazerle değiştiriliyor. Yeni durumda saçak aralığı kaç mm olur?",
            "In a Young experiment in air, light of wavelength λ<sub>1</sub> = {l1} nm and a double slit with slit separation d<sub>1</sub> = {d1} mm are used; the fringe spacing on the screen is measured as Δx<sub>1</sub> = {x1} mm. Then, without changing the screen distance, the set-up is put into a tank filled with water of refractive index 4/3, the double slit is replaced by one with slit separation d<sub>2</sub> = {d2} mm, and the light source is replaced by a laser of wavelength λ<sub>2</sub> = {l2} nm in air. What is the fringe spacing in the new situation, in mm?",
            "Bei einem Young-Versuch in Luft werden Licht der Wellenlänge λ<sub>1</sub> = {l1} nm und ein Doppelspalt mit dem Spaltabstand d<sub>1</sub> = {d1} mm verwendet; am Schirm wird der Streifenabstand Δx<sub>1</sub> = {x1} mm gemessen. Danach wird die Anordnung ohne Änderung des Schirmabstands in einen mit Wasser der Brechzahl 4/3 gefüllten Tank gestellt, der Doppelspalt durch einen mit dem Spaltabstand d<sub>2</sub> = {d2} mm ersetzt und als Lichtquelle ein Laser der Wellenlänge λ<sub>2</sub> = {l2} nm (in Luft) verwendet. Wie groß ist der Streifenabstand in der neuen Situation in mm?")),
          steps: st(["Suda ikinci ışığın dalga boyu λ<sub>2</sub>' = λ<sub>2</sub> / n = {l2} · 3/4 = {lw} nm (frekans değişmez).", "In water the second light has wavelength λ<sub>2</sub>' = λ<sub>2</sub> / n = {l2} · 3/4 = {lw} nm (the frequency does not change).", "Im Wasser hat das zweite Licht die Wellenlänge λ<sub>2</sub>' = λ<sub>2</sub> / n = {l2} · 3/4 = {lw} nm (die Frequenz ändert sich nicht)."],
            ["L aynı olduğundan Δx ∝ λ/d: Δx<sub>2</sub> = Δx<sub>1</sub> · (λ<sub>2</sub>'/λ<sub>1</sub>) · (d<sub>1</sub>/d<sub>2</sub>) = {x1} · ({lw}/{l1}) · ({d1}/{d2}) = {x2:2} mm.", "L is unchanged, so Δx ∝ λ/d: Δx<sub>2</sub> = Δx<sub>1</sub> · (λ<sub>2</sub>'/λ<sub>1</sub>) · (d<sub>1</sub>/d<sub>2</sub>) = {x1} · ({lw}/{l1}) · ({d1}/{d2}) = {x2:2} mm.", "L bleibt gleich, also Δx ∝ λ/d: Δx<sub>2</sub> = Δx<sub>1</sub> · (λ<sub>2</sub>'/λ<sub>1</sub>) · (d<sub>1</sub>/d<sub>2</sub>) = {x1} · ({lw}/{l1}) · ({d1}/{d2}) = {x2:2} mm."]),
        },
        { // k4: düzenek sıvıya daldırılır; saçak aralığının havadakiyle aynı kalması için perde ne kadar uzağa taşınmalı (ters)
          unit: "m", decimals: 2,
          vars: { n: { values: [1.2, 1.25, 1.4, 1.5, 1.6] }, L: { values: [0.8, 1, 1.2, 1.5, 2] }, lam: { values: [450, 550, 650] }, d: { values: [0.3, 0.4, 0.5] }, L2: "n * L" },
          where: [ex("L2", 2)],
          answer: "L2", distractors: ["L / n", "n * n * L", "L + (n - 1)", "(n - 1) * L"],
          figure: (v, f) => {
            const xs = 170 + 50 * v.L, s = young(f, { xs, per: 12, tank: "liq3", tankEt: "n = " + f.$("n"), lamEt: "λ = " + f.$("lam") + " nm", dEt: "d = " + f.$("d") + " mm",
              LEt: "L = " + f.$("L") + " m", perdeEt: FC(f, "perde", "screen", "Schirm") });
            s.add(f.arrow(xs + 6, 46, xs + 40, 46, "ln", 7), f.text(xs + 26, 34, "L' = ?", { cls: "b", halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Havada kurulan bir Young düzeneğinde dalga boyu {lam} nm olan ışık, yarıklar arası uzaklığı d = {d} mm olan bir çift yarıktan geçerek L = {L} m uzaktaki perdeye düşüyor. Düzenek, kırıcılık indisi {n} olan saydam bir sıvıyla dolu uzun bir tankın içine yerleştiriliyor; ışık sıvıya dik giriyor ve d değişmiyor. Perdedeki saçak aralığının havadakiyle aynı olması için perde yarıklardan kaç m uzağa taşınmalıdır?",
            "In a Young set-up built in air, light of wavelength {lam} nm passes through a double slit with slit separation d = {d} mm and falls on a screen L = {L} m away. The set-up is placed in a long tank filled with a transparent liquid of refractive index {n}; the light enters the liquid perpendicularly and d does not change. To what distance from the slits, in m, must the screen be moved for the fringe spacing to be the same as in air?",
            "In einer in Luft aufgebauten Young-Anordnung geht Licht der Wellenlänge {lam} nm durch einen Doppelspalt mit dem Spaltabstand d = {d} mm und fällt auf einen Schirm im Abstand L = {L} m. Die Anordnung wird in einen langen Tank mit einer durchsichtigen Flüssigkeit der Brechzahl {n} gestellt; das Licht tritt senkrecht in die Flüssigkeit ein, d ändert sich nicht. In welchen Abstand von den Spalten (in m) muss der Schirm gebracht werden, damit der Streifenabstand wieder so groß ist wie in Luft?")),
          steps: st(["Sıvıda λ' = λ / n = {lam} / {n} = {=lam/n:1} nm; perde yerinde kalsaydı saçak aralığı n kat küçülürdü: Δx' = Δx / {n}.", "In the liquid λ' = λ / n = {lam} / {n} = {=lam/n:1} nm; if the screen stayed put, the fringe spacing would shrink by the factor n: Δx' = Δx / {n}.", "In der Flüssigkeit ist λ' = λ / n = {lam} / {n} = {=lam/n:1} nm; bliebe der Schirm stehen, würde der Streifenabstand um den Faktor n kleiner: Δx' = Δx / {n}."],
            ["L'·λ'/d = L·λ/d olmalı → L' = L · λ/λ' = n · L = {n} · {L} = {L2:2} m.", "We need L'·λ'/d = L·λ/d → L' = L · λ/λ' = n · L = {n} · {L} = {L2:2} m.", "Es muss L'·λ'/d = L·λ/d gelten → L' = L · λ/λ' = n · L = {n} · {L} = {L2:2} m."]),
        },
        { // k5: S₁ önüne ince sıvı tabakası → merkezî aydınlık saçak kaç saçak aralığı kayar
          unit: "", decimals: 0,
          vars: { N: { values: [3, 4, 5, 6, 7, 8] }, lam: { values: [480, 500, 600, 640] }, n: { values: [1.4, 1.5, 1.6] }, t: "N * lam / (n - 1) / 1000" },
          where: [ex("t", 1), "t <= 13"],
          answer: "N", distractors: ["t * 1000 / lam", "t * 1000 * n / lam", "N + 1", "2 * N"],
          figure: (v, f) => {
            const s = young(f, { xs: 280, per: 14, kayma: 26, lamEt: "λ = " + f.$("lam") + " nm", perdeEt: FC(f, "perde", "screen", "Schirm") });
            s.add(f.line(XB - 6, YC - 18, 74, 40, "thin"), f.text(74, 30, "t = " + f.$("t") + " µm, n = " + f.$("n"), { halo: true, size: 12 }),
              f.text(280, 204, FC(f, "desen kayıyor", "pattern shifts", "Muster verschiebt sich"), { a: "middle", cls: "mut", size: 11, halo: true }), f.arrow(318, 96, 318, 70, "ln", 7));
            return s;
          },
          text: X((w) => w("Havada kurulmuş bir Young düzeneğinde havadaki dalga boyu {lam} nm olan lazer ışığı kullanılıyor. S<sub>1</sub> yarığının önüne, kırıcılık indisi {n} olan bir sıvıdan t = {t} µm kalınlığında ince bir tabaka yerleştiriliyor; sıvı, etkisi önemsiz iki çok ince saydam zar arasında tutuluyor ve ışık tabakaya dik giriyor. Bu durumda perdedeki girişim deseni kayıyor. Merkezî aydınlık saçak kaç saçak aralığı kayar? (1 µm = 1000 nm)",
            "In a Young set-up in air, laser light of wavelength {lam} nm in air is used. A thin layer of a liquid of refractive index {n} and thickness t = {t} µm is placed in front of slit S<sub>1</sub>; the liquid is held between two very thin transparent films whose effect is negligible, and the light enters the layer perpendicularly. The interference pattern on the screen shifts. By how many fringe spacings does the central bright fringe shift? (1 µm = 1000 nm)",
            "In einer Young-Anordnung in Luft wird Laserlicht der Wellenlänge {lam} nm (in Luft) verwendet. Vor den Spalt S<sub>1</sub> wird eine dünne Schicht einer Flüssigkeit der Brechzahl {n} mit der Dicke t = {t} µm gebracht; die Flüssigkeit wird zwischen zwei sehr dünnen durchsichtigen Folien gehalten, deren Wirkung vernachlässigbar ist, und das Licht tritt senkrecht in die Schicht ein. Das Interferenzmuster auf dem Schirm verschiebt sich. Um wie viele Streifenabstände verschiebt sich der zentrale helle Streifen? (1 µm = 1000 nm)")),
          steps: st(["Sıvıda λ' = λ / n = {lam} / {n} = {=lam/n:1} nm. t kalınlığına sıvıda t/λ' = {=t*1000*n/lam:2} dalga boyu, havada t/λ = {=t*1000/lam:2} dalga boyu sığar.", "In the liquid λ' = λ / n = {lam} / {n} = {=lam/n:1} nm. A thickness t holds t/λ' = {=t*1000*n/lam:2} wavelengths in the liquid but t/λ = {=t*1000/lam:2} wavelengths in air.", "In der Flüssigkeit ist λ' = λ / n = {lam} / {n} = {=lam/n:1} nm. Auf die Dicke t passen in der Flüssigkeit t/λ' = {=t*1000*n/lam:2} Wellenlängen, in Luft t/λ = {=t*1000/lam:2}."],
            ["S<sub>1</sub>'den gelen dalga {=t*1000*n/lam:2} − {=t*1000/lam:2} = (n − 1)·t/λ = {N} dalga boyu fazladan yol almış gibidir; her bir dalga boyu bir saçak aralığı kaydırır → merkezî saçak {N} saçak aralığı (S<sub>1</sub> tarafına) kayar.", "The wave from S<sub>1</sub> behaves as if it had travelled {=t*1000*n/lam:2} − {=t*1000/lam:2} = (n − 1)·t/λ = {N} extra wavelengths; each wavelength shifts the pattern by one fringe spacing → the central fringe moves {N} fringe spacings (towards S<sub>1</sub>).", "Die Welle von S<sub>1</sub> verhält sich, als hätte sie {=t*1000*n/lam:2} − {=t*1000/lam:2} = (n − 1)·t/λ = {N} Wellenlängen zusätzlich zurückgelegt; jede Wellenlänge verschiebt das Muster um einen Streifenabstand → der zentrale Streifen wandert um {N} Streifenabstände (zu S<sub>1</sub> hin)."]),
        },
      ],
    });
  }

  // ======================================================================================
  // fiz12-dalga-ses-girisim-hoparlor-zor: aynı fazlı iki hoparlör; (a) yol farkından λ / frekans, (b) yeni durumda çizgi sırası, frekans ya da sayım
  //   Düğüm (sessizlik): Δ = (m − ½)λ → m. düğüm; güçlendirme: Δ = nλ → n. güçlendirme (merkez çizgisi 0.). Ses sürati 340 m/s.
  // ======================================================================================
  {
    const V = ["Sesin havadaki sürati 340 m/s'dir.", "The speed of sound in air is 340 m/s.", "Die Schallgeschwindigkeit in Luft beträgt 340 m/s."];
    const H = (f, o) => f.ciftKaynakSahne(Object.assign({ x: 10, y: 8, w: 320, h: 176, ys: 160, tur: "hoparlor", ad1: "H_1", ad2: "H_2" }, o));
    // ciftKaynakSahne'nin uzak ölçeğiyle aynı ölçekte ikinci bir nokta (Q) konumu
    const nokta = (o, r1, r2) => {
      const { r1: a, r2: b, d } = o.uzak, k = Math.min((o.ys - o.y - 18) / Math.max(a, b), (o.w - 30) / d), xm = o.x + o.w / 2;
      const xp = (r1 * r1 - r2 * r2 + d * d) / (2 * d), yp = Math.sqrt(Math.max(0, r1 * r1 - xp * xp));
      return { Q: [xm - (d * k) / 2 + xp * k, o.ys - yp * k], s1: xm - (d * k) / 2, s2: xm + (d * k) / 2 };
    };
    QB.add({
      ...SINIF, id: "fiz12-dalga-ses-girisim-hoparlor-zor", level: 3, aile: "dalga-ses-girisim", outcome: "FİZ.12.3.2",
      unit: "", decimals: 0,
      scenarios: [
        { // k1: konser — frekans taranırken P'de ilk sessizlik f₁'de; f₂'de yine sessizlik → kaçıncı düğüm
          vars: { f1: { values: [85, 100, 125, 170, 200] }, m: { values: [2, 3, 4] }, f2: "(2 * m - 1) * f1", D: "170 / f1" },
          where: ["f2 <= 1400"],
          answer: "m", distractors: ["2 * m - 1", "m - 1", "m + 1", "2 * m"],
          figure: (v, f) => {
            const s = f.svg(340, 212);
            s.add(H(f, { uzak: { r1: 20, r2: 20 + 3 * v.D, d: 24 }, P: "P" }), f.rect(150, 166, 40, 14, "obj", 2),
              f.text(170, 198, FC(f, "sahne", "stage", "Bühne"), { cls: "mut", size: 11 }),
              f.text(326, 24, "f_1 = " + f.$("f1") + " Hz ,  f_2 = " + f.$("f2") + " Hz", { a: "end", halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Bir açık hava konserinde sahnenin iki yanındaki H<sub>1</sub> ve H<sub>2</sub> hoparlörleri aynı ses üretecine bağlıdır ve aynı fazda titreşir. Ses teknisyeni tek frekanslı bir test sesinin frekansını düşük değerlerden başlayarak yavaşça artırıyor. Seyirci alanındaki P noktasında duran bir dinleyici, sesi ilk kez f<sub>1</sub> = {f1} Hz'de hiç duymuyor (ilk sessizlik). Teknisyen frekansı f<sub>2</sub> = {f2} Hz yaptığında dinleyici aynı noktada yine ses duymuyor. " + V[0] + " Buna göre f<sub>2</sub> frekansında P noktası, merkez çizgisinden itibaren kaçıncı düğüm (sessizlik) çizgisi üzerindedir?",
            "At an open-air concert the loudspeakers H<sub>1</sub> and H<sub>2</sub> on either side of the stage are connected to the same signal generator and vibrate in phase. The sound technician slowly raises the frequency of a single-frequency test tone, starting from low values. A listener standing at point P in the audience area hears no sound at all for the first time at f<sub>1</sub> = {f1} Hz (first silence). When the technician sets the frequency to f<sub>2</sub> = {f2} Hz, the listener again hears no sound at the same point. " + V[1] + " At frequency f<sub>2</sub>, which nodal (silent) line, counted from the central line, does P lie on?",
            "Bei einem Open-Air-Konzert sind die Lautsprecher H<sub>1</sub> und H<sub>2</sub> zu beiden Seiten der Bühne an denselben Tongenerator angeschlossen und schwingen gleichphasig. Der Tontechniker erhöht die Frequenz eines Testtons langsam, beginnend bei kleinen Werten. Eine Person im Publikum am Punkt P hört bei f<sub>1</sub> = {f1} Hz zum ersten Mal gar nichts (erste Stille). Stellt der Techniker die Frequenz auf f<sub>2</sub> = {f2} Hz, hört sie am selben Punkt wieder nichts. " + V[2] + " Auf der wievielten Knotenlinie (Stille), von der Mittellinie aus gezählt, liegt P bei der Frequenz f<sub>2</sub>?")),
          steps: st(["İlk sessizlikte yol farkı yarım dalga boyudur: Δ = λ<sub>1</sub>/2 = 340 / (2 · {f1}) = {=D:3} m.", "At the first silence the path difference is half a wavelength: Δ = λ<sub>1</sub>/2 = 340 / (2 · {f1}) = {=D:3} m.", "Bei der ersten Stille ist der Gangunterschied eine halbe Wellenlänge: Δ = λ<sub>1</sub>/2 = 340 / (2 · {f1}) = {=D:3} m."],
            ["f<sub>2</sub>'de λ<sub>2</sub> = 340 / {f2} = {=340/f2:3} m; Δ/λ<sub>2</sub> = {=m-0.5:1} = {m} − ½ → P, {m}. düğüm çizgisi üzerindedir.", "At f<sub>2</sub>, λ<sub>2</sub> = 340 / {f2} = {=340/f2:3} m; Δ/λ<sub>2</sub> = {=m-0.5:1} = {m} − ½ → P lies on nodal line no. {m}.", "Bei f<sub>2</sub> ist λ<sub>2</sub> = 340 / {f2} = {=340/f2:3} m; Δ/λ<sub>2</sub> = {=m-0.5:1} = {m} − ½ → P liegt auf der {m}. Knotenlinie."]),
        },
        { // k2: laboratuvar — P'nin uzaklıkları bilinir; P'nin m. düğüm olduğu üreteç frekansı (ters)
          unit: "Hz",
          vars: { r1: { values: [1.2, 1.5, 1.8, 2] }, D: { values: [0.34, 0.425, 0.51, 0.68, 0.85] }, m: { values: [1, 2, 3] }, r2: "r1 + D", f: "(m - 0.5) * 340 / D" },
          where: [ex("f", 0), "f >= 200", "f <= 2600"],
          answer: "f", distractors: ["m * 340 / D", "(m + 0.5) * 340 / D", "(m - 0.5) * 170 / D", "(2 * m - 1) * 340 / D"],
          figure: (v, f) => {
            const s = f.svg(340, 212);
            s.add(H(f, { uzak: { r1: v.r1, r2: v.r2, d: 1.2 }, P: "P", et1: f.$("r1") + " m", et2: f.$("r2") + " m" }), f.text(170, 198, FC(f, "aynı üretece bağlı, aynı fazda", "same generator, in phase", "gleicher Generator, gleichphasig"), { cls: "mut", size: 11, halo: true }));
            return s;
          },
          text: X((w) => w("Bir fizik laboratuvarında aynı ses üretecine bağlı H<sub>1</sub> ve H<sub>2</sub> hoparlörleri aynı fazda tek frekanslı ses yayıyor. Bir öğrencinin bulunduğu P noktasının hoparlörlere uzaklıkları |PH<sub>1</sub>| = {r1} m ve |PH<sub>2</sub>| = {r2} m'dir. Öğrenci üretecin frekansını değiştirerek P noktasının, merkez çizgisinden itibaren {m}. düğüm (sessizlik) çizgisi üzerine geldiği frekansı buluyor. " + V[0] + " Bu frekans kaç Hz'dir?",
            "In a physics laboratory the loudspeakers H<sub>1</sub> and H<sub>2</sub>, connected to the same signal generator, emit a single-frequency sound in phase. The point P where a student stands is |PH<sub>1</sub>| = {r1} m and |PH<sub>2</sub>| = {r2} m from the loudspeakers. By changing the generator frequency the student finds the frequency at which P lies on nodal (silent) line no. {m}, counted from the central line. " + V[1] + " What is this frequency, in Hz?",
            "In einem Physiklabor senden die Lautsprecher H<sub>1</sub> und H<sub>2</sub>, die am selben Tongenerator hängen, gleichphasig einen Ton einer Frequenz aus. Der Punkt P, an dem eine Schülerin steht, ist |PH<sub>1</sub>| = {r1} m und |PH<sub>2</sub>| = {r2} m von den Lautsprechern entfernt. Durch Ändern der Generatorfrequenz findet sie die Frequenz, bei der P auf der {m}. Knotenlinie (Stille), von der Mittellinie aus gezählt, liegt. " + V[2] + " Wie groß ist diese Frequenz in Hz?")),
          steps: st(["Yol farkı Δ = |PH<sub>2</sub>| − |PH<sub>1</sub>| = {r2} − {r1} = {D} m.", "Path difference Δ = |PH<sub>2</sub>| − |PH<sub>1</sub>| = {r2} − {r1} = {D} m.", "Gangunterschied Δ = |PH<sub>2</sub>| − |PH<sub>1</sub>| = {r2} − {r1} = {D} m."],
            ["{m}. düğümde Δ = ({m} − ½)·λ → λ = {D} / {=m-0.5:1} = {=D/(m-0.5):3} m; f = v / λ = 340 / {=D/(m-0.5):3} ≈ {f} Hz.", "On nodal line no. {m}, Δ = ({m} − ½)·λ → λ = {D} / {=m-0.5:1} = {=D/(m-0.5):3} m; f = v / λ = 340 / {=D/(m-0.5):3} ≈ {f} Hz.", "Auf der {m}. Knotenlinie gilt Δ = ({m} − ½)·λ → λ = {D} / {=m-0.5:1} = {=D/(m-0.5):3} m; f = v / λ = 340 / {=D/(m-0.5):3} ≈ {f} Hz."]),
        },
        { // k3: araba içi — kapı hoparlörleri, sürücünün kulağı; f verilir → kaçıncı güçlendirme çizgisi
          vars: { f: { values: [850, 1000, 1360, 1700] }, n: { values: [1, 2, 3, 4] }, r1: { values: [0.6, 0.7, 0.8] }, lam: "340 / f", D: "n * lam", r2: "r1 + D" },
          where: ["D <= 0.85", ex("r2", 2)],
          answer: "n", distractors: ["2 * n", "n + 1", "n - 1", "2 * n + 1"],
          figure: (v, f) => {
            const s = f.svg(340, 212);
            s.add(f.rect(14, 10, 312, 190, "obj", 26), f.rect(30, 26, 280, 158, "ghost", 18));
            s.add(H(f, { x: 30, y: 26, w: 280, h: 140, ys: 166, uzak: { r1: v.r1, r2: v.r2, d: 1.4 }, P: FC(f, "kulak", "ear", "Ohr"), et1: f.$("r1") + " m", et2: f.$("r2") + " m" }),
              f.text(170, 192, "f = " + f.$("f") + " Hz", { halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Bir otomobilde sol ve sağ kapıdaki H<sub>1</sub> ve H<sub>2</sub> hoparlörleri aynı fazda {f} Hz frekanslı bir test sesi yayıyor. Sürücünün kulağının H<sub>1</sub>'e uzaklığı {r1} m, H<sub>2</sub>'ye uzaklığı {r2} m'dir. " + V[0] + " Merkez çizgisi 0. sayılırsa sürücünün kulağı kaçıncı güçlendirme (en şiddetli ses) çizgisi üzerindedir?",
            "In a car the loudspeakers H<sub>1</sub> and H<sub>2</sub> in the left and right doors emit a test tone of frequency {f} Hz in phase. The driver's ear is {r1} m from H<sub>1</sub> and {r2} m from H<sub>2</sub>. " + V[1] + " If the central line counts as line 0, which line of maximum loudness (antinodal line) is the driver's ear on?",
            "In einem Auto senden die Lautsprecher H<sub>1</sub> und H<sub>2</sub> in der linken und rechten Tür gleichphasig einen Testton der Frequenz {f} Hz aus. Das Ohr des Fahrers ist {r1} m von H<sub>1</sub> und {r2} m von H<sub>2</sub> entfernt. " + V[2] + " Auf der wievielten Linie größter Lautstärke (Bauchlinie) liegt das Ohr des Fahrers, wenn die Mittellinie als Linie 0 zählt?")),
          steps: st(["λ = v / f = 340 / {f} = {=lam:2} m.", "λ = v / f = 340 / {f} = {=lam:2} m.", "λ = v / f = 340 / {f} = {=lam:2} m."],
            ["Δ = {r2} − {r1} = {=D:2} m; Δ/λ = {=D:2} / {=lam:2} = {n} (tam sayı) → kulak {n}. güçlendirme çizgisindedir.", "Δ = {r2} − {r1} = {=D:2} m; Δ/λ = {=D:2} / {=lam:2} = {n} (a whole number) → the ear is on antinodal line no. {n}.", "Δ = {r2} − {r1} = {=D:2} m; Δ/λ = {=D:2} / {=lam:2} = {n} (ganzzahlig) → das Ohr liegt auf der {n}. Bauchlinie."]),
        },
        { // k4: okul bahçesi — O'dan B'ye yürürken kaç kez sessizlik (sayım)
          vars: { f: { values: [170, 200, 250, 340] }, r1: { values: [30, 32, 35, 40] }, D: { values: [3, 4, 5, 6, 7] }, r2: "r1 + D", lam: "340 / f", q: "D / lam + 0.5", N: "floor(q)" },
          where: [ortada("q", 0.12), "N >= 1"],
          answer: "N", distractors: ["floor(D / lam)", "floor(2 * D / lam)", "N + 1", "N - 1"],
          figure: (v, f) => {
            const o = { uzak: { r1: v.r1, r2: v.r2, d: 20 }, P: "B", et1: f.$("r1") + " m", et2: f.$("r2") + " m", orta: true, yuru: true };
            const s = f.svg(340, 212), Bp = nokta({ x: 10, y: 8, w: 320, ys: 160, uzak: o.uzak }, v.r1, v.r2).Q;
            s.add(H(f, o), f.dot(170, Bp[1], 3.5), f.text(170, Bp[1] - 13, "O", { cls: "b", halo: true }),
              f.text(326, 196, "f = " + f.$("f") + " Hz", { a: "end", halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Okul bahçesinde iki direğe takılmış H<sub>1</sub> ve H<sub>2</sub> anons hoparlörleri aynı fazda {f} Hz frekanslı bir ses yayıyor. Bir öğrenci, iki hoparlöre eşit uzaklıktaki O noktasından başlayıp hoparlörleri birleştiren doğruya paralel bir yol boyunca B noktasına yürüyor. B noktasının H<sub>1</sub>'e uzaklığı {r1} m, H<sub>2</sub>'ye uzaklığı {r2} m'dir. " + V[0] + " Öğrenci O'dan B'ye yürürken kaç sessizlik (düğüm) noktasından geçer?",
            "In a school yard the public-address loudspeakers H<sub>1</sub> and H<sub>2</sub>, mounted on two poles, emit a sound of frequency {f} Hz in phase. A student starts at point O, equidistant from both loudspeakers, and walks to point B along a path parallel to the line joining the loudspeakers. B is {r1} m from H<sub>1</sub> and {r2} m from H<sub>2</sub>. " + V[1] + " How many silent (nodal) points does the student pass while walking from O to B?",
            "Auf einem Schulhof senden die an zwei Masten befestigten Lautsprecher H<sub>1</sub> und H<sub>2</sub> gleichphasig einen Ton der Frequenz {f} Hz aus. Ein Schüler startet im Punkt O, der von beiden Lautsprechern gleich weit entfernt ist, und geht auf einem Weg parallel zur Verbindungslinie der Lautsprecher zum Punkt B. B ist {r1} m von H<sub>1</sub> und {r2} m von H<sub>2</sub> entfernt. " + V[2] + " An wie vielen stillen Punkten (Knoten) kommt der Schüler auf dem Weg von O nach B vorbei?")),
          steps: st(["λ = 340 / {f} = {=lam:2} m. O'da yol farkı 0, B'de Δ = {r2} − {r1} = {D} m; yürürken yol farkı 0'dan {D} m'ye sürekli artar.", "λ = 340 / {f} = {=lam:2} m. At O the path difference is 0, at B it is Δ = {r2} − {r1} = {D} m; while walking it grows steadily from 0 to {D} m.", "λ = 340 / {f} = {=lam:2} m. In O ist der Gangunterschied 0, in B ist Δ = {r2} − {r1} = {D} m; beim Gehen wächst er stetig von 0 auf {D} m."],
            ["Sessizlik Δ = λ/2, 3λ/2, 5λ/2, … değerlerinde olur; Δ/λ = {=D/lam:2} olduğundan bu değerlerden {N} tanesi 0 ile {D} m arasındadır.", "Silence occurs at Δ = λ/2, 3λ/2, 5λ/2, …; since Δ/λ = {=D/lam:2}, {N} of these values lie between 0 and {D} m.", "Stille herrscht bei Δ = λ/2, 3λ/2, 5λ/2, …; wegen Δ/λ = {=D/lam:2} liegen {N} dieser Werte zwischen 0 und {D} m."]),
        },
        { // k5: sahne kenarı — P ilk sessizlik (uzaklıklardan λ), dinleyici Q'ya geçer, Q'da en şiddetli ses → kaçıncı güçlendirme
          vars: { lam: { values: [0.5, 0.8, 1, 1.2, 1.6] }, r1P: { values: [9, 10, 11] }, r2P: "r1P + lam / 2", n: { values: [2, 3, 4] }, r1Q: { values: [4, 5, 6] }, r2Q: "r1Q + n * lam" },
          where: ["n * lam <= 5", "r1Q + n * lam <= r1P"],
          answer: "n", distractors: ["2 * n", "n - 1", "n + 1", "2 * n - 1"],
          figure: (v, f) => {
            const o = { uzak: { r1: v.r1P, r2: v.r2P, d: 8 }, P: "P" };
            const s = f.svg(340, 212), K = nokta({ x: 10, y: 8, w: 320, ys: 160, uzak: o.uzak }, v.r1Q, v.r2Q), Q = K.Q;
            s.add(H(f, o), f.dashed(K.s1, 160, Q[0], Q[1]), f.dashed(K.s2, 160, Q[0], Q[1]), f.dot(Q[0], Q[1], 3.5),
              f.text(Q[0] + 10, Q[1] - 10, "Q", { a: "start", cls: "b", halo: true }),
              f.text(14, 200, "P: " + f.$("r1P") + " m, " + f.$("r2P") + " m", { a: "start", halo: true, size: 12 }), f.text(326, 200, "Q: " + f.$("r1Q") + " m, " + f.$("r2Q") + " m", { a: "end", halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Bir sahnenin iki kenarındaki H<sub>1</sub> ve H<sub>2</sub> hoparlörleri aynı fazda tek frekanslı bir ses yayıyor. P noktasındaki bir dinleyici, merkez çizgisinden sonraki ilk sessizliği duyuyor; P noktasının H<sub>1</sub>'e uzaklığı {r1P} m, H<sub>2</sub>'ye uzaklığı {r2P} m'dir. Dinleyici sonra H<sub>1</sub>'e {r1Q} m, H<sub>2</sub>'ye {r2Q} m uzaklıktaki Q noktasına geçiyor ve orada sesi en şiddetli duyuyor. Merkez çizgisi 0. sayılırsa Q noktası kaçıncı güçlendirme çizgisi üzerindedir?",
            "The loudspeakers H<sub>1</sub> and H<sub>2</sub> at the two edges of a stage emit a single-frequency sound in phase. A listener at point P hears the first silence next to the central line; P is {r1P} m from H<sub>1</sub> and {r2P} m from H<sub>2</sub>. The listener then moves to point Q, {r1Q} m from H<sub>1</sub> and {r2Q} m from H<sub>2</sub>, and hears the sound at its loudest there. If the central line counts as line 0, which antinodal line is Q on?",
            "Die Lautsprecher H<sub>1</sub> und H<sub>2</sub> an den beiden Rändern einer Bühne senden gleichphasig einen Ton einer Frequenz aus. Eine Zuhörerin im Punkt P hört die erste Stille neben der Mittellinie; P ist {r1P} m von H<sub>1</sub> und {r2P} m von H<sub>2</sub> entfernt. Danach geht sie zum Punkt Q, der {r1Q} m von H<sub>1</sub> und {r2Q} m von H<sub>2</sub> entfernt ist, und hört dort den Ton am lautesten. Auf der wievielten Bauchlinie liegt Q, wenn die Mittellinie als Linie 0 zählt?")),
          steps: st(["P ilk düğüm çizgisinde: Δ<sub>P</sub> = {r2P} − {r1P} = {=lam/2} m = λ/2 → λ = {lam} m.", "P is on the first nodal line: Δ<sub>P</sub> = {r2P} − {r1P} = {=lam/2} m = λ/2 → λ = {lam} m.", "P liegt auf der ersten Knotenlinie: Δ<sub>P</sub> = {r2P} − {r1P} = {=lam/2} m = λ/2 → λ = {lam} m."],
            ["Δ<sub>Q</sub> = {r2Q} − {r1Q} = {=n*lam} m = {n}·λ → Q, {n}. güçlendirme çizgisi üzerindedir.", "Δ<sub>Q</sub> = {r2Q} − {r1Q} = {=n*lam} m = {n}·λ → Q is on antinodal line no. {n}.", "Δ<sub>Q</sub> = {r2Q} − {r1Q} = {=n*lam} m = {n}·λ → Q liegt auf der {n}. Bauchlinie."]),
        },
      ],
    });
  }

  // ======================================================================================
  // fiz12-dalga-cd-kirinim-acik: disk izleri kırınım ağı gibi — d·sinθ = n·λ; madde 1 açı/iz aralığı/dalga boyu, madde 2 başka disk ya da lazer
  // ======================================================================================
  {
    const N1 = ["d·sinθ = n·λ (n = 1): ", "d·sinθ = n·λ (n = 1): ", "d·sinθ = n·λ (n = 1): "];
    const DISK = (f, o) => { // yansıtıcı disk yüzeyi (yandan), dik gelen ışık, yansıyan mertebe demetleri
      const s = f.svg(340, 214);
      s.add(f.yansimaAgi(Object.assign({ x1: 24, x2: 316, y0: 168, xc: 170, ytop: 22 }, o)));
      return s;
    };
    const Q1S = ["Birinci mertebe yansıyan demetin yüzey normaliyle yaptığı θ<sub>1</sub> açısının sinüsü kaçtır?", "What is the sine of the angle θ<sub>1</sub> between the first-order reflected beam and the normal to the surface?", "Wie groß ist der Sinus des Winkels θ<sub>1</sub> zwischen dem reflektierten Bündel 1. Ordnung und dem Lot auf der Oberfläche?"];
    QB.add({
      ...SINIF, id: "fiz12-dalga-cd-kirinim-acik", level: 2, aile: "dalga-cd-kirinim", outcome: "FİZ.12.3.4",
      type: "yazili",
      parts: [P("", "s", 3, Q1S, Q1S), P("", "N", 0, Q1S, Q1S)],
      scenarios: [
        { // k1: CD + kırmızı lazer işaretçi → sinθ₁; CD çaların 780 nm lazeriyle toplam demet sayısı
          vars: { d: { values: [1.5, 1.6] }, lam: { values: [635, 650, 670] }, s: "lam / (1000 * d)", nm: "floor(1000 * d / 780)", N: "2 * nm + 1" },
          figure: (v, f) => DISK(f, { dPx: 7 * v.d, yuzeyEt: FC(f, "CD yüzeyi", "CD surface", "CD-Oberfläche"), dEt: "d = " + f.$("d") + " µm", lazerEt: "λ = " + f.$("lam") + " nm",
            isinlar: [{ aci: Math.asin(v.s) * 180 / Math.PI, et: "n = 1" }], aciEt: "θ_1" }),
          text: X((w) => w("Bir öğrenci, dalga boyu {lam} nm olan kırmızı bir lazer işaretçiyi bir CD'nin parlak yüzeyine dik olarak tutuyor. CD'deki bilgi izleri birbirine paralel olup komşu izler arası uzaklık d = {d} µm'dir; yüzey yansıtıcı bir kırınım ağı gibi davranır ve yansıyan aydınlık demetler tavanda noktalar oluşturuyor. Aşağıdaki soruları cevaplayınız.",
            "A student holds a red laser pointer of wavelength {lam} nm perpendicular to the shiny surface of a CD. The information tracks on the CD are parallel, with a spacing of d = {d} µm between neighbouring tracks; the surface acts as a reflection grating, and the reflected bright beams make spots on the ceiling. Answer the questions below.",
            "Ein Schüler hält einen roten Laserpointer der Wellenlänge {lam} nm senkrecht auf die glänzende Oberfläche einer CD. Die Datenspuren der CD verlaufen parallel, benachbarte Spuren haben den Abstand d = {d} µm; die Oberfläche wirkt wie ein Reflexionsgitter, und die reflektierten hellen Bündel erzeugen Lichtpunkte an der Decke. Beantworte die folgenden Fragen.")),
          parts: [P("", "s", 3, Q1S, [N1[0] + "sinθ<sub>1</sub> = λ / d = {lam}·10⁻⁹ / ({d}·10⁻⁶) = {s:3}.", N1[1] + "sinθ<sub>1</sub> = λ / d = {lam}·10⁻⁹ / ({d}·10⁻⁶) = {s:3}.", N1[2] + "sinθ<sub>1</sub> = λ / d = {lam}·10⁻⁹ / ({d}·10⁻⁶) = {s:3}."]),
            P("", "N", 0, ["CD çalarların okuyucu lazerinin dalga boyu 780 nm'dir. Bu lazer aynı CD yüzeyine dik tutulsaydı, ortadaki (n = 0) demet dahil toplam kaç aydınlık yansıyan demet oluşurdu?", "The reading laser of a CD player has a wavelength of 780 nm. If this laser were held perpendicular to the same CD surface, how many bright reflected beams would there be in total, including the middle (n = 0) beam?", "Der Leselaser eines CD-Spielers hat die Wellenlänge 780 nm. Wie viele helle reflektierte Bündel gäbe es insgesamt, das mittlere Bündel (n = 0) eingeschlossen, wenn man diesen Laser senkrecht auf dieselbe CD-Oberfläche richten würde?"],
              ["sinθ = n·λ / d < 1 → n < d / λ = {=1000*d} / 780 ≈ {=1000*d/780:2}; en yüksek mertebe {nm}. Normalin her iki yanında {nm} demet ve ortadaki demet vardır: 2·{nm} + 1 = {N}.", "sinθ = n·λ / d < 1 → n < d / λ = {=1000*d} / 780 ≈ {=1000*d/780:2}; highest order {nm}. {nm} beams on each side of the normal plus the middle one: 2·{nm} + 1 = {N}.", "sinθ = n·λ / d < 1 → n < d / λ = {=1000*d} / 780 ≈ {=1000*d/780:2}; höchste Ordnung {nm}. Je {nm} Bündel auf beiden Seiten des Lots und das mittlere: 2·{nm} + 1 = {N}."])],
        },
        { // k2: DVD + yeşil lazer — ölçülen sinθ'dan iz aralığı (ters); kırmızı lazerle yeni sinθ
          vars: { s1: { values: [0.7, 0.71, 0.72, 0.73] }, l2: { values: [635, 650] }, dn: "532 / s1", dd: "dn / 1000", s2: "l2 * s1 / 532" },
          figure: (v, f) => DISK(f, { dPx: 7 * v.dd, yuzeyEt: FC(f, "DVD yüzeyi", "DVD surface", "DVD-Oberfläche"), dEt: "d = ?", lazerEt: "λ = 532 nm",
            isinlar: [{ aci: Math.asin(v.s1) * 180 / Math.PI, et: "sinθ = " + f.$("s1"), cift: false }], aciEt: "θ" }),
          text: X((w) => w("Bir DVD'nin yansıtıcı yüzeyine dalga boyu 532 nm olan yeşil lazer ışığı dik gönderiliyor. Yüzeydeki paralel izler yansıtıcı bir kırınım ağı gibi davranıyor; birinci mertebe yansıyan aydınlık demetin yüzey normaliyle yaptığı θ açısı için sinθ = {s1} ölçülüyor. Aşağıdaki soruları cevaplayınız.",
            "Green laser light of wavelength 532 nm is sent perpendicularly onto the reflective surface of a DVD. The parallel tracks on the surface act as a reflection grating; for the angle θ between the first-order reflected bright beam and the normal to the surface, sinθ = {s1} is measured. Answer the questions below.",
            "Grünes Laserlicht der Wellenlänge 532 nm fällt senkrecht auf die spiegelnde Oberfläche einer DVD. Die parallelen Spuren wirken wie ein Reflexionsgitter; für den Winkel θ zwischen dem reflektierten hellen Bündel 1. Ordnung und dem Lot wird sinθ = {s1} gemessen. Beantworte die folgenden Fragen.")),
          parts: [P("µm", "dd", 2, ["DVD'deki komşu izler arasındaki uzaklık d kaç µm'dir?", "What is the spacing d between neighbouring tracks on the DVD, in µm?", "Wie groß ist der Abstand d benachbarter Spuren der DVD in µm?"],
            [N1[0] + "d = λ / sinθ = 532 nm / {s1} ≈ {=dn:0} nm ≈ {dd:2} µm.", N1[1] + "d = λ / sinθ = 532 nm / {s1} ≈ {=dn:0} nm ≈ {dd:2} µm.", N1[2] + "d = λ / sinθ = 532 nm / {s1} ≈ {=dn:0} nm ≈ {dd:2} µm."]),
            P("", "s2", 3, ["Aynı DVD'ye dalga boyu {l2} nm olan kırmızı lazer ışığı dik gönderilirse birinci mertebe yansıyan demet için sinθ kaç olur?", "If red laser light of wavelength {l2} nm is sent perpendicularly onto the same DVD, what is sinθ for the first-order reflected beam?", "Wie groß ist sinθ für das reflektierte Bündel 1. Ordnung, wenn rotes Laserlicht der Wellenlänge {l2} nm senkrecht auf dieselbe DVD fällt?"],
              ["d aynıdır: sinθ' = λ' / d = {l2} / {=dn:0} ≈ {s2:3} (dalga boyu büyüdüğü için demet normalden daha çok sapar).", "d is the same: sinθ' = λ' / d = {l2} / {=dn:0} ≈ {s2:3} (longer wavelength, so the beam is deflected further from the normal).", "d bleibt gleich: sinθ' = λ' / d = {l2} / {=dn:0} ≈ {s2:3} (größere Wellenlänge, also stärkere Ablenkung vom Lot)."])],
        },
        { // k3: Blu-ray — izler plastik koruyucu tabakanın altında; tabakada dalga boyu ve birinci mertebe açı
          vars: { d: { values: [0.3, 0.32] }, lam: { values: [400, 405] }, n: { values: [1.55, 1.6] }, lp: "lam / n", s: "lp / (1000 * d)" },
          figure: (v, f) => {
            const s = f.svg(340, 214), y0 = 168, yt = 84, xc = 170;
            s.add(f.rect(24, yt, 292, y0 - yt, "liq3"), f.line(24, yt, 316, yt, "thin"), f.text(316, yt - 8, FC(f, "plastik, n = ", "plastic, n = ", "Kunststoff, n = ") + f.$("n"), { a: "end", halo: true, size: 12 }));
            s.add(f.rect(24, y0, 292, 12, "obj"));
            for (let x = 24 + 10; x < 314; x += 20) s.add(f.line(x, y0 + 1, x, y0 + 7, "thin"));
            const a = Math.asin(v.s), R = (y0 - yt) / Math.cos(a), rA = 40;
            for (const sg of [-1, 1]) s.add(f.arrow(xc, y0, xc + sg * R * Math.sin(a), yt, "acc", 7));
            s.add(f.dashed(xc, y0, xc, y0 - rA - 8), f.path(`M ${xc} ${y0 - rA} A ${rA} ${rA} 0 0 1 ${(xc + rA * Math.sin(a)).toFixed(1)} ${(y0 - rA * Math.cos(a)).toFixed(1)}`, "thin"),
              f.text(xc + (rA + 11) * Math.sin(a / 2), y0 - (rA + 11) * Math.cos(a / 2), "θ'", { halo: true, size: 12 }));
            s.add(f.text(170, y0 + 24, FC(f, "Blu-ray izleri", "Blu-ray tracks", "Blu-ray-Spuren"), { cls: "mut", halo: true, size: 11 }), f.text(312, y0 - 10, "d = " + f.$("d") + " µm", { a: "end", cls: "mut", halo: true, size: 11 }));
            s.add(f.rect(xc - 9, 18, 18, 30, "obj", 3), f.arrow(xc, 48, xc, y0, "acc", 7), f.text(xc - 14, 33, "λ = " + f.$("lam") + " nm", { a: "end", cls: "mut", halo: true, size: 11 }));
            return s;
          },
          text: X((w) => w("Bir Blu-ray diskte komşu izler arası uzaklık d = {d} µm'dir ve izlerin üstü kırıcılık indisi {n} olan saydam bir plastik koruyucu tabakayla örtülüdür. Diske, havadaki dalga boyu {lam} nm olan mor lazer ışığı dik gönderiliyor; ışık tabakaya dik girip izlere ulaşıyor ve izlerden yansıyan demetler tabakanın içinde oluşuyor. Aşağıdaki soruları cevaplayınız.",
            "On a Blu-ray disc the spacing of neighbouring tracks is d = {d} µm, and the tracks are covered by a transparent protective plastic layer of refractive index {n}. Violet laser light of wavelength {lam} nm in air is sent perpendicularly onto the disc; it enters the layer perpendicularly and reaches the tracks, and the beams reflected from the tracks form inside the layer. Answer the questions below.",
            "Auf einer Blu-ray Disc haben benachbarte Spuren den Abstand d = {d} µm; die Spuren sind von einer durchsichtigen Kunststoffschutzschicht der Brechzahl {n} bedeckt. Violettes Laserlicht der Wellenlänge {lam} nm (in Luft) fällt senkrecht auf die Disc; es tritt senkrecht in die Schicht ein und erreicht die Spuren, und die an den Spuren reflektierten Bündel entstehen in der Schicht. Beantworte die folgenden Fragen.")),
          parts: [P("nm", "lp", 0, ["Lazer ışığının plastik tabaka içindeki dalga boyu kaç nm'dir?", "What is the wavelength of the laser light inside the plastic layer, in nm?", "Welche Wellenlänge hat das Laserlicht in der Kunststoffschicht in nm?"],
            ["Frekans ortamla değişmez, sürat c/n olur: λ' = λ / n = {lam} / {n} ≈ {lp:0} nm.", "The frequency does not change with the medium and the speed becomes c/n: λ' = λ / n = {lam} / {n} ≈ {lp:0} nm.", "Die Frequenz ändert sich im Medium nicht, die Geschwindigkeit wird c/n: λ' = λ / n = {lam} / {n} ≈ {lp:0} nm."]),
            P("", "s", 3, ["Plastik tabakanın içinde, birinci mertebe yansıyan demetin yüzey normaliyle yaptığı θ' açısının sinüsü kaçtır?", "Inside the plastic layer, what is the sine of the angle θ' between the first-order reflected beam and the normal?", "Wie groß ist in der Kunststoffschicht der Sinus des Winkels θ' zwischen dem reflektierten Bündel 1. Ordnung und dem Lot?"],
              ["Tabaka içinde d·sinθ' = λ' → sinθ' = {=lp:1} / {=1000*d} ≈ {s:3}. (Havadaki λ = {lam} nm, d = {=1000*d} nm'den büyük olduğu için havada birinci mertebe oluşamazdı.)", "Inside the layer d·sinθ' = λ' → sinθ' = {=lp:1} / {=1000*d} ≈ {s:3}. (In air λ = {lam} nm is larger than d = {=1000*d} nm, so no first order could form in air.)", "In der Schicht gilt d·sinθ' = λ' → sinθ' = {=lp:1} / {=1000*d} ≈ {s:3}. (In Luft ist λ = {lam} nm größer als d = {=1000*d} nm, dort gäbe es keine 1. Ordnung.)"])],
        },
        { // k4: CD + beyaz ışık — birinci mertebe tayfın kırmızı ucu; tayfın eksiksiz görüldüğü en yüksek mertebe
          vars: { d: { values: [1.5, 1.6] }, lk: { values: [700, 720, 760] }, s: "lk / (1000 * d)", r: "1000 * d / lk", nm: "floor(r)" },
          figure: (v, f) => {
            const aK = Math.asin(v.s), aM = Math.asin(400 / (1000 * v.d)), h = 168 - 40;
            const s = DISK(f, { dPx: 7 * v.d, yuzeyEt: FC(f, "CD yüzeyi", "CD surface", "CD-Oberfläche"), dEt: "d = " + f.$("d") + " µm", lazerEt: FC(f, "beyaz ışık", "white light", "weißes Licht"),
              ytop: 40, isinlar: [{ aci: aK * 180 / Math.PI }, { aci: aM * 180 / Math.PI }] });
            s.add(f.text(170 + h * Math.tan(aM) + 2, 28, FC(f, "mor (400 nm)", "violet (400 nm)", "violett (400 nm)"), { a: "start", halo: true, size: 11 }),
              f.text(170 + h * Math.tan(aK) + 6, 46, FC(f, "kırmızı (", "red (", "rot (") + f.$("lk") + " nm)", { a: "start", halo: true, size: 11 }));
            return s;
          },
          text: X((w) => w("Bir CD, beyaz ışık veren küçük bir lambayla dik olarak aydınlatılıyor; CD'deki komşu izler arası uzaklık d = {d} µm'dir. Yansıyan ışıkta, her mertebede mordan (400 nm) kırmızıya ({lk} nm) uzanan bir renk tayfı görülüyor. Aşağıdaki soruları cevaplayınız.",
            "A CD is lit perpendicularly by a small lamp giving white light; the spacing of neighbouring tracks on the CD is d = {d} µm. In the reflected light each order shows a colour spectrum from violet (400 nm) to red ({lk} nm). Answer the questions below.",
            "Eine CD wird von einer kleinen Lampe mit weißem Licht senkrecht beleuchtet; benachbarte Spuren haben den Abstand d = {d} µm. Im reflektierten Licht zeigt jede Ordnung ein Farbspektrum von Violett (400 nm) bis Rot ({lk} nm). Beantworte die folgenden Fragen.")),
          parts: [P("", "s", 3, ["Birinci mertebe tayfın kırmızı ucunun ({lk} nm) yüzey normaliyle yaptığı açının sinüsü kaçtır?", "What is the sine of the angle between the red end ({lk} nm) of the first-order spectrum and the normal?", "Wie groß ist der Sinus des Winkels zwischen dem roten Ende ({lk} nm) des Spektrums 1. Ordnung und dem Lot?"],
            [N1[0] + "sinθ = {lk}·10⁻⁹ / ({d}·10⁻⁶) = {s:3}.", N1[1] + "sinθ = {lk}·10⁻⁹ / ({d}·10⁻⁶) = {s:3}.", N1[2] + "sinθ = {lk}·10⁻⁹ / ({d}·10⁻⁶) = {s:3}."]),
            P("", "nm", 0, ["Tayfın mordan kırmızıya eksiksiz görülebildiği en yüksek mertebe kaçtır?", "What is the highest order in which the complete spectrum from violet to red can be seen?", "Welches ist die höchste Ordnung, in der das ganze Spektrum von Violett bis Rot zu sehen ist?"],
              ["Tayfın tamamının görünmesi için en uzun dalga boyu da sinθ < 1 koşulunu sağlamalı: n·{lk} < {=1000*d} → n < {=r:2}; en yüksek mertebe {nm}.", "For the whole spectrum to appear, the longest wavelength must also satisfy sinθ < 1: n·{lk} < {=1000*d} → n < {=r:2}; the highest order is {nm}.", "Damit das ganze Spektrum erscheint, muss auch die größte Wellenlänge sinθ < 1 erfüllen: n·{lk} < {=1000*d} → n < {=r:2}; höchste Ordnung {nm}."])],
        },
        { // k5: holografik film (geçirgen ağ) — yeşil lazerle sinθ; başka lazerin ölçülen sinθ'sından dalga boyu (ters)
          vars: { N: { values: [500, 800, 1000, 1200] }, l2: { values: [405, 450, 635, 650] }, s1: "532 * N / 1000000", s2: "l2 * N / 1000000" },
          where: [ex("s2", 3)],
          figure: (v, f) => {
            const s = f.svg(340, 200), sin = (x) => Math.asin(Math.min(0.95, x)) * 180 / Math.PI;
            s.add(f.kirinimDuzenek({ x2: 326, yc: 100, xk: 52, kaynak: "lazer", kaynakEt: "λ = 532 nm", xb: 150, engel: "ag", ny: 70, dPx: Math.max(4, 6000 / v.N),
              engelEt: "N = " + f.$("N") + " " + FC(f, "çizgi/mm", "lines/mm", "Linien/mm"), engelEtAlt: true, isinlar: [{ aci: sin(v.s1), et: "n = 1", cift: true }], aciEt: "θ", merkez: true, perde: 318, perdeEt: FC(f, "duvar", "wall", "Wand") }));
            s.add(f.text(150, 14, FC(f, "holografik film", "holographic film", "Hologrammfolie"), { cls: "mut", size: 11, halo: true }));
            return s;
          },
          text: X((w) => w("Bir ürün ambalajındaki saydam holografik film, milimetresinde {N} çizgi bulunan geçirgen bir kırınım ağı gibi davranır. Filme dalga boyu 532 nm olan yeşil lazer ışığı dik gönderiliyor ve arkadaki duvarda aydınlık noktalar gözleniyor. Aşağıdaki soruları cevaplayınız.",
            "The transparent holographic film on a product package acts as a transmission grating with {N} lines per millimetre. Green laser light of wavelength 532 nm is sent perpendicularly through the film, and bright spots are seen on the wall behind. Answer the questions below.",
            "Die durchsichtige Hologrammfolie auf einer Verpackung wirkt wie ein Transmissionsgitter mit {N} Linien pro Millimeter. Grünes Laserlicht der Wellenlänge 532 nm fällt senkrecht auf die Folie, und an der Wand dahinter sieht man helle Lichtpunkte. Beantworte die folgenden Fragen.")),
          parts: [P("", "s1", 3, ["Birinci mertebe aydınlık noktanın doğrultusunun merkez doğrultusuyla yaptığı θ açısının sinüsü kaçtır?", "What is the sine of the angle θ between the direction of the first-order bright spot and the central direction?", "Wie groß ist der Sinus des Winkels θ zwischen der Richtung des hellen Punkts 1. Ordnung und der Mittelrichtung?"],
            ["d = 1/N = 1/{N} mm = {=1000000/N:0} nm; " + N1[0] + "sinθ = λ / d = 532 / {=1000000/N:0} = {s1:3}.", "d = 1/N = 1/{N} mm = {=1000000/N:0} nm; " + N1[1] + "sinθ = λ / d = 532 / {=1000000/N:0} = {s1:3}.", "d = 1/N = 1/{N} mm = {=1000000/N:0} nm; " + N1[2] + "sinθ = λ / d = 532 / {=1000000/N:0} = {s1:3}."]),
            P("nm", "l2", 0, ["Yeşil lazerin yerine başka bir lazer kullanıldığında birinci mertebe nokta için sinθ = {s2} ölçülüyor. Bu lazerin dalga boyu kaç nm'dir?", "When another laser is used instead of the green one, sinθ = {s2} is measured for the first-order spot. What is the wavelength of this laser, in nm?", "Mit einem anderen Laser statt des grünen misst man für den Punkt 1. Ordnung sinθ = {s2}. Welche Wellenlänge hat dieser Laser in nm?"],
              ["Ağ aynıdır: λ = d · sinθ = {=1000000/N:0} · {s2} = {l2} nm.", "The grating is the same: λ = d · sinθ = {=1000000/N:0} · {s2} = {l2} nm.", "Das Gitter ist dasselbe: λ = d · sinθ = {=1000000/N:0} · {s2} = {l2} nm."])],
        },
      ],
    });
  }

  // ======================================================================================
  // fiz12-dalga-gps-sinyal-acik: elektromanyetik dalga c = 3·10⁸ m/s — madde 1 sinyal gecikmesi / uzaklık, madde 2 saat hatası, dalga boyu, sürat ya da toplam süre
  // ======================================================================================
  {
    const C = ["Elektromanyetik dalgaların sürati c = 3·10⁸ m/s'dir.", "The speed of electromagnetic waves is c = 3·10⁸ m/s.", "Elektromagnetische Wellen breiten sich mit c = 3·10⁸ m/s aus."];
    const SON = [" Aşağıdaki soruları cevaplayınız.", " Answer the questions below.", " Beantworte die folgenden Fragen."];
    const Q0 = ["?", "?", "?"];
    const DK = L3("dk", "min", "min");
    QB.add({
      ...SINIF, id: "fiz12-dalga-gps-sinyal-acik", level: 2, aile: "dalga-gps-sinyal", outcome: "FİZ.12.3.7",
      type: "yazili",
      parts: [P("ms", "t1", 2, Q0, Q0), P("m", "err", 0, Q0, Q0)],
      scenarios: [
        { // k1: GPS uydusu tam tepede — sinyalin gecikmesi; alıcı saatinin hatasından uzaklık hatası
          vars: { h: { values: [20000, 20100, 20200] }, t1: "h / 300", dt: { values: [10, 20, 30, 50, 100] }, err: "0.3 * dt" },
          figure: (v, f) => {
            const s = f.svg(340, 210), ys = 176;
            s.add(f.path(`M 10 ${ys + 20} Q 170 ${ys - 22} 330 ${ys + 20}`, "obj"), f.text(60, 200, FC(f, "Dünya", "Earth", "Erde"), { cls: "mut", size: 11 }),
              f.uydu(170, 34, "GPS"), f.line(170, 44, 170, ys - 14, "dash"), f.arrow(170, 60, 170, 120, "acc", 8),
              f.rect(164, ys - 14, 12, 18, "obj", 2), f.text(184, ys - 6, FC(f, "telefon", "phone", "Handy"), { a: "start", cls: "mut", size: 11, halo: true }),
              f.dimV(232, 34, ys - 4, "h = " + f.$("h") + " km"), olceksiz(f, 330, 14));
            return s;
          },
          text: X((w) => w("GPS uyduları yeryüzünden yaklaşık h = {h} km yükseklikte dolanır ve zaman bilgisi taşıyan elektromanyetik sinyaller yayar. Bir GPS uydusu, bir telefonun tam tepesindeyken bir sinyal gönderiyor. " + C[0] + SON[0],
            "GPS satellites orbit at a height of about h = {h} km above the Earth's surface and send out electromagnetic signals that carry time information. A GPS satellite sends a signal while it is directly above a phone. " + C[1] + SON[1],
            "GPS-Satelliten umkreisen die Erde in etwa h = {h} km Höhe und senden elektromagnetische Signale mit Zeitinformation aus. Ein GPS-Satellit sendet ein Signal, während er genau über einem Handy steht. " + C[2] + SON[2])),
          parts: [P("ms", "t1", 2, ["Sinyal telefona kaç ms'de ulaşır?", "How long, in ms, does the signal take to reach the phone?", "Nach wie vielen ms erreicht das Signal das Handy?"],
            ["t = h / c = ({h}·10³ m) / (3·10⁸ m/s) = {t1:2}·10⁻³ s = {t1:2} ms.", "t = h / c = ({h}·10³ m) / (3·10⁸ m/s) = {t1:2}·10⁻³ s = {t1:2} ms.", "t = h / c = ({h}·10³ m) / (3·10⁸ m/s) = {t1:2}·10⁻³ s = {t1:2} ms."]),
            P("m", "err", 0, ["Telefonun saati uydunun saatinden {dt} ns (1 ns = 10⁻⁹ s) farklı ise telefon, sinyalin yolculuk süresini bu kadar hatalı ölçer. Bu saat hatası, uyduya olan uzaklıkta kaç m'lik hataya yol açar?", "If the phone's clock differs from the satellite's clock by {dt} ns (1 ns = 10⁻⁹ s), the phone measures the signal's travel time wrongly by this amount. How large an error, in m, does this clock error cause in the distance to the satellite?", "Weicht die Uhr des Handys um {dt} ns (1 ns = 10⁻⁹ s) von der Satellitenuhr ab, misst das Handy die Laufzeit des Signals um diesen Betrag falsch. Welchen Fehler in m verursacht dieser Uhrenfehler bei der Entfernung zum Satelliten?"],
              ["Uzaklık d = c·t olarak hesaplandığından Δd = c·Δt = 3·10⁸ · {dt}·10⁻⁹ = {err} m.", "The distance is calculated as d = c·t, so Δd = c·Δt = 3·10⁸ · {dt}·10⁻⁹ = {err} m.", "Die Entfernung wird als d = c·t berechnet, also Δd = c·Δt = 3·10⁸ · {dt}·10⁻⁹ = {err} m."])],
        },
        { // k2: yer sabit uydu üzerinden telefon görüşmesi — konuşmanın gecikmesi (yukarı + aşağı); yukarı bağlantı frekansından dalga boyu
          vars: { h: { values: [35800, 36000] }, t2: "2 * h / 300", f: { values: [4, 6, 12, 14] }, lam: "30 / f" },
          figure: (v, f) => {
            const s = f.svg(340, 210), cx = 170, cy = 300, R = 130, a = 0.42, A = [cx - R * Math.sin(a), cy - R * Math.cos(a)], B = [cx + R * Math.sin(a), cy - R * Math.cos(a)];
            s.add(f.circle(cx, cy, R, "obj"), f.text(cx, 196, FC(f, "Dünya", "Earth", "Erde"), { cls: "mut", size: 11 }), f.uydu(cx, 26, FC(f, "uydu", "satellite", "Satellit")),
              f.dot(A[0], A[1], 4), f.dot(B[0], B[1], 4), f.text(A[0] - 10, A[1] - 4, "A", { a: "end", cls: "b", halo: true }), f.text(B[0] + 10, B[1] - 4, "B", { a: "start", cls: "b", halo: true }),
              f.arrow(A[0] + 3, A[1] - 6, cx - 6, 38, "acc", 8), f.arrow(cx + 6, 38, B[0] - 3, B[1] - 6, "acc", 8),
              f.dimV(300, 40, cy - R, ""), f.text(330, 32, "h = " + f.$("h") + " km", { a: "end", halo: true, size: 12 }), f.text(60, 30, "f = " + f.$("f") + " GHz", { halo: true, size: 12 }), olceksiz(f, 330, 14));
            return s;
          },
          text: X((w) => w("Uydu telefonu kullanan A ve B kişileri, ekvator üzerinde yerden h = {h} km yükseklikteki yer sabit bir uydu aracılığıyla konuşuyor. A'nın sesini taşıyan sinyal önce uyduya gidiyor, uydu onu B'ye gönderiyor. A ile B'nin uydunun hemen hemen tam altında olduğunu ve uydunun sinyali gecikmeden aktardığını kabul ediniz. " + C[0] + SON[0],
            "Two people, A and B, using satellite phones talk via a geostationary satellite at a height of h = {h} km above the equator. The signal carrying A's voice first travels up to the satellite, which sends it on to B. Assume that A and B are almost directly below the satellite and that the satellite relays the signal without delay. " + C[1] + SON[1],
            "Zwei Personen A und B telefonieren mit Satellitentelefonen über einen geostationären Satelliten in h = {h} km Höhe über dem Äquator. Das Signal mit der Stimme von A läuft zuerst zum Satelliten, der es an B weiterleitet. Nimm an, dass A und B fast genau unter dem Satelliten sind und der Satellit das Signal ohne Verzögerung weitergibt. " + C[2] + SON[2])),
          parts: [P("ms", "t2", 1, ["A'nın sesi B'ye en az kaç ms gecikmeyle ulaşır?", "With what minimum delay, in ms, does A's voice reach B?", "Mit welcher Mindestverzögerung in ms erreicht die Stimme von A die Person B?"],
            ["Sinyal 2h yol alır: t = 2h / c = 2 · {h}·10³ / (3·10⁸) s ≈ {t2:1} ms.", "The signal travels 2h: t = 2h / c = 2 · {h}·10³ / (3·10⁸) s ≈ {t2:1} ms.", "Das Signal legt 2h zurück: t = 2h / c = 2 · {h}·10³ / (3·10⁸) s ≈ {t2:1} ms."]),
            P("cm", "lam", 2, ["A'nın telefonundan uyduya giden sinyalin frekansı {f} GHz'dir. Bu sinyalin dalga boyu kaç cm'dir?", "The signal from A's phone to the satellite has a frequency of {f} GHz. What is its wavelength, in cm?", "Das Signal von A zum Satelliten hat die Frequenz {f} GHz. Welche Wellenlänge hat es in cm?"],
              ["λ = c / f = 3·10⁸ / ({f}·10⁹) m = {lam:2}·10⁻² m = {lam:2} cm.", "λ = c / f = 3·10⁸ / ({f}·10⁹) m = {lam:2}·10⁻² m = {lam:2} cm.", "λ = c / f = 3·10⁸ / ({f}·10⁹) m = {lam:2}·10⁻² m = {lam:2} cm."])],
        },
        { // k3: Ay'daki yansıtıcıya lazer — gidiş-dönüş süresi; zaman ölçümünün belirsizliğinden uzaklık belirsizliği
          vars: { D: { values: [363000, 384000, 405000] }, tt: "2 * D / 300000", dt: { values: [10, 20, 50, 100] }, dd: "0.15 * dt" },
          figure: (v, f) => {
            const s = f.svg(340, 180);
            s.add(f.gezegen(54, 86, 36, FC(f, "Dünya", "Earth", "Erde")), f.gezegen(296, 86, 12, "", {}), f.text(296, 112, FC(f, "Ay", "Moon", "Mond"), { cls: "b", halo: true }),
              f.rect(282, 80, 4, 12, "obj"), f.arrow(92, 78, 280, 78, "acc", 8), f.arrow(280, 94, 92, 94, "ln", 8),
              f.text(186, 66, FC(f, "lazer atımı", "laser pulse", "Laserpuls"), { cls: "mut", size: 11, halo: true }),
              f.dimH(54, 296, 146, "D = " + f.$("D") + " km", true), olceksiz(f, 330, 14));
            return s;
          },
          text: X((w) => w("Ay yüzeyine bırakılmış yansıtıcılara Dünya'daki bir gözlemevinden kısa lazer atımları gönderiliyor ve yansıyan atımların dönüş süresi ölçülüyor. Ölçüm anında Dünya ile Ay arasındaki uzaklık D = {D} km'dir. " + C[0] + SON[0],
            "Short laser pulses are sent from an observatory on Earth to reflectors left on the Moon's surface, and the time for the reflected pulses to return is measured. At the time of the measurement the Earth–Moon distance is D = {D} km. " + C[1] + SON[1],
            "Von einer Sternwarte auf der Erde werden kurze Laserpulse zu Reflektoren auf der Mondoberfläche geschickt, und die Laufzeit der zurückkehrenden Pulse wird gemessen. Zum Messzeitpunkt beträgt der Abstand Erde–Mond D = {D} km. " + C[2] + SON[2])),
          parts: [P("s", "tt", 2, ["Lazer atımının yansıtıcıya gidip gözlemevine geri dönmesi kaç s sürer?", "How long, in s, does a laser pulse take to travel to the reflector and back to the observatory?", "Wie lange in s braucht ein Laserpuls bis zum Reflektor und zurück zur Sternwarte?"],
            ["Atım 2D yol alır: t = 2D / c = 2 · {D}·10³ / (3·10⁸) = {tt:2} s.", "The pulse travels 2D: t = 2D / c = 2 · {D}·10³ / (3·10⁸) = {tt:2} s.", "Der Puls legt 2D zurück: t = 2D / c = 2 · {D}·10³ / (3·10⁸) = {tt:2} s."]),
            P("mm", "dd", 1, ["Gözlemevi dönüş süresini en fazla {dt} ps (1 ps = 10⁻¹² s) hatayla ölçebiliyor. Bu ölçümle Dünya–Ay uzaklığı en fazla kaç mm hatayla belirlenir?", "The observatory can measure the return time with an error of at most {dt} ps (1 ps = 10⁻¹² s). With what maximum error, in mm, is the Earth–Moon distance determined?", "Die Sternwarte misst die Laufzeit mit einem Fehler von höchstens {dt} ps (1 ps = 10⁻¹² s). Mit welchem größten Fehler in mm wird der Abstand Erde–Mond bestimmt?"],
              ["Süre gidiş-dönüş olduğundan D = c·t/2 ve ΔD = c·Δt/2 = 3·10⁸ · {dt}·10⁻¹² / 2 = {dd:1}·10⁻³ m = {dd:1} mm.", "The time is for the round trip, so D = c·t/2 and ΔD = c·Δt/2 = 3·10⁸ · {dt}·10⁻¹² / 2 = {dd:1}·10⁻³ m = {dd:1} mm.", "Die Zeit gilt für Hin- und Rückweg, also D = c·t/2 und ΔD = c·Δt/2 = 3·10⁸ · {dt}·10⁻¹² / 2 = {dd:1}·10⁻³ m = {dd:1} mm."])],
        },
        { // k4: havalimanı radarı — yankı süresinden uçağın uzaklığı; ikinci atımın yankısından yaklaşma sürati
          vars: { t1: { values: [200, 240, 300, 400] }, dl: { values: [1, 2, 3, 4] }, T: { values: [2, 4, 5] }, t2: "t1 - dl", d1: "0.15 * t1", v: "150 * dl / T" },
          where: ["v >= 60", "v <= 300"],
          figure: (v, f) => {
            const s = f.svg(340, 200), yg = 176, ucak = (x, y) => f.poly([[x - 22, y], [x + 18, y - 3], [x + 24, y], [x + 18, y + 3]], "obj") + f.poly([[x - 2, y - 2], [x + 6, y - 14], [x + 10, y - 2]], "obj") + f.poly([[x - 18, y - 1], [x - 22, y - 9], [x - 14, y - 1]], "obj");
            s.add(f.line(8, yg, 332, yg), f.line(40, yg, 40, yg - 24), f.path(`M 24 ${yg - 34} Q 40 ${yg - 14} 56 ${yg - 34}`, "ln"), f.text(40, yg + 12, FC(f, "radar", "radar", "Radar"), { cls: "mut", size: 11 }),
              ucak(290, 44), ucak(238, 64), f.text(290, 26, "1", { cls: "b", halo: true }), f.text(238, 84, "2", { cls: "b", halo: true }),
              f.line(46, yg - 30, 268, 46, "dash"), f.line(46, yg - 30, 216, 66, "dash"), f.arrow(268, 40, 238, 52, "ln", 6),
              f.text(326, 120, "t_1 = " + f.$("t1") + " µs", { a: "end", halo: true, size: 12 }), f.text(326, 138, "t_2 = " + f.$("t2") + " µs", { a: "end", halo: true, size: 12 }),
              f.text(326, 156, FC(f, "atımlar arası ", "between pulses ", "zwischen Pulsen ") + f.$("T") + " s", { a: "end", halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Bir havalimanı radarı, doğrudan radara doğru yaklaşan bir uçağa radyo dalgası atımı gönderiyor; yankı, atım gönderildikten t<sub>1</sub> = {t1} µs sonra radara dönüyor. {T} s sonra gönderilen ikinci atımın yankısı ise t<sub>2</sub> = {t2} µs sonra dönüyor. " + C[0] + SON[0],
            "An airport radar sends a radio-wave pulse to an aircraft that is approaching the radar head-on; the echo returns t<sub>1</sub> = {t1} µs after the pulse was sent. The echo of a second pulse, sent {T} s later, returns after t<sub>2</sub> = {t2} µs. " + C[1] + SON[1],
            "Ein Flughafenradar sendet einen Radiowellenpuls zu einem Flugzeug, das direkt auf das Radar zufliegt; das Echo kommt t<sub>1</sub> = {t1} µs nach dem Senden zurück. Das Echo eines zweiten Pulses, der {T} s später gesendet wird, kommt nach t<sub>2</sub> = {t2} µs zurück. " + C[2] + SON[2])),
          parts: [P("km", "d1", 1, ["Birinci atım sırasında uçak radardan kaç km uzaktadır?", "How far from the radar, in km, is the aircraft at the time of the first pulse?", "Wie weit in km ist das Flugzeug beim ersten Puls vom Radar entfernt?"],
            ["Atım gidip döndüğü için d = c·t / 2 = 3·10⁸ · {t1}·10⁻⁶ / 2 = {d1:1}·10³ m = {d1:1} km.", "The pulse goes there and back, so d = c·t / 2 = 3·10⁸ · {t1}·10⁻⁶ / 2 = {d1:1}·10³ m = {d1:1} km.", "Der Puls läuft hin und zurück, also d = c·t / 2 = 3·10⁸ · {t1}·10⁻⁶ / 2 = {d1:1}·10³ m = {d1:1} km."]),
            P("m/s", "v", 0, ["Uçağın radara yaklaşma sürati kaç m/s'dir?", "At what speed, in m/s, is the aircraft approaching the radar?", "Mit welcher Geschwindigkeit in m/s nähert sich das Flugzeug dem Radar?"],
              ["İkinci uzaklık d<sub>2</sub> = 3·10⁸ · {t2}·10⁻⁶ / 2 = {=0.15*t2:2} km; {T} s'de uçak {=d1-0.15*t2:2} km = {=150*dl} m yaklaşmıştır: v = {=150*dl} / {T} = {v} m/s.", "Second distance d<sub>2</sub> = 3·10⁸ · {t2}·10⁻⁶ / 2 = {=0.15*t2:2} km; in {T} s the aircraft came {=d1-0.15*t2:2} km = {=150*dl} m closer: v = {=150*dl} / {T} = {v} m/s.", "Zweiter Abstand d<sub>2</sub> = 3·10⁸ · {t2}·10⁻⁶ / 2 = {=0.15*t2:2} km; in {T} s kam das Flugzeug {=d1-0.15*t2:2} km = {=150*dl} m näher: v = {=150*dl} / {T} = {v} m/s."])],
        },
        { // k5: Mars gezgini — komutun gecikmesi; komut + işlem + yanıtın toplam süresi
          vars: { D: { values: [78, 117, 180, 225, 288] }, tm: "D / 18", tau: { values: [5, 10, 15] }, top: "2 * tm + tau" },
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(f.gezegen(50, 76, 26, ""), f.text(50, 116, FC(f, "Dünya", "Earth", "Erde"), { cls: "b", halo: true }), f.gezegen(294, 76, 16, ""), f.text(294, 106, "Mars", { cls: "b", halo: true }),
              f.rect(288, 54, 12, 6, "obj", 1), f.circle(290, 62, 1.6, "obj"), f.circle(298, 62, 1.6, "obj"),
              f.arrow(80, 68, 274, 68, "acc", 8), f.arrow(274, 84, 80, 84, "ln", 8), f.text(176, 56, FC(f, "komut", "command", "Befehl"), { cls: "mut", size: 11, halo: true }),
              f.text(176, 98, FC(f, "yanıt", "reply", "Antwort"), { cls: "mut", size: 11, halo: true }), f.dimH(50, 294, 140, "D = " + f.$("D") + "·10⁶ km", true), olceksiz(f, 330, 14));
            return s;
          },
          text: X((w) => w("Mars yüzeyindeki bir gezgin ile Dünya'daki kontrol merkezi radyo dalgalarıyla haberleşiyor. Bir gün Dünya ile Mars arasındaki uzaklık D = {D}·10⁶ km'dir. " + C[0] + SON[0],
            "A rover on the surface of Mars communicates with the control centre on Earth by radio waves. On a certain day the Earth–Mars distance is D = {D}·10⁶ km. " + C[1] + SON[1],
            "Ein Rover auf der Marsoberfläche verständigt sich mit dem Kontrollzentrum auf der Erde über Radiowellen. An einem Tag beträgt der Abstand Erde–Mars D = {D}·10⁶ km. " + C[2] + SON[2])),
          parts: [P(DK, "tm", 1, ["Kontrol merkezinin gönderdiği bir komut gezgine kaç dakikada ulaşır?", "How many minutes does a command sent by the control centre take to reach the rover?", "Nach wie vielen Minuten erreicht ein Befehl des Kontrollzentrums den Rover?"],
            ["t = D / c = {D}·10⁹ m / (3·10⁸ m/s) = {=D*10/3:0} s ≈ {tm:1} dk.", "t = D / c = {D}·10⁹ m / (3·10⁸ m/s) = {=D*10/3:0} s ≈ {tm:1} min.", "t = D / c = {D}·10⁹ m / (3·10⁸ m/s) = {=D*10/3:0} s ≈ {tm:1} min."]),
            P(DK, "top", 1, ["Gezgin komutu aldıktan {tau} dakika sonra bir fotoğraf çekip hemen gönderiyor. Komut gönderildikten kaç dakika sonra fotoğraf kontrol merkezine ulaşır?", "The rover takes a photo {tau} minutes after receiving the command and sends it at once. How many minutes after the command was sent does the photo reach the control centre?", "Der Rover macht {tau} Minuten nach Empfang des Befehls ein Foto und sendet es sofort. Wie viele Minuten nach dem Senden des Befehls kommt das Foto im Kontrollzentrum an?"],
              ["Komut gidişi + bekleme + fotoğrafın dönüşü: 2t + {tau} = 2 · {tm:2} + {tau} ≈ {top:1} dk.", "Command out + waiting + photo back: 2t + {tau} = 2 · {tm:2} + {tau} ≈ {top:1} min.", "Befehl hin + Wartezeit + Foto zurück: 2t + {tau} = 2 · {tm:2} + {tau} ≈ {top:1} min."])],
        },
      ],
    });
  }
})();
