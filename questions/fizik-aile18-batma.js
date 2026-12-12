// FİZİK · enerji (11) — yumuşak zemine batma ailesi (iş–enerji teoremi, ortalama direnç kuvveti).
// orta (ters): ortalama direnç kuvveti ve batma derinliği verilmiş, bırakma yüksekliği sorulur; zor: sabit hava/kılavuz direnci altında düşme + batma, ortalama direnç kuvveti sorulur.
// K14 parti 15, aile-18, 2026-12-07. Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile18.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X } = QB.ORTAK;
  const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
  const X0 = 150;

  // ---- şekil: cisim yS seviyesine (ilk temas) h yükseklikten bırakılır, d kadar batar. ppm: px/m (h ve d aynı ölçekte). ----
  // k: 1 kazık çakıcı · 2 dalış havuzu · 3 yüksek atlama minderi · 4 kar yığını · 5 çadır kazığı
  const SC = {
    1: { ppm: 40, G: 150, pt: 34, bh: 28, bw: 30 },
    2: { ppm: 20, G: 140, pt: 0, bh: 36, bw: 14 },
    3: { ppm: 40, G: 150, pt: 34, bh: 44, bw: 22 },
    4: { ppm: 25, G: 136, pt: 0, bh: 40, bw: 16 },
    5: { ppm: 110, G: 150, pt: 30, bh: 30, bw: 40 },
  };
  // gövdeler: (f, yb = alt kenar, gh = hayalet, cx = merkez x)
  const govde = {
    1: (f, yb, gh, cx) => f.rect(cx - 15, yb - 28, 30, 28, gh ? "ghost" : "obj", 2) + (gh ? "" : f.line(cx - 15, yb - 20, cx + 15, yb - 20, "thin")),
    2: (f, yb, gh, cx) => gh ? f.rect(cx - 7, yb - 36, 14, 36, "ghost", 4) : f.kisi(cx, yb, 36, 1),
    3: (f, yb, gh, cx) => gh ? f.rect(cx - 11, yb - 44, 22, 44, "ghost", 4) : f.kisi(cx, yb, 44, 1),
    4: (f, yb, gh, cx) => gh ? f.rect(cx - 8, yb - 40, 16, 40, "ghost", 4) : f.kisi(cx, yb, 40, 1) + f.line(cx - 14, yb + 1, cx + 14, yb + 1, "ln thick"),
    5: (f, yb, gh, cx) => gh ? f.rect(cx - 20, yb - 30, 40, 30, "ghost", 2) : f.rect(cx - 20, yb - 22, 40, 22, "obj", 2) + f.line(cx + 20, yb - 12, cx + 54, yb - 30, "ln thick"),
  };
  const env = {
    1: (f, S, yS, yg, yb) => f.zemin("plain", 10, 330, S.G) + f.rect(X0 - 5, yS, 10, S.G - yS + 38, "obj") + f.line(X0 - 18, 6, X0 - 18, yS - 4, "thin") + f.line(X0 + 18, 6, X0 + 18, yS - 4, "thin"),
    2: (f, S, yS, yg, yb) => f.rect(10, yb, 14, S.G + 56 - yb, "obj") + f.rect(10, yb, 170, 7, "obj") + f.polyline([[96, S.G], [96, S.G + 56], [322, S.G + 56], [322, S.G]], "ln thick") + f.su(96, 322, S.G) + f.ground(10, 96, S.G + 56) + f.ground(322, 332, S.G + 56),
    3: (f, S, yS, yg, yb) => f.ground(10, 330, S.G) + f.rect(X0 - 62, yS, 124, S.G - yS, "obj", 5) + f.line(X0 - 62, yg, X0 + 62, yg, "dash"),
    4: (f, S, yS, yg, yb) => f.line(10, yb, X0 - 4, yb) + f.duvar(X0 - 4, yb, S.G, -1) + f.rect(X0 - 4, S.G, 334 - X0, 46, "liq") + f.line(X0 - 4, S.G, 330, S.G, "liq-edge") + f.ground(X0 - 4, 330, S.G + 46),
    5: (f, S, yS, yg, yb) => f.zemin("plain", 10, 330, S.G) + f.rect(X0 - 4, yS, 8, S.G - yS + 30, "obj"),
  };
  const bat = (k, mod) => (v, f) => {
    const S = SC[k], dm = v.dm, hv = mod === "orta" ? v.hh : v.h, yS = S.G - S.pt, hp = hv * S.ppm, dp = dm * S.ppm, yb = yS - hp, yg = yS + dp;
    const cx0 = k === 4 ? X0 - 18 : X0, cx1 = k === 4 ? X0 + 16 : X0;
    const s = f.svg(340, 196), sol = k !== 2;
    s.add(env[k](f, S, yS, yg, yb), govde[k](f, yb, false, cx0), govde[k](f, yg, true, cx1));
    // yükseklik ve batma ölçüleri (h: bırakma konumu ile ilk temas seviyesi arası; d: ilk temastan durma konumuna)
    const xh = k === 2 ? 70 : X0 - 74;
    s.add(f.line(xh - (sol ? 0 : 0), yb, X0 - 24, yb, "dash"), f.line(xh, yS, X0 - 24, yS, "dash"), f.dimV(xh, yb, yS, mod === "orta" ? "h = ?" : "h = " + f.n(v.h) + " m", sol, true));
    s.add(f.line(X0 + 24, yS, X0 + 78, yS, "dash"), f.line(X0 + 24, yg, X0 + 78, yg, "dash"), f.dimV(X0 + 78, yS, yg, "d = " + f.n(v.d) + (k === 2 ? " m" : " cm"), false, true));
    s.add(f.text(8, 10, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }));
    if (mod === "orta") s.add(f.text(8, 26, v.Fk !== undefined ? "F = " + f.n(v.Fk) + " kN" : "F = " + f.n(v.F) + " N", { a: "start", halo: true }));
    else s.add(f.text(8, 26, "f = " + f.n(v.f) + " N", { a: "start", halo: true }), f.text(332, 10, "F = ?", { a: "end", halo: true }));
    return s;
  };

  // ====== ORTA: F ve d verilir → bırakma yüksekliği h = (F − m·g)·d / (m·g) ======
  const HO = "(F - m * 10) * dm / (m * 10)";
  const dOrta = ["F * dm / (m * 10)", "F * dm / (m * 10) + dm", "F * dm / (2 * m * 10)", "(F - m * 10) / (m * 10)"];
  QB.add({
    id: "fiz11-enerji-batma-orta", subject: "fizik", topic: "enerji", grade: 11, level: 2,
    aile: "enerji-batma", outcome: "FİZ.12.2.4",
    answer: HO, unit: "m", decimals: 2, distractors: dOrta,
    steps: X((w) => [
      w("Cisim durgun hâlden bırakılıp zeminde durduğundan kinetik enerji değişimi sıfırdır: toplam iş sıfır. Yerçekimi toplam h + d kadar yol boyunca (bırakma noktasından durma noktasına) pozitif iş yapar; direnç kuvveti yalnız batarken d boyunca negatif iş yapar.", "The body starts and ends at rest, so the change in kinetic energy is zero: the total work is zero. Gravity does positive work over the whole drop h + d (from release to rest); the resistive force does negative work only over the penetration d.", "Der Körper startet und endet in Ruhe, die Änderung der kinetischen Energie ist null: die Gesamtarbeit ist null. Die Gewichtskraft leistet über den gesamten Weg h + d (vom Loslassen bis zum Stillstand) positive Arbeit; die Widerstandskraft leistet nur beim Eindringen auf der Strecke d negative Arbeit."),
      w("m·g·(h + d) − F·d = 0 → h = F·d/(m·g) − d = (F − m·g)·d/(m·g). Burada d = {=dm:2} m ve m·g = {=m*10:0} N.", "m·g·(h + d) − F·d = 0 → h = F·d/(m·g) − d = (F − m·g)·d/(m·g). Here d = {=dm:2} m and m·g = {=m*10:0} N.", "m·g·(h + d) − F·d = 0 → h = F·d/(m·g) − d = (F − m·g)·d/(m·g). Dabei ist d = {=dm:2} m und m·g = {=m*10:0} N."),
      w("h = ({=F:0} − {=m*10:0})·{=dm:2} / {=m*10:0} = {=(F-m*10)*dm/(m*10):2} m.", "h = ({=F:0} − {=m*10:0})·{=dm:2} / {=m*10:0} = {=(F-m*10)*dm/(m*10):2} m.", "h = ({=F:0} − {=m*10:0})·{=dm:2} / {=m*10:0} = {=(F-m*10)*dm/(m*10):2} m.")]),
    scenarios: [
      { // k1 kazık çakıcı
        vars: { m: { values: [1000, 1500, 2000] }, d: { values: [15, 20, 25] }, Fk: { values: [100, 150, 200, 250] }, F: "Fk * 1000", dm: "d / 100", hh: HO.replace("F", "Fk * 1000") },
        where: [ex(HO.replace("F", "Fk * 1000"), 2), "hh >= 0.8", "hh <= 2"], unit: "m", figure: bat(1, "orta"),
        text: X((w) => w("Bir kazık çakma makinesinin kütlesi {m} kg olan çekici, düşey kılavuzlarda sürtünmesiz biçimde serbest bırakılıyor, kazığın üstüne düşüp kazığı {d} cm çakıyor. Çekiç ile kazık bu hareket boyunca birlikte kabul edilsin (kazığın kütlesini ve çarpışmadaki enerji kaybını ihmal edin); zeminin ortalama direnç kuvveti {Fk} kN'dur. g = 10 m/s². Çekiç, kazığın üst ucundan kaç m yükseklikten bırakılmıştır?",
          "The hammer of a pile driver, of mass {m} kg, is released on vertical guides without friction, falls onto a pile and drives it {d} cm into the ground. Treat hammer and pile as one body during this motion (ignore the mass of the pile and the energy lost in the impact); the average resisting force of the ground is {Fk} kN. g = 10 m/s². From what height above the top of the pile, in m, was the hammer released?",
          "Der Rammbär einer Ramme mit der Masse {m} kg wird an senkrechten Führungen reibungsfrei losgelassen, fällt auf einen Pfahl und treibt ihn {d} cm in den Boden. Rammbär und Pfahl sollen während der Bewegung als ein Körper gelten (Pfahlmasse und Energieverlust beim Stoß vernachlässigen); die mittlere Widerstandskraft des Bodens beträgt {Fk} kN. g = 10 m/s². Aus welcher Höhe über dem Pfahlkopf (in m) wurde der Rammbär losgelassen?")),
      },
      { // k2 dalış
        vars: { m: { values: [50, 60, 70, 80] }, d: { values: [1.5, 2, 2.5] }, F: { values: [1000, 1200, 1400, 1500, 1800, 2000, 2400, 3000] }, dm: "d", hh: HO },
        where: [ex(HO, 2), "hh >= 2", "hh <= 5"], unit: "m", figure: bat(2, "orta"),
        text: X((w) => w("Kütlesi {m} kg olan bir sporcu, yüzme havuzunun kenarındaki bir atlama kulesinden durgun hâlde kendini bırakıp ayakları üzerine suya dik biçimde düşüyor ve suda {d} m batıp duruyor. Havadaki direnci ihmal edin; suyun sporcuya uyguladığı ortalama direnç kuvveti (kaldırma dâhil) {F} N'dur. g = 10 m/s². Atlama platformu su yüzeyinden kaç m yüksektedir?",
          "An athlete of mass {m} kg lets go from rest on a diving tower beside a pool, falls vertically into the water feet first and sinks {d} m before stopping. Ignore air resistance; the average resisting force of the water on the athlete (buoyancy included) is {F} N. g = 10 m/s². How high above the water surface, in m, is the platform?",
          "Eine Sportlerin der Masse {m} kg lässt sich aus der Ruhe von einem Sprungturm am Becken fallen, taucht senkrecht mit den Füßen voran ins Wasser ein und sinkt {d} m ein, bevor sie stoppt. Luftwiderstand vernachlässigen; die mittlere Widerstandskraft des Wassers auf die Sportlerin (Auftrieb eingeschlossen) beträgt {F} N. g = 10 m/s². Wie hoch über der Wasseroberfläche liegt die Plattform (in m)?")),
      },
      { // k3 yüksek atlama minderi
        vars: { m: { values: [50, 60, 70] }, d: { values: [15, 20, 25, 30] }, F: { values: [2000, 2500, 3000, 4000, 5000, 6000, 7000] }, dm: "d / 100", hh: HO },
        where: [ex(HO, 2), "hh >= 0.8", "hh <= 1.6"], unit: "m", figure: bat(3, "orta"),
        text: X((w) => w("Kütlesi {m} kg olan bir yüksek atlama sporcusu, çıtanın üstünde ağırlık merkezi anlık durgunken mindere düşey biçimde düşüyor; minder {d} cm çökerek sporcuyu durduruyor ve sporcuya ortalama {F} N'luk direnç kuvveti uyguluyor. Hava direnci önemsizdir, g = 10 m/s². Çıtanın üstündeki bu anda sporcunun ağırlık merkezi, mindere değdiği andaki konumundan kaç m yüksektedir?",
          "A high jumper of mass {m} kg falls vertically onto the mat from the instant her centre of mass is momentarily at rest above the bar; the mat compresses {d} cm and stops her, exerting an average resisting force of {F} N. Air resistance is negligible, g = 10 m/s². At that instant above the bar, how high is her centre of mass above its position when she first touches the mat, in m?",
          "Eine Hochspringerin der Masse {m} kg fällt, ab dem Moment in dem ihr Schwerpunkt über der Latte kurz ruht, senkrecht auf die Matte; die Matte wird {d} cm eingedrückt und bremst sie mit einer mittleren Widerstandskraft von {F} N ab. Luftwiderstand ist vernachlässigbar, g = 10 m/s². Wie hoch (in m) liegt ihr Schwerpunkt in diesem Moment über der Lage beim ersten Mattenkontakt?")),
      },
      { // k4 kar yığını
        vars: { m: { values: [50, 60, 70, 80] }, d: { values: [40, 50, 60, 80] }, F: { values: [1500, 2000, 2500, 3000, 3500, 4000] }, dm: "d / 100", hh: HO },
        where: [ex(HO, 2), "hh >= 2", "hh <= 3.6"], unit: "m", figure: bat(4, "orta"),
        text: X((w) => w("Kütlesi {m} kg olan bir kayakçı, bir yamacın kenarından durgun hâlden düşey biçimde kendini bırakıyor ve derin bir kar yığınına inip karda {d} cm batarak duruyor. Karın kayakçıya uyguladığı ortalama direnç kuvveti {F} N'dur; hava direnci önemsizdir, g = 10 m/s². Yamaç kenarı kar yüzeyinden kaç m yüksektedir?",
          "A skier of mass {m} kg drops vertically from rest off the edge of a slope into a deep snowdrift and stops after sinking {d} cm into the snow. The average resisting force of the snow on the skier is {F} N; air resistance is negligible, g = 10 m/s². How high above the snow surface is the edge of the slope, in m?",
          "Ein Skifahrer der Masse {m} kg lässt sich aus der Ruhe senkrecht von der Kante eines Hangs in eine tiefe Schneewehe fallen und kommt nach {d} cm Einsinken im Schnee zum Stehen. Die mittlere Widerstandskraft des Schnees auf den Skifahrer beträgt {F} N; Luftwiderstand ist vernachlässigbar, g = 10 m/s². Wie hoch über der Schneeoberfläche liegt die Hangkante (in m)?")),
      },
      { // k5 çadır kazığı
        vars: { m: { values: [1, 1.5, 2] }, d: { values: [5, 8, 10] }, F: { values: [150, 200, 250, 300, 400] }, dm: "d / 100", hh: HO },
        where: [ex(HO, 2), "hh >= 0.3", "hh <= 0.7"], unit: "m", figure: bat(5, "orta"),
        text: X((w) => w("Kütlesi {m} kg olan bir tokmak, bir çadır kazığının üst ucuna düşey biçimde durgun hâlden bırakılıyor ve kazığı toprağa {d} cm çakıyor. Tokmak ile kazık birlikte hareket eder (kazığın kütlesini ve çarpışmadaki enerji kaybını ihmal edin); toprağın ortalama direnç kuvveti {F} N'dur. g = 10 m/s². Tokmak, kazığın üst ucundan kaç m yükseklikten bırakılmıştır?",
          "A mallet of mass {m} kg is released vertically from rest above a tent stake and drives it {d} cm into the ground. Mallet and stake move together (ignore the mass of the stake and the energy lost in the impact); the average resisting force of the soil is {F} N. g = 10 m/s². From what height above the top of the stake, in m, was the mallet released?",
          "Ein Holzhammer der Masse {m} kg wird senkrecht aus der Ruhe über einem Zelthering losgelassen und treibt ihn {d} cm in den Boden. Hammer und Hering bewegen sich zusammen (Heringsmasse und Energieverlust beim Stoß vernachlässigen); die mittlere Widerstandskraft des Bodens beträgt {F} N. g = 10 m/s². Aus welcher Höhe über dem Heringskopf (in m) wurde der Hammer losgelassen?")),
      },
    ],
  });

  // ====== ZOR: sabit direnç f altında h kadar düşme + d kadar batma → ortalama direnç F = m·g + (m·g − f)·h/d ======
  const FZ = "m * 10 + (m * 10 - f) * h / dm";
  const dZor = (dv) => [`(m * 10 + (m * 10) * h / dm) / ${dv}`, `((m * 10 - f) * h / dm) / ${dv}`, `((m * 10 - f) * (h + dm) / dm) / ${dv}`, `(m * 10 + (m * 10 + f) * h / dm) / ${dv}`];
  const zorSc = (o) => ({ vars: o.vars, where: [ex(`(${FZ}) / ${o.dv}`, o.dec)].concat(o.where || []), unit: o.unit, decimals: o.dec, answer: `(${FZ}) / ${o.dv}`, distractors: dZor(o.dv), figure: bat(o.k, "zor"), text: o.text });
  QB.add({
    id: "fiz11-enerji-batma-zor", subject: "fizik", topic: "enerji", grade: 11, level: 3,
    aile: "enerji-batma", outcome: "FİZ.12.2.5",
    answer: FZ, unit: "N", decimals: 0, distractors: dZor(1),
    steps: X((w) => [
      w("1. adım (düşme): net kuvvet m·g − f olduğundan çarpma anındaki kinetik enerji E<sub>k</sub> = (m·g − f)·h = ({=m*10:0} − {f})·{h} = {=(m*10-f)*h:1} J.", "Step 1 (fall): the net force is m·g − f, so the kinetic energy at impact is E<sub>k</sub> = (m·g − f)·h = ({=m*10:0} − {f})·{h} = {=(m*10-f)*h:1} J.", "Schritt 1 (Fall): Die Nettokraft ist m·g − f, also ist die kinetische Energie beim Aufprall E<sub>k</sub> = (m·g − f)·h = ({=m*10:0} − {f})·{h} = {=(m*10-f)*h:1} J."),
      w("2. adım (batma): kinetik enerji, batarken net iş (F − m·g)·d ile sıfırlanır: (F − m·g)·d = E<sub>k</sub>. Burada d = {=dm:2} m.", "Step 2 (penetration): the kinetic energy is removed by the net work (F − m·g)·d while sinking: (F − m·g)·d = E<sub>k</sub>. Here d = {=dm:2} m.", "Schritt 2 (Eindringen): Die kinetische Energie wird beim Einsinken durch die Nettoarbeit (F − m·g)·d abgebaut: (F − m·g)·d = E<sub>k</sub>. Dabei ist d = {=dm:2} m."),
      w("F = m·g + (m·g − f)·h/d = {=m*10:0} + {=(m*10-f)*h:1} / {=dm:2} = {=m*10+(m*10-f)*h/dm:0} N.", "F = m·g + (m·g − f)·h/d = {=m*10:0} + {=(m*10-f)*h:1} / {=dm:2} = {=m*10+(m*10-f)*h/dm:0} N.", "F = m·g + (m·g − f)·h/d = {=m*10:0} + {=(m*10-f)*h:1} / {=dm:2} = {=m*10+(m*10-f)*h/dm:0} N.")]),
    scenarios: [
      zorSc({ k: 1, dv: 1, dec: 0, unit: "N", vars: { m: { values: [1000, 1500, 2000] }, f: { values: [500, 1000, 1500] }, h: { values: [1, 1.5, 2] }, d: { values: [15, 20, 25] }, dm: "d / 100" },
        text: X((w) => w("Bir kazık çakma makinesinin kütlesi {m} kg olan çekici, düşey kılavuzlarda kazığın {h} m üstünden durgun hâlden bırakılıyor; kılavuzlardaki sabit {f} N sürtünme kuvveti yalnız düşüş boyunca etkilidir. Çekiç kazığı {d} cm çakıyor. Çekiç ile kazık batma sırasında birlikte hareket eder (kazığın kütlesini ve çarpışmadaki enerji kaybını ihmal edin), g = 10 m/s². Zeminin ortalama direnç kuvveti kaç N'dur?",
          "A pile-driver hammer of mass {m} kg is released from rest {h} m above a pile, sliding on vertical guides; the constant {f} N friction force of the guides acts only during the fall. The hammer drives the pile {d} cm into the ground. Hammer and pile move together while sinking (ignore the mass of the pile and the energy lost in the impact), g = 10 m/s². What is the average resisting force of the ground, in N?",
          "Ein Rammbär der Masse {m} kg wird aus der Ruhe {h} m über einem Pfahl losgelassen und gleitet an Führungen; deren konstante Reibungskraft von {f} N wirkt nur während des Falls. Er treibt den Pfahl {d} cm in den Boden. Rammbär und Pfahl bewegen sich beim Einsinken zusammen (Pfahlmasse und Energieverlust beim Stoß vernachlässigen), g = 10 m/s². Wie groß ist die mittlere Widerstandskraft des Bodens in N?")) }),
      zorSc({ k: 2, dv: 1, dec: 0, unit: "N", vars: { m: { values: [50, 60, 70] }, f: { values: [20, 30, 40] }, h: { values: [3, 4, 5] }, d: { values: [1.5, 2] }, dm: "d" },
        text: X((w) => w("Kütlesi {m} kg olan bir sporcu, yüzme havuzunun {h} m yüksekteki atlama kulesinden durgun hâlde kendini bırakıyor ve ayakları üstüne suya dik biçimde düşüyor. Havadaki ortalama direnç kuvveti {f} N'dur; sporcu suda {d} m batıp duruyor. g = 10 m/s². Suyun sporcuya uyguladığı ortalama direnç kuvveti (kaldırma dâhil) kaç N'dur?",
          "An athlete of mass {m} kg lets go from rest on a diving tower {h} m high and falls vertically into the pool feet first. The average air resistance is {f} N; the athlete sinks {d} m into the water before stopping. g = 10 m/s². What is the average resisting force of the water on the athlete (buoyancy included), in N?",
          "Eine Sportlerin der Masse {m} kg lässt sich aus der Ruhe von einem {h} m hohen Sprungturm fallen und taucht senkrecht mit den Füßen voran ins Becken ein. Der mittlere Luftwiderstand beträgt {f} N; sie sinkt {d} m ins Wasser ein, bevor sie stoppt. g = 10 m/s². Wie groß ist die mittlere Widerstandskraft des Wassers auf die Sportlerin (Auftrieb eingeschlossen) in N?")) }),
      zorSc({ k: 3, dv: 1, dec: 0, unit: "N", vars: { m: { values: [50, 60, 70] }, f: { values: [10, 15, 20] }, h: { values: [1, 1.25, 1.5] }, d: { values: [20, 25, 30] }, dm: "d / 100" },
        text: X((w) => w("Kütlesi {m} kg olan bir yüksek atlama sporcusunun ağırlık merkezi, çıtanın üstünde durgun hâlde iken mindere değeceği konumdan {h} m yüksektedir. Hava direnci ortalama {f} N'dur. Sporcu mindere düşey biçimde iniyor ve minder {d} cm çökerek onu durduruyor. g = 10 m/s². Minderin sporcuya uyguladığı ortalama direnç kuvveti kaç N'dur?",
          "A high jumper of mass {m} kg has a centre of mass {h} m above its position at first contact with the mat while momentarily at rest above the bar. Air resistance averages {f} N. The jumper lands on the mat vertically and the mat compresses {d} cm while stopping the jumper. g = 10 m/s². What is the average resisting force of the mat on the jumper, in N?",
          "Der Schwerpunkt einer Hochspringerin der Masse {m} kg liegt, wenn sie über der Latte kurz ruht, {h} m höher als beim ersten Mattenkontakt. Der Luftwiderstand beträgt im Mittel {f} N. Die Sportlerin landet senkrecht auf der Matte, die sich {d} cm eindrückt und sie abbremst. g = 10 m/s². Wie groß ist die mittlere Widerstandskraft der Matte auf die Sportlerin in N?")) }),
      zorSc({ k: 4, dv: 1, dec: 0, unit: "N", vars: { m: { values: [50, 60, 70, 80] }, f: { values: [20, 30, 40] }, h: { values: [2, 2.5, 3, 3.5] }, d: { values: [40, 50, 60, 80] }, dm: "d / 100" },
        text: X((w) => w("Kütlesi {m} kg olan bir kayakçı, kar yüzeyinden {h} m yüksekteki bir yamaç kenarından durgun hâlden düşey biçimde kendini bırakıyor; havadaki ortalama direnç kuvveti {f} N'dur. Kayakçı derin kar yığınına inip karda {d} cm batarak duruyor. g = 10 m/s². Karın kayakçıya uyguladığı ortalama direnç kuvveti kaç N'dur?",
          "A skier of mass {m} kg drops vertically from rest off a slope edge {h} m above the snow surface; the average air resistance is {f} N. The skier lands in a deep snowdrift and stops after sinking {d} cm. g = 10 m/s². What is the average resisting force of the snow on the skier, in N?",
          "Ein Skifahrer der Masse {m} kg lässt sich aus der Ruhe senkrecht von einer {h} m über der Schneeoberfläche liegenden Hangkante fallen; der mittlere Luftwiderstand beträgt {f} N. Er landet in einer tiefen Schneewehe und kommt nach {d} cm Einsinken zum Stehen. g = 10 m/s². Wie groß ist die mittlere Widerstandskraft des Schnees auf den Skifahrer in N?")) }),
      zorSc({ k: 5, dv: 1, dec: 0, unit: "N", vars: { m: { values: [1, 1.5, 2] }, f: { values: [0.5, 1, 2] }, h: { values: [0.3, 0.4, 0.5, 0.6] }, d: { values: [5, 8, 10] }, dm: "d / 100" },
        text: X((w) => w("Kütlesi {m} kg olan bir tokmak, bir çadır kazığının {h} m üstünden durgun hâlden düşey biçimde bırakılıyor; havadaki direnç kuvveti {f} N'dur. Tokmak ile kazık birlikte hareket ederek kazığı toprağa {d} cm çakıyor (kazığın kütlesini ve çarpışmadaki enerji kaybını ihmal edin), g = 10 m/s². Toprağın ortalama direnç kuvveti kaç N'dur?",
          "A mallet of mass {m} kg is released vertically from rest {h} m above a tent stake; the air resistance is {f} N. Mallet and stake move together and drive the stake {d} cm into the ground (ignore the mass of the stake and the energy lost in the impact), g = 10 m/s². What is the average resisting force of the soil, in N?",
          "Ein Holzhammer der Masse {m} kg wird senkrecht aus der Ruhe {h} m über einem Zelthering losgelassen; der Luftwiderstand beträgt {f} N. Hammer und Hering bewegen sich zusammen und treiben den Hering {d} cm in den Boden (Heringsmasse und Energieverlust beim Stoß vernachlässigen), g = 10 m/s². Wie groß ist die mittlere Widerstandskraft des Bodens in N?")) }),
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
