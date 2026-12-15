// FİZİK · Serbest düşme ve düşey atış (11. sınıf, Maarif FİZ.11.1.1–11.1.2, 11.1.8) — k1011 (10–11. sınıf eksik hücreler):
// düşey hareketin hız–zaman grafiği (alan ve eğim), cetvel yakalama ile tepki süresi, limit hız, düşey aşağı atış,
// stroboskop fotoğrafında eşit zaman aralıkları ve gök cisimlerinde düşme süresi oranı.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-k1011.js) yeniden hesaplar. Yukarı yön + alınır; g = 10 m/s².
(function () {
  "use strict";
  const { X, FC } = QB.ORTAK;

  // Düşey hareketin hız–zaman grafiği. o: {pts [[t, v]], tmax, vmin, vmax, xt, yt, ad {değer: yazı}, not}
  const vtFig = (f, o) => {
    const s = f.svg(340, 220), ad = o.ad || {};
    s.add(f.graph({ x: 74, y: 34, w: 196, h: 140, xmax: o.tmax, ymin: o.vmin || 0, ymax: o.vmax, xticks: o.xt, yticks: o.yt,
      fx: (t) => (ad["t" + t] !== undefined ? ad["t" + t] : f.n(t)), fy: (v) => (ad["v" + v] !== undefined ? ad["v" + v] : f.n(v)),
      xLabel: "t (s)", yLabel: "v (m/s)", pts: o.pts }));
    if (o.not) s.add(f.text(334, 16, o.not, { a: "end", cls: "mut", halo: true }));
    return s;
  };
  // Cetvel (ya da kâğıt para, top) yakalama: solda bırakılırken, sağda yakalandığında; parmak hizası kesikli çizgi.
  // o: {tip "cetvel"|"para"|"top", d (cm, ölçek için), k (px/cm), dLab, not, ek (s) => ek çizim}
  const cetvelFig = (f, o) => {
    const s = f.svg(340, 230), y0 = 130, k = o.k || 1.8, p = Math.min(96, o.d * k), tip = o.tip || "cetvel";
    s.add(f.dashed(30, y0, 310, y0));
    const parmak = (cx, hw, y) => f.rect(cx - hw - 9, y - 5, 7, 10, "obj", 2) + f.rect(cx + hw + 2, y - 5, 7, 10, "obj", 2);
    [[100, 0], [240, p]].forEach(([cx, dy], i) => {
      if (tip === "top") { s.add(f.circle(cx, y0 - 13 + dy, 12)); s.add(parmak(cx, i ? 12 : 18, y0)); return; }
      const hw = tip === "para" ? 18 : 8, L = tip === "para" ? 70 : 100;
      s.add(f.rect(cx - hw, y0 - L + dy, 2 * hw, L, "obj", 1));
      if (tip === "cetvel") for (let c = 10; c * 1.8 < L; c += 10) s.add(f.line(cx - hw, y0 + dy - c * 1.8, cx - hw + 6, y0 + dy - c * 1.8, "thin"));
      else s.add(f.rect(cx - hw + 5, y0 - L + dy + 8, 2 * hw - 10, L - 16, "thin", 2));
      s.add(parmak(cx, hw + (i ? 0 : 6), y0));
    });
    s.add(f.text(100, 14, o.ust1 || FC(f, "bırakılırken", "when released", "beim Loslassen"), { cls: "mut" }));
    s.add(f.text(240, 14, o.ust2 || FC(f, "yakalandığında", "when caught", "beim Fangen"), { cls: "mut" }));
    s.add(f.text(100, y0 + 18, FC(f, "parmak hizası", "finger level", "Fingerhöhe"), { cls: "mut", halo: true }));
    const xd = tip === "top" ? 272 : (tip === "para" ? 276 : 266);
    s.add(f.dimV(xd, y0, y0 + p, o.dLab));
    if (o.not) s.add(f.text(14, 205, o.not, { a: "start", cls: "mut", halo: true }));
    if (o.ek) o.ek(s);
    return s;
  };
  // Yol: aracın tepki ve fren yolları. o: {s1, s2 (m), v etiketi, arac}
  const yolFig = (f, o) => {
    const s = f.svg(340, 152), yz = 104, x0 = 60, sc = 240 / (o.s1 + o.s2), x1 = x0 + o.s1 * sc, x2 = x1 + o.s2 * sc;
    s.add(f.ground(10, 330, yz), f.arrow(16, 54, 58, 54, "acc"), f.text(37, 38, o.v, { halo: true }));
    if (o.motor) s.add(f.circle(22, yz - 8, 8), f.circle(50, yz - 8, 8), f.poly([[22, yz - 8], [32, yz - 22], [48, yz - 22], [50, yz - 8]], "obj"), f.line(46, yz - 22, 50, yz - 32));
    else s.add(f.car(14, yz - 4, 46));
    if (o.isik) s.add(f.line(328, yz, 328, yz - 44), f.rect(321, yz - 74, 14, 30, "obj", 3), f.circle(328, yz - 66, 4), f.circle(328, yz - 52, 4, "thin"));
    s.add(f.dashed(x1, yz - 30, x1, yz), f.dashed(x2, yz - 30, x2, yz));
    s.add(f.text(x1, yz - 38, FC(f, "fren", "brake", "Bremse"), { cls: "mut", halo: true }), f.text(x2, yz - 38, FC(f, "durur", "stops", "steht"), { cls: "mut", halo: true }));
    s.add(f.dimH(x0, x1, 128, FC(f, "tepki yolu", "reaction distance", "Reaktionsweg"), true), f.dimH(x1, x2, 128, FC(f, "fren yolu", "braking distance", "Bremsweg"), true));
    return s;
  };
  // Düşey sahne: yapı + cisimler + yükseklik ölçüsü. o: {yapi "bina"|"kule"|"kaya"|"heli"|"yuzey", hpx, ob [{x, dy, et, ok "asagi"|"yukari", okEt}], h, xd, not, not2}
  const dikeySahne = (f, o) => {
    const s = f.svg(340, 220), yz = 196, yT = yz - o.hpx;
    s.add(f.ground(20, 320, yz));
    if (o.yapi === "bina") { s.add(f.rect(40, yT, 70, o.hpx, "obj")); for (let y = yT + 14; y < yz - 16; y += 26) s.add(f.rect(52, y, 14, 12, "thin"), f.rect(84, y, 14, 12, "thin")); }
    else if (o.yapi === "kule") s.add(f.kule(80, yT, yz));
    else if (o.yapi === "kaya") s.add(f.poly([[20, yz], [20, yT], [104, yT], [116, yz]], "obj"));
    else if (o.yapi === "heli") s.add(f.helikopter(96, yT - 12));
    (o.ob || []).forEach((b) => {
      const y = yT + (b.dy || -8);
      s.add(f.circle(b.x, y, 7));
      if (b.et) s.add(f.text(b.x - 12, y, b.et, { a: "end", cls: "b", halo: true }));
      if (b.ok === "asagi") s.add(f.arrow(b.x, y + 10, b.x, y + 40, "acc"), f.text(b.x + 8, y + 28, b.okEt, { a: "start", halo: true }));
      if (b.ok === "yukari") s.add(f.arrow(b.x, y - 10, b.x, y - 40, "acc"), f.text(b.x + 8, y - 28, b.okEt, { a: "start", halo: true }));
    });
    if (o.h) s.add(f.dimV(o.xd || 236, yT, yz, o.h));
    if (o.not) s.add(f.text(330, 18, o.not, { a: "end", cls: "mut", halo: true }));
    if (o.not2) s.add(f.text(330, 36, o.not2, { a: "end", cls: "mut", halo: true }));
    return s;
  };
  // Damlalar: kaynak + düşen damlalar (konumlar ölçekli) + aralık ölçüleri.
  // o: {kaynak "musluk"|"tavan"|"oluk"|"dus", y [düşülen yol, m], et [etiket], olc [{a, b, et}], zemin (m), not, not2}
  const damlaFig = (f, o) => {
    const s = f.svg(340, 230), x = 150, y0 = 44, ymax = o.zemin || Math.max(...o.y), k = 160 / (ymax || 1);
    if (o.kaynak === "tavan") s.add(f.line(60, 30, 240, 30), f.poly([[x - 10, 30], [x + 10, 30], [x, y0 - 6]], "obj"));
    else if (o.kaynak === "oluk") s.add(f.rect(60, 22, 110, 12, "obj", 2), f.line(x, 34, x, y0 - 6));
    else if (o.kaynak === "dus") s.add(f.line(x, 10, x, 24), f.rect(x - 22, 24, 44, 10, "obj", 3));
    else s.add(f.rect(70, 18, 90, 10, "obj", 2), f.rect(x - 6, 28, 12, 10, "obj", 1));
    if (o.kaynak === "tavan") for (let xx = 64; xx <= 240; xx += 10) s.add(f.line(xx, 29, xx - 7, 22, "thin"));
    if (o.zemin) s.add(f.ground(60, 260, y0 + o.zemin * k + 6));
    o.y.forEach((yy, i) => {
      const py = y0 + yy * k;
      s.add(f.circle(x, py, 4.5));
      const yakin = i > 0 && (yy - o.y[i - 1]) * k < 16 && !(i > 1 && (o.y[i - 1] - o.y[i - 2]) * k < 16);
      if (o.et && o.et[i]) s.add(yakin ? f.text(x + 9, py, o.et[i], { a: "start", cls: "b", halo: true }) : f.text(x - 12, py, o.et[i], { a: "end", cls: "b", halo: true }));
    });
    (o.olc || []).forEach((m, j) => s.add(f.dimV(176 + 70 * (m.kol || 0), y0 + o.y[m.a] * k, m.b === "z" ? y0 + o.zemin * k + 6 : y0 + o.y[m.b] * k, m.et)));
    if (o.not) s.add(f.text(14, 64, o.not, { a: "start", cls: "mut", halo: true }));
    if (o.not2) s.add(f.text(14, 82, o.not2, { a: "start", cls: "mut", halo: true }));
    return s;
  };
  // g ölçüm düzeneği: üstte bırakıcı, düşen cisim, ışık kapıları, sayaç ekranı, yükseklik ölçüsü.
  // o: {ust "miknatis"|"el"|"sonda"|"telefon", kapi [{y (0–1 oranı), et}], h, ekran, not}
  const gFig = (f, o) => {
    const s = f.svg(340, 220), x = 150, yu = 40, ya = 196, L = ya - yu - 10;
    s.add(f.ground(60, 300, ya));
    if (o.ust === "el") s.add(f.rect(x - 16, yu - 22, 32, 10, "obj", 5));
    else if (o.ust === "sonda") s.add(f.poly([[x - 26, yu - 14], [x + 26, yu - 14], [x + 16, yu - 26], [x - 16, yu - 26]], "obj"), f.line(x - 22, yu - 14, x - 32, yu - 2), f.line(x + 22, yu - 14, x + 32, yu - 2));
    else s.add(f.line(70, ya, 70, yu - 20), f.line(70, yu - 20, x - 12, yu - 20), f.rect(x - 12, yu - 26, 24, 14, "obj", 2));
    if (o.ust === "telefon") s.add(f.rect(x - 8, yu - 12, 16, 24, "obj", 3), f.rect(x - 5, yu - 8, 10, 14, "thin", 1));
    else s.add(f.circle(x, yu - 4, 7));
    (o.kapi || []).forEach((k) => {
      const y = yu + k.y * L;
      s.add(f.rect(x - 24, y - 4, 10, 8, "obj", 1), f.rect(x + 14, y - 4, 10, 8, "obj", 1), f.dashed(x - 14, y, x + 14, y));
      if (k.et) s.add(f.text(x - 30, y, k.et, { a: "end", cls: "b", halo: true }));
    });
    if (o.h) s.add(f.dimV(o.xd || 206, yu - 4, o.hy !== undefined ? yu + o.hy * L : ya, o.h));
    if (o.ekran) s.add(f.rect(212, 150, 118, 30, "thin", 4), f.text(271, 165, o.ekran, { cls: "b" }));
    if (o.not) s.add(f.text(330, 18, o.not, { a: "end", cls: "mut", halo: true }));
    return s;
  };
  const yukari = (f) => FC(f, "yukarı yön +", "upward +", "aufwärts +");

  // ---------- Aile "k1011-dusey-vt" (11 | hareket | kolay): grafiğin altındaki alan ----------
  QB.add({
    id: "fiz11-hareket-vt-alan-kolay", subject: "fizik", topic: "hareket", grade: 11, level: 1,
    aile: "k1011-dusey-vt", outcome: "FİZ.11.1.1", celdiriciIsaret: true,
    unit: "m", decimals: 1,
    scenarios: [
      { // k1 köprüden serbest bırakılan taş
        vars: { T: { values: [2, 3, 4] }, V: "10 * T" },
        answer: "V * T / 2",
        distractors: ["V * T", "V / T", "V * T / 4", "2 * V * T"],
        figure: (v, f) => vtFig(f, { pts: [[0, 0], [v.T, v.V]], tmax: v.T * 1.3, vmax: v.V * 1.2, xt: [v.T], yt: [v.V], not: FC(f, "taş (aşağı yön +)", "stone (downward +)", "Stein (abwärts +)") }),
        text: X((w) => w("Bir köprünün korkuluğundan serbest bırakılan bir taşın, suya çarpana kadarki hız–zaman grafiği şekildeki gibidir (aşağı yön + alınmıştır). Köprünün korkuluğu su yüzeyinden kaç m yüksektedir?",
          "The velocity–time graph of a stone released from rest from a bridge railing until it hits the water is shown (downward is taken as +). How many metres above the water surface is the railing?",
          "Das Geschwindigkeit-Zeit-Diagramm eines Steins, der vom Geländer einer Brücke losgelassen wird, bis er ins Wasser fällt, ist abgebildet (abwärts positiv). Wie viele Meter liegt das Geländer über der Wasseroberfläche?")),
        steps: X((w) => [
          w("Hız–zaman grafiğinin altındaki alan, yer değiştirmeyi verir.", "The area under a velocity–time graph gives the displacement.", "Die Fläche unter dem Geschwindigkeit-Zeit-Diagramm ist die Verschiebung."),
          w("Alan bir üçgendir: h = ½·{V}·{T} = {=V*T/2:1} m.", "The area is a triangle: h = ½·{V}·{T} = {=V*T/2:1} m.", "Die Fläche ist ein Dreieck: h = ½·{V}·{T} = {=V*T/2:1} m.")]),
      },
      { // k2 çatıdan düşey aşağı atılan anahtarlık
        vars: { v0: { values: [4, 5, 6] }, T: { values: [1, 1.5, 2] }, V: "v0 + 10 * T" },
        answer: "(v0 + V) * T / 2", decimals: 2,
        distractors: ["V * T / 2", "(V - v0) * T / 2", "V * T", "v0 * T"],
        figure: (v, f) => vtFig(f, { pts: [[0, v.v0], [v.T, v.V]], tmax: v.T * 1.3, vmax: v.V * 1.2, xt: [v.T], yt: [v.v0, v.V], not: FC(f, "anahtarlık (aşağı yön +)", "key ring (downward +)", "Schlüsselbund (abwärts +)") }),
        text: X((w) => w("Bir apartmanın çatısındaki kişi, anahtarlığı aşağıdaki arkadaşına düşey aşağı doğru atıyor. Anahtarlığın, atıldığı andan yere ulaşana kadarki hız–zaman grafiği şekilde verilmiştir (aşağı yön +). Anahtarlık atıldığı noktadan kaç m aşağı inmiştir?",
          "A person on the roof of a block of flats throws a key ring straight down to a friend below. The velocity–time graph of the key ring from the moment it is thrown until it reaches the ground is shown (downward +). How many metres has the key ring descended from the point where it was thrown?",
          "Eine Person auf dem Dach eines Wohnhauses wirft einem Freund unten einen Schlüsselbund senkrecht nach unten zu. Das Geschwindigkeit-Zeit-Diagramm des Schlüsselbunds vom Wurf bis zum Boden ist abgebildet (abwärts positiv). Wie viele Meter ist der Schlüsselbund vom Abwurfpunkt aus gefallen?")),
        steps: X((w) => [
          w("Grafiğin altındaki alan bir yamuktur; yer değiştirmeyi verir.", "The area under the graph is a trapezium; it gives the displacement.", "Die Fläche unter dem Diagramm ist ein Trapez; sie ist die Verschiebung."),
          w("h = ({v0} + {V})·{T}/2 = {=(v0+V)*T/2:1} m.", "h = ({v0} + {V})·{T}/2 = {=(v0+V)*T/2:1} m.", "h = ({v0} + {V})·{T}/2 = {=(v0+V)*T/2:1} m.")]),
      },
      { // k3 fıskiyeden yukarı çıkan su damlası (yalnız çıkış)
        vars: { v0: { values: [6, 8, 10, 12] }, T: "v0 / 10" },
        answer: "v0 * T / 2",
        distractors: ["v0 * T", "v0 / T", "v0 * T / 4", "v0 * v0 / 10"],
        figure: (v, f) => vtFig(f, { pts: [[0, v.v0], [v.T, 0]], tmax: v.T * 1.3, vmax: v.v0 * 1.2, xt: [v.T], yt: [v.v0], not: yukari(f) }),
        text: X((w) => w("Bir süs havuzundaki fıskiyenin ağzından düşey yukarı fışkıran bir su damlasının, ağızdan çıktığı andan en yüksek noktaya varana kadarki hız–zaman grafiği şekilde verilmiştir. Damla, fıskiyenin ağzından en çok kaç m yukarı çıkar? (Hava direnci önemsiz)",
          "The velocity–time graph of a water drop spurting straight up from a fountain nozzle, from the moment it leaves the nozzle until it reaches its highest point, is shown. What is the greatest height, in m, that the drop reaches above the nozzle? (Air resistance negligible)",
          "Das Geschwindigkeit-Zeit-Diagramm eines Wassertropfens, der aus einer Springbrunnendüse senkrecht nach oben spritzt, vom Austritt bis zum höchsten Punkt, ist abgebildet. Wie viele Meter steigt der Tropfen höchstens über die Düse? (Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Çıkış süresince hız {v0} m/s'den 0'a doğrusal azalır; alan bir üçgendir.", "While rising, the velocity drops linearly from {v0} m/s to 0; the area is a triangle.", "Beim Steigen fällt die Geschwindigkeit linear von {v0} m/s auf 0; die Fläche ist ein Dreieck."),
          w("h = ½·{v0}·{T} = {=v0*T/2:1} m.", "h = ½·{v0}·{T} = {=v0*T/2:1} m.", "h = ½·{v0}·{T} = {=v0*T/2:1} m.")]),
      },
      { // k4 limit hızla inen paraşütçü (sabit hız)
        vars: { u: { values: [5, 6, 8] }, t1: { values: [10, 20] }, t2: { values: [30, 40, 50] } },
        where: ["t2 > t1 + 5"],
        answer: "u * (t2 - t1)",
        distractors: ["u * t2", "u * (t2 - t1) / 2", "u * t1", "u * (t2 + t1)"],
        figure: (v, f) => vtFig(f, { pts: [[0, v.u], [v.t2 * 1.1, v.u]], tmax: v.t2 * 1.2, vmax: v.u * 1.5, xt: [v.t1, v.t2], yt: [v.u], not: FC(f, "paraşütçü (aşağı yön +)", "parachutist (downward +)", "Fallschirmspringer (abwärts +)") }),
        text: X((w) => w("Paraşütü açılmış bir paraşütçü, hava direnci ağırlığını dengelediği için sabit (limit) hızla iniyor; hız–zaman grafiği şekildeki gibidir (aşağı yön +). Paraşütçü t = {t1} s ile t = {t2} s arasında kaç m alçalır?",
          "A parachutist with an open parachute descends at a constant (terminal) speed because air resistance balances the weight; the velocity–time graph is shown (downward +). How many metres does the parachutist descend between t = {t1} s and t = {t2} s?",
          "Ein Fallschirmspringer mit geöffnetem Schirm sinkt mit konstanter (Grenz-)Geschwindigkeit, weil der Luftwiderstand das Gewicht ausgleicht; das Geschwindigkeit-Zeit-Diagramm ist abgebildet (abwärts positiv). Wie viele Meter sinkt er zwischen t = {t1} s und t = {t2} s?")),
        steps: X((w) => [
          w("Hız sabit olduğundan alan bir dikdörtgendir.", "The velocity is constant, so the area is a rectangle.", "Die Geschwindigkeit ist konstant, die Fläche ist also ein Rechteck."),
          w("h = {u}·({t2} − {t1}) = {=u*(t2-t1):0} m.", "h = {u}·({t2} − {t1}) = {=u*(t2-t1):0} m.", "h = {u}·({t2} − {t1}) = {=u*(t2-t1):0} m.")]),
      },
      { // k5 Ay'da serbest bırakılan çekiç
        vars: { T: { values: [2.5, 5, 7.5] }, V: "1.6 * T" },
        answer: "V * T / 2",
        distractors: ["V * T", "V / T", "V * T / 4", "10 * T * T / 2"],
        figure: (v, f) => vtFig(f, { pts: [[0, 0], [v.T, v.V]], tmax: v.T * 1.3, vmax: v.V * 1.2, xt: [v.T], yt: [v.V], not: FC(f, "Ay'da çekiç (aşağı +)", "hammer, Moon (down +)", "Hammer, Mond (abwärts +)") }),
        text: X((w) => w("Ay yüzeyinde bir astronot, elindeki çekici serbest bırakıyor. Çekicin yüzeye çarpana kadarki hız–zaman grafiği şekilde verilmiştir (aşağı yön +). Çekiç yüzeyden kaç m yükseklikten bırakılmıştır? (Ay'da hava yoktur.)",
          "On the surface of the Moon an astronaut lets go of a hammer. The velocity–time graph of the hammer until it hits the surface is shown (downward +). From what height, in m, above the surface was the hammer released? (The Moon has no air.)",
          "Auf der Mondoberfläche lässt ein Astronaut einen Hammer los. Das Geschwindigkeit-Zeit-Diagramm des Hammers bis zum Aufprall ist abgebildet (abwärts positiv). Aus welcher Höhe in m über der Oberfläche wurde er losgelassen? (Der Mond hat keine Luft.)")),
        steps: X((w) => [
          w("Yer değiştirme, grafiğin altındaki üçgenin alanıdır (g'yi bilmek gerekmez).", "The displacement is the area of the triangle under the graph (g need not be known).", "Die Verschiebung ist die Dreiecksfläche unter dem Diagramm (g muss nicht bekannt sein)."),
          w("h = ½·{V}·{T} = {=V*T/2:1} m.", "h = ½·{V}·{T} = {=V*T/2:1} m.", "h = ½·{V}·{T} = {=V*T/2:1} m.")]),
      },
    ],
  });
  // ---------- Aile "k1011-dusey-vt" (11 | hareket | orta): alandan grafikteki eksik değer ----------
  QB.add({
    id: "fiz11-hareket-vt-eksik-deger-orta", subject: "fizik", topic: "hareket", grade: 11, level: 2,
    aile: "k1011-dusey-vt", outcome: "FİZ.11.1.2", celdiriciIsaret: true,
    unit: "m/s", decimals: 1,
    scenarios: [
      { // k1 kuyuya bırakılan taş: çarpma hızı
        vars: { T: { values: [1.5, 2, 2.5, 3] }, h: "5 * T * T" },
        answer: "2 * h / T",
        distractors: ["h / T", "h / (2 * T)", "4 * h / T", "2 * h / (T * T)"],
        figure: (v, f) => vtFig(f, { pts: [[0, 0], [v.T, 2 * v.h / v.T]], tmax: v.T * 1.3, vmax: 2.4 * v.h / v.T, xt: [v.T], yt: [2 * v.h / v.T], ad: { ["v" + 2 * v.h / v.T]: "v = ?" }, not: FC(f, "taş (aşağı yön +)", "stone (downward +)", "Stein (abwärts +)") }),
        text: X((w) => w("Kuru bir kuyunun ağzından serbest bırakılan bir taş, {T} s sonra {h} m aşağıdaki kuyu tabanına çarpıyor. Taşın hız–zaman grafiği şekildeki gibidir (aşağı yön +). Grafikteki v değeri, yani taşın tabana çarpma hızı kaç m/s'dir?",
          "A stone released from rest at the top of a dry well hits the bottom, {h} m below, after {T} s. Its velocity–time graph is shown (downward +). What is the value v in the graph, that is, the speed with which the stone hits the bottom, in m/s?",
          "Ein Stein wird am Rand eines trockenen Brunnens losgelassen und trifft nach {T} s auf den {h} m tiefer liegenden Boden. Sein Geschwindigkeit-Zeit-Diagramm ist abgebildet (abwärts positiv). Wie groß ist der Wert v im Diagramm, also die Aufprallgeschwindigkeit in m/s?")),
        steps: X((w) => [
          w("Grafiğin altındaki üçgenin alanı düşme yüksekliğidir: ½·v·{T} = {h}.", "The area of the triangle under the graph is the height fallen: ½·v·{T} = {h}.", "Die Dreiecksfläche unter dem Diagramm ist die Fallhöhe: ½·v·{T} = {h}."),
          w("v = 2·{h}/{T} = {=2*h/T:1} m/s.", "v = 2·{h}/{T} = {=2*h/T:1} m/s.", "v = 2·{h}/{T} = {=2*h/T:1} m/s.")]),
      },
      { // k2 Mars'ta yukarı atılan taş: atılma hızı
        vars: { T: { values: [2, 3, 4] }, H: "1.85 * T * T" },
        answer: "2 * H / T",
        distractors: ["H / T", "10 * T", "4 * H / T", "2 * H / (T * T)"],
        figure: (v, f) => vtFig(f, { pts: [[0, 2 * v.H / v.T], [v.T, 0]], tmax: v.T * 1.3, vmax: 2.4 * v.H / v.T, xt: [v.T], yt: [2 * v.H / v.T], ad: { ["v" + 2 * v.H / v.T]: "v₀ = ?" }, not: FC(f, "Mars, yukarı yön +", "Mars, upward +", "Mars, aufwärts +") }),
        text: X((w) => w("Mars yüzeyindeki bir keşif robotu, kolundaki atıcıyla bir taşı düşey yukarı fırlatıyor. Taş {T} s sonra en yüksek noktasına varıyor ve atıldığı noktanın {H} m yukarısına çıkmış oluyor. Çıkış süresinin hız–zaman grafiği şekilde verilmiştir. Taşın atılma hızı v₀ kaç m/s'dir? (Mars'taki çekim ivmesi verilmemiştir.)",
          "A rover on the surface of Mars launches a stone straight up with the launcher on its arm. The stone reaches its highest point after {T} s, {H} m above the launch point. The velocity–time graph of the rise is shown. What is the launch speed v₀ of the stone, in m/s? (The gravitational acceleration on Mars is not given.)",
          "Ein Rover auf der Marsoberfläche schießt mit dem Werfer an seinem Arm einen Stein senkrecht nach oben. Der Stein erreicht nach {T} s seinen höchsten Punkt, {H} m über dem Abwurfpunkt. Das Geschwindigkeit-Zeit-Diagramm des Aufstiegs ist abgebildet. Wie groß ist die Abwurfgeschwindigkeit v₀ in m/s? (Die Fallbeschleunigung auf dem Mars ist nicht gegeben.)")),
        steps: X((w) => [
          w("Çıkış boyunca hız v₀'dan 0'a doğrusal azalır; üçgenin alanı çıkış yüksekliğidir: ½·v₀·{T} = {H}.", "During the rise the velocity drops linearly from v₀ to 0; the triangle's area is the rise: ½·v₀·{T} = {H}.", "Beim Steigen fällt die Geschwindigkeit linear von v₀ auf 0; die Dreiecksfläche ist die Steighöhe: ½·v₀·{T} = {H}."),
          w("v₀ = 2·{H}/{T} = {=2*H/T:1} m/s (buradan Mars'ta g = {=2*H/(T*T):2} m/s² de bulunur).", "v₀ = 2·{H}/{T} = {=2*H/T:1} m/s (which also gives g = {=2*H/(T*T):2} m/s² on Mars).", "v₀ = 2·{H}/{T} = {=2*H/T:1} m/s (daraus folgt auch g = {=2*H/(T*T):2} m/s² auf dem Mars).")]),
      },
      { // k3 kuleden aşağı atılan top: atılma hızı
        vars: { v0: { values: [2, 3, 4, 5] }, T: { values: [1, 2] }, V: "v0 + 10 * T", h: "(v0 + V) * T / 2" },
        answer: "2 * h / T - V",
        distractors: ["h / T", "V - 10 * T / 2", "2 * h / T", "V - h / T + 1"],
        figure: (v, f) => vtFig(f, { pts: [[0, v.v0], [v.T, v.V]], tmax: v.T * 1.3, vmax: v.V * 1.2, xt: [v.T], yt: [v.v0, v.V], ad: { ["v" + v.v0]: "v₀ = ?" }, not: FC(f, "top (aşağı yön +)", "ball (downward +)", "Ball (abwärts +)") }),
        text: X((w) => w("Bir gözlem kulesinin terasından düşey aşağı doğru atılan bir top, {T} s sonra {h} m aşağıdaki zemine {V} m/s hızla çarpıyor. Topun hız–zaman grafiği şekildeki gibidir (aşağı yön +). Topun atılma hızı v₀ kaç m/s'dir?",
          "A ball thrown straight down from the terrace of an observation tower hits the ground {h} m below after {T} s with a speed of {V} m/s. Its velocity–time graph is shown (downward +). What is the ball's throwing speed v₀, in m/s?",
          "Ein Ball wird von der Terrasse eines Aussichtsturms senkrecht nach unten geworfen und trifft nach {T} s mit {V} m/s auf den {h} m tiefer liegenden Boden. Sein Geschwindigkeit-Zeit-Diagramm ist abgebildet (abwärts positiv). Wie groß ist die Abwurfgeschwindigkeit v₀ in m/s?")),
        steps: X((w) => [
          w("Alan bir yamuktur: (v₀ + {V})·{T}/2 = {h}.", "The area is a trapezium: (v₀ + {V})·{T}/2 = {h}.", "Die Fläche ist ein Trapez: (v₀ + {V})·{T}/2 = {h}."),
          w("v₀ = 2·{h}/{T} − {V} = {=2*h/T:1} − {V} = {=2*h/T-V:1} m/s.", "v₀ = 2·{h}/{T} − {V} = {=2*h/T:1} − {V} = {=2*h/T-V:1} m/s.", "v₀ = 2·{h}/{T} − {V} = {=2*h/T:1} − {V} = {=2*h/T-V:1} m/s.")]),
      },
      { // k4 bilinmeyen gök cismi: çekim ivmesi
        vars: { gp: { values: [1.6, 3.7, 8.8, 24.8] }, T: { values: [2, 3] }, h: "gp * T * T / 2" },
        answer: "2 * h / (T * T)", unit: "m/s²", decimals: 1,
        distractors: ["h / (T * T)", "2 * h / T", "h / T", "4 * h / (T * T)"],
        figure: (v, f) => vtFig(f, { pts: [[0, 0], [v.T, v.gp * v.T]], tmax: v.T * 1.3, vmax: v.gp * v.T * 1.2, xt: [v.T], yt: [v.gp * v.T], ad: { ["v" + v.gp * v.T]: "v = ?" }, not: FC(f, "sonda (aşağı yön +)", "probe (downward +)", "Sonde (abwärts +)") }),
        text: X((w) => w("Atmosferi olmayan bir gök cismine inen bir uzay aracı, {h} m yükseklikten küçük bir sondayı serbest bırakıyor; sonda {T} s sonra yüzeye değiyor. Sondanın hız–zaman grafiği şekildeki gibidir (aşağı yön +). Bu gök cisminin yüzeyindeki çekim ivmesi kaç m/s²'dir?",
          "A spacecraft landing on a celestial body with no atmosphere releases a small probe from a height of {h} m; the probe touches the surface after {T} s. The probe's velocity–time graph is shown (downward +). What is the gravitational acceleration at the surface of this body, in m/s²?",
          "Ein Raumfahrzeug, das auf einem Himmelskörper ohne Atmosphäre landet, lässt aus {h} m Höhe eine kleine Sonde los; sie berührt die Oberfläche nach {T} s. Ihr Geschwindigkeit-Zeit-Diagramm ist abgebildet (abwärts positiv). Wie groß ist die Fallbeschleunigung an der Oberfläche dieses Himmelskörpers in m/s²?")),
        steps: X((w) => [
          w("Alandan son hız: ½·v·{T} = {h} → v = {=2*h/T:2} m/s.", "From the area, the final speed: ½·v·{T} = {h} → v = {=2*h/T:2} m/s.", "Aus der Fläche die Endgeschwindigkeit: ½·v·{T} = {h} → v = {=2*h/T:2} m/s."),
          w("Eğim ivmedir: g = v/{T} = {=2*h/(T*T):1} m/s².", "The slope is the acceleration: g = v/{T} = {=2*h/(T*T):1} m/s².", "Die Steigung ist die Beschleunigung: g = v/{T} = {=2*h/(T*T):1} m/s².")]),
      },
      { // k5 limit hızda inen paraşütçü: sabit hız
        vars: { u: { values: [4, 5, 6, 7] }, t1: { values: [10, 20] }, t2: { values: [40, 50, 60] }, d: "u * (t2 - t1)" },
        answer: "d / (t2 - t1)", decimals: 0,
        distractors: ["d / t2", "2 * d / (t2 - t1)", "d / t1", "d / (t2 + t1)"],
        figure: (v, f) => vtFig(f, { pts: [[0, v.u], [v.t2 * 1.1, v.u]], tmax: v.t2 * 1.2, vmax: v.u * 1.5, xt: [v.t1, v.t2], yt: [v.u], ad: { ["v" + v.u]: "v = ?" }, not: FC(f, "paraşütçü (aşağı yön +)", "parachutist (downward +)", "Fallschirmspringer (abwärts +)") }),
        text: X((w) => w("Paraşütü açık bir paraşütçü sabit (limit) hızla iniyor; hız–zaman grafiği şekildeki gibidir (aşağı yön +). Yerdeki bir gözlemci, paraşütçünün t = {t1} s ile t = {t2} s arasında {d} m alçaldığını ölçüyor. Paraşütçünün limit hızı kaç m/s'dir?",
          "A parachutist with an open parachute descends at a constant (terminal) speed; the velocity–time graph is shown (downward +). An observer on the ground measures that the parachutist descends {d} m between t = {t1} s and t = {t2} s. What is the parachutist's terminal speed, in m/s?",
          "Ein Fallschirmspringer mit geöffnetem Schirm sinkt mit konstanter (Grenz-)Geschwindigkeit; das Geschwindigkeit-Zeit-Diagramm ist abgebildet (abwärts positiv). Ein Beobachter am Boden misst, dass er zwischen t = {t1} s und t = {t2} s um {d} m sinkt. Wie groß ist seine Grenzgeschwindigkeit in m/s?")),
        steps: X((w) => [
          w("Sabit hızda alan bir dikdörtgendir: v·({t2} − {t1}) = {d}.", "At constant velocity the area is a rectangle: v·({t2} − {t1}) = {d}.", "Bei konstanter Geschwindigkeit ist die Fläche ein Rechteck: v·({t2} − {t1}) = {d}."),
          w("v = {d}/{=t2-t1} = {=d/(t2-t1):0} m/s.", "v = {d}/{=t2-t1} = {=d/(t2-t1):0} m/s.", "v = {d}/{=t2-t1} = {=d/(t2-t1):0} m/s.")]),
      },
    ],
  });

  // ---------- Aile "k1011-dusey-vt" (11 | hareket | zor): iki evreli grafik ----------
  QB.add({
    id: "fiz11-hareket-vt-iki-evre-zor", subject: "fizik", topic: "hareket", grade: 11, level: 3,
    aile: "k1011-dusey-vt", outcome: "FİZ.11.1.1", celdiriciIsaret: true,
    unit: "m", decimals: 1,
    scenarios: [
      { // k1 uçurumdan yukarı atılan taş: uçurumun yüksekliği
        vars: { v0: { values: [10, 20] }, V: { values: [20, 30, 40] }, T1: "v0 / 10", T: "(v0 + V) / 10" },
        where: ["V > v0"],
        answer: "(V * V - v0 * v0) / 20",
        distractors: ["V * V / 20", "(V * V + v0 * v0) / 20", "(V - v0) * T / 2", "V * T / 2"],
        figure: (v, f) => vtFig(f, { pts: [[0, v.v0], [v.T, -v.V]], tmax: v.T * 1.25, vmin: -v.V * 1.2, vmax: v.v0 * 1.5, xt: [v.T1, v.T], yt: [v.v0, -v.V], not: yukari(f) }),
        text: X((w) => w("Bir uçurumun kenarındaki kişi, bir taşı düşey yukarı fırlatıyor; taş yükselip geri iniyor ve uçurumun dibindeki zemine çarpıyor. Taşın atıldığı andan zemine çarpana kadarki hız–zaman grafiği şekildeki gibidir (yukarı yön +). Uçurumun kenarı zeminden kaç m yüksektedir? (Hava direnci önemsiz)",
          "A person at the edge of a cliff throws a stone straight up; it rises, comes back down and hits the ground at the foot of the cliff. The stone's velocity–time graph from the throw until it hits the ground is shown (upward +). How many metres above the ground is the edge of the cliff? (Air resistance negligible)",
          "Eine Person am Rand einer Klippe wirft einen Stein senkrecht nach oben; er steigt, fällt zurück und trifft den Boden am Fuß der Klippe. Sein Geschwindigkeit-Zeit-Diagramm vom Wurf bis zum Aufprall ist abgebildet (aufwärts positiv). Wie viele Meter liegt die Klippenkante über dem Boden? (Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Eksenin üstündeki üçgen çıkışı verir: ½·{v0}·{T1} = {=v0*T1/2:1} m yukarı. Altındaki üçgen inişi verir: ½·{V}·{=T-T1} = {=V*(T-T1)/2:1} m aşağı.", "The triangle above the axis is the rise: ½·{v0}·{T1} = {=v0*T1/2:1} m up. The triangle below is the descent: ½·{V}·{=T-T1} = {=V*(T-T1)/2:1} m down.", "Das Dreieck über der Achse ist der Aufstieg: ½·{v0}·{T1} = {=v0*T1/2:1} m nach oben. Das Dreieck darunter ist der Abstieg: ½·{V}·{=T-T1} = {=V*(T-T1)/2:1} m nach unten."),
          w("Net yer değiştirme {=V*(T-T1)/2:1} − {=v0*T1/2:1} = {=(V*V-v0*v0)/20:1} m aşağıdır; bu uçurumun yüksekliğidir.", "The net displacement is {=V*(T-T1)/2:1} − {=v0*T1/2:1} = {=(V*V-v0*v0)/20:1} m downward; this is the height of the cliff.", "Die Gesamtverschiebung ist {=V*(T-T1)/2:1} − {=v0*T1/2:1} = {=(V*V-v0*v0)/20:1} m nach unten; das ist die Klippenhöhe.")]),
      },
      { // k2 model roket: motorlu evre + serbest yükselme, en büyük yükseklik
        vars: { a: { values: [20, 30, 40] }, t1: { values: [2, 3] }, v1: "a * t1", t2: "t1 + a * t1 / 10" },
        answer: "v1 * t1 / 2 + v1 * v1 / 20", decimals: 0,
        distractors: ["v1 * t1 / 2", "v1 * t2 / 2 + v1 * t1", "v1 * v1 / 20", "v1 * t2"],
        figure: (v, f) => vtFig(f, { pts: [[0, 0], [v.t1, v.v1], [v.t2, 0]], tmax: v.t2 * 1.2, vmax: v.v1 * 1.2, xt: [v.t1, v.t2], yt: [v.v1], not: FC(f, "model roket, yukarı yön +", "model rocket, upward +", "Modellrakete, aufwärts +") }),
        text: X((w) => w("Yerde durgun duran bir model roketin motoru ateşleniyor. Motor {t1} s çalışıp yakıt bitince roket yalnız yer çekimi etkisinde yükselmeyi sürdürüyor ve en yüksek noktada anlık olarak duruyor. Bu sürenin hız–zaman grafiği şekildeki gibidir (yukarı yön +). Roket yerden en çok kaç m yükseğe çıkar? (Hava direnci önemsiz)",
          "The motor of a model rocket at rest on the ground is ignited. The motor burns for {t1} s; when the fuel runs out the rocket keeps rising under gravity alone and stops for an instant at its highest point. The velocity–time graph of this time is shown (upward +). What is the greatest height, in m, that the rocket reaches above the ground? (Air resistance negligible)",
          "Der Motor einer am Boden ruhenden Modellrakete wird gezündet. Er brennt {t1} s; danach steigt die Rakete nur unter der Schwerkraft weiter und steht im höchsten Punkt kurz still. Das Geschwindigkeit-Zeit-Diagramm dieser Zeit ist abgebildet (aufwärts positiv). Wie viele Meter steigt die Rakete höchstens über den Boden? (Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Motorlu evre (0–{t1} s): alan ½·{v1}·{t1} = {=v1*t1/2:0} m.", "Powered stage (0–{t1} s): area ½·{v1}·{t1} = {=v1*t1/2:0} m.", "Antriebsphase (0–{t1} s): Fläche ½·{v1}·{t1} = {=v1*t1/2:0} m."),
          w("Serbest yükselme ({t1}–{t2} s): alan ½·{v1}·{=t2-t1} = {=v1*v1/20:0} m. Toplam yükseklik {=v1*t1/2+v1*v1/20:0} m.", "Free rise ({t1}–{t2} s): area ½·{v1}·{=t2-t1} = {=v1*v1/20:0} m. Greatest height {=v1*t1/2+v1*v1/20:0} m.", "Freier Aufstieg ({t1}–{t2} s): Fläche ½·{v1}·{=t2-t1} = {=v1*v1/20:0} m. Größte Höhe {=v1*t1/2+v1*v1/20:0} m.")]),
      },
      { // k3 aşağı inen yük asansöründen düşen anahtar: asansörün yüksekliği
        vars: { u: { values: [2, 4] }, V: { values: [12, 14, 16, 18] } },
        answer: "(V * V - u * u) / 20",
        distractors: ["V * V / 20", "(V - u) * (V - u) / 20", "(V + u) / 2", "(V * V + u * u) / 20"],
        figure: (v, f) => vtFig(f, { pts: [[0, v.u], [(v.V - v.u) / 10, v.V]], tmax: (v.V - v.u) / 10 * 1.3, vmax: v.V * 1.2, xt: [], yt: [v.u, v.V], ad: {}, not: FC(f, "anahtar (aşağı yön +)", "spanner (downward +)", "Schraubenschlüssel (abwärts +)") }),
        text: X((w) => w("Bir inşaatta, üstü açık bir yük asansörü sabit {u} m/s hızla aşağı inerken asansörün kenarındaki bir anahtar düşüyor. Anahtarın asansörden ayrıldığı andan zemine çarpana kadarki hız–zaman grafiği şekildeki gibidir (aşağı yön +; zaman ekseninde değer verilmemiştir). Anahtar düştüğü anda asansörün tabanı zeminden kaç m yüksekteydi? (Hava direnci önemsiz, g = 10 m/s²)",
          "On a building site an open goods lift is going down at a steady {u} m/s when a spanner falls off its edge. The spanner's velocity–time graph from leaving the lift until it hits the ground is shown (downward +; no values are given on the time axis). How high above the ground was the floor of the lift when the spanner fell? (Air resistance negligible, g = 10 m/s²)",
          "Auf einer Baustelle fährt ein offener Lastenaufzug mit konstant {u} m/s abwärts, als ein Schraubenschlüssel von seinem Rand fällt. Das Geschwindigkeit-Zeit-Diagramm des Schlüssels vom Verlassen des Aufzugs bis zum Aufprall ist abgebildet (abwärts positiv; auf der Zeitachse stehen keine Werte). Wie hoch über dem Boden war der Aufzugsboden, als der Schlüssel fiel? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("Eğim g'dir: düşme süresi t = ({V} − {u})/10 = {=(V-u)/10:1} s.", "The slope is g: the fall time is t = ({V} − {u})/10 = {=(V-u)/10:1} s.", "Die Steigung ist g: Fallzeit t = ({V} − {u})/10 = {=(V-u)/10:1} s."),
          w("Yamuğun alanı: h = ({u} + {V})·{=(V-u)/10:1}/2 = {=(V*V-u*u)/20:1} m.", "Area of the trapezium: h = ({u} + {V})·{=(V-u)/10:1}/2 = {=(V*V-u*u)/20:1} m.", "Trapezfläche: h = ({u} + {V})·{=(V-u)/10:1}/2 = {=(V*V-u*u)/20:1} m.")]),
      },
      { // k4 paraşütçü: serbest düşüş + paraşüt açılınca yavaşlama
        vars: { t1: { values: [3, 4, 5] }, V1: "10 * t1", t2: { values: [2, 4] }, u: { values: [5, 6] } },
        answer: "V1 * t1 / 2 + (V1 + u) * t2 / 2", decimals: 0,
        distractors: ["V1 * t1 / 2", "V1 * (t1 + t2) / 2", "V1 * t1 / 2 + u * t2", "V1 * (t1 + t2)"],
        figure: (v, f) => vtFig(f, { pts: [[0, 0], [v.t1, v.V1], [v.t1 + v.t2, v.u], [(v.t1 + v.t2) * 1.15, v.u]], tmax: (v.t1 + v.t2) * 1.25, vmax: v.V1 * 1.2, xt: [v.t1, v.t1 + v.t2], yt: [v.u, v.V1], not: FC(f, "paraşütçü (aşağı yön +)", "parachutist (downward +)", "Fallschirmspringer (abwärts +)") }),
        text: X((w) => w("Havada asılı duran bir helikopterden atlayan bir paraşütçü, ilk {t1} s serbest düşüyor (hava direnci önemsiz); sonra paraşütünü açıyor ve {t2} s içinde düzgün yavaşlayarak {u} m/s'lik limit hızına iniyor. Hız–zaman grafiği şekildeki gibidir (aşağı yön +). Paraşütçü atladığı andan t = {=t1+t2} s anına kadar kaç m alçalır?",
          "A parachutist jumps from a hovering helicopter and falls freely for the first {t1} s (air resistance negligible); then she opens the parachute and in {t2} s slows down evenly to her terminal speed of {u} m/s. The velocity–time graph is shown (downward +). How many metres does she descend from the jump until t = {=t1+t2} s?",
          "Eine Fallschirmspringerin springt aus einem schwebenden Hubschrauber und fällt die ersten {t1} s frei (Luftwiderstand vernachlässigbar); dann öffnet sie den Schirm und wird in {t2} s gleichmäßig auf ihre Grenzgeschwindigkeit von {u} m/s abgebremst. Das Geschwindigkeit-Zeit-Diagramm ist abgebildet (abwärts positiv). Wie viele Meter sinkt sie vom Absprung bis t = {=t1+t2} s?")),
        steps: X((w) => [
          w("Serbest düşüş (0–{t1} s): üçgen alanı ½·{V1}·{t1} = {=V1*t1/2:0} m.", "Free fall (0–{t1} s): triangle area ½·{V1}·{t1} = {=V1*t1/2:0} m.", "Freier Fall (0–{t1} s): Dreiecksfläche ½·{V1}·{t1} = {=V1*t1/2:0} m."),
          w("Yavaşlama ({t1}–{=t1+t2} s): yamuk alanı ({V1} + {u})·{t2}/2 = {=(V1+u)*t2/2:0} m. Toplam {=V1*t1/2+(V1+u)*t2/2:0} m.", "Slowing down ({t1}–{=t1+t2} s): trapezium area ({V1} + {u})·{t2}/2 = {=(V1+u)*t2/2:0} m. Total {=V1*t1/2+(V1+u)*t2/2:0} m.", "Abbremsen ({t1}–{=t1+t2} s): Trapezfläche ({V1} + {u})·{t2}/2 = {=(V1+u)*t2/2:0} m. Insgesamt {=V1*t1/2+(V1+u)*t2/2:0} m.")]),
      },
      { // k5 yere çarpıp sıçrayan basketbol topu: bırakma ve sıçrama yükseklikleri farkı
        vars: { V: { values: [6, 8, 10] }, V2: { values: [4, 5] }, T1: "V / 10", T2: "V / 10 + V2 / 10" },
        where: ["V2 < V"],
        answer: "(V * V - V2 * V2) / 20", decimals: 2,
        distractors: ["V * V / 20", "V2 * V2 / 20", "(V - V2) * (V - V2) / 20", "(V * V + V2 * V2) / 20"],
        figure: (v, f) => vtFig(f, { pts: [[0, 0], [v.T1, -v.V], [v.T1, v.V2], [v.T2, 0]], tmax: v.T2 * 1.25, vmin: -v.V * 1.25, vmax: v.V2 * 1.6, xt: [v.T1, v.T2], yt: [v.V2, -v.V], not: yukari(f) }),
        text: X((w) => w("Durgun hâlden bırakılan bir basketbol topu zemine çarpıp düşey olarak geri sıçrıyor ve sıçradıktan sonra en yüksek noktasında anlık duruyor. Topun bırakıldığı andan bu ana kadarki hız–zaman grafiği şekildeki gibidir (yukarı yön +; çarpışma çok kısa sürer). Topun bırakıldığı yükseklik, sıçradıktan sonra çıktığı en büyük yükseklikten kaç m fazladır? (Hava direnci önemsiz)",
          "A basketball released from rest hits the floor, bounces straight back up and stops for an instant at the top of its bounce. The ball's velocity–time graph from release until that moment is shown (upward +; the impact is very short). By how many metres does the release height exceed the greatest height reached after the bounce? (Air resistance negligible)",
          "Ein aus der Ruhe losgelassener Basketball prallt auf den Boden, springt senkrecht zurück und steht im höchsten Punkt nach dem Sprung kurz still. Das Geschwindigkeit-Zeit-Diagramm vom Loslassen bis zu diesem Moment ist abgebildet (aufwärts positiv; der Aufprall ist sehr kurz). Um wie viele Meter ist die Loslasshöhe größer als die größte Höhe nach dem Abprall? (Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Düşüş: eksenin altındaki üçgen ½·{V}·{T1} = {=V*T1/2:2} m (bırakma yüksekliği).", "Fall: the triangle below the axis ½·{V}·{T1} = {=V*T1/2:2} m (release height).", "Fall: das Dreieck unter der Achse ½·{V}·{T1} = {=V*T1/2:2} m (Loslasshöhe)."),
          w("Sıçrama: üstteki üçgen ½·{V2}·{=T2-T1:1} = {=V2*V2/20:2} m. Fark {=V*V/20:2} − {=V2*V2/20:2} = {=(V*V-V2*V2)/20:2} m.", "Bounce: the triangle above ½·{V2}·{=T2-T1:1} = {=V2*V2/20:2} m. Difference {=V*V/20:2} − {=V2*V2/20:2} = {=(V*V-V2*V2)/20:2} m.", "Abprall: das Dreieck darüber ½·{V2}·{=T2-T1:1} = {=V2*V2/20:2} m. Unterschied {=V*V/20:2} − {=V2*V2/20:2} = {=(V*V-V2*V2)/20:2} m.")]),
      },
    ],
  });

  // ---------- Aile "k1011-cetvel-tepki" (11 | hareket | kolay): düşme yolundan tepki süresi ----------
  QB.add({
    id: "fiz11-hareket-cetvel-tepki-kolay", subject: "fizik", topic: "hareket", grade: 11, level: 1,
    aile: "k1011-cetvel-tepki", outcome: "FİZ.11.1.2", celdiriciIsaret: true,
    unit: "s", decimals: 2,
    scenarios: [
      { // k1 cetvel yakalama testi
        vars: { d: { values: [5, 11.25, 20, 31.25] } },
        answer: "sqrt(d / 500)",
        distractors: ["sqrt(d / 1000)", "sqrt(d / 250)", "2 * sqrt(d / 500)", "sqrt(d / 500) / 2"],
        figure: (v, f) => cetvelFig(f, { d: v.d, dLab: f.n(v.d) + " cm" }),
        text: X((w) => w("Bir öğrenci, arkadaşının düşey tuttuğu cetvelin sıfır çizgisini başparmağı ile işaret parmağı arasına alıyor. Arkadaşı cetveli haber vermeden bırakıyor; öğrenci cetveli, sıfır çizgisi parmaklarının {d} cm altına indiğinde yakalıyor. Öğrencinin tepki süresi kaç saniyedir? (Hava direnci önemsiz, g = 10 m/s²)",
          "A student holds the zero mark of a ruler, which a friend holds vertically, between thumb and index finger without touching it. The friend lets go without warning; the student catches the ruler when the zero mark has dropped {d} cm below the fingers. What is the student's reaction time, in seconds? (Air resistance negligible, g = 10 m/s²)",
          "Ein Schüler hält die Nullmarke eines Lineals, das ein Freund senkrecht hält, zwischen Daumen und Zeigefinger, ohne es zu berühren. Der Freund lässt es ohne Vorwarnung los; der Schüler fängt das Lineal, als die Nullmarke {d} cm unter die Finger gefallen ist. Wie groß ist die Reaktionszeit des Schülers in Sekunden? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("Cetvel durgun hâlden serbest düşer: d = ½·g·t², d = {d} cm = {=d/100:4} m.", "The ruler falls freely from rest: d = ½·g·t², d = {d} cm = {=d/100:4} m.", "Das Lineal fällt aus der Ruhe frei: d = ½·g·t², d = {d} cm = {=d/100:4} m."),
          w("t = √(2·{=d/100:4}/10) = {=sqrt(d/500):2} s.", "t = √(2·{=d/100:4}/10) = {=sqrt(d/500):2} s.", "t = √(2·{=d/100:4}/10) = {=sqrt(d/500):2} s.")]),
      },
      { // k2 kâğıt para numarası
        vars: { d: { values: [7.2, 9.8, 12.8] } },
        answer: "sqrt(d / 500)",
        distractors: ["sqrt(d / 1000)", "sqrt(d / 250)", "2 * sqrt(d / 500)", "sqrt(d / 500) / 2"],
        figure: (v, f) => cetvelFig(f, { tip: "para", d: v.d, k: 2.6, dLab: f.n(v.d) + " cm" }),
        text: X((w) => w("Bir arkadaş, 15 cm boyundaki bir kâğıt parayı düşey tutuyor; paranın alt kenarı sizin açık duran iki parmağınızın arasında. Para bırakılınca siz onu, alt kenarı {d} cm aşağı inmişken yakalıyorsunuz. Tepki süreniz kaç saniyedir? (Hava direnci önemsiz, g = 10 m/s²)",
          "A friend holds a 15 cm long banknote vertically, with its bottom edge between your two open fingers. When it is released you catch it when its bottom edge has moved {d} cm down. What is your reaction time, in seconds? (Air resistance negligible, g = 10 m/s²)",
          "Ein Freund hält einen 15 cm langen Geldschein senkrecht; seine Unterkante befindet sich zwischen deinen zwei geöffneten Fingern. Nach dem Loslassen fängst du ihn, als seine Unterkante {d} cm nach unten gerückt ist. Wie groß ist deine Reaktionszeit in Sekunden? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("Para serbest düşer: {=d/100:3} = ½·10·t².", "The banknote falls freely: {=d/100:3} = ½·10·t².", "Der Schein fällt frei: {=d/100:3} = ½·10·t²."),
          w("t² = {=d/500:4} → t = {=sqrt(d/500):2} s.", "t² = {=d/500:4} → t = {=sqrt(d/500):2} s.", "t² = {=d/500:4} → t = {=sqrt(d/500):2} s.")]),
      },
      { // k3 kaleci refleks çalışması
        vars: { d: { values: [31.25, 45, 61.25] } },
        answer: "sqrt(d / 500)",
        distractors: ["sqrt(d / 1000)", "sqrt(d / 250)", "2 * sqrt(d / 500)", "sqrt(d / 500) / 2"],
        figure: (v, f) => cetvelFig(f, { tip: "top", d: v.d, k: 1.4, dLab: f.n(v.d) + " cm", ust2: FC(f, "eller kapandığında", "when the hands close", "beim Zugreifen") }),
        text: X((w) => w("Bir refleks çalışmasında antrenör, kalecinin iki elinin arasında tuttuğu topu haber vermeden bırakıyor. Kaleci ellerini kapattığında top, bırakıldığı yerden {d} cm aşağıdadır. Kalecinin tepki süresi kaç saniyedir? (Hava direnci önemsiz, g = 10 m/s²)",
          "In a reflex drill a coach holds a ball between the goalkeeper's hands and lets go without warning. When the goalkeeper closes the hands, the ball is {d} cm below its release point. What is the goalkeeper's reaction time, in seconds? (Air resistance negligible, g = 10 m/s²)",
          "Bei einer Reflexübung hält ein Trainer einen Ball zwischen den Händen des Torwarts und lässt ihn ohne Vorwarnung los. Als der Torwart die Hände schließt, ist der Ball {d} cm unter dem Loslasspunkt. Wie groß ist die Reaktionszeit des Torwarts in Sekunden? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("Top durgun hâlden düşer: {=d/100:4} = ½·10·t².", "The ball falls from rest: {=d/100:4} = ½·10·t².", "Der Ball fällt aus der Ruhe: {=d/100:4} = ½·10·t²."),
          w("t = √({=d/100:4}/5) = {=sqrt(d/500):2} s.", "t = √({=d/100:4}/5) = {=sqrt(d/500):2} s.", "t = √({=d/100:4}/5) = {=sqrt(d/500):2} s.")]),
      },
      { // k4 Ay'da cetvel testi
        vars: { d: { values: [1.8, 3.2, 5] } },
        answer: "sqrt(d / 80)",
        distractors: ["sqrt(d / 500)", "sqrt(d / 160)", "2 * sqrt(d / 80)", "sqrt(d / 40)"],
        figure: (v, f) => cetvelFig(f, { d: v.d, k: 6, dLab: f.n(v.d) + " cm", not: FC(f, "Ay: g = 1,6 m/s²", "Moon: g = 1.6 m/s²", "Mond: g = 1,6 m/s²") }),
        text: X((w) => w("Ay'daki bir üste iki astronot cetvel yakalama testi yapıyor. Bırakılan cetvelin sıfır çizgisi, yakalandığında parmakların {d} cm altındadır. Yakalayan astronotun tepki süresi kaç saniyedir? (Ay'da g = 1,6 m/s², hava yoktur.)",
          "Two astronauts at a base on the Moon do the ruler-catch test. When the released ruler is caught, its zero mark is {d} cm below the fingers. What is the catching astronaut's reaction time, in seconds? (On the Moon g = 1.6 m/s²; there is no air.)",
          "Zwei Astronauten auf einer Mondbasis machen den Linealfangtest. Beim Fangen liegt die Nullmarke des losgelassenen Lineals {d} cm unter den Fingern. Wie groß ist die Reaktionszeit des fangenden Astronauten in Sekunden? (Auf dem Mond g = 1,6 m/s²; es gibt keine Luft.)")),
        steps: X((w) => [
          w("Ay'da da cetvel serbest düşer, ama ivmesi 1,6 m/s²'dir: {=d/100:3} = ½·1,6·t².", "On the Moon the ruler also falls freely, but with acceleration 1.6 m/s²: {=d/100:3} = ½·1.6·t².", "Auch auf dem Mond fällt das Lineal frei, aber mit 1,6 m/s²: {=d/100:3} = ½·1,6·t²."),
          w("t = √(2·{=d/100:3}/1,6) = {=sqrt(d/80):2} s.", "t = √(2·{=d/100:3}/1.6) = {=sqrt(d/80):2} s.", "t = √(2·{=d/100:3}/1,6) = {=sqrt(d/80):2} s.")]),
      },
      { // k5 tepki süresinden düşme yolu
        vars: { t: { values: [0.16, 0.18, 0.22, 0.24] } },
        answer: "500 * t * t", unit: "cm", decimals: 1,
        distractors: ["1000 * t * t", "100 * t", "250 * t * t", "1000 * t"],
        figure: (v, f) => cetvelFig(f, { d: 500 * v.t * v.t, dLab: "d = ?", not: "t = " + f.n(v.t) + " s" }),
        text: X((w) => w("Bir sürücü kursunda ölçülen tepki süresi {t} s olan bir aday, cetvel yakalama testi yapıyor. Aday cetveli tam tepki süresi kadar sonra yakalarsa, cetvelin sıfır çizgisi parmaklarının kaç cm altında olur? (Hava direnci önemsiz, g = 10 m/s²)",
          "A learner driver whose reaction time was measured as {t} s at a driving school does the ruler-catch test. If the learner catches the ruler exactly one reaction time after it is released, how many cm below the fingers is the ruler's zero mark? (Air resistance negligible, g = 10 m/s²)",
          "Ein Fahrschüler, dessen Reaktionszeit in der Fahrschule mit {t} s gemessen wurde, macht den Linealfangtest. Fängt er das Lineal genau eine Reaktionszeit nach dem Loslassen, wie viele cm unter seinen Fingern liegt dann die Nullmarke? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("Cetvel {t} s serbest düşer: d = ½·10·{t}² = {=5*t*t:4} m.", "The ruler falls freely for {t} s: d = ½·10·{t}² = {=5*t*t:4} m.", "Das Lineal fällt {t} s frei: d = ½·10·{t}² = {=5*t*t:4} m."),
          w("d = {=500*t*t:1} cm.", "d = {=500*t*t:1} cm.", "d = {=500*t*t:1} cm.")]),
      },
    ],
  });
  // ---------- Aile "k1011-cetvel-tepki" (11 | hareket | orta): karşılaştırma ve ölçek ----------
  QB.add({
    id: "fiz11-hareket-cetvel-tepki-orta", subject: "fizik", topic: "hareket", grade: 11, level: 2,
    aile: "k1011-cetvel-tepki", outcome: "FİZ.11.1.2", celdiriciIsaret: true,
    unit: "s", decimals: 2,
    scenarios: [
      { // k1 iki öğrencinin tepki süreleri farkı
        vars: { dA: { values: [20, 31.25, 45] }, dB: { values: [5, 11.25] } },
        answer: "sqrt(dA / 500) - sqrt(dB / 500)",
        distractors: ["sqrt((dA - dB) / 500)", "sqrt(dA / 500) + sqrt(dB / 500)", "sqrt(dA / 1000) - sqrt(dB / 1000)", "(dA - dB) / 100"],
        figure: (v, f) => cetvelFig(f, { d: v.dA, dLab: "A: " + f.n(v.dA) + " cm", not: "B: " + f.n(v.dB) + " cm" }),
        text: X((w) => w("A ve B öğrencileri cetvel yakalama testini aynı cetvelle yapıyor. A, cetveli sıfır çizgisi parmaklarının {dA} cm altına indiğinde; B ise {dB} cm altına indiğinde yakalıyor. A'nın tepki süresi B'ninkinden kaç saniye uzundur? (Hava direnci önemsiz, g = 10 m/s²)",
          "Students A and B do the ruler-catch test with the same ruler. A catches it when its zero mark has dropped {dA} cm below the fingers; B catches it when it has dropped {dB} cm. By how many seconds is A's reaction time longer than B's? (Air resistance negligible, g = 10 m/s²)",
          "Die Schüler A und B machen den Linealfangtest mit demselben Lineal. A fängt es, als die Nullmarke {dA} cm unter die Finger gefallen ist, B bei {dB} cm. Um wie viele Sekunden ist die Reaktionszeit von A länger als die von B? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("Her biri için t = √(2d/g): t_A = √({=dA/100:4}/5) = {=sqrt(dA/500):2} s, t_B = √({=dB/100:4}/5) = {=sqrt(dB/500):2} s.", "For each, t = √(2d/g): t_A = √({=dA/100:4}/5) = {=sqrt(dA/500):2} s, t_B = √({=dB/100:4}/5) = {=sqrt(dB/500):2} s.", "Für jeden gilt t = √(2d/g): t_A = √({=dA/100:4}/5) = {=sqrt(dA/500):2} s, t_B = √({=dB/100:4}/5) = {=sqrt(dB/500):2} s."),
          w("Fark {=sqrt(dA/500)-sqrt(dB/500):2} s'dir. (Düşme yollarının farkından süre bulunamaz; yol, sürenin karesiyle artar.)", "The difference is {=sqrt(dA/500)-sqrt(dB/500):2} s. (The time cannot be found from the difference of the distances; distance grows with the square of time.)", "Der Unterschied ist {=sqrt(dA/500)-sqrt(dB/500):2} s. (Aus der Differenz der Wege lässt sich keine Zeit berechnen; der Weg wächst mit dem Quadrat der Zeit.)")]),
      },
      { // k2 yakalandığı anda cetvelin hızı
        vars: { d: { values: [5, 11.25, 20, 31.25] } },
        answer: "sqrt(d / 5)", unit: "m/s", decimals: 1,
        distractors: ["sqrt(d / 10)", "d / 10", "2 * sqrt(d / 5)", "sqrt(d / 500)"],
        figure: (v, f) => cetvelFig(f, { d: v.d, dLab: f.n(v.d) + " cm", ust2: FC(f, "v = ?", "v = ?", "v = ?") }),
        text: X((w) => w("Cetvel yakalama testinde serbest bırakılan cetvel, sıfır çizgisi parmakların {d} cm altına indiği anda yakalanıyor. Parmaklar kapanmadan hemen önce cetvelin hızı kaç m/s'dir? (Hava direnci önemsiz, g = 10 m/s²)",
          "In the ruler-catch test the released ruler is caught when its zero mark has dropped {d} cm below the fingers. What is the speed of the ruler just before the fingers close, in m/s? (Air resistance negligible, g = 10 m/s²)",
          "Beim Linealfangtest wird das losgelassene Lineal gefangen, als die Nullmarke {d} cm unter die Finger gefallen ist. Wie groß ist die Geschwindigkeit des Lineals kurz bevor sich die Finger schließen, in m/s? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("Düşme süresi: t = √(2·{=d/100:4}/10) = {=sqrt(d/500):2} s.", "Fall time: t = √(2·{=d/100:4}/10) = {=sqrt(d/500):2} s.", "Fallzeit: t = √(2·{=d/100:4}/10) = {=sqrt(d/500):2} s."),
          w("v = g·t = 10·{=sqrt(d/500):2} = {=sqrt(d/5):1} m/s.", "v = g·t = 10·{=sqrt(d/500):2} = {=sqrt(d/5):1} m/s.", "v = g·t = 10·{=sqrt(d/500):2} = {=sqrt(d/5):1} m/s.")]),
      },
      { // k3 tepki cetveli tasarımı: iki süre çizgisi arası
        vars: { t1: { values: [0.1, 0.15] }, t2: { values: [0.2, 0.25, 0.3] } },
        answer: "500 * (t2 * t2 - t1 * t1)", unit: "cm", decimals: 2,
        distractors: ["500 * (t2 - t1) * (t2 - t1)", "1000 * (t2 * t2 - t1 * t1)", "100 * (t2 - t1)", "500 * (t2 * t2 + t1 * t1)"],
        figure: (v, f) => cetvelFig(f, { d: 500 * v.t2 * v.t2, dLab: f.n(v.t2) + " s", ust1: FC(f, "sıfır çizgisi", "zero mark", "Nullmarke"), ust2: FC(f, "süre çizgisi", "time mark", "Zeitmarke"), not: f.n(v.t1) + " s → ? cm → " + f.n(v.t2) + " s" }),
        text: X((w) => w("Bir öğrenci, cetvel yakalama testinde tepki süresinin doğrudan okunabilmesi için cetvelin üzerine süre çizgileri çiziyor. Sıfır çizgisinin altındaki her çizgi, cetvelin o çizgi parmak hizasına gelene kadar geçen düşme süresini gösteriyor. {t1} s çizgisi ile {t2} s çizgisi arasındaki uzaklık kaç cm olmalıdır? (Hava direnci önemsiz, g = 10 m/s²)",
          "To read the reaction time directly in the ruler-catch test, a student draws time marks on the ruler. Each mark below the zero mark shows the fall time until that mark reaches finger level. How many cm apart must the {t1} s mark and the {t2} s mark be? (Air resistance negligible, g = 10 m/s²)",
          "Damit man beim Linealfangtest die Reaktionszeit direkt ablesen kann, zeichnet ein Schüler Zeitmarken auf das Lineal. Jede Marke unter der Nullmarke gibt die Fallzeit an, bis diese Marke die Fingerhöhe erreicht. Wie viele cm müssen die {t1}-s-Marke und die {t2}-s-Marke auseinanderliegen? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("Her çizginin sıfırdan uzaklığı d = ½·g·t²: {t1} s → {=500*t1*t1:2} cm, {t2} s → {=500*t2*t2:2} cm.", "Each mark's distance from zero is d = ½·g·t²: {t1} s → {=500*t1*t1:2} cm, {t2} s → {=500*t2*t2:2} cm.", "Der Abstand jeder Marke von null ist d = ½·g·t²: {t1} s → {=500*t1*t1:2} cm, {t2} s → {=500*t2*t2:2} cm."),
          w("Aradaki uzaklık {=500*(t2*t2-t1*t1):2} cm'dir; eşit süre aralıkları cetvelde eşit aralıklı olmaz.", "The gap is {=500*(t2*t2-t1*t1):2} cm; equal time steps are not equally spaced on the ruler.", "Der Abstand beträgt {=500*(t2*t2-t1*t1):2} cm; gleiche Zeitschritte liegen auf dem Lineal nicht gleich weit auseinander.")]),
      },
      { // k4 yorgunluk sonrası tepki süresinin kaç katına çıktığı
        vars: { d1: { values: [5, 8, 12.5] }, r: { values: [1.2, 1.5, 2] }, d2: "d1 * r * r" },
        answer: "sqrt(d2 / d1)", unit: "", decimals: 1,
        distractors: ["d2 / d1", "d2 / d1 / 2", "sqrt(d2 / d1) / 2", "d2 / d1 - 1"],
        figure: (v, f) => cetvelFig(f, { d: v.d2, k: 1.6, dLab: f.n(v.d2) + " cm", ust1: FC(f, "dinç: " + f.n(v.d1) + " cm", "rested: " + f.n(v.d1) + " cm", "ausgeruht: " + f.n(v.d1) + " cm"), ust2: FC(f, "yorgun", "tired", "müde") }),
        text: X((w) => w("Bir öğrenci sabah dinçken cetvel yakalama testinde cetveli {d1} cm düştükten sonra yakalıyor. Uzun bir ders gününün sonunda yaptığı testte cetvel {d2} cm düştükten sonra yakalanıyor. Öğrencinin tepki süresi kaç katına çıkmıştır? (Hava direnci önemsiz)",
          "In the morning, when rested, a student catches the ruler in the ruler-catch test after it has fallen {d1} cm. In a test at the end of a long school day the ruler is caught after falling {d2} cm. By what factor has the student's reaction time increased? (Air resistance negligible)",
          "Morgens, ausgeruht, fängt ein Schüler das Lineal beim Linealfangtest, nachdem es {d1} cm gefallen ist. Bei einem Test am Ende eines langen Schultags wird es erst nach {d2} cm gefangen. Um welchen Faktor hat sich die Reaktionszeit vergrößert? (Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("d = ½·g·t² olduğundan d, t² ile orantılıdır: t₂/t₁ = √(d₂/d₁).", "Since d = ½·g·t², d is proportional to t²: t₂/t₁ = √(d₂/d₁).", "Wegen d = ½·g·t² ist d proportional zu t²: t₂/t₁ = √(d₂/d₁)."),
          w("t₂/t₁ = √({d2}/{d1}) = √{=d2/d1:2} = {=sqrt(d2/d1):1}.", "t₂/t₁ = √({d2}/{d1}) = √{=d2/d1:2} = {=sqrt(d2/d1):1}.", "t₂/t₁ = √({d2}/{d1}) = √{=d2/d1:2} = {=sqrt(d2/d1):1}.")]),
      },
      { // k5 cetvelin boyunun ölçebileceği en uzun tepki süresi
        vars: { L: { values: [30, 50, 100] } },
        answer: "sqrt(L / 500)",
        distractors: ["sqrt(L / 1000)", "L / 500", "sqrt(L / 250)", "2 * sqrt(L / 500)"],
        figure: (v, f) => cetvelFig(f, { d: 50, k: 1.8, dLab: "L", not: "L = " + f.n(v.L) + " cm", ust2: FC(f, "son çizgi parmakta", "last mark at fingers", "letzte Marke an den Fingern") }),
        text: X((w) => w("Bir sınıfta cetvel yakalama testi {L} cm boyundaki bir cetvelle yapılıyor; test, sıfır çizgisi parmak hizasındayken başlıyor. Cetvelin üst ucu parmakların arasından geçmeden yakalanabilmesi için tepki süresi en çok kaç saniye olabilir? (Hava direnci önemsiz, g = 10 m/s²)",
          "A class does the ruler-catch test with a ruler {L} cm long; each test starts with the zero mark at finger level. What is the longest reaction time, in seconds, for which the ruler can still be caught before its top end passes between the fingers? (Air resistance negligible, g = 10 m/s²)",
          "Eine Klasse macht den Linealfangtest mit einem {L} cm langen Lineal; jeder Test beginnt mit der Nullmarke auf Fingerhöhe. Wie groß darf die Reaktionszeit höchstens sein, damit das Lineal gefangen wird, bevor sein oberes Ende zwischen den Fingern hindurchgeht? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("Cetvel en çok kendi boyu kadar, yani {=L/100:2} m düşebilir.", "The ruler can fall at most its own length, {=L/100:2} m.", "Das Lineal kann höchstens seine eigene Länge fallen, also {=L/100:2} m."),
          w("t = √(2·{=L/100:2}/10) = {=sqrt(L/500):2} s; daha uzun tepki süreleri bu cetvelle ölçülemez.", "t = √(2·{=L/100:2}/10) = {=sqrt(L/500):2} s; longer reaction times cannot be measured with this ruler.", "t = √(2·{=L/100:2}/10) = {=sqrt(L/500):2} s; längere Reaktionszeiten lassen sich mit diesem Lineal nicht messen.")]),
      },
    ],
  });
  // ---------- Aile "k1011-cetvel-tepki" (11 | hareket | zor): tepki süresi + ikinci evre ----------
  QB.add({
    id: "fiz11-hareket-cetvel-tepki-zor", subject: "fizik", topic: "hareket", grade: 11, level: 3,
    aile: "k1011-cetvel-tepki", outcome: "FİZ.11.1.2", celdiriciIsaret: true,
    unit: "m", decimals: 1,
    scenarios: [
      { // k1 otomobil: tepki yolu + fren yolu
        vars: { d: { values: [20, 31.25, 45] }, v: { values: [15, 20, 25] }, a: { values: [5, 8] } },
        answer: "v * sqrt(d / 500) + v * v / (2 * a)", decimals: 2,
        distractors: ["v * v / (2 * a)", "v * sqrt(d / 500)", "v * sqrt(d / 500) + v * v / a", "v * sqrt(d / 500) + v * v / (4 * a)"],
        figure: (v, f) => yolFig(f, { s1: v.v * Math.sqrt(v.d / 500), s2: v.v * v.v / (2 * v.a), v: "v = " + f.n(v.v) + " m/s" }),
        text: X((w) => w("Bir sürücünün cetvel yakalama testinde cetvel {d} cm düştükten sonra yakalanıyor. Bu sürücü {v} m/s hızla giderken yolda bir engel görüyor; tepki süresi kadar sonra frene basıyor ve araç {a} m/s² büyüklüğünde sabit ivmeyle yavaşlayarak duruyor. Sürücünün tepki süresinin cetvel testindekiyle aynı olduğu kabul edilirse, araç engeli gördüğü andan durana kadar kaç m yol alır? (g = 10 m/s²)",
          "In the ruler-catch test a driver catches the ruler after it has fallen {d} cm. Driving at {v} m/s, this driver sees an obstacle on the road, presses the brake one reaction time later, and the car slows down at a constant {a} m/s² until it stops. Assuming the driver's reaction time is the same as in the ruler test, how many metres does the car travel from the moment the obstacle is seen until it stops? (g = 10 m/s²)",
          "Beim Linealfangtest fängt ein Fahrer das Lineal, nachdem es {d} cm gefallen ist. Bei {v} m/s sieht dieser Fahrer ein Hindernis, tritt eine Reaktionszeit später auf die Bremse, und das Auto bremst mit konstant {a} m/s² bis zum Stillstand. Wie viele Meter legt das Auto vom Erkennen des Hindernisses bis zum Stillstand zurück, wenn die Reaktionszeit dieselbe wie beim Linealtest ist? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Tepki süresi: t = √(2·{=d/100:4}/10) = {=sqrt(d/500):2} s. Bu sürede araç sabit hızla {v}·{=sqrt(d/500):2} = {=v*sqrt(d/500):2} m gider.", "Reaction time: t = √(2·{=d/100:4}/10) = {=sqrt(d/500):2} s. In this time the car moves at constant speed {v}·{=sqrt(d/500):2} = {=v*sqrt(d/500):2} m.", "Reaktionszeit: t = √(2·{=d/100:4}/10) = {=sqrt(d/500):2} s. In dieser Zeit fährt das Auto mit konstanter Geschwindigkeit {v}·{=sqrt(d/500):2} = {=v*sqrt(d/500):2} m."),
          w("Fren yolu: süre {v}/{a} = {=v/a:3} s, yol ½·{v}·{=v/a:3} = {=v*v/(2*a):2} m. Toplam {=v*sqrt(d/500)+v*v/(2*a):1} m.", "Braking distance: time {v}/{a} = {=v/a:3} s, distance ½·{v}·{=v/a:3} = {=v*v/(2*a):2} m. Total {=v*sqrt(d/500)+v*v/(2*a):1} m.", "Bremsweg: Zeit {v}/{a} = {=v/a:3} s, Weg ½·{v}·{=v/a:3} = {=v*v/(2*a):2} m. Insgesamt {=v*sqrt(d/500)+v*v/(2*a):1} m.")]),
      },
      { // k2 parmakların cetveli durdurması: ortalama yavaşlama
        vars: { d: { values: [20, 31.25, 45] }, s: { values: [2, 2.5, 4] } },
        answer: "10 * d / s", unit: "m/s²", decimals: 2,
        distractors: ["10 * d / (2 * s)", "sqrt(d / 5) / s", "10 * s / d", "20 * d / s"],
        figure: (v, f) => cetvelFig(f, { d: v.d, dLab: f.n(v.d) + " cm", not: FC(f, "durma yolu " + f.n(v.s) + " cm", "stopping distance " + f.n(v.s) + " cm", "Anhalteweg " + f.n(v.s) + " cm") }),
        text: X((w) => w("Cetvel yakalama testinde serbest bırakılan cetvel, sıfır çizgisi parmakların {d} cm altına indiğinde parmaklar kapanıyor. Parmaklar cetveli sıkıştırarak {s} cm daha kaydıktan sonra durduruyor. Durma sırasında cetvelin ortalama yavaşlama ivmesinin büyüklüğü kaç m/s²'dir? (Durdurma sırasında yavaşlama sabit kabul edilir; g = 10 m/s²)",
          "In the ruler-catch test the fingers close when the released ruler's zero mark has dropped {d} cm below them. Gripping the ruler, the fingers stop it after it has slipped another {s} cm. What is the magnitude of the ruler's average deceleration while it is being stopped, in m/s²? (Take the deceleration as constant while stopping; g = 10 m/s²)",
          "Beim Linealfangtest schließen sich die Finger, als die Nullmarke des losgelassenen Lineals {d} cm unter ihnen ist. Die Finger halten das Lineal fest und stoppen es, nachdem es noch {s} cm gerutscht ist. Wie groß ist der Betrag der mittleren Bremsbeschleunigung des Lineals beim Stoppen in m/s²? (Bremsung als gleichmäßig angenommen; g = 10 m/s²)")),
        steps: X((w) => [
          w("Parmaklar kapandığında cetvelin hızının karesi: v² = 2·g·d = 2·10·{=d/100:4} = {=d/5:3} m²/s².", "When the fingers close, the square of the ruler's speed is v² = 2·g·d = 2·10·{=d/100:4} = {=d/5:3} m²/s².", "Beim Schließen der Finger gilt für die Geschwindigkeit v² = 2·g·d = 2·10·{=d/100:4} = {=d/5:3} m²/s²."),
          w("Durma: v² = 2·a·s → a = {=d/5:3}/(2·{=s/100:3}) = {=10*d/s:1} m/s².", "Stopping: v² = 2·a·s → a = {=d/5:3}/(2·{=s/100:3}) = {=10*d/s:1} m/s².", "Anhalten: v² = 2·a·s → a = {=d/5:3}/(2·{=s/100:3}) = {=10*d/s:1} m/s².")]),
      },
      { // k3 yukarı ivmelenen asansörde cetvel testi
        vars: { d: { values: [12.8, 20] }, a: { values: [2, 2.5] } },
        answer: "d * (10 + a) / 10", unit: "cm", decimals: 1,
        distractors: ["d", "d * (10 - a) / 10", "d * 10 / (10 + a)", "d * sqrt((10 + a) / 10)"],
        figure: (v, f) => cetvelFig(f, { d: v.d * (10 + v.a) / 10, dLab: "? cm", ust1: FC(f, "asansörde bırakılırken", "released in the lift", "Loslassen im Aufzug"),
          not: FC(f, "yerde " + f.n(v.d) + " cm; asansör a = " + f.n(v.a) + " m/s² ↑", "on the ground " + f.n(v.d) + " cm; lift a = " + f.n(v.a) + " m/s² ↑", "am Boden " + f.n(v.d) + " cm; Aufzug a = " + f.n(v.a) + " m/s² ↑") }),
        text: X((w) => w("Yerde yaptığı cetvel yakalama testinde cetveli {d} cm düştükten sonra yakalayan bir öğrenci, aynı testi yukarı doğru {a} m/s² büyüklüğünde sabit ivmeyle hızlanan bir asansörün içinde tekrarlıyor. Tepki süresi değişmezse, asansörde cetvel parmaklarına göre kaç cm düştükten sonra yakalanır? (Hava direnci önemsiz, g = 10 m/s²)",
          "A student who catches the ruler after it has fallen {d} cm in the ruler-catch test on the ground repeats the test inside a lift that is speeding up upward with a constant acceleration of {a} m/s². If the reaction time does not change, how many cm relative to the fingers does the ruler fall in the lift before it is caught? (Air resistance negligible, g = 10 m/s²)",
          "Ein Schüler, der beim Linealfangtest am Boden das Lineal nach {d} cm fängt, wiederholt den Test in einem Aufzug, der mit konstant {a} m/s² nach oben beschleunigt. Wie viele cm fällt das Lineal relativ zu den Fingern im Aufzug, bevor es gefangen wird, wenn sich die Reaktionszeit nicht ändert? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("Yerde: t² = 2·{=d/100:3}/10 = {=d/500:4} s². Asansörde cetvel aşağı g ile, el yukarı {a} m/s² ile ivmelenir; cetvelin ele göre ivmesi {=10+a} m/s²'dir.", "On the ground: t² = 2·{=d/100:3}/10 = {=d/500:4} s². In the lift the ruler accelerates down at g and the hand up at {a} m/s²; the ruler's acceleration relative to the hand is {=10+a} m/s².", "Am Boden: t² = 2·{=d/100:3}/10 = {=d/500:4} s². Im Aufzug beschleunigt das Lineal mit g nach unten und die Hand mit {a} m/s² nach oben; relativ zur Hand beschleunigt das Lineal mit {=10+a} m/s²."),
          w("Ele göre düşme: ½·{=10+a}·{=d/500:4} = {=(10+a)*d/1000:4} m = {=d*(10+a)/10:1} cm.", "Fall relative to the hand: ½·{=10+a}·{=d/500:4} = {=(10+a)*d/1000:4} m = {=d*(10+a)/10:1} cm.", "Fall relativ zur Hand: ½·{=10+a}·{=d/500:4} = {=(10+a)*d/1000:4} m = {=d*(10+a)/10:1} cm.")]),
      },
      { // k4 Dünya'da ölçülen tepki süresiyle Ay'da cetvelin yakalanma hızı
        vars: { d: { values: [20, 31.25, 45] } },
        answer: "1.6 * sqrt(d / 500)", unit: "m/s", decimals: 2,
        distractors: ["10 * sqrt(d / 500)", "sqrt(1.6 * d / 50)", "1.6 * sqrt(d / 80)", "sqrt(d / 500) / 1.6"],
        figure: (v, f) => cetvelFig(f, { d: v.d * 0.16, k: 6, dLab: "v = ?", ust1: FC(f, "Ay'da bırakılırken", "released on the Moon", "Loslassen auf dem Mond"), not: FC(f, "Dünya'da: " + f.n(v.d) + " cm", "on Earth: " + f.n(v.d) + " cm", "auf der Erde: " + f.n(v.d) + " cm") }),
        text: X((w) => w("Bir astronot, Dünya'daki cetvel yakalama testinde cetveli {d} cm düştükten sonra yakalıyor. Aynı astronot aynı tepki süresiyle testi Ay'da yaparsa, yakaladığı anda cetvelin hızı kaç m/s olur? (Dünya'da g = 10 m/s², Ay'da g = 1,6 m/s²; hava direnci önemsiz)",
          "On Earth an astronaut catches the ruler in the ruler-catch test after it has fallen {d} cm. If the same astronaut does the test on the Moon with the same reaction time, what is the speed of the ruler at the moment it is caught, in m/s? (On Earth g = 10 m/s², on the Moon g = 1.6 m/s²; air resistance negligible)",
          "Auf der Erde fängt ein Astronaut beim Linealfangtest das Lineal nach {d} cm Fall. Wie groß ist die Geschwindigkeit des Lineals beim Fangen in m/s, wenn derselbe Astronaut den Test mit derselben Reaktionszeit auf dem Mond macht? (Erde g = 10 m/s², Mond g = 1,6 m/s²; Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Dünya'daki testten tepki süresi: t = √(2·{=d/100:4}/10) = {=sqrt(d/500):2} s.", "From the test on Earth the reaction time is t = √(2·{=d/100:4}/10) = {=sqrt(d/500):2} s.", "Aus dem Test auf der Erde: Reaktionszeit t = √(2·{=d/100:4}/10) = {=sqrt(d/500):2} s."),
          w("Ay'da cetvel bu sürede 1,6 m/s² ile hızlanır: v = 1,6·{=sqrt(d/500):2} = {=1.6*sqrt(d/500):2} m/s.", "On the Moon the ruler speeds up at 1.6 m/s² for this time: v = 1.6·{=sqrt(d/500):2} = {=1.6*sqrt(d/500):2} m/s.", "Auf dem Mond beschleunigt das Lineal in dieser Zeit mit 1,6 m/s²: v = 1,6·{=sqrt(d/500):2} = {=1.6*sqrt(d/500):2} m/s.")]),
      },
      { // k5 motosiklet: fren tepki süresi cetvel süresinin 4 katı
        vars: { d: { values: [20, 31.25] }, v: { values: [10, 12, 14] }, a: { values: [6, 7] } },
        answer: "4 * v * sqrt(d / 500) + v * v / (2 * a)",
        distractors: ["v * sqrt(d / 500) + v * v / (2 * a)", "4 * v * sqrt(d / 500)", "4 * v * sqrt(d / 500) + v * v / a", "v * v / (2 * a)"],
        figure: (v, f) => yolFig(f, { s1: 4 * v.v * Math.sqrt(v.d / 500), s2: v.v * v.v / (2 * v.a), v: "v = " + f.n(v.v) + " m/s", motor: true, isik: true }),
        text: X((w) => w("Trafik eğitiminde, bir sürücünün frene basma tepki süresinin cetvel yakalama testindeki sürenin 4 katı olduğu kabul ediliyor. Testte cetveli {d} cm düştükten sonra yakalayan bir motosikletli, {v} m/s hızla giderken önündeki trafik ışığının kırmızıya döndüğünü görüyor. Tepki süresi sonunda fren yapıyor ve motosiklet {a} m/s² büyüklüğünde sabit ivmeyle yavaşlayarak duruyor. Motosiklet ışığı gördüğü andan durana kadar kaç m yol alır? (g = 10 m/s²)",
          "In traffic training, a rider's braking reaction time is taken to be 4 times the time in the ruler-catch test. A motorcyclist who caught the ruler after it fell {d} cm sees the traffic light ahead turn red while riding at {v} m/s. At the end of the reaction time the rider brakes, and the motorcycle slows down at a constant {a} m/s² until it stops. How many metres does the motorcycle travel from seeing the light until it stops? (g = 10 m/s²)",
          "In der Verkehrserziehung nimmt man an, dass die Bremsreaktionszeit 4-mal so lang ist wie die Zeit beim Linealfangtest. Ein Motorradfahrer, der das Lineal nach {d} cm Fall gefangen hat, sieht bei {v} m/s die Ampel vor sich auf Rot springen. Nach der Reaktionszeit bremst er, und das Motorrad verzögert gleichmäßig mit {a} m/s² bis zum Stillstand. Wie viele Meter legt es vom Erkennen der Ampel bis zum Stillstand zurück? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Cetvel süresi √(2·{=d/100:4}/10) = {=sqrt(d/500):2} s; fren tepki süresi 4·{=sqrt(d/500):2} = {=4*sqrt(d/500):2} s. Tepki yolu {v}·{=4*sqrt(d/500):2} = {=4*v*sqrt(d/500):2} m.", "Ruler time √(2·{=d/100:4}/10) = {=sqrt(d/500):2} s; braking reaction time 4·{=sqrt(d/500):2} = {=4*sqrt(d/500):2} s. Reaction distance {v}·{=4*sqrt(d/500):2} = {=4*v*sqrt(d/500):2} m.", "Linealzeit √(2·{=d/100:4}/10) = {=sqrt(d/500):2} s; Bremsreaktionszeit 4·{=sqrt(d/500):2} = {=4*sqrt(d/500):2} s. Reaktionsweg {v}·{=4*sqrt(d/500):2} = {=4*v*sqrt(d/500):2} m."),
          w("Fren yolu {v}²/(2·{a}) = {=v*v/(2*a):2} m. Toplam {=4*v*sqrt(d/500)+v*v/(2*a):1} m.", "Braking distance {v}²/(2·{a}) = {=v*v/(2*a):2} m. Total {=4*v*sqrt(d/500)+v*v/(2*a):1} m.", "Bremsweg {v}²/(2·{a}) = {=v*v/(2*a):2} m. Insgesamt {=4*v*sqrt(d/500)+v*v/(2*a):1} m.")]),
      },
    ],
  });

  // ---------- Aile "k1011-asagi-atis" (11 | hareket | kolay): düşey aşağı atışta hız ve süre ----------
  QB.add({
    id: "fiz11-hareket-asagi-atis-hiz-kolay", subject: "fizik", topic: "hareket", grade: 11, level: 1,
    aile: "k1011-asagi-atis", outcome: "FİZ.11.1.1", celdiriciIsaret: true,
    unit: "m/s", decimals: 1,
    scenarios: [
      { // k1 balkondan aşağı atılan anahtar
        vars: { v0: { values: [2, 3, 4] }, t: { values: [1, 1.2, 1.5] } },
        answer: "v0 + 10 * t",
        distractors: ["10 * t", "v0 + 5 * t", "10 * t - v0", "v0 + 20 * t"],
        figure: (v, f) => dikeySahne(f, { yapi: "bina", hpx: 140, ob: [{ x: 128, ok: "asagi", okEt: "v₀ = " + f.n(v.v0) + " m/s" }], not: "t = " + f.n(v.t) + " s", not2: "v = ?" }),
        text: X((w) => w("Bir apartmanın balkonundaki kişi, anahtarı aşağıdaki arkadaşına {v0} m/s hızla düşey aşağı doğru atıyor. Anahtar {t} s sonra arkadaşının eline ulaşıyor. Anahtarın ele ulaştığı andaki hızı kaç m/s'dir? (Hava direnci önemsiz, g = 10 m/s²)",
          "A person on a balcony throws a key straight down to a friend below at {v0} m/s. The key reaches the friend's hand {t} s later. What is the key's speed when it reaches the hand, in m/s? (Air resistance negligible, g = 10 m/s²)",
          "Eine Person auf einem Balkon wirft einem Freund unten einen Schlüssel mit {v0} m/s senkrecht nach unten zu. Der Schlüssel erreicht die Hand des Freundes nach {t} s. Wie groß ist seine Geschwindigkeit beim Erreichen der Hand in m/s? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("Aşağı atılan cisim g ivmesiyle hızlanır: v = v₀ + g·t.", "A body thrown down speeds up with acceleration g: v = v₀ + g·t.", "Ein nach unten geworfener Körper wird mit g schneller: v = v₀ + g·t."),
          w("v = {v0} + 10·{t} = {=v0+10*t:1} m/s.", "v = {v0} + 10·{t} = {=v0+10*t:1} m/s.", "v = {v0} + 10·{t} = {=v0+10*t:1} m/s.")]),
      },
      { // k2 havada asılı helikopterden aşağı fırlatılan halat torbası
        vars: { v0: { values: [5, 6, 8] }, t: { values: [2, 2.5, 3] } },
        answer: "v0 + 10 * t",
        distractors: ["10 * t", "v0 + 5 * t", "10 * t - v0", "v0 * t"],
        figure: (v, f) => dikeySahne(f, { yapi: "heli", hpx: 150, ob: [{ x: 96, dy: 10, ok: "asagi", okEt: "v₀ = " + f.n(v.v0) + " m/s" }], not: "t = " + f.n(v.t) + " s", not2: "v = ?" }),
        text: X((w) => w("Havada asılı duran bir kurtarma helikopterinden, halatın ucuna bağlı torba {v0} m/s hızla düşey aşağı fırlatılıyor. Torba {t} s sonra yere değiyor. Torbanın yere değdiği andaki hızı kaç m/s'dir? (Halatın ve havanın etkisi önemsiz, g = 10 m/s²)",
          "From a hovering rescue helicopter, a bag tied to the end of a rope is thrown straight down at {v0} m/s. The bag touches the ground {t} s later. What is the bag's speed when it touches the ground, in m/s? (Effects of the rope and the air negligible, g = 10 m/s²)",
          "Aus einem schwebenden Rettungshubschrauber wird ein am Seilende befestigter Beutel mit {v0} m/s senkrecht nach unten geworfen. Er berührt den Boden nach {t} s. Wie groß ist seine Geschwindigkeit in diesem Moment in m/s? (Einfluss von Seil und Luft vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("Helikopter durduğu için torbanın ilk hızı {v0} m/s aşağıdır; hızı her saniye 10 m/s artar.", "The helicopter is at rest, so the bag's initial velocity is {v0} m/s down; its speed grows by 10 m/s every second.", "Der Hubschrauber steht still, also beträgt die Anfangsgeschwindigkeit {v0} m/s nach unten; sie wächst jede Sekunde um 10 m/s."),
          w("v = {v0} + 10·{t} = {=v0+10*t:1} m/s.", "v = {v0} + 10·{t} = {=v0+10*t:1} m/s.", "v = {v0} + 10·{t} = {=v0+10*t:1} m/s.")]),
      },
      { // k3 kayalıktan suya aşağı atlayan dalgıç: süre
        vars: { v0: { values: [2, 3] }, v: { values: [12, 14, 15] } },
        answer: "(v - v0) / 10", unit: "s", decimals: 2,
        distractors: ["v / 10", "(v + v0) / 10", "(v - v0) / 5", "v / 10 - v0"],
        figure: (v, f) => dikeySahne(f, { yapi: "kaya", hpx: 130, ob: [{ x: 120, ok: "asagi", okEt: "v₀ = " + f.n(v.v0) + " m/s" }], not: FC(f, "suya giriş: " + f.n(v.v) + " m/s", "entry speed: " + f.n(v.v) + " m/s", "Eintritt: " + f.n(v.v) + " m/s"), not2: "t = ?" }),
        text: X((w) => w("Bir dalgıç, denize bakan bir kayalığın kenarından düşey aşağı doğru {v0} m/s hızla atlıyor ve suya {v} m/s hızla giriyor. Dalgıç kaç saniye havada kalmıştır? (Hava direnci önemsiz, g = 10 m/s²)",
          "A diver jumps straight down from the edge of a cliff above the sea at {v0} m/s and enters the water at {v} m/s. For how many seconds was the diver in the air? (Air resistance negligible, g = 10 m/s²)",
          "Ein Taucher springt von einer Klippe über dem Meer mit {v0} m/s senkrecht nach unten und taucht mit {v} m/s ins Wasser ein. Wie viele Sekunden war er in der Luft? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("v = v₀ + g·t → t = (v − v₀)/g.", "v = v₀ + g·t → t = (v − v₀)/g.", "v = v₀ + g·t → t = (v − v₀)/g."),
          w("t = ({v} − {v0})/10 = {=(v-v0)/10:2} s.", "t = ({v} − {v0})/10 = {=(v-v0)/10:2} s.", "t = ({v} − {v0})/10 = {=(v-v0)/10:2} s.")]),
      },
      { // k4 vinç operatörünün kuleden aşağı attığı eldiven: hız
        vars: { v0: { values: [1, 1.5, 2] }, t: { values: [2.5, 3, 3.5] } },
        answer: "v0 + 10 * t",
        distractors: ["10 * t", "v0 + 5 * t", "10 * t - v0", "(v0 + 10 * t) / 2"],
        figure: (v, f) => dikeySahne(f, { yapi: "kule", hpx: 160, ob: [{ x: 120, ok: "asagi", okEt: "v₀ = " + f.n(v.v0) + " m/s" }], not: "t = " + f.n(v.t) + " s", not2: "v = ?" }),
        text: X((w) => w("Bir inşaat vincinin kabinindeki operatör, düşen eldivenini almak isteyen işçiye eldiveni {v0} m/s hızla düşey aşağı atıyor; eldiven {t} s sonra yere düşüyor. Eldivenin yere çarptığı andaki hızı kaç m/s'dir? (Hava direnci önemsiz, g = 10 m/s²)",
          "The operator in the cab of a tower crane throws a glove straight down at {v0} m/s to a worker who needs it; the glove lands {t} s later. What is the glove's speed when it hits the ground, in m/s? (Air resistance negligible, g = 10 m/s²)",
          "Der Kranführer in der Kabine eines Turmdrehkrans wirft einem Arbeiter einen Handschuh mit {v0} m/s senkrecht nach unten; er landet nach {t} s. Wie groß ist seine Geschwindigkeit beim Aufprall in m/s? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("Hız, ilk hıza her saniye eklenen 10 m/s ile bulunur: v = v₀ + g·t.", "The speed is the initial speed plus 10 m/s for each second: v = v₀ + g·t.", "Die Geschwindigkeit ist die Anfangsgeschwindigkeit plus 10 m/s je Sekunde: v = v₀ + g·t."),
          w("v = {v0} + 10·{t} = {=v0+10*t:1} m/s.", "v = {v0} + 10·{t} = {=v0+10*t:1} m/s.", "v = {v0} + 10·{t} = {=v0+10*t:1} m/s.")]),
      },
      { // k5 Ay'da aşağı atılan numune kabı
        vars: { v0: { values: [1, 2] }, t: { values: [1.5, 2, 2.5] } },
        answer: "v0 + 1.6 * t",
        distractors: ["v0 + 10 * t", "1.6 * t", "v0 + 0.8 * t", "1.6 * t - v0"],
        figure: (v, f) => dikeySahne(f, { yapi: "kaya", hpx: 110, ob: [{ x: 120, ok: "asagi", okEt: "v₀ = " + f.n(v.v0) + " m/s" }], not: FC(f, "Ay: g = 1,6 m/s²", "Moon: g = 1.6 m/s²", "Mond: g = 1,6 m/s²"), not2: "t = " + f.n(v.t) + " s" }),
        text: X((w) => w("Ay'daki bir kraterin kenarında duran astronot, boş bir numune kabını kraterin dibindeki arkadaşına {v0} m/s hızla düşey aşağı atıyor. Kap {t} s sonra kraterin dibine ulaşıyor. Kabın dibe ulaştığı andaki hızı kaç m/s'dir? (Ay'da g = 1,6 m/s², hava yoktur.)",
          "An astronaut at the rim of a crater on the Moon throws an empty sample container straight down at {v0} m/s to a colleague at the bottom. The container reaches the bottom {t} s later. What is its speed when it reaches the bottom, in m/s? (On the Moon g = 1.6 m/s²; there is no air.)",
          "Ein Astronaut am Rand eines Mondkraters wirft einem Kollegen am Kraterboden einen leeren Probenbehälter mit {v0} m/s senkrecht nach unten zu. Der Behälter erreicht den Boden nach {t} s. Wie groß ist seine Geschwindigkeit dabei in m/s? (Auf dem Mond g = 1,6 m/s²; es gibt keine Luft.)")),
        steps: X((w) => [
          w("Ay'da hız her saniye 1,6 m/s artar: v = v₀ + 1,6·t.", "On the Moon the speed grows by 1.6 m/s every second: v = v₀ + 1.6·t.", "Auf dem Mond wächst die Geschwindigkeit jede Sekunde um 1,6 m/s: v = v₀ + 1,6·t."),
          w("v = {v0} + 1,6·{t} = {=v0+1.6*t:1} m/s.", "v = {v0} + 1.6·{t} = {=v0+1.6*t:1} m/s.", "v = {v0} + 1,6·{t} = {=v0+1.6*t:1} m/s.")]),
      },
    ],
  });
  // ---------- Aile "k1011-asagi-atis" (11 | hareket | orta): yükseklik, ilk hız ve ortalama hız ----------
  QB.add({
    id: "fiz11-hareket-asagi-atis-yol-orta", subject: "fizik", topic: "hareket", grade: 11, level: 2,
    aile: "k1011-asagi-atis", outcome: "FİZ.11.1.2", celdiriciIsaret: true,
    unit: "m", decimals: 2,
    scenarios: [
      { // k1 köprüden aşağı atılan taş: yükseklik
        vars: { v0: { values: [3, 4, 5] }, t: { values: [1.5, 2, 2.5] } },
        answer: "v0 * t + 5 * t * t",
        distractors: ["5 * t * t", "v0 * t + 10 * t * t", "(v0 + 10 * t) * t", "v0 * t"],
        figure: (v, f) => dikeySahne(f, { yapi: "kaya", hpx: 150, ob: [{ x: 120, ok: "asagi", okEt: "v₀ = " + f.n(v.v0) + " m/s" }], h: "h = ?", not: "t = " + f.n(v.t) + " s" }),
        text: X((w) => w("Bir vadinin kenarından {v0} m/s hızla düşey aşağı atılan bir taş, {t} s sonra vadinin dibine çarpıyor. Vadinin kenarı dibinden kaç m yüksektedir? (Hava direnci önemsiz, g = 10 m/s²)",
          "A stone thrown straight down at {v0} m/s from the edge of a valley hits the bottom {t} s later. How many metres above the bottom is the edge? (Air resistance negligible, g = 10 m/s²)",
          "Ein Stein wird vom Rand eines Tals mit {v0} m/s senkrecht nach unten geworfen und trifft nach {t} s auf den Talboden. Wie viele Meter liegt der Rand über dem Boden? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("h = v₀·t + ½·g·t² (ilk hızın katkısı ve hızlanmanın katkısı).", "h = v₀·t + ½·g·t² (the part due to the initial speed plus the part due to speeding up).", "h = v₀·t + ½·g·t² (Anteil der Anfangsgeschwindigkeit plus Anteil der Beschleunigung)."),
          w("h = {v0}·{t} + 5·{t}² = {=v0*t:1} + {=5*t*t:2} = {=v0*t+5*t*t:1} m.", "h = {v0}·{t} + 5·{t}² = {=v0*t:1} + {=5*t*t:2} = {=v0*t+5*t*t:1} m.", "h = {v0}·{t} + 5·{t}² = {=v0*t:1} + {=5*t*t:2} = {=v0*t+5*t*t:1} m.")]),
      },
      { // k2 kuleden aşağı atılan top: ilk hız
        vars: { v0: { values: [2, 3, 4, 6] }, t: { values: [2, 3] }, h: "v0 * t + 5 * t * t" },
        answer: "h / t - 5 * t", unit: "m/s",
        distractors: ["h / t", "h / t - 10 * t", "2 * h / t - 10 * t", "h / t + 5 * t"],
        figure: (v, f) => dikeySahne(f, { yapi: "kule", hpx: 160, ob: [{ x: 120, ok: "asagi", okEt: "v₀ = ?" }], h: "h = " + f.n(v.h) + " m", not: "t = " + f.n(v.t) + " s" }),
        text: X((w) => w("{h} m yüksekliğindeki bir gözlem kulesinin tepesinden düşey aşağı atılan bir top {t} s sonra yere çarpıyor. Topun atılma hızı kaç m/s'dir? (Hava direnci önemsiz, g = 10 m/s²)",
          "A ball thrown straight down from the top of an observation tower {h} m high hits the ground {t} s later. What was the ball's throwing speed, in m/s? (Air resistance negligible, g = 10 m/s²)",
          "Ein Ball wird von der Spitze eines {h} m hohen Aussichtsturms senkrecht nach unten geworfen und trifft nach {t} s auf den Boden. Mit welcher Geschwindigkeit wurde er geworfen, in m/s? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("h = v₀·t + 5·t² → {h} = v₀·{t} + {=5*t*t}.", "h = v₀·t + 5·t² → {h} = v₀·{t} + {=5*t*t}.", "h = v₀·t + 5·t² → {h} = v₀·{t} + {=5*t*t}."),
          w("v₀ = ({h} − {=5*t*t})/{t} = {=h/t-5*t:1} m/s.", "v₀ = ({h} − {=5*t*t})/{t} = {=h/t-5*t:1} m/s.", "v₀ = ({h} − {=5*t*t})/{t} = {=h/t-5*t:1} m/s.")]),
      },
      { // k3 helikopterden aşağı atılan işaret fişeği kutusu: yere çarpma hızı
        vars: { v0: { values: [5, 10] }, h: { values: [45, 60, 80] } },
        answer: "sqrt(v0 * v0 + 20 * h)", unit: "m/s",
        distractors: ["sqrt(20 * h)", "v0 + sqrt(20 * h)", "sqrt(v0 * v0 + 10 * h)", "v0 + 20 * h / v0 / 10"],
        figure: (v, f) => dikeySahne(f, { yapi: "heli", hpx: 160, ob: [{ x: 96, dy: 10, ok: "asagi", okEt: "v₀ = " + f.n(v.v0) + " m/s" }], h: "h = " + f.n(v.h) + " m", not: "v = ?" }),
        text: X((w) => w("Yerden {h} m yükseklikte havada asılı duran bir helikopterden, kurtarma ekibine bir malzeme kutusu {v0} m/s hızla düşey aşağı atılıyor. Kutu yere kaç m/s hızla çarpar? (Hava direnci önemsiz, g = 10 m/s²)",
          "From a helicopter hovering {h} m above the ground, a box of supplies is thrown straight down at {v0} m/s to a rescue team. At what speed, in m/s, does the box hit the ground? (Air resistance negligible, g = 10 m/s²)",
          "Aus einem Hubschrauber, der {h} m über dem Boden schwebt, wird einem Rettungsteam eine Materialkiste mit {v0} m/s senkrecht nach unten geworfen. Mit welcher Geschwindigkeit in m/s trifft sie auf den Boden? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("Zamansız hız bağıntısı: v² = v₀² + 2·g·h = {=v0*v0} + 2·10·{h} = {=v0*v0+20*h}.", "Time-independent equation: v² = v₀² + 2·g·h = {=v0*v0} + 2·10·{h} = {=v0*v0+20*h}.", "Zeitfreie Gleichung: v² = v₀² + 2·g·h = {=v0*v0} + 2·10·{h} = {=v0*v0+20*h}."),
          w("v = √{=v0*v0+20*h} = {=sqrt(v0*v0+20*h):1} m/s.", "v = √{=v0*v0+20*h} = {=sqrt(v0*v0+20*h):1} m/s.", "v = √{=v0*v0+20*h} = {=sqrt(v0*v0+20*h):1} m/s.")]),
      },
      { // k4 binadan aşağı atılan sünger top: ortalama hız
        vars: { v0: { values: [2, 4, 6] }, t: { values: [1, 1.5, 2] } },
        answer: "v0 + 5 * t", unit: "m/s",
        distractors: ["v0 + 10 * t", "5 * t", "(v0 + 10 * t) / 2", "v0 / 2 + 5 * t"],
        figure: (v, f) => dikeySahne(f, { yapi: "bina", hpx: 140, ob: [{ x: 128, ok: "asagi", okEt: "v₀ = " + f.n(v.v0) + " m/s" }], not: "t = " + f.n(v.t) + " s", not2: FC(f, "ortalama hız = ?", "average speed = ?", "Durchschnitt = ?") }),
        text: X((w) => w("Bir binanın penceresinden {v0} m/s hızla düşey aşağı atılan bir sünger top {t} s sonra yere ulaşıyor. Topun bu süredeki ortalama hızı kaç m/s'dir? (Hava direnci önemsiz, g = 10 m/s²)",
          "A sponge ball thrown straight down at {v0} m/s from a window of a building reaches the ground {t} s later. What is the ball's average speed during this time, in m/s? (Air resistance negligible, g = 10 m/s²)",
          "Ein Schaumstoffball wird aus einem Fenster eines Gebäudes mit {v0} m/s senkrecht nach unten geworfen und erreicht nach {t} s den Boden. Wie groß ist seine Durchschnittsgeschwindigkeit in dieser Zeit in m/s? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("Son hız v = {v0} + 10·{t} = {=v0+10*t:1} m/s. İvme sabit olduğundan ortalama hız, ilk ve son hızların ortalamasıdır.", "Final speed v = {v0} + 10·{t} = {=v0+10*t:1} m/s. The acceleration is constant, so the average speed is the mean of the initial and final speeds.", "Endgeschwindigkeit v = {v0} + 10·{t} = {=v0+10*t:1} m/s. Bei konstanter Beschleunigung ist die Durchschnittsgeschwindigkeit der Mittelwert aus Anfangs- und Endgeschwindigkeit."),
          w("v_ort = ({v0} + {=v0+10*t:1})/2 = {=v0+5*t:1} m/s.", "v_avg = ({v0} + {=v0+10*t:1})/2 = {=v0+5*t:1} m/s.", "v_m = ({v0} + {=v0+10*t:1})/2 = {=v0+5*t:1} m/s.")]),
      },
      { // k5 Ay'da kraterin derinliği
        vars: { v0: { values: [1, 2, 3] }, t: { values: [2, 3, 4] } },
        answer: "v0 * t + 0.8 * t * t",
        distractors: ["v0 * t + 5 * t * t", "0.8 * t * t", "v0 * t + 1.6 * t * t", "(v0 + 1.6 * t) * t"],
        figure: (v, f) => dikeySahne(f, { yapi: "kaya", hpx: 120, ob: [{ x: 120, ok: "asagi", okEt: "v₀ = " + f.n(v.v0) + " m/s" }], h: "h = ?", not: FC(f, "Ay: g = 1,6 m/s²", "Moon: g = 1.6 m/s²", "Mond: g = 1,6 m/s²"), not2: "t = " + f.n(v.t) + " s" }),
        text: X((w) => w("Ay'daki bir astronot, bir kraterin kenarından bir kaya parçasını {v0} m/s hızla düşey aşağı atıyor; parça {t} s sonra kraterin dibine çarpıyor. Kraterin kenarı dibinden kaç m yüksektedir? (Ay'da g = 1,6 m/s², hava yoktur.)",
          "An astronaut on the Moon throws a piece of rock straight down at {v0} m/s from the rim of a crater; it hits the bottom {t} s later. How many metres above the bottom is the rim? (On the Moon g = 1.6 m/s²; there is no air.)",
          "Ein Astronaut auf dem Mond wirft ein Gesteinsstück vom Rand eines Kraters mit {v0} m/s senkrecht nach unten; es trifft nach {t} s auf den Kraterboden. Wie viele Meter liegt der Rand über dem Boden? (Auf dem Mond g = 1,6 m/s²; es gibt keine Luft.)")),
        steps: X((w) => [
          w("h = v₀·t + ½·g·t² ve Ay'da ½·g = 0,8 m/s².", "h = v₀·t + ½·g·t², and on the Moon ½·g = 0.8 m/s².", "h = v₀·t + ½·g·t², auf dem Mond ist ½·g = 0,8 m/s²."),
          w("h = {v0}·{t} + 0,8·{t}² = {=v0*t+0.8*t*t:1} m.", "h = {v0}·{t} + 0.8·{t}² = {=v0*t+0.8*t*t:1} m.", "h = {v0}·{t} + 0,8·{t}² = {=v0*t+0.8*t*t:1} m.")]),
      },
    ],
  });
  // ---------- Aile "k1011-asagi-atis" (11 | hareket | zor): iki cisim, iki evre ----------
  QB.add({
    id: "fiz11-hareket-asagi-atis-iki-cisim-zor", subject: "fizik", topic: "hareket", grade: 11, level: 3,
    aile: "k1011-asagi-atis", outcome: "FİZ.11.1.2", celdiriciIsaret: true,
    unit: "m/s", decimals: 1,
    scenarios: [
      { // k1 bırakılan ve sonra aşağı atılan iki top birlikte yere iniyor
        vars: { T: { values: [3, 4] }, dt: { values: [0.5, 1] }, h: "5 * T * T", tB: "T - dt" },
        answer: "(h - 5 * tB * tB) / tB", decimals: 2,
        distractors: ["10 * dt", "h / tB - h / T", "(h - 5 * tB * tB) / T", "h / tB"],
        figure: (v, f) => dikeySahne(f, { yapi: "bina", hpx: 160, ob: [{ x: 124, et: "A" }, { x: 158, et: "B", ok: "asagi", okEt: "v₀ = ?" }], h: "h = " + f.n(v.h) + " m", xd: 250, not: "Δt = " + f.n(v.dt) + " s" }),
        text: X((w) => w("{h} m yüksekliğindeki bir binanın çatısından A topu serbest bırakılıyor. Aynı noktadan {dt} s sonra B topu düşey aşağı doğru atılıyor ve iki top yere aynı anda çarpıyor. B topu kaç m/s hızla atılmıştır? (Hava direnci önemsiz, g = 10 m/s²)",
          "Ball A is released from rest from the roof of a building {h} m high. {dt} s later ball B is thrown straight down from the same point, and both balls hit the ground at the same moment. At what speed, in m/s, was ball B thrown? (Air resistance negligible, g = 10 m/s²)",
          "Ball A wird vom Dach eines {h} m hohen Gebäudes losgelassen. {dt} s später wird Ball B vom selben Punkt senkrecht nach unten geworfen, und beide treffen gleichzeitig auf den Boden. Mit welcher Geschwindigkeit in m/s wurde B geworfen? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("A'nın düşme süresi: {h} = 5·t² → t = {T} s. B, {dt} s geç çıktığı için {tB} s'de iner.", "Fall time of A: {h} = 5·t² → t = {T} s. B starts {dt} s later, so it takes {tB} s.", "Fallzeit von A: {h} = 5·t² → t = {T} s. B startet {dt} s später und braucht {tB} s."),
          w("B için {h} = v₀·{tB} + 5·{tB}² → v₀ = ({h} − {=5*tB*tB:2})/{tB} = {=(h-5*tB*tB)/tB:1} m/s.", "For B: {h} = v₀·{tB} + 5·{tB}² → v₀ = ({h} − {=5*tB*tB:2})/{tB} = {=(h-5*tB*tB)/tB:1} m/s.", "Für B: {h} = v₀·{tB} + 5·{tB}² → v₀ = ({h} − {=5*tB*tB:2})/{tB} = {=(h-5*tB*tB)/tB:1} m/s.")]),
      },
      { // k2 sonra aşağı atılan taş öncekine yetişiyor: yetişme derinliği
        vars: { dt: { values: [0.5, 1] }, v0: { values: [15, 20, 25] }, tau: "5 * dt * dt / (v0 - 10 * dt)", tA: "tau + dt" },
        answer: "5 * tA * tA", unit: "m", decimals: 2,
        distractors: ["v0 * dt", "5 * tau * tau", "v0 * tA", "5 * dt * dt"],
        figure: (v, f) => dikeySahne(f, { yapi: "kaya", hpx: 140, ob: [{ x: 124, et: "K" }, { x: 158, et: "L", ok: "asagi", okEt: "v₀ = " + f.n(v.v0) + " m/s" }], xd: 250, h: "", not: "Δt = " + f.n(v.dt) + " s", not2: FC(f, "yetişme derinliği = ?", "catch-up depth = ?", "Einholtiefe = ?") }),
        text: X((w) => w("Derin bir kanyonun kenarından K taşı serbest bırakılıyor. Aynı noktadan {dt} s sonra L taşı {v0} m/s hızla düşey aşağı atılıyor. L taşı K'ye, kanyonun kenarından kaç m aşağıda yetişir? (İkisi de yere çarpmadan önce karşılaşıyor; hava direnci önemsiz, g = 10 m/s²)",
          "Stone K is released from rest at the edge of a deep canyon. {dt} s later stone L is thrown straight down from the same point at {v0} m/s. How many metres below the edge does L catch up with K? (They meet before either hits the ground; air resistance negligible, g = 10 m/s²)",
          "Am Rand einer tiefen Schlucht wird Stein K losgelassen. {dt} s später wird vom selben Punkt Stein L mit {v0} m/s senkrecht nach unten geworfen. Wie viele Meter unter dem Rand holt L den Stein K ein? (Sie treffen sich, bevor einer den Boden erreicht; Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("L atıldıktan τ s sonra: K'nin yolu 5·(τ + {dt})², L'nin yolu {v0}·τ + 5·τ². Eşitlersek: 10·{dt}·τ + 5·{dt}² = {v0}·τ → τ = {=5*dt*dt}/{=v0-10*dt} = {=tau:3} s.", "τ s after L is thrown: K has fallen 5·(τ + {dt})², L has gone {v0}·τ + 5·τ². Setting them equal: 10·{dt}·τ + 5·{dt}² = {v0}·τ → τ = {=5*dt*dt}/{=v0-10*dt} = {=tau:3} s.", "τ s nach dem Wurf von L: K ist 5·(τ + {dt})² gefallen, L {v0}·τ + 5·τ². Gleichsetzen: 10·{dt}·τ + 5·{dt}² = {v0}·τ → τ = {=5*dt*dt}/{=v0-10*dt} = {=tau:3} s."),
          w("K o ana kadar {=tA:3} s düşmüştür: derinlik 5·{=tA:3}² = {=5*tA*tA:2} m.", "By then K has fallen for {=tA:3} s: depth 5·{=tA:3}² = {=5*tA*tA:2} m.", "Bis dahin ist K {=tA:3} s gefallen: Tiefe 5·{=tA:3}² = {=5*tA*tA:2} m.")]),
      },
      { // k3 aynı hızla biri yukarı biri aşağı atılan iki anahtarlık: yükseklik
        vars: { dT: { values: [1, 1.2, 1.6] }, t1: { values: [1, 1.5] }, v0: "5 * dT" },
        answer: "v0 * t1 + 5 * t1 * t1", unit: "m", decimals: 2,
        distractors: ["5 * t1 * t1", "v0 * (t1 + dT) + 5 * t1 * t1", "10 * dT * t1 + 5 * t1 * t1", "5 * (t1 + dT) * (t1 + dT)"],
        figure: (v, f) => dikeySahne(f, { yapi: "bina", hpx: 140, ob: [{ x: 124, et: "M", ok: "yukari", okEt: "v₀" }, { x: 168, et: "N", ok: "asagi", okEt: "v₀" }], xd: 250, h: "h = ?", not: "t_N = " + f.n(v.t1) + " s", not2: "t_M − t_N = " + f.n(v.dT) + " s" }),
        text: X((w) => w("Bir binanın çatısındaki öğrenci, M anahtarlığını düşey yukarı, N anahtarlığını düşey aşağı aynı büyüklükte v₀ hızıyla aynı anda atıyor. N anahtarlığı {t1} s sonra yere çarpıyor; M ise N'den {dT} s sonra yere çarpıyor. Çatı yerden kaç m yüksektedir? (Hava direnci önemsiz, g = 10 m/s²)",
          "A student on a roof throws key ring M straight up and key ring N straight down at the same moment with the same speed v₀. N hits the ground after {t1} s; M hits the ground {dT} s after N. How many metres above the ground is the roof? (Air resistance negligible, g = 10 m/s²)",
          "Ein Schüler auf einem Dach wirft gleichzeitig den Schlüsselbund M senkrecht nach oben und den Schlüsselbund N senkrecht nach unten, beide mit gleich großem v₀. N trifft nach {t1} s auf den Boden, M {dT} s nach N. Wie viele Meter liegt das Dach über dem Boden? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("M çıkıp atıldığı noktaya v₀ hızıyla aşağı doğru geri döner; bundan sonrası N'nin hareketiyle aynıdır. Fark, gidiş-dönüş süresi 2·v₀/g'dir: 2·v₀/10 = {dT} → v₀ = {=v0:1} m/s.", "M rises and comes back to the launch point moving down at v₀; after that its motion is the same as N's. The difference is the round-trip time 2·v₀/g: 2·v₀/10 = {dT} → v₀ = {=v0:1} m/s.", "M steigt und kehrt mit v₀ nach unten zum Abwurfpunkt zurück; danach bewegt es sich wie N. Der Unterschied ist die Hin- und Rückflugzeit 2·v₀/g: 2·v₀/10 = {dT} → v₀ = {=v0:1} m/s."),
          w("N için h = {=v0:1}·{t1} + 5·{t1}² = {=v0*t1+5*t1*t1:1} m.", "For N: h = {=v0:1}·{t1} + 5·{t1}² = {=v0*t1+5*t1*t1:1} m.", "Für N: h = {=v0:1}·{t1} + 5·{t1}² = {=v0*t1+5*t1*t1:1} m.")]),
      },
      { // k4 dalış platformu: yükseklik ve ilk hızdan havada geçen süre
        vars: { v0: { values: [1, 2] }, v: { values: [12, 13, 14] }, h: "(v * v - v0 * v0) / 20" },
        answer: "(v - v0) / 10", unit: "s", decimals: 2,
        distractors: ["sqrt(h / 5)", "h / v0", "2 * h / v", "(v + v0) / 10"],
        figure: (v, f) => dikeySahne(f, { yapi: "kule", hpx: 150, ob: [{ x: 120, ok: "asagi", okEt: "v₀ = " + f.n(v.v0) + " m/s" }], h: "h = " + f.n(v.h) + " m", not: "t = ?" }),
        text: X((w) => w("Bir yüzücü, {h} m yükseklikteki dalış platformundan suya doğru düşey aşağı {v0} m/s hızla atlıyor. Yüzücü suya değene kadar kaç saniye havada kalır? (Hava direnci önemsiz, g = 10 m/s²; yüzücü nokta cisim gibi düşünülecek.)",
          "A swimmer jumps straight down towards the water at {v0} m/s from a diving platform {h} m high. For how many seconds is the swimmer in the air before touching the water? (Air resistance negligible, g = 10 m/s²; treat the swimmer as a point object.)",
          "Ein Schwimmer springt von einer {h} m hohen Sprungplattform mit {v0} m/s senkrecht nach unten Richtung Wasser. Wie viele Sekunden ist er in der Luft, bis er das Wasser berührt? (Luftwiderstand vernachlässigbar, g = 10 m/s²; Schwimmer als Punktkörper betrachten.)")),
        steps: X((w) => [
          w("Önce suya giriş hızı: v² = {v0}² + 2·10·{h} = {=v*v} → v = {v} m/s.", "First the entry speed: v² = {v0}² + 2·10·{h} = {=v*v} → v = {v} m/s.", "Zuerst die Eintauchgeschwindigkeit: v² = {v0}² + 2·10·{h} = {=v*v} → v = {v} m/s."),
          w("Sonra süre: t = ({v} − {v0})/10 = {=(v-v0)/10:2} s.", "Then the time: t = ({v} − {v0})/10 = {=(v-v0)/10:2} s.", "Dann die Zeit: t = ({v} − {v0})/10 = {=(v-v0)/10:2} s.")]),
      },
      { // k5 Ay'da aynı sürede inmesi için gereken aşağı atış hızı
        vars: { t: { values: [1, 1.5, 2] }, h: "5 * t * t" },
        answer: "(h - 0.8 * t * t) / t",
        distractors: ["h / t", "10 * t - 1.6 * t", "5.8 * t", "1.6 * t"],
        figure: (v, f) => dikeySahne(f, { yapi: "kaya", hpx: 120, ob: [{ x: 120, ok: "asagi", okEt: "v₀ = ?" }], h: "h = " + f.n(v.h) + " m", not: FC(f, "Ay: g = 1,6 m/s²", "Moon: g = 1.6 m/s²", "Mond: g = 1,6 m/s²") }),
        text: X((w) => w("Dünya'da {h} m yükseklikten serbest bırakılan bir cisim yere belli bir sürede iniyor. Ay'da aynı yükseklikten atılan aynı cismin yüzeye aynı sürede inmesi için cisim hangi hızla düşey aşağı atılmalıdır (m/s)? (Dünya'da g = 10 m/s², Ay'da g = 1,6 m/s²; hava direnci önemsiz)",
          "On Earth a body released from rest from a height of {h} m takes a certain time to land. With what speed, in m/s, must the same body be thrown straight down from the same height on the Moon so that it lands in the same time? (Earth g = 10 m/s², Moon g = 1.6 m/s²; air resistance negligible)",
          "Auf der Erde braucht ein aus {h} m Höhe losgelassener Körper eine bestimmte Zeit bis zum Boden. Mit welcher Geschwindigkeit in m/s muss derselbe Körper auf dem Mond aus derselben Höhe senkrecht nach unten geworfen werden, damit er in derselben Zeit landet? (Erde g = 10 m/s², Mond g = 1,6 m/s²; Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Dünya'da düşme süresi: {h} = 5·t² → t = {t} s.", "Fall time on Earth: {h} = 5·t² → t = {t} s.", "Fallzeit auf der Erde: {h} = 5·t² → t = {t} s."),
          w("Ay'da {h} = v₀·{t} + 0,8·{t}² → v₀ = ({h} − {=0.8*t*t:2})/{t} = {=(h-0.8*t*t)/t:1} m/s.", "On the Moon {h} = v₀·{t} + 0.8·{t}² → v₀ = ({h} − {=0.8*t*t:2})/{t} = {=(h-0.8*t*t)/t:1} m/s.", "Auf dem Mond {h} = v₀·{t} + 0,8·{t}² → v₀ = ({h} − {=0.8*t*t:2})/{t} = {=(h-0.8*t*t)/t:1} m/s.")]),
      },
    ],
  });

  // ---------- Aile "k1011-damla" (11 | hareket | kolay): eşit aralıklarla düşen damlalar ----------
  QB.add({
    id: "fiz11-hareket-damla-aralik-kolay", subject: "fizik", topic: "hareket", grade: 11, level: 1,
    aile: "k1011-damla", outcome: "FİZ.11.1.1", celdiriciIsaret: true,
    unit: "cm", decimals: 2,
    scenarios: [
      { // k1 sızdıran musluk: önceki damlanın aldığı yol
        vars: { dt: { values: [0.1, 0.15, 0.2] } },
        answer: "500 * dt * dt",
        distractors: ["1000 * dt * dt", "100 * dt", "250 * dt * dt", "1000 * dt"],
        figure: (v, f) => damlaFig(f, { y: [0, 5 * v.dt * v.dt], et: ["B", "A"], olc: [{ a: 0, b: 1, et: "? cm" }], not: "Δt = " + f.n(v.dt) + " s" }),
        text: X((w) => w("İyi kapanmamış bir musluktan su damlaları her {dt} s'de bir, ilk hızsız düşüyor. B damlası musluktan ayrıldığı anda, ondan hemen önce ayrılmış olan A damlası musluğun kaç cm altındadır? (Hava direnci önemsiz, g = 10 m/s²)",
          "Water drops fall from a tap that has not been turned off properly, one every {dt} s, starting from rest. At the moment drop B leaves the tap, how many cm below the tap is drop A, which left just before it? (Air resistance negligible, g = 10 m/s²)",
          "Aus einem nicht ganz geschlossenen Wasserhahn fallen alle {dt} s Tropfen ohne Anfangsgeschwindigkeit. In dem Moment, in dem Tropfen B den Hahn verlässt, wie viele cm unter dem Hahn befindet sich Tropfen A, der direkt davor abgetropft ist? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("A, B'den {dt} s önce düşmeye başlamıştır; bu sürede aldığı yol ½·g·Δt².", "A started falling {dt} s before B; in that time it has fallen ½·g·Δt².", "A ist {dt} s vor B losgefallen; in dieser Zeit fällt er ½·g·Δt²."),
          w("½·10·{dt}² = {=5*dt*dt:4} m = {=500*dt*dt:2} cm.", "½·10·{dt}² = {=5*dt*dt:4} m = {=500*dt*dt:2} cm.", "½·10·{dt}² = {=5*dt*dt:4} m = {=500*dt*dt:2} cm.")]),
      },
      { // k2 mağara tavanından damlayan su: iki damla önceki
        vars: { dt: { values: [0.2, 0.25, 0.3] } },
        answer: "2000 * dt * dt",
        distractors: ["1000 * dt * dt", "500 * dt * dt", "4000 * dt * dt", "1500 * dt * dt"],
        figure: (v, f) => damlaFig(f, { kaynak: "tavan", y: [0, 5 * v.dt * v.dt, 20 * v.dt * v.dt], et: ["3", "2", "1"], olc: [{ a: 0, b: 2, et: "? cm" }], not: "Δt = " + f.n(v.dt) + " s" }),
        text: X((w) => w("Bir mağaranın tavanındaki sarkıtın ucundan su damlaları her {dt} s'de bir, ilk hızsız düşüyor. 3 numaralı damla sarkıttan ayrıldığı anda, ondan iki damla önce ayrılmış olan 1 numaralı damla sarkıtın ucundan kaç cm aşağıdadır? (Damlalar henüz yere değmemiştir; hava direnci önemsiz, g = 10 m/s²)",
          "Water drops fall from the tip of a stalactite on a cave ceiling, one every {dt} s, starting from rest. At the moment drop 3 leaves the stalactite, how many cm below the tip is drop 1, which left two drops earlier? (The drops have not reached the floor yet; air resistance negligible, g = 10 m/s²)",
          "Von der Spitze eines Tropfsteins an einer Höhlendecke fallen alle {dt} s Wassertropfen ohne Anfangsgeschwindigkeit. Wie viele cm unter der Spitze befindet sich Tropfen 1, der zwei Tropfen früher abgefallen ist, in dem Moment, in dem Tropfen 3 abfällt? (Die Tropfen haben den Boden noch nicht erreicht; Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("1 numaralı damla, 3'ten 2·{dt} = {=2*dt:2} s önce düşmeye başlamıştır.", "Drop 1 started falling 2·{dt} = {=2*dt:2} s before drop 3.", "Tropfen 1 ist 2·{dt} = {=2*dt:2} s vor Tropfen 3 losgefallen."),
          w("Yol: ½·10·{=2*dt:2}² = {=20*dt*dt:3} m = {=2000*dt*dt:2} cm.", "Distance: ½·10·{=2*dt:2}² = {=20*dt*dt:3} m = {=2000*dt*dt:2} cm.", "Weg: ½·10·{=2*dt:2}² = {=20*dt*dt:3} m = {=2000*dt*dt:2} cm.")]),
      },
      { // k3 yağmur oluğu: ardışık aralıklar 1 : 3 : 5
        vars: { d1: { values: [2.5, 4, 5, 10] } },
        answer: "5 * d1", decimals: 1,
        distractors: ["3 * d1", "9 * d1", "4 * d1", "d1"],
        figure: (v, f) => damlaFig(f, { kaynak: "oluk", y: [0, v.d1 / 100, 4 * v.d1 / 100, 9 * v.d1 / 100], et: ["4", "3", "2", "1"], olc: [{ a: 0, b: 1, et: f.n(v.d1) + " cm" }, { a: 2, b: 3, et: "? cm" }] }),
        text: X((w) => w("Bir çatının yağmur oluğundaki delikten damlalar eşit zaman aralıklarıyla ve ilk hızsız düşüyor. 4 numaralı damla delikten ayrıldığı anda 3 numaralı damla deliğin {d1} cm altındadır. Bu anda 2 ve 1 numaralı damlalar arasındaki uzaklık kaç cm'dir? (Damlalar henüz yere değmemiştir; hava direnci önemsiz)",
          "Drops fall from a hole in the rain gutter of a roof at equal time intervals, starting from rest. At the moment drop 4 leaves the hole, drop 3 is {d1} cm below the hole. How many cm apart are drops 2 and 1 at this moment? (The drops have not reached the ground yet; air resistance negligible)",
          "Aus einem Loch in der Regenrinne eines Dachs fallen in gleichen Zeitabständen Tropfen ohne Anfangsgeschwindigkeit. In dem Moment, in dem Tropfen 4 das Loch verlässt, ist Tropfen 3 {d1} cm unter dem Loch. Wie viele cm liegen die Tropfen 2 und 1 in diesem Moment auseinander? (Die Tropfen haben den Boden noch nicht erreicht; Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Düşülen yollar 1, 2 ve 3 aralık sürede 1 : 4 : 9 oranındadır; ardışık damlalar arası uzaklıklar yukarıdan aşağı 1 : 3 : 5 olur.", "The distances fallen in 1, 2 and 3 intervals are in the ratio 1 : 4 : 9, so the gaps between consecutive drops, top to bottom, are 1 : 3 : 5.", "Die in 1, 2 und 3 Intervallen gefallenen Wege stehen im Verhältnis 1 : 4 : 9; die Abstände zwischen aufeinanderfolgenden Tropfen sind von oben nach unten 1 : 3 : 5."),
          w("2 ile 1 arası en alttaki aralıktır: 5·{d1} = {=5*d1:1} cm.", "The gap between 2 and 1 is the lowest one: 5·{d1} = {=5*d1:1} cm.", "Der Abstand zwischen 2 und 1 ist der unterste: 5·{d1} = {=5*d1:1} cm.")]),
      },
      { // k4 duş başlığı: önceki damlanın hızı
        vars: { dt: { values: [0.2, 0.25, 0.3, 0.4] } },
        answer: "10 * dt", unit: "m/s", decimals: 1,
        distractors: ["5 * dt", "20 * dt", "10 * dt * dt", "5 * dt * dt"],
        figure: (v, f) => damlaFig(f, { kaynak: "dus", y: [0, 5 * v.dt * v.dt], et: ["L", "K"], not: "Δt = " + f.n(v.dt) + " s", not2: "v_K = ?" }),
        text: X((w) => w("Kapatıldıktan sonra damlatmaya devam eden bir duş başlığından damlalar her {dt} s'de bir, ilk hızsız düşüyor. L damlası başlıktan ayrıldığı anda, ondan hemen önceki K damlasının hızı kaç m/s'dir? (Hava direnci önemsiz, g = 10 m/s²)",
          "After being turned off, a shower head keeps dripping: drops fall one every {dt} s, starting from rest. At the moment drop L leaves the head, what is the speed of drop K, the one just before it, in m/s? (Air resistance negligible, g = 10 m/s²)",
          "Ein abgedrehter Duschkopf tropft weiter: alle {dt} s fällt ein Tropfen ohne Anfangsgeschwindigkeit. Wie groß ist in dem Moment, in dem Tropfen L den Duschkopf verlässt, die Geschwindigkeit des Tropfens K direkt davor, in m/s? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("K, {dt} s önce durgun hâlden düşmeye başlamıştır.", "K started falling from rest {dt} s earlier.", "K ist {dt} s früher aus der Ruhe losgefallen."),
          w("v = g·Δt = 10·{dt} = {=10*dt:1} m/s.", "v = g·Δt = 10·{dt} = {=10*dt:1} m/s.", "v = g·Δt = 10·{dt} = {=10*dt:1} m/s.")]),
      },
      { // k5 büret deneyi: beşinci damla ayrılırken ilk damlanın yolu
        vars: { dt: { values: [0.05, 0.08, 0.1] } },
        answer: "8000 * dt * dt",
        distractors: ["12500 * dt * dt", "2000 * dt * dt", "4500 * dt * dt", "500 * dt * dt"],
        figure: (v, f) => damlaFig(f, { y: [0, 5 * v.dt * v.dt, 20 * v.dt * v.dt, 45 * v.dt * v.dt, 80 * v.dt * v.dt], et: ["5", "4", "3", "2", "1"], olc: [{ a: 0, b: 4, et: "? cm" }], not: "Δt = " + f.n(v.dt) + " s" }),
        text: X((w) => w("Bir kimya laboratuvarında, musluğu az açılmış bir büretten damlalar her {dt} s'de bir, ilk hızsız düşüyor ve büretin altında yeterince boşluk var. 5 numaralı damla büretten ayrıldığı anda 1 numaralı damla büretin ucundan kaç cm aşağıdadır? (Hava direnci önemsiz, g = 10 m/s²)",
          "In a chemistry lab, drops fall from a burette with its tap slightly open, one every {dt} s, starting from rest, and there is plenty of room below the burette. At the moment drop 5 leaves the burette, how many cm below its tip is drop 1? (Air resistance negligible, g = 10 m/s²)",
          "In einem Chemielabor fallen aus einer leicht geöffneten Bürette alle {dt} s Tropfen ohne Anfangsgeschwindigkeit; unter der Bürette ist genug Platz. Wie viele cm unter der Bürettenspitze befindet sich Tropfen 1, wenn Tropfen 5 abfällt? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("1 numaralı damla 4 aralık önce düşmeye başlamıştır: t = 4·{dt} = {=4*dt:2} s.", "Drop 1 started falling 4 intervals earlier: t = 4·{dt} = {=4*dt:2} s.", "Tropfen 1 ist 4 Intervalle früher losgefallen: t = 4·{dt} = {=4*dt:2} s."),
          w("Yol: ½·10·{=4*dt:2}² = {=80*dt*dt:3} m = {=8000*dt*dt:2} cm.", "Distance: ½·10·{=4*dt:2}² = {=80*dt*dt:3} m = {=8000*dt*dt:2} cm.", "Weg: ½·10·{=4*dt:2}² = {=80*dt*dt:3} m = {=8000*dt*dt:2} cm.")]),
      },
    ],
  });
  // ---------- Aile "k1011-damla" (11 | hareket | orta): damlalardan süre ve ivme ----------
  QB.add({
    id: "fiz11-hareket-damla-kanit-orta", subject: "fizik", topic: "hareket", grade: 11, level: 2,
    aile: "k1011-damla", outcome: "FİZ.11.1.2", celdiriciIsaret: true,
    unit: "s", decimals: 2,
    scenarios: [
      { // k1 musluk: aralıktan damlama süresi
        vars: { d: { values: [15, 33.75, 60] } },
        answer: "sqrt(d / 1500)",
        distractors: ["sqrt(d / 500)", "sqrt(d / 2000)", "sqrt(d / 1000)", "d / 1500"],
        figure: (v, f) => damlaFig(f, { y: [0, 5 * v.d / 1500, 20 * v.d / 1500], et: ["3", "2", "1"], olc: [{ a: 1, b: 2, et: f.n(v.d) + " cm" }], not: "Δt = ?" }),
        text: X((w) => w("Bir musluktan damlalar eşit zaman aralıklarıyla ve ilk hızsız düşüyor. 3 numaralı damla musluktan ayrıldığı anda 1 ve 2 numaralı damlalar arasındaki uzaklık {d} cm ölçülüyor. Ardışık iki damlanın ayrılması arasında kaç saniye geçmektedir? (Hava direnci önemsiz, g = 10 m/s²)",
          "Drops fall from a tap at equal time intervals, starting from rest. At the moment drop 3 leaves the tap, the distance between drops 1 and 2 is measured as {d} cm. How many seconds pass between two successive drops leaving the tap? (Air resistance negligible, g = 10 m/s²)",
          "Aus einem Hahn fallen in gleichen Zeitabständen Tropfen ohne Anfangsgeschwindigkeit. Wenn Tropfen 3 den Hahn verlässt, beträgt der Abstand zwischen den Tropfen 1 und 2 {d} cm. Wie viele Sekunden liegen zwischen dem Abfallen zweier aufeinanderfolgender Tropfen? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("1 numaralı damla 2Δt, 2 numaralı damla Δt süredir düşüyor: aralarındaki uzaklık 5·(2Δt)² − 5·Δt² = 15·Δt².", "Drop 1 has been falling for 2Δt and drop 2 for Δt: the gap is 5·(2Δt)² − 5·Δt² = 15·Δt².", "Tropfen 1 fällt seit 2Δt, Tropfen 2 seit Δt: der Abstand ist 5·(2Δt)² − 5·Δt² = 15·Δt²."),
          w("15·Δt² = {=d/100:4} → Δt = {=sqrt(d/1500):2} s.", "15·Δt² = {=d/100:4} → Δt = {=sqrt(d/1500):2} s.", "15·Δt² = {=d/100:4} → Δt = {=sqrt(d/1500):2} s.")]),
      },
      { // k2 oluk fotoğrafı: aralık farkından g
        vars: { dt: { values: [0.1, 0.2] }, d1: { values: [12, 15, 18] }, g: { values: [9.7, 9.8, 9.9] }, d2: "d1 + 100 * g * dt * dt" },
        answer: "(d2 - d1) / (100 * dt * dt)", unit: "m/s²", decimals: 1,
        distractors: ["(d2 - d1) / (50 * dt * dt)", "(d2 + d1) / (100 * dt * dt)", "(d2 - d1) / (100 * dt)", "d2 / (100 * dt * dt)"],
        figure: (v, f) => damlaFig(f, { kaynak: "oluk", y: [0.3, 0.3 + v.d1 / 100, 0.3 + (v.d1 + v.d2) / 100], et: ["P", "R", "S"], olc: [{ a: 0, b: 1, et: f.n(v.d1) + " cm" }, { a: 1, b: 2, et: f.n(v.d2) + " cm" }], not: "Δt = " + f.n(v.dt) + " s", not2: "g = ?" }),
        text: X((w) => w("Öğrenciler, çatı oluğundan her {dt} s'de bir düşen damlaların fotoğrafını çekiyor. Fotoğrafta havada art arda düşen P, R ve S damlaları arasındaki uzaklıklar, yukarıdan aşağı {d1} cm ve {d2} cm ölçülüyor. Bu ölçümlere göre yer çekimi ivmesi kaç m/s²'dir? (Hava direnci önemsiz)",
          "Students photograph drops falling from a roof gutter, one every {dt} s. In the photo, the gaps between the consecutive falling drops P, R and S are measured as {d1} cm and {d2} cm from top to bottom. According to these measurements, what is the gravitational acceleration, in m/s²? (Air resistance negligible)",
          "Schüler fotografieren Tropfen, die alle {dt} s aus einer Dachrinne fallen. Auf dem Foto werden die Abstände zwischen den aufeinanderfolgenden fallenden Tropfen P, R und S von oben nach unten mit {d1} cm und {d2} cm gemessen. Wie groß ist nach diesen Messungen die Fallbeschleunigung in m/s²? (Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Ardışık eşit sürelerde alınan yolların farkı sabittir: Δx = g·Δt².", "The difference between distances covered in successive equal times is constant: Δx = g·Δt².", "Der Unterschied der in aufeinanderfolgenden gleichen Zeiten zurückgelegten Wege ist konstant: Δx = g·Δt²."),
          w("g = ({d2} − {d1}) cm / {dt}² = {=(d2-d1)/100:4} m / {=dt*dt:3} s² = {=(d2-d1)/(100*dt*dt):1} m/s².", "g = ({d2} − {d1}) cm / {dt}² = {=(d2-d1)/100:4} m / {=dt*dt:3} s² = {=(d2-d1)/(100*dt*dt):1} m/s².", "g = ({d2} − {d1}) cm / {dt}² = {=(d2-d1)/100:4} m / {=dt*dt:3} s² = {=(d2-d1)/(100*dt*dt):1} m/s².")]),
      },
      { // k3 mağara: ilk damla yere değerken dördüncü ayrılıyor
        vars: { H: { values: [1.8, 3.2, 4.05] } },
        answer: "sqrt(H / 5) / 3",
        distractors: ["sqrt(H / 5) / 4", "sqrt(H / 5) / 2", "sqrt(H / 10) / 3", "sqrt(H / 5)"],
        figure: (v, f) => damlaFig(f, { kaynak: "tavan", zemin: v.H, y: [0, v.H / 9, 4 * v.H / 9, v.H], et: ["4", "3", "2", "1"], olc: [{ a: 0, b: "z", et: "H = " + f.n(v.H) + " m", kol: 1 }], not: "Δt = ?" }),
        text: X((w) => w("Bir mağarada tavandaki sarkıttan damlalar eşit zaman aralıklarıyla ve ilk hızsız düşüyor; sarkıtın ucu mağara tabanından {H} m yüksektedir. Damlama öyle ayarlıdır ki 1 numaralı damla tabana değdiği anda 4 numaralı damla sarkıttan ayrılmaktadır. Ardışık iki damla arasındaki süre kaç saniyedir? (Hava direnci önemsiz, g = 10 m/s²)",
          "In a cave, drops fall from a stalactite at equal time intervals, starting from rest; the tip of the stalactite is {H} m above the cave floor. The dripping is such that at the moment drop 1 touches the floor, drop 4 is just leaving the stalactite. How many seconds pass between two successive drops? (Air resistance negligible, g = 10 m/s²)",
          "In einer Höhle fallen von einem Tropfstein in gleichen Zeitabständen Tropfen ohne Anfangsgeschwindigkeit; die Spitze liegt {H} m über dem Höhlenboden. In dem Moment, in dem Tropfen 1 den Boden berührt, löst sich gerade Tropfen 4. Wie viele Sekunden liegen zwischen zwei aufeinanderfolgenden Tropfen? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("1 numaralı damlanın düşme süresi: {H} = 5·t² → t = {=sqrt(H/5):2} s.", "Fall time of drop 1: {H} = 5·t² → t = {=sqrt(H/5):2} s.", "Fallzeit von Tropfen 1: {H} = 5·t² → t = {=sqrt(H/5):2} s."),
          w("1. ile 4. damla arasında 3 aralık vardır: Δt = {=sqrt(H/5):2}/3 = {=sqrt(H/5)/3:2} s.", "There are 3 intervals between drop 1 and drop 4: Δt = {=sqrt(H/5):2}/3 = {=sqrt(H/5)/3:2} s.", "Zwischen Tropfen 1 und 4 liegen 3 Intervalle: Δt = {=sqrt(H/5):2}/3 = {=sqrt(H/5)/3:2} s.")]),
      },
      { // k4 duş: en alttaki aralıktan en alttaki damlanın konumu
        vars: { x3: { values: [25, 45, 80] } },
        answer: "9 * x3 / 5", unit: "cm", decimals: 1,
        distractors: ["3 * x3", "5 * x3 / 9", "9 * x3", "x3 + 9"],
        figure: (v, f) => damlaFig(f, { kaynak: "dus", y: [0, v.x3 / 500, 4 * v.x3 / 500, 9 * v.x3 / 500], et: ["4", "3", "2", "1"], olc: [{ a: 2, b: 3, et: f.n(v.x3) + " cm" }, { a: 0, b: 3, et: "? cm", kol: 1 }] }),
        text: X((w) => w("Bir duş başlığından damlalar eşit zaman aralıklarıyla ve ilk hızsız düşüyor. 4 numaralı damla başlıktan ayrıldığı anda, havadaki en alt iki damla olan 2 ve 1 numaralı damlalar arasındaki uzaklık {x3} cm'dir. Bu anda 1 numaralı damla başlığın kaç cm altındadır? (Damlalar henüz yere değmemiştir; hava direnci önemsiz)",
          "Drops fall from a shower head at equal time intervals, starting from rest. At the moment drop 4 leaves the head, the distance between the two lowest drops in the air, drops 2 and 1, is {x3} cm. How many cm below the head is drop 1 at this moment? (The drops have not reached the floor yet; air resistance negligible)",
          "Aus einem Duschkopf fallen in gleichen Zeitabständen Tropfen ohne Anfangsgeschwindigkeit. In dem Moment, in dem Tropfen 4 abfällt, beträgt der Abstand zwischen den beiden untersten Tropfen 2 und 1 {x3} cm. Wie viele cm unter dem Duschkopf ist Tropfen 1 in diesem Moment? (Die Tropfen haben den Boden noch nicht erreicht; Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Aralıklar yukarıdan aşağı 1 : 3 : 5 oranındadır; en alttaki aralık 5 birim = {x3} cm → 1 birim = {=x3/5:1} cm.", "The gaps, top to bottom, are in the ratio 1 : 3 : 5; the lowest gap is 5 units = {x3} cm → 1 unit = {=x3/5:1} cm.", "Die Abstände stehen von oben nach unten im Verhältnis 1 : 3 : 5; der unterste ist 5 Einheiten = {x3} cm → 1 Einheit = {=x3/5:1} cm."),
          w("1 numaralı damlanın başlığa uzaklığı 1 + 3 + 5 = 9 birim = {=9*x3/5:1} cm.", "Drop 1 is 1 + 3 + 5 = 9 units = {=9*x3/5:1} cm below the head.", "Tropfen 1 ist 1 + 3 + 5 = 9 Einheiten = {=9*x3/5:1} cm unter dem Duschkopf.")]),
      },
      { // k5 büret: iki damla arası uzaklığın zamanla artması
        vars: { dt: { values: [0.1, 0.2] }, t: { values: [0.2, 0.3, 0.5] } },
        answer: "100 * (5 * dt * dt + 10 * dt * t)", unit: "cm", decimals: 1,
        distractors: ["500 * dt * dt", "100 * 10 * dt * t", "100 * (5 * dt * dt + 5 * dt * t)", "500 * (t + dt) * (t + dt)"],
        figure: (v, f) => damlaFig(f, { y: [5 * v.t * v.t, 5 * (v.t + v.dt) * (v.t + v.dt)], et: ["N", "M"], olc: [{ a: 0, b: 1, et: "? cm" }], not: "Δt = " + f.n(v.dt) + " s", not2: "t = " + f.n(v.t) + " s" }),
        text: X((w) => w("Bir büretten damlalar her {dt} s'de bir, ilk hızsız düşüyor. M damlasından sonra gelen N damlası büretten ayrıldıktan {t} s sonra M ile N arasındaki uzaklık kaç cm'dir? (Damlalar henüz yere değmemiştir; hava direnci önemsiz, g = 10 m/s²)",
          "Drops fall from a burette one every {dt} s, starting from rest. Drop N follows drop M. {t} s after N leaves the burette, how many cm apart are M and N? (The drops have not reached the floor yet; air resistance negligible, g = 10 m/s²)",
          "Aus einer Bürette fallen alle {dt} s Tropfen ohne Anfangsgeschwindigkeit. Tropfen N folgt auf Tropfen M. Wie viele cm sind M und N {t} s nach dem Abfallen von N voneinander entfernt? (Die Tropfen haben den Boden noch nicht erreicht; Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("Bu anda N {t} s, M ise {=t+dt:2} s süredir düşüyor: N'nin yolu {=5*t*t:3} m, M'nin yolu {=5*(t+dt)*(t+dt):3} m.", "At this moment N has been falling for {t} s and M for {=t+dt:2} s: N has fallen {=5*t*t:3} m and M {=5*(t+dt)*(t+dt):3} m.", "In diesem Moment fällt N seit {t} s und M seit {=t+dt:2} s: N ist {=5*t*t:3} m, M {=5*(t+dt)*(t+dt):3} m gefallen."),
          w("Uzaklık {=5*(t+dt)*(t+dt)-5*t*t:3} m = {=100*(5*dt*dt+10*dt*t):1} cm; damlalar arası uzaklık zamanla artar.", "The gap is {=5*(t+dt)*(t+dt)-5*t*t:3} m = {=100*(5*dt*dt+10*dt*t):1} cm; the gap between the drops grows with time.", "Der Abstand ist {=5*(t+dt)*(t+dt)-5*t*t:3} m = {=100*(5*dt*dt+10*dt*t):1} cm; er wächst mit der Zeit.")]),
      },
    ],
  });
  // ---------- Aile "k1011-damla" (11 | hareket | zor): damlalarla g ölçümü ve konum ----------
  QB.add({
    id: "fiz11-hareket-damla-olcum-zor", subject: "fizik", topic: "hareket", grade: 11, level: 3,
    aile: "k1011-damla", outcome: "FİZ.11.1.2", celdiriciIsaret: true,
    unit: "m", decimals: 2,
    scenarios: [
      { // k1 Galileo usulü g ölçümü: damla yere değerken sonraki ayrılıyor
        vars: { gg: { values: [9.78, 9.81, 9.83] }, dt: { values: [0.3, 0.32, 0.35] }, N: { values: [40, 50] }, H: "round(500 * gg * dt * dt * 10) / 10", T: "N * dt" },
        answer: "2 * H / 100 / ((T / N) * (T / N))", unit: "m/s²",
        distractors: ["H / 100 / ((T / N) * (T / N))", "2 * H / 100 / ((T / (N - 1)) * (T / (N - 1)))", "2 * H / 100 / (T / N)", "4 * H / 100 / ((T / N) * (T / N))"],
        figure: (v, f) => damlaFig(f, { zemin: v.H / 100, y: [0, v.H / 100], et: ["", ""], olc: [{ a: 0, b: "z", et: "H = " + f.n(v.H) + " cm" }], not: FC(f, v.N + " damla: " + f.n(v.T) + " s", v.N + " drops: " + f.n(v.T) + " s", v.N + " Tropfen: " + f.n(v.T) + " s"), not2: "g = ?" }),
        text: X((w) => w("Bir öğrenci, musluğu, bir damla yere değdiği anda bir sonraki damla musluktan ayrılacak biçimde ayarlıyor. Musluğun ağzı zeminden {H} cm yüksektedir. Kronometreyle ölçtüğüne göre art arda {N} damlanın ayrılması {T} s sürüyor (yani {N} aralık {T} s). Bu ölçümlere göre yer çekimi ivmesi kaç m/s²'dir? (Hava direnci önemsiz)",
          "A student adjusts a tap so that the next drop leaves the tap at the moment a drop touches the floor. The mouth of the tap is {H} cm above the floor. With a stopwatch the student finds that {N} drops take {T} s (that is, {N} intervals take {T} s). According to these measurements, what is the gravitational acceleration, in m/s²? (Air resistance negligible)",
          "Ein Schüler stellt einen Wasserhahn so ein, dass sich der nächste Tropfen genau dann löst, wenn ein Tropfen den Boden berührt. Die Hahnöffnung ist {H} cm über dem Boden. Mit der Stoppuhr misst er, dass {N} Tropfen {T} s dauern (also {N} Intervalle {T} s). Wie groß ist nach diesen Messungen die Fallbeschleunigung in m/s²? (Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Bir damlanın düşme süresi iki damla arası süreye eşittir: Δt = {T}/{N} = {=T/N:3} s.", "The fall time of one drop equals the time between two drops: Δt = {T}/{N} = {=T/N:3} s.", "Die Fallzeit eines Tropfens ist gleich der Zeit zwischen zwei Tropfen: Δt = {T}/{N} = {=T/N:3} s."),
          w("H = ½·g·Δt² → g = 2·{=H/100:3}/{=T/N:3}² = {=2*H/100/((T/N)*(T/N)):2} m/s².", "H = ½·g·Δt² → g = 2·{=H/100:3}/{=T/N:3}² = {=2*H/100/((T/N)*(T/N)):2} m/s².", "H = ½·g·Δt² → g = 2·{=H/100:3}/{=T/N:3}² = {=2*H/100/((T/N)*(T/N)):2} m/s².")]),
      },
      { // k2 mağara: ilk damla tabana değerken ikinci damlanın yerden yüksekliği
        vars: { H: { values: [1.8, 3.6, 4.5] } },
        answer: "5 * H / 9",
        distractors: ["4 * H / 9", "2 * H / 3", "H / 3", "8 * H / 9"],
        figure: (v, f) => damlaFig(f, { kaynak: "tavan", zemin: v.H, y: [0, v.H / 9, 4 * v.H / 9, v.H], et: ["4", "3", "2", "1"], olc: [{ a: 0, b: "z", et: "H = " + f.n(v.H) + " m", kol: 1 }, { a: 2, b: "z", et: "? m" }] }),
        text: X((w) => w("Bir mağarada, tabandan {H} m yükseklikteki sarkıttan damlalar eşit zaman aralıklarıyla ve ilk hızsız düşüyor. 1 numaralı damla tabana değdiği anda 4 numaralı damla sarkıttan ayrılmaktadır. Bu anda 2 numaralı damla tabandan kaç m yüksektedir? (Hava direnci önemsiz, g = 10 m/s²)",
          "In a cave, drops fall from a stalactite {H} m above the floor at equal time intervals, starting from rest. At the moment drop 1 touches the floor, drop 4 is leaving the stalactite. How many metres above the floor is drop 2 at this moment? (Air resistance negligible, g = 10 m/s²)",
          "In einer Höhle fallen von einem Tropfstein {H} m über dem Boden in gleichen Zeitabständen Tropfen ohne Anfangsgeschwindigkeit. In dem Moment, in dem Tropfen 1 den Boden berührt, löst sich Tropfen 4. Wie viele Meter über dem Boden befindet sich Tropfen 2 in diesem Moment? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("1. damla 3Δt'de {H} m düşmüştür; 2. damla 2Δt süredir düşüyor. Yollar süre karesiyle orantılı: 2. damlanın yolu (2/3)²·{H} = {=4*H/9:2} m.", "Drop 1 has fallen {H} m in 3Δt; drop 2 has been falling for 2Δt. Distances are proportional to time squared: drop 2 has fallen (2/3)²·{H} = {=4*H/9:2} m.", "Tropfen 1 ist in 3Δt {H} m gefallen; Tropfen 2 fällt seit 2Δt. Die Wege sind proportional zum Quadrat der Zeit: Tropfen 2 ist (2/3)²·{H} = {=4*H/9:2} m gefallen."),
          w("Tabandan yüksekliği {H} − {=4*H/9:2} = {=5*H/9:2} m.", "Its height above the floor is {H} − {=4*H/9:2} = {=5*H/9:2} m.", "Höhe über dem Boden: {H} − {=4*H/9:2} = {=5*H/9:2} m.")]),
      },
      { // k3 oluk: iki damla arasının belli bir uzaklığa çıkma süresi
        vars: { dt: { values: [0.1, 0.2] }, L: { values: [40, 60, 80] } },
        answer: "(L / 100 - 5 * dt * dt) / (10 * dt)", unit: "s",
        distractors: ["L / 100 / (10 * dt)", "sqrt(L / 500)", "(L / 100 - 5 * dt * dt) / (5 * dt)", "sqrt(L / 500) - dt"],
        figure: (v, f) => damlaFig(f, { kaynak: "oluk", y: [5 * Math.pow((v.L / 100 - 5 * v.dt * v.dt) / (10 * v.dt), 2), 5 * Math.pow((v.L / 100 - 5 * v.dt * v.dt) / (10 * v.dt) + v.dt, 2)], et: ["Y", "X"], olc: [{ a: 0, b: 1, et: f.n(v.L) + " cm" }], not: "Δt = " + f.n(v.dt) + " s", not2: "t = ?" }),
        text: X((w) => w("Bir çatı oluğundan damlalar her {dt} s'de bir, ilk hızsız düşüyor. X damlasından sonraki Y damlası oluktan ayrıldıktan kaç saniye sonra X ile Y arasındaki uzaklık {L} cm olur? (Damlalar henüz yere değmemiştir; hava direnci önemsiz, g = 10 m/s²)",
          "Drops fall from a roof gutter one every {dt} s, starting from rest. Drop Y follows drop X. How many seconds after Y leaves the gutter is the distance between X and Y equal to {L} cm? (The drops have not reached the ground yet; air resistance negligible, g = 10 m/s²)",
          "Aus einer Dachrinne fallen alle {dt} s Tropfen ohne Anfangsgeschwindigkeit. Tropfen Y folgt auf Tropfen X. Wie viele Sekunden nach dem Abfallen von Y beträgt der Abstand zwischen X und Y {L} cm? (Die Tropfen haben den Boden noch nicht erreicht; Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("Y ayrıldıktan t s sonra X'in yolu 5·(t + {dt})², Y'nin yolu 5·t²; fark 5·{dt}² + 10·{dt}·t = {=5*dt*dt:2} + {=10*dt:1}·t (m).", "t s after Y leaves, X has fallen 5·(t + {dt})² and Y 5·t²; the difference is 5·{dt}² + 10·{dt}·t = {=5*dt*dt:2} + {=10*dt:1}·t (m).", "t s nach dem Abfallen von Y ist X 5·(t + {dt})² und Y 5·t² gefallen; der Unterschied ist 5·{dt}² + 10·{dt}·t = {=5*dt*dt:2} + {=10*dt:1}·t (m)."),
          w("{=5*dt*dt:2} + {=10*dt:1}·t = {=L/100:2} → t = {=(L/100-5*dt*dt)/(10*dt):2} s.", "{=5*dt*dt:2} + {=10*dt:1}·t = {=L/100:2} → t = {=(L/100-5*dt*dt)/(10*dt):2} s.", "{=5*dt*dt:2} + {=10*dt:1}·t = {=L/100:2} → t = {=(L/100-5*dt*dt)/(10*dt):2} s.")]),
      },
      { // k4 musluk fotoğrafı: üç damladan en üsttekinin kaç saniye önce ayrıldığı
        vars: { dt: { values: [0.1, 0.2] }, tA: { values: [0.1, 0.2, 0.3] }, d1: "100 * (5 * dt * dt + 10 * dt * tA)", d2: "d1 + 1000 * dt * dt" },
        answer: "(d1 / 100 - 5 * ((d2 - d1) / 1000)) / (10 * sqrt((d2 - d1) / 1000))", unit: "s",
        distractors: ["sqrt(d1 / 500)", "sqrt((d2 - d1) / 1000)", "sqrt(d1 / 500) - sqrt((d2 - d1) / 1000)", "d1 / 100 / (10 * sqrt((d2 - d1) / 1000))"],
        figure: (v, f) => damlaFig(f, { y: [0, 5 * v.tA * v.tA, 5 * (v.tA + v.dt) * (v.tA + v.dt), 5 * (v.tA + 2 * v.dt) * (v.tA + 2 * v.dt)], et: ["", "A", "B", "C"], olc: [{ a: 1, b: 2, et: f.n(v.d1) + " cm" }, { a: 2, b: 3, et: f.n(v.d2) + " cm" }], not: "Δt = ?", not2: "t_A = ?" }),
        text: X((w) => w("Bir musluktan eşit zaman aralıklarıyla ve ilk hızsız düşen damlaların bir fotoğrafında, art arda gelen A, B ve C damlaları arasındaki uzaklıklar yukarıdan aşağı AB = {d1} cm ve BC = {d2} cm ölçülüyor. Fotoğraf çekildiği anda A damlası kaç saniyedir düşmektedir? (Hava direnci önemsiz, g = 10 m/s²)",
          "In a photo of drops falling from a tap at equal time intervals, starting from rest, the gaps between the consecutive drops A, B and C, from top to bottom, are measured as AB = {d1} cm and BC = {d2} cm. For how many seconds had drop A been falling when the photo was taken? (Air resistance negligible, g = 10 m/s²)",
          "Auf einem Foto von Tropfen, die in gleichen Zeitabständen ohne Anfangsgeschwindigkeit aus einem Hahn fallen, werden die Abstände zwischen den aufeinanderfolgenden Tropfen A, B und C von oben nach unten mit AB = {d1} cm und BC = {d2} cm gemessen. Seit wie vielen Sekunden fiel Tropfen A, als das Foto aufgenommen wurde? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("Ardışık aralıkların farkı g·Δt²'dir: {=(d2-d1)/100:3} = 10·Δt² → Δt = {=sqrt((d2-d1)/1000):2} s.", "The difference of successive gaps is g·Δt²: {=(d2-d1)/100:3} = 10·Δt² → Δt = {=sqrt((d2-d1)/1000):2} s.", "Der Unterschied aufeinanderfolgender Abstände ist g·Δt²: {=(d2-d1)/100:3} = 10·Δt² → Δt = {=sqrt((d2-d1)/1000):2} s."),
          w("A, t süredir; B, t + Δt süredir düşüyor: AB = 5·Δt² + 10·Δt·t → {=d1/100:3} = {=5*(d2-d1)/1000:3} + {=10*sqrt((d2-d1)/1000):1}·t → t = {=(d1/100-5*((d2-d1)/1000))/(10*sqrt((d2-d1)/1000)):2} s.", "A has been falling for t and B for t + Δt: AB = 5·Δt² + 10·Δt·t → {=d1/100:3} = {=5*(d2-d1)/1000:3} + {=10*sqrt((d2-d1)/1000):1}·t → t = {=(d1/100-5*((d2-d1)/1000))/(10*sqrt((d2-d1)/1000)):2} s.", "A fällt seit t, B seit t + Δt: AB = 5·Δt² + 10·Δt·t → {=d1/100:3} = {=5*(d2-d1)/1000:3} + {=10*sqrt((d2-d1)/1000):1}·t → t = {=(d1/100-5*((d2-d1)/1000))/(10*sqrt((d2-d1)/1000)):2} s.")]),
      },
      { // k5 duş: damla yere değerken en alttaki iki damla arası
        vars: { H: { values: [1.8, 2.45] }, dt: { values: [0.1, 0.15, 0.2] }, T: "sqrt(H / 5)" },
        answer: "H - 5 * (T - dt) * (T - dt)",
        distractors: ["5 * dt * dt", "10 * T * dt", "H - 5 * T * T + 5 * dt * dt", "5 * (T - dt) * (T - dt)"],
        figure: (v, f) => damlaFig(f, { kaynak: "dus", zemin: v.H, y: [v.H - (v.H - 5 * (v.T - v.dt) * (v.T - v.dt)), v.H], et: ["", ""], olc: [{ a: 0, b: 1, et: "? m" }, { a: 0, b: "z", et: "", kol: 1 }], not: "H = " + f.n(v.H) + " m", not2: "Δt = " + f.n(v.dt) + " s" }),
        text: X((w) => w("Yerden {H} m yükseklikteki bir duş başlığından damlalar her {dt} s'de bir, ilk hızsız düşüyor. Bir damla yere değdiği anda, ondan hemen sonra ayrılmış olan damla ile arasındaki uzaklık kaç m'dir? (Hava direnci önemsiz, g = 10 m/s²)",
          "Drops fall from a shower head {H} m above the floor, one every {dt} s, starting from rest. At the moment a drop touches the floor, how many metres is it from the drop that left just after it? (Air resistance negligible, g = 10 m/s²)",
          "Aus einem Duschkopf {H} m über dem Boden fallen alle {dt} s Tropfen ohne Anfangsgeschwindigkeit. Wie viele Meter ist ein Tropfen in dem Moment, in dem er den Boden berührt, von dem direkt danach abgefallenen Tropfen entfernt? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("Düşme süresi: {H} = 5·T² → T = {=T:3} s. Sonraki damla bu anda {=T-dt:3} s süredir düşmektedir.", "Fall time: {H} = 5·T² → T = {=T:3} s. The next drop has been falling for {=T-dt:3} s at this moment.", "Fallzeit: {H} = 5·T² → T = {=T:3} s. Der nächste Tropfen fällt in diesem Moment seit {=T-dt:3} s."),
          w("Sonraki damlanın yolu 5·{=T-dt:3}² = {=5*(T-dt)*(T-dt):3} m; aradaki uzaklık {H} − {=5*(T-dt)*(T-dt):3} = {=H-5*(T-dt)*(T-dt):2} m.", "The next drop has fallen 5·{=T-dt:3}² = {=5*(T-dt)*(T-dt):3} m; the gap is {H} − {=5*(T-dt)*(T-dt):3} = {=H-5*(T-dt)*(T-dt):2} m.", "Der nächste Tropfen ist 5·{=T-dt:3}² = {=5*(T-dt)*(T-dt):3} m gefallen; der Abstand ist {H} − {=5*(T-dt)*(T-dt):3} = {=H-5*(T-dt)*(T-dt):2} m.")]),
      },
    ],
  });

  // ---------- Aile "k1011-g-olcum" (11 | hareket | kolay): yol ve süreden yer çekimi ivmesi ----------
  QB.add({
    id: "fiz11-hareket-g-olcum-kolay", subject: "fizik", topic: "hareket", grade: 11, level: 1,
    aile: "k1011-g-olcum", outcome: "FİZ.11.1.1", celdiriciIsaret: true,
    unit: "m/s²", decimals: 1,
    scenarios: [
      { // k1 elektromıknatıs ve ışık kapısı
        vars: { t: { values: [0.3, 0.4, 0.5] }, gg: { values: [9.7, 9.8, 9.9] }, h: "round(500 * gg * t * t) / 10" },
        answer: "2 * h / 100 / (t * t)",
        distractors: ["h / 100 / (t * t)", "2 * h / 100 / t", "h / 100 / t", "4 * h / 100 / (t * t)"],
        figure: (v, f) => gFig(f, { kapi: [{ y: 1 }], h: "h = " + f.n(v.h) + " cm", hy: 1, ekran: f.n(v.t) + " s" }),
        text: X((w) => w("Bir laboratuvarda elektromıknatısa tutturulmuş çelik bilye, akım kesilince durgun hâlden düşmeye başlıyor ve aynı anda sayaç çalışıyor. Bilye {h} cm aşağıdaki ışık kapısından geçince sayaç {t} s'de duruyor. Bu ölçüme göre yer çekimi ivmesi kaç m/s²'dir? (Hava direnci önemsiz)",
          "In a lab, a steel ball held by an electromagnet starts to fall from rest when the current is switched off, and a timer starts at the same moment. The timer stops at {t} s when the ball passes a light gate {h} cm below. According to this measurement, what is the gravitational acceleration, in m/s²? (Air resistance negligible)",
          "Im Labor beginnt eine von einem Elektromagneten gehaltene Stahlkugel beim Abschalten des Stroms aus der Ruhe zu fallen, und gleichzeitig startet ein Zähler. Als die Kugel eine Lichtschranke {h} cm tiefer passiert, stoppt der Zähler bei {t} s. Wie groß ist nach dieser Messung die Fallbeschleunigung in m/s²? (Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Durgun başlayan cisim için h = ½·g·t² → g = 2h/t².", "For a body starting from rest h = ½·g·t² → g = 2h/t².", "Für einen aus der Ruhe startenden Körper gilt h = ½·g·t² → g = 2h/t²."),
          w("g = 2·{=h/100:3}/{t}² = {=2*h/100/(t*t):1} m/s².", "g = 2·{=h/100:3}/{t}² = {=2*h/100/(t*t):1} m/s².", "g = 2·{=h/100:3}/{t}² = {=2*h/100/(t*t):1} m/s².")]),
      },
      { // k2 yastığa bırakılan telefonun düşme süresi uygulaması
        vars: { t: { values: [0.45, 0.55, 0.6] }, gg: { values: [9.7, 9.8, 9.9] }, h: "round(500 * gg * t * t) / 10" },
        answer: "2 * h / 100 / (t * t)",
        distractors: ["h / 100 / (t * t)", "2 * h / 100 / t", "h / 100 / t", "4 * h / 100 / (t * t)"],
        figure: (v, f) => gFig(f, { ust: "telefon", h: "h = " + f.n(v.h) + " cm", not: FC(f, "uygulama: " + f.n(v.t) + " s", "app: " + f.n(v.t) + " s", "App: " + f.n(v.t) + " s") }),
        text: X((w) => w("Bir öğrenci telefonunu, yerdeki kalın bir yastığın {h} cm yukarısından serbest bırakıyor. Telefondaki ivmeölçer uygulaması, telefonun yastığa değene kadar {t} s serbest düştüğünü gösteriyor. Bu verilere göre yer çekimi ivmesi kaç m/s²'dir? (Hava direnci önemsiz)",
          "A student releases a phone from rest {h} cm above a thick cushion on the floor. An accelerometer app on the phone shows that it was in free fall for {t} s before touching the cushion. According to these data, what is the gravitational acceleration, in m/s²? (Air resistance negligible)",
          "Ein Schüler lässt sein Handy {h} cm über einem dicken Kissen auf dem Boden los. Eine Beschleunigungs-App zeigt, dass das Handy {t} s frei fiel, bis es das Kissen berührte. Wie groß ist nach diesen Daten die Fallbeschleunigung in m/s²? (Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("h = ½·g·t² → g = 2h/t².", "h = ½·g·t² → g = 2h/t².", "h = ½·g·t² → g = 2h/t²."),
          w("g = 2·{=h/100:3}/{t}² = {=2*h/100/(t*t):1} m/s².", "g = 2·{=h/100:3}/{t}² = {=2*h/100/(t*t):1} m/s².", "g = 2·{=h/100:3}/{t}² = {=2*h/100/(t*t):1} m/s².")]),
      },
      { // k3 elden bırakılan bilye ve ses kaydı
        vars: { t: { values: [0.42, 0.5, 0.64] }, gg: { values: [9.7, 9.8, 9.9] }, h: "round(500 * gg * t * t) / 10" },
        answer: "2 * h / 100 / (t * t)",
        distractors: ["h / 100 / (t * t)", "2 * h / 100 / t", "h / 100 / t", "4 * h / 100 / (t * t)"],
        figure: (v, f) => gFig(f, { ust: "el", h: "h = " + f.n(v.h) + " cm", not: FC(f, "ses kaydı: " + f.n(v.t) + " s", "audio: " + f.n(v.t) + " s", "Tonspur: " + f.n(v.t) + " s") }),
        text: X((w) => w("Bir öğrenci, iki parmağı arasında tuttuğu bilyeyi bırakırken parmaklarını şaklatıyor; bilye {h} cm aşağıdaki metal tepsiye çarpıyor. Telefonla alınan ses kaydında şaklama ile çarpma sesi arasında {t} s ölçülüyor. Bu ölçüme göre yer çekimi ivmesi kaç m/s²'dir? (Sesin yol alma süresi ve hava direnci önemsiz)",
          "A student snaps their fingers while letting go of a marble held between them; the marble hits a metal tray {h} cm below. An audio recording on a phone shows {t} s between the snap and the impact. According to this measurement, what is the gravitational acceleration, in m/s²? (Travel time of sound and air resistance negligible)",
          "Ein Schüler schnippt beim Loslassen einer Murmel mit den Fingern; die Murmel trifft {h} cm tiefer auf ein Metalltablett. In einer Handy-Tonaufnahme liegen {t} s zwischen Schnippen und Aufprall. Wie groß ist nach dieser Messung die Fallbeschleunigung in m/s²? (Schalllaufzeit und Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Bilye durgun hâlden {t} s'de {=h/100:3} m düşmüştür: h = ½·g·t².", "The marble fell {=h/100:3} m from rest in {t} s: h = ½·g·t².", "Die Murmel fiel aus der Ruhe in {t} s {=h/100:3} m: h = ½·g·t²."),
          w("g = 2·{=h/100:3}/{t}² = {=2*h/100/(t*t):1} m/s².", "g = 2·{=h/100:3}/{t}² = {=2*h/100/(t*t):1} m/s².", "g = 2·{=h/100:3}/{t}² = {=2*h/100/(t*t):1} m/s².")]),
      },
      { // k4 Mars'a inen aracın bıraktığı sonda
        vars: { t: { values: [1, 1.5, 2] }, gg: { values: [3.7, 3.72] }, h: "round(50 * gg * t * t) / 100" },
        answer: "2 * h / (t * t)", decimals: 2,
        distractors: ["h / (t * t)", "2 * h / t", "h / t", "4 * h / (t * t)"],
        figure: (v, f) => gFig(f, { ust: "sonda", h: "h = " + f.n(v.h) + " m", not: "t = " + f.n(v.t) + " s" }),
        text: X((w) => w("Mars yüzeyinin hemen üstünde asılı duran bir iniş aracı, ölçüm aleti taşıyan küçük bir kapsülü {h} m yükseklikten serbest bırakıyor; kapsül {t} s sonra yüzeye değiyor. Bu ölçüme göre Mars yüzeyindeki çekim ivmesi kaç m/s²'dir? (Mars atmosferinin etkisi önemsiz)",
          "A lander hovering just above the surface of Mars releases a small capsule carrying instruments from a height of {h} m; the capsule touches the surface {t} s later. According to this measurement, what is the gravitational acceleration at the surface of Mars, in m/s²? (Effect of the Martian atmosphere negligible)",
          "Ein dicht über der Marsoberfläche schwebender Lander lässt eine kleine Kapsel mit Messgeräten aus {h} m Höhe los; sie berührt die Oberfläche nach {t} s. Wie groß ist nach dieser Messung die Fallbeschleunigung an der Marsoberfläche in m/s²? (Einfluss der Marsatmosphäre vernachlässigbar)")),
        steps: X((w) => [
          w("h = ½·g·t² → g = 2h/t².", "h = ½·g·t² → g = 2h/t².", "h = ½·g·t² → g = 2h/t²."),
          w("g = 2·{h}/{t}² = {=2*h/(t*t):2} m/s².", "g = 2·{h}/{t}² = {=2*h/(t*t):2} m/s².", "g = 2·{h}/{t}² = {=2*h/(t*t):2} m/s².")]),
      },
      { // k5 ağır çekim videosunda kare sayma
        vars: { N: { values: [72, 84, 96] }, gg: { values: [9.7, 9.8, 9.9] }, t: "N / 240", h: "round(500 * gg * t * t) / 10" },
        answer: "2 * h / 100 / (t * t)",
        distractors: ["h / 100 / (t * t)", "2 * h / 100 / t", "2 * h / 100 / ((N / 120) * (N / 120))", "4 * h / 100 / (t * t)"],
        figure: (v, f) => gFig(f, { ust: "el", h: "h = " + f.n(v.h) + " cm", ekran: v.N + FC(f, " kare", " frames", " Bilder"), not: "240 " + FC(f, "kare/s", "frames/s", "Bilder/s") }),
        text: X((w) => w("Bir öğrenci, saniyede 240 kare çeken ağır çekim kamerasıyla, durgun hâlden bırakılan bir silginin düşüşünü kaydediyor. Silgi {h} cm düşüp masaya değene kadar videoda {N} kare geçiyor. Bu ölçüme göre yer çekimi ivmesi kaç m/s²'dir? (Hava direnci önemsiz)",
          "With a slow-motion camera that records 240 frames per second, a student films an eraser released from rest. The video shows {N} frames while the eraser falls {h} cm to the table. According to this measurement, what is the gravitational acceleration, in m/s²? (Air resistance negligible)",
          "Mit einer Zeitlupenkamera, die 240 Bilder pro Sekunde aufnimmt, filmt ein Schüler einen aus der Ruhe losgelassenen Radiergummi. Während er {h} cm bis auf den Tisch fällt, vergehen im Video {N} Bilder. Wie groß ist nach dieser Messung die Fallbeschleunigung in m/s²? (Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Düşme süresi: t = {N}/240 = {=t:2} s.", "Fall time: t = {N}/240 = {=t:2} s.", "Fallzeit: t = {N}/240 = {=t:2} s."),
          w("g = 2h/t² = 2·{=h/100:3}/{=t:2}² = {=2*h/100/(t*t):1} m/s².", "g = 2h/t² = 2·{=h/100:3}/{=t:2}² = {=2*h/100/(t*t):1} m/s².", "g = 2h/t² = 2·{=h/100:3}/{=t:2}² = {=2*h/100/(t*t):1} m/s².")]),
      },
    ],
  });
  // ---------- Aile "k1011-g-olcum" (11 | hareket | orta): iki ölçümden g ----------
  QB.add({
    id: "fiz11-hareket-g-olcum-orta", subject: "fizik", topic: "hareket", grade: 11, level: 2,
    aile: "k1011-g-olcum", outcome: "FİZ.11.1.2", celdiriciIsaret: true,
    unit: "m/s²", decimals: 1,
    scenarios: [
      { // k1 iki ışık kapısında perdeleme süreleri
        vars: { v1: { values: [1, 2] }, s: { values: [40, 50, 60] }, gg: { values: [9.8] }, tau1: "20 / v1", tau2: "round(2000 / sqrt(v1 * v1 + 2 * gg * s / 100)) / 100" },
        answer: "((20 / tau2) * (20 / tau2) - (20 / tau1) * (20 / tau1)) / (2 * s / 100)",
        distractors: ["((20 / tau2) * (20 / tau2)) / (2 * s / 100)", "(20 / tau2 - 20 / tau1) * (20 / tau2 - 20 / tau1) / (2 * s / 100)", "((20 / tau2) * (20 / tau2) - (20 / tau1) * (20 / tau1)) / (s / 100)", "((20 / tau2) * (20 / tau2) + (20 / tau1) * (20 / tau1)) / (2 * s / 100)"],
        figure: (v, f) => gFig(f, { kapi: [{ y: 0.25, et: "1" }, { y: 0.85, et: "2" }], not: FC(f, "kapılar arası " + f.n(v.s) + " cm", "gates " + f.n(v.s) + " cm apart", "Abstand " + f.n(v.s) + " cm") }),
        text: X((w) => w("Çapı 2 cm olan bir bilye, düşey doğrultuda {s} cm aralıkla yerleştirilmiş iki ışık kapısından geçiyor. Bilye üstteki 1 numaralı kapının ışığını {tau1} ms, alttaki 2 numaralı kapının ışığını {tau2} ms süreyle kesiyor. Kesme süresince hızı sabit sayılırsa, bu ölçümlere göre yer çekimi ivmesi kaç m/s²'dir? (Hava direnci önemsiz)",
          "A ball 2 cm in diameter passes through two light gates placed {s} cm apart vertically. It blocks the beam of the upper gate 1 for {tau1} ms and the beam of the lower gate 2 for {tau2} ms. Taking its speed as constant while it blocks a beam, what is the gravitational acceleration according to these measurements, in m/s²? (Air resistance negligible)",
          "Eine Kugel mit 2 cm Durchmesser fällt durch zwei Lichtschranken, die senkrecht im Abstand {s} cm angebracht sind. Sie unterbricht den Strahl der oberen Schranke 1 für {tau1} ms und den der unteren Schranke 2 für {tau2} ms. Wie groß ist nach diesen Messungen die Fallbeschleunigung in m/s², wenn die Geschwindigkeit während der Unterbrechung als konstant gilt? (Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Kapılardaki hızlar: v₁ = 0,02/{=tau1/1000:5} = {=20/tau1:3} m/s, v₂ = 0,02/{=tau2/1000:5} = {=20/tau2:3} m/s.", "Speeds at the gates: v₁ = 0.02/{=tau1/1000:5} = {=20/tau1:3} m/s, v₂ = 0.02/{=tau2/1000:5} = {=20/tau2:3} m/s.", "Geschwindigkeiten an den Schranken: v₁ = 0,02/{=tau1/1000:5} = {=20/tau1:3} m/s, v₂ = 0,02/{=tau2/1000:5} = {=20/tau2:3} m/s."),
          w("v₂² = v₁² + 2·g·s → g = ({=(20/tau2)*(20/tau2):2} − {=(20/tau1)*(20/tau1):2})/(2·{=s/100:2}) = {=((20/tau2)*(20/tau2)-(20/tau1)*(20/tau1))/(2*s/100):1} m/s².", "v₂² = v₁² + 2·g·s → g = ({=(20/tau2)*(20/tau2):2} − {=(20/tau1)*(20/tau1):2})/(2·{=s/100:2}) = {=((20/tau2)*(20/tau2)-(20/tau1)*(20/tau1))/(2*s/100):1} m/s².", "v₂² = v₁² + 2·g·s → g = ({=(20/tau2)*(20/tau2):2} − {=(20/tau1)*(20/tau1):2})/(2·{=s/100:2}) = {=((20/tau2)*(20/tau2)-(20/tau1)*(20/tau1))/(2*s/100):1} m/s².")]),
      },
      { // k2 bırakmadan itibaren iki kapıya varış süreleri
        vars: { t1: { values: [0.2, 0.25] }, t2: { values: [0.4, 0.45, 0.5] }, gg: { values: [9.7, 9.8, 9.9] }, L: "round(50 * gg * (t2 * t2 - t1 * t1) * 10) / 10" },
        answer: "2 * L / 100 / (t2 * t2 - t1 * t1)",
        distractors: ["2 * L / 100 / ((t2 - t1) * (t2 - t1))", "L / 100 / (t2 * t2 - t1 * t1)", "2 * L / 100 / (t2 * t2)", "2 * L / 100 / (t2 * t2 + t1 * t1)"],
        figure: (v, f) => gFig(f, { kapi: [{ y: 0.3, et: "1" }, { y: 0.9, et: "2" }], ekran: f.n(v.t1) + " s | " + f.n(v.t2) + " s", not: FC(f, "kapılar arası " + f.n(v.L) + " cm", "gates " + f.n(v.L) + " cm apart", "Abstand " + f.n(v.L) + " cm") }),
        text: X((w) => w("Elektromıknatıstan durgun hâlden bırakılan bir bilye, aralarında {L} cm uzaklık bulunan iki ışık kapısından geçiyor. Sayaç, bırakma anından 1 numaralı kapıya kadar {t1} s, 2 numaralı kapıya kadar {t2} s ölçüyor. Kapıların bırakma noktasına uzaklıkları bilinmediğine göre, bu ölçümlerden yer çekimi ivmesi kaç m/s² bulunur? (Hava direnci önemsiz)",
          "A ball released from rest by an electromagnet passes two light gates {L} cm apart. The timer measures {t1} s from release to gate 1 and {t2} s from release to gate 2. The distances of the gates from the release point are not known. What gravitational acceleration, in m/s², do these measurements give? (Air resistance negligible)",
          "Eine von einem Elektromagneten aus der Ruhe losgelassene Kugel passiert zwei Lichtschranken im Abstand {L} cm. Der Zähler misst vom Loslassen bis Schranke 1 {t1} s und bis Schranke 2 {t2} s. Die Abstände der Schranken vom Loslasspunkt sind unbekannt. Welche Fallbeschleunigung in m/s² ergibt sich aus diesen Messungen? (Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Kapıların bırakma noktasına uzaklıkları ½·g·{t1}² ve ½·g·{t2}²'dir; aradaki fark L = ½·g·({t2}² − {t1}²).", "The gates are ½·g·{t1}² and ½·g·{t2}² below the release point; the difference is L = ½·g·({t2}² − {t1}²).", "Die Schranken liegen ½·g·{t1}² und ½·g·{t2}² unter dem Loslasspunkt; der Unterschied ist L = ½·g·({t2}² − {t1}²)."),
          w("g = 2·{=L/100:3}/{=t2*t2-t1*t1:4} = {=2*L/100/(t2*t2-t1*t1):1} m/s².", "g = 2·{=L/100:3}/{=t2*t2-t1*t1:4} = {=2*L/100/(t2*t2-t1*t1):1} m/s².", "g = 2·{=L/100:3}/{=t2*t2-t1*t1:4} = {=2*L/100/(t2*t2-t1*t1):1} m/s².")]),
      },
      { // k3 h–t² grafiğinin eğimi
        vars: { gg: { values: [9.6, 9.8, 10] }, x: { values: [0.2, 0.4] }, y: "gg * x / 2" },
        answer: "2 * y / x",
        distractors: ["y / x", "y / (2 * x)", "2 * y / sqrt(x)", "4 * y / x"],
        figure: (v, f) => { const s = f.svg(340, 220); s.add(f.graph({ x: 74, y: 30, w: 200, h: 150, xmax: v.x * 1.3, ymax: v.y * 1.3, xticks: [v.x], yticks: [v.y], xLabel: "t² (s²)", yLabel: "h (m)", pts: [[0, 0], [v.x * 1.2, v.y * 1.2]] }), f.dashed(74 + 200 * v.x / (v.x * 1.3), 30 + 150 - 150 * v.y / (v.y * 1.3), 74 + 200 * v.x / (v.x * 1.3), 180), f.dashed(74, 30 + 150 - 150 * v.y / (v.y * 1.3), 74 + 200 * v.x / (v.x * 1.3), 30 + 150 - 150 * v.y / (v.y * 1.3))); return s; },
        text: X((w) => w("Bir deneyde bilye farklı h yüksekliklerinden durgun hâlden bırakılıyor ve her seferinde düşme süresi t ölçülüyor. Ölçümlerle çizilen h–t² grafiği şekildeki gibi orijinden geçen bir doğrudur. Grafiğe göre yer çekimi ivmesi kaç m/s²'dir? (Hava direnci önemsiz)",
          "In an experiment a ball is released from rest from different heights h, and each time the fall time t is measured. The h–t² graph drawn from the measurements is a straight line through the origin, as shown. According to the graph, what is the gravitational acceleration, in m/s²? (Air resistance negligible)",
          "In einem Versuch wird eine Kugel aus verschiedenen Höhen h aus der Ruhe losgelassen und jedes Mal die Fallzeit t gemessen. Das aus den Messungen gezeichnete h-t²-Diagramm ist, wie abgebildet, eine Gerade durch den Ursprung. Wie groß ist laut Diagramm die Fallbeschleunigung in m/s²? (Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("h = ½·g·t² olduğundan doğrunun eğimi ½·g'dir: eğim = {=y:2}/{x} = {=y/x:2} m/s².", "Since h = ½·g·t², the slope of the line is ½·g: slope = {=y:2}/{x} = {=y/x:2} m/s².", "Wegen h = ½·g·t² ist die Steigung ½·g: Steigung = {=y:2}/{x} = {=y/x:2} m/s²."),
          w("g = 2·eğim = {=2*y/x:1} m/s².", "g = 2·slope = {=2*y/x:1} m/s².", "g = 2·Steigung = {=2*y/x:1} m/s².")]),
      },
      { // k4 video karelerinden ardışık konumlar
        vars: { gg: { values: [9.7, 9.8, 9.9] }, y1: { values: [10, 20] }, v: { values: [1, 1.5] }, y2: "round(100 * (y1 + 100 * (v * 0.05 + gg * 0.00125))) / 100", y3: "round(100 * (y1 + 100 * (v * 0.1 + gg * 0.005))) / 100" },
        answer: "(y3 - 2 * y2 + y1) / 100 / 0.0025",
        distractors: ["(y3 - y1) / 100 / 0.0025", "(y3 - 2 * y2 + y1) / 100 / 0.05", "(y3 - 2 * y2 + y1) / 100 / 0.005", "(y3 - y2) / 100 / 0.0025"],
        figure: (v, f) => { const s = f.svg(340, 200); s.add(f.table(40, 40, [120, 70, 70, 70], 34, [[FC(f, "zaman (s)", "time (s)", "Zeit (s)"), "0", "0,05", "0,10"], [FC(f, "konum (cm)", "position (cm)", "Position (cm)"), f.n(v.y1), f.n(v.y2), f.n(v.y3)]]), f.text(170, 150, FC(f, "konum: tavandaki işaretten aşağı", "position: below a mark near the ceiling", "Position: unter einer Marke an der Decke"), { cls: "mut", halo: true })); return s; },
        text: X((w) => w("Düşen bir topun videosu kare kare incelenerek, topun bir işaretin altındaki konumları 0,05 s arayla tablodaki gibi ölçülüyor. Bu ölçümlere göre yer çekimi ivmesi kaç m/s²'dir? (Hava direnci önemsiz)",
          "A video of a falling ball is analysed frame by frame, and the ball's positions below a mark are measured 0.05 s apart, as in the table. According to these measurements, what is the gravitational acceleration, in m/s²? (Air resistance negligible)",
          "Ein Video eines fallenden Balls wird Bild für Bild ausgewertet; die Positionen des Balls unter einer Marke werden im Abstand von 0,05 s gemessen, siehe Tabelle. Wie groß ist nach diesen Messungen die Fallbeschleunigung in m/s²? (Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Ardışık yer değiştirmeler: {=y2-y1:2} cm ve {=y3-y2:2} cm; farkları {=y3-2*y2+y1:2} cm.", "Successive displacements: {=y2-y1:2} cm and {=y3-y2:2} cm; their difference is {=y3-2*y2+y1:2} cm.", "Aufeinanderfolgende Verschiebungen: {=y2-y1:2} cm und {=y3-y2:2} cm; Unterschied {=y3-2*y2+y1:2} cm."),
          w("Δx = g·Δt² → g = {=(y3-2*y2+y1)/100:4} m / 0,0025 s² = {=(y3-2*y2+y1)/100/0.0025:1} m/s².", "Δx = g·Δt² → g = {=(y3-2*y2+y1)/100:4} m / 0.0025 s² = {=(y3-2*y2+y1)/100/0.0025:1} m/s².", "Δx = g·Δt² → g = {=(y3-2*y2+y1)/100:4} m / 0,0025 s² = {=(y3-2*y2+y1)/100/0.0025:1} m/s².")]),
      },
      { // k5 tek kapıda hız ölçümü
        vars: { gg: { values: [9.7, 9.8, 9.9] }, h: { values: [0.5, 0.8, 1.2] }, v: "round(100 * sqrt(2 * gg * h)) / 100" },
        answer: "v * v / (2 * h)",
        distractors: ["v * v / h", "v / (2 * h)", "2 * v * v / h", "v * v / (4 * h)"],
        figure: (v, f) => gFig(f, { kapi: [{ y: 0.9 }], h: "h = " + f.n(v.h) + " m", hy: 0.9, ekran: "v = " + f.n(v.v) + " m/s" }),
        text: X((w) => w("Durgun hâlden bırakılan bir bilye, bırakıldığı noktanın {h} m altındaki bir hız ölçerden {v} m/s hızla geçiyor. Bu ölçüme göre yer çekimi ivmesi kaç m/s²'dir? (Hava direnci önemsiz)",
          "A ball released from rest passes a speed sensor {h} m below the release point at {v} m/s. According to this measurement, what is the gravitational acceleration, in m/s²? (Air resistance negligible)",
          "Eine aus der Ruhe losgelassene Kugel passiert einen Geschwindigkeitssensor {h} m unter dem Loslasspunkt mit {v} m/s. Wie groß ist nach dieser Messung die Fallbeschleunigung in m/s²? (Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Zamansız hız bağıntısı: v² = 2·g·h.", "Time-independent equation: v² = 2·g·h.", "Zeitfreie Gleichung: v² = 2·g·h."),
          w("g = {v}²/(2·{h}) = {=v*v:3}/{=2*h:1} = {=v*v/(2*h):1} m/s².", "g = {v}²/(2·{h}) = {=v*v:3}/{=2*h:1} = {=v*v/(2*h):1} m/s².", "g = {v}²/(2·{h}) = {=v*v:3}/{=2*h:1} = {=v*v/(2*h):1} m/s².")]),
      },
    ],
  });
  // ---------- Aile "k1011-g-olcum" (11 | hareket | zor): ölçüm hatası ve iki adımlı ölçümler ----------
  QB.add({
    id: "fiz11-hareket-g-olcum-zor", subject: "fizik", topic: "hareket", grade: 11, level: 3,
    aile: "k1011-g-olcum", outcome: "FİZ.11.1.2", celdiriciIsaret: true,
    unit: "m/s²", decimals: 2,
    scenarios: [
      { // k1 kronometreyi geç durdurmanın etkisi
        vars: { h: { values: [5, 11.25, 20] }, dl: { values: [0.1, 0.2] }, T: "sqrt(h / 5)" },
        answer: "2 * h / ((T + dl) * (T + dl))",
        distractors: ["2 * h / ((T - dl) * (T - dl))", "10", "2 * h / (T * T + dl)", "h / ((T + dl) * (T + dl))"],
        figure: (v, f) => gFig(f, { ust: "el", h: "h = " + f.n(v.h) + " m", ekran: "? s", not: FC(f, "geç durdurma: " + f.n(v.dl) + " s", "stopped late: " + f.n(v.dl) + " s", "zu spät: " + f.n(v.dl) + " s") }),
        text: X((w) => w("Bir öğrenci, {h} m yükseklikten bırakılan bir topun düşme süresini el kronometresiyle ölçüyor. Kronometreyi bırakma anında doğru başlatıyor ama topun yere çarptığını gördükten {dl} s sonra durdurabiliyor. Öğrenci h = ½·g·t² bağıntısını bu ölçtüğü süreyle kullanırsa yer çekimi ivmesini kaç m/s² bulur? (Gerçekte g = 10 m/s²; hava direnci önemsiz)",
          "A student times the fall of a ball released from a height of {h} m with a hand stopwatch. The stopwatch is started correctly at release, but the student manages to stop it only {dl} s after seeing the ball hit the ground. If the student uses h = ½·g·t² with this measured time, what value of the gravitational acceleration, in m/s², does the student get? (Actually g = 10 m/s²; air resistance negligible)",
          "Ein Schüler misst mit einer Handstoppuhr die Fallzeit eines aus {h} m Höhe losgelassenen Balls. Er startet die Uhr beim Loslassen richtig, stoppt sie aber erst {dl} s, nachdem er den Aufprall gesehen hat. Welchen Wert der Fallbeschleunigung in m/s² erhält er, wenn er h = ½·g·t² mit dieser gemessenen Zeit verwendet? (In Wirklichkeit g = 10 m/s²; Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Gerçek düşme süresi: {h} = 5·t² → t = {=T:1} s; ölçülen süre {=T:1} + {dl} = {=T+dl:2} s.", "Actual fall time: {h} = 5·t² → t = {=T:1} s; the measured time is {=T:1} + {dl} = {=T+dl:2} s.", "Tatsächliche Fallzeit: {h} = 5·t² → t = {=T:1} s; gemessen werden {=T:1} + {dl} = {=T+dl:2} s."),
          w("g' = 2·{h}/{=T+dl:2}² = {=2*h/((T+dl)*(T+dl)):2} m/s²; süre uzun ölçüldüğü için g küçük bulunur.", "g' = 2·{h}/{=T+dl:2}² = {=2*h/((T+dl)*(T+dl)):2} m/s²; the time is measured too long, so g comes out too small.", "g' = 2·{h}/{=T+dl:2}² = {=2*h/((T+dl)*(T+dl)):2} m/s²; die Zeit ist zu lang gemessen, daher ergibt sich g zu klein.")]),
      },
      { // k2 üst kapıdaki hız ve kapılar arası süre
        vars: { v1: { values: [1, 2] }, T: { values: [0.2, 0.25, 0.3] }, gg: { values: [9.8, 9.81] }, tau1: "20 / v1", L: "round(100 * (v1 * T + gg * T * T / 2) * 10) / 10" },
        answer: "2 * (L / 100 - (20 / tau1) * T) / (T * T)",
        distractors: ["2 * L / 100 / (T * T)", "(L / 100 - (20 / tau1) * T) / (T * T)", "2 * (L / 100 + (20 / tau1) * T) / (T * T)", "(L / 100) / T / T"],
        figure: (v, f) => gFig(f, { kapi: [{ y: 0.25, et: "1" }, { y: 0.85, et: "2" }], ekran: f.n(v.tau1) + " ms | " + f.n(v.T) + " s", not: FC(f, "kapılar arası " + f.n(v.L) + " cm", "gates " + f.n(v.L) + " cm apart", "Abstand " + f.n(v.L) + " cm") }),
        text: X((w) => w("Çapı 2 cm olan bir bilye düşerken, üstteki 1 numaralı ışık kapısının ışığını {tau1} ms süreyle kesiyor. Bilye 1 numaralı kapıdan {L} cm aşağıdaki 2 numaralı kapıya {T} s'de varıyor. Bu ölçümlere göre yer çekimi ivmesi kaç m/s²'dir? (Kesme süresince hız sabit sayılır; hava direnci önemsiz)",
          "A falling ball 2 cm in diameter blocks the beam of the upper light gate 1 for {tau1} ms. It reaches gate 2, {L} cm below gate 1, after {T} s. According to these measurements, what is the gravitational acceleration, in m/s²? (Take the speed as constant while the beam is blocked; air resistance negligible)",
          "Eine fallende Kugel mit 2 cm Durchmesser unterbricht den Strahl der oberen Lichtschranke 1 für {tau1} ms. Sie erreicht die {L} cm tiefer liegende Schranke 2 nach {T} s. Wie groß ist nach diesen Messungen die Fallbeschleunigung in m/s²? (Geschwindigkeit während der Unterbrechung konstant; Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("1 numaralı kapıdaki hız: v₁ = 0,02 m / {=tau1/1000:3} s = {=20/tau1:1} m/s.", "Speed at gate 1: v₁ = 0.02 m / {=tau1/1000:3} s = {=20/tau1:1} m/s.", "Geschwindigkeit an Schranke 1: v₁ = 0,02 m / {=tau1/1000:3} s = {=20/tau1:1} m/s."),
          w("L = v₁·t + ½·g·t² → g = 2·({=L/100:3} − {=20/tau1:1}·{T})/{T}² = {=2*(L/100-(20/tau1)*T)/(T*T):2} m/s².", "L = v₁·t + ½·g·t² → g = 2·({=L/100:3} − {=20/tau1:1}·{T})/{T}² = {=2*(L/100-(20/tau1)*T)/(T*T):2} m/s².", "L = v₁·t + ½·g·t² → g = 2·({=L/100:3} − {=20/tau1:1}·{T})/{T}² = {=2*(L/100-(20/tau1)*T)/(T*T):2} m/s².")]),
      },
      { // k3 bilinmeyen gezegende ölçülen g ile çarpma hızı
        vars: { gp: { values: [1.6, 3.7, 8.9] }, t1: { values: [1, 2] }, h1: "gp * t1 * t1 / 2", h2: { values: [10, 20] } },
        answer: "sqrt(2 * (2 * h1 / (t1 * t1)) * h2)", unit: "m/s",
        distractors: ["sqrt(20 * h2)", "2 * h1 / (t1 * t1) * sqrt(h2)", "sqrt((2 * h1 / (t1 * t1)) * h2)", "2 * h1 / t1"],
        figure: (v, f) => gFig(f, { ust: "sonda", h: "h₁ = " + f.n(v.h1) + " m", not: "t₁ = " + f.n(v.t1) + " s" }),
        text: X((w) => w("Atmosferi olmayan bir gök cismine inen bir araç, bir deney kapsülünü {h1} m yükseklikten serbest bırakıyor ve kapsülün {t1} s'de yüzeye indiğini ölçüyor. Aynı gök cisminde {h2} m yükseklikten serbest bırakılan bir cisim yüzeye kaç m/s hızla çarpar?",
          "A craft landing on a celestial body without an atmosphere releases a test capsule from a height of {h1} m and measures that it reaches the surface in {t1} s. At what speed, in m/s, does a body released from rest from a height of {h2} m on the same body hit the surface?",
          "Ein Landefahrzeug auf einem Himmelskörper ohne Atmosphäre lässt eine Testkapsel aus {h1} m Höhe los und misst, dass sie in {t1} s die Oberfläche erreicht. Mit welcher Geschwindigkeit in m/s trifft ein auf demselben Himmelskörper aus {h2} m Höhe losgelassener Körper auf die Oberfläche?")),
        steps: X((w) => [
          w("Önce çekim ivmesi: g = 2·{h1}/{t1}² = {=2*h1/(t1*t1):2} m/s².", "First the gravitational acceleration: g = 2·{h1}/{t1}² = {=2*h1/(t1*t1):2} m/s².", "Zuerst die Fallbeschleunigung: g = 2·{h1}/{t1}² = {=2*h1/(t1*t1):2} m/s²."),
          w("v = √(2·g·h₂) = √(2·{=2*h1/(t1*t1):2}·{h2}) = {=sqrt(2*(2*h1/(t1*t1))*h2):2} m/s.", "v = √(2·g·h₂) = √(2·{=2*h1/(t1*t1):2}·{h2}) = {=sqrt(2*(2*h1/(t1*t1))*h2):2} m/s.", "v = √(2·g·h₂) = √(2·{=2*h1/(t1*t1):2}·{h2}) = {=sqrt(2*(2*h1/(t1*t1))*h2):2} m/s.")]),
      },
      { // k4 video: aralıklı iki kare çiftinde yer değiştirmeler
        vars: { gg: { values: [9.7, 9.8, 9.9] }, v: { values: [1, 2] }, dy1: "round(100 * 100 * (v / 60 + gg / 7200)) / 100", dy2: "round(100 * (dy1 + 100 * 6 * gg / 3600)) / 100" },
        answer: "(dy2 - dy1) / 100 / (6 / 3600)",
        distractors: ["(dy2 - dy1) / 100 / (1 / 3600)", "(dy2 - dy1) / 100 / (6 / 60)", "(dy2 - dy1) / 100 / (7 / 3600)", "(dy2 + dy1) / 100 / (6 / 3600)"],
        figure: (v, f) => { const s = f.svg(340, 200); s.add(f.table(30, 40, [130, 140], 34, [[FC(f, "kareler", "frames", "Bilder"), FC(f, "yer değiştirme", "displacement", "Verschiebung")], ["n → n+1", f.n(v.dy1) + " cm"], ["n+6 → n+7", f.n(v.dy2) + " cm"]]), f.text(170, 168, "60 " + FC(f, "kare/s", "frames/s", "Bilder/s"), { cls: "mut", halo: true })); return s; },
        text: X((w) => w("Saniyede 60 kare çeken bir kamerayla düşen bir top kaydediliyor. Topun n. kareden (n+1). kareye yer değiştirmesi {dy1} cm, (n+6). kareden (n+7). kareye yer değiştirmesi {dy2} cm ölçülüyor. Bu ölçümlere göre yer çekimi ivmesi kaç m/s²'dir? (Hava direnci önemsiz)",
          "A falling ball is filmed with a camera that records 60 frames per second. The ball's displacement from frame n to frame n+1 is {dy1} cm and from frame n+6 to frame n+7 is {dy2} cm. According to these measurements, what is the gravitational acceleration, in m/s²? (Air resistance negligible)",
          "Ein fallender Ball wird mit einer Kamera mit 60 Bildern pro Sekunde aufgenommen. Seine Verschiebung von Bild n zu Bild n+1 beträgt {dy1} cm, von Bild n+6 zu Bild n+7 {dy2} cm. Wie groß ist nach diesen Messungen die Fallbeschleunigung in m/s²? (Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Kareler arası süre Δt = 1/60 s. İki aralığın başlangıçları 6·Δt ayrıktır; bu sürede hız g·6·Δt artar, bu yüzden yer değiştirme farkı g·6·Δt² olur.", "The time between frames is Δt = 1/60 s. The two intervals start 6·Δt apart; in that time the speed grows by g·6·Δt, so the displacements differ by g·6·Δt².", "Die Zeit zwischen zwei Bildern ist Δt = 1/60 s. Die beiden Intervalle beginnen 6·Δt auseinander; in dieser Zeit wächst die Geschwindigkeit um g·6·Δt, die Verschiebungen unterscheiden sich also um g·6·Δt²."),
          w("g = ({dy2} − {dy1}) cm / (6/3600 s²) = {=(dy2-dy1)/100:4}·600 = {=(dy2-dy1)/100/(6/3600):2} m/s².", "g = ({dy2} − {dy1}) cm / (6/3600 s²) = {=(dy2-dy1)/100:4}·600 = {=(dy2-dy1)/100/(6/3600):2} m/s².", "g = ({dy2} − {dy1}) cm / (6/3600 s²) = {=(dy2-dy1)/100:4}·600 = {=(dy2-dy1)/100/(6/3600):2} m/s².")]),
      },
      { // k5 düşey borunun iki ucundaki sensörler
        vars: { v1: { values: [1, 2] }, T: { values: [0.2, 0.3] }, gg: { values: [9.8, 9.81] }, tau1: "20 / v1", tau2: "round(2000 / (v1 + gg * T)) / 100" },
        answer: "(20 / tau2 - 20 / tau1) / T",
        distractors: ["20 / tau2 / T", "(20 / tau2 + 20 / tau1) / T", "(tau1 - tau2) / T", "(20 / tau2 - 20 / tau1) / (2 * T)"],
        figure: (v, f) => gFig(f, { kapi: [{ y: 0.25, et: "1" }, { y: 0.85, et: "2" }], ekran: f.n(v.tau1) + " | " + f.n(v.tau2) + " ms", not: "t₁₂ = " + f.n(v.T) + " s" }),
        text: X((w) => w("Şeffaf, düşey bir borunun üst ucunda 1, alt ucunda 2 numaralı sensör var. Boruya atılan 2 cm çaplı bilye 1 numaralı sensörün önünden {tau1} ms'de, 2 numaralı sensörün önünden {tau2} ms'de geçiyor. Sensörler arasındaki yolu ise {T} s'de alıyor. Bilyenin hızı her sensörün önünden geçerken sabit sayılırsa, yer çekimi ivmesi kaç m/s² bulunur? (Hava direnci önemsiz)",
          "A transparent vertical tube has sensor 1 at its top end and sensor 2 at its bottom end. A ball 2 cm in diameter dropped into the tube takes {tau1} ms to pass sensor 1 and {tau2} ms to pass sensor 2. It covers the distance between the sensors in {T} s. Taking the ball's speed as constant while it passes each sensor, what gravitational acceleration, in m/s², is obtained? (Air resistance negligible)",
          "Ein durchsichtiges senkrechtes Rohr hat oben Sensor 1 und unten Sensor 2. Eine in das Rohr geworfene Kugel mit 2 cm Durchmesser braucht {tau1} ms, um an Sensor 1 vorbeizufliegen, und {tau2} ms an Sensor 2. Die Strecke zwischen den Sensoren legt sie in {T} s zurück. Welche Fallbeschleunigung in m/s² ergibt sich, wenn die Geschwindigkeit an jedem Sensor als konstant gilt? (Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Hızlar: v₁ = 0,02/{=tau1/1000:3} = {=20/tau1:2} m/s, v₂ = 0,02/{=tau2/1000:5} = {=20/tau2:3} m/s.", "Speeds: v₁ = 0.02/{=tau1/1000:3} = {=20/tau1:2} m/s, v₂ = 0.02/{=tau2/1000:5} = {=20/tau2:3} m/s.", "Geschwindigkeiten: v₁ = 0,02/{=tau1/1000:3} = {=20/tau1:2} m/s, v₂ = 0,02/{=tau2/1000:5} = {=20/tau2:3} m/s."),
          w("g = (v₂ − v₁)/t = ({=20/tau2:3} − {=20/tau1:2})/{T} = {=(20/tau2-20/tau1)/T:2} m/s².", "g = (v₂ − v₁)/t = ({=20/tau2:3} − {=20/tau1:2})/{T} = {=(20/tau2-20/tau1)/T:2} m/s².", "g = (v₂ − v₁)/t = ({=20/tau2:3} − {=20/tau1:2})/{T} = {=(20/tau2-20/tau1)/T:2} m/s².")]),
      },
    ],
  });

  // ---------- Aile "k1011-gezegen" (11 | hareket | kolay): başka gök cisimlerinde serbest düşme ----------
  const gokFig = (f, v, o) => dikeySahne(f, { yapi: o.yapi || "yuzey", hpx: o.hpx || 120, ob: [{ x: o.x || 150, ok: "asagi", okEt: "g = " + f.n(v.g) + " m/s²" }], h: o.h, xd: 236, not: o.not, not2: o.not2 });
  QB.add({
    id: "fiz11-hareket-gezegen-kolay", subject: "fizik", topic: "hareket", grade: 11, level: 1,
    aile: "k1011-gezegen", outcome: "FİZ.11.1.1", celdiriciIsaret: true,
    unit: "s", decimals: 2,
    scenarios: [
      { // k1 Ay'da astronotun bıraktığı çekiç
        vars: { g: 1.6, h: { values: [0.8, 1.25, 1.8] } },
        answer: "sqrt(2 * h / g)",
        distractors: ["sqrt(2 * h / 10)", "2 * h / g", "sqrt(h / g)", "h / g"],
        figure: (v, f) => gokFig(f, v, { h: "h = " + f.n(v.h) + " m", not: FC(f, "Ay yüzeyi", "Moon's surface", "Mondoberfläche"), not2: "t = ?" }),
        text: X((w) => w("Ay yüzeyinde bir astronot, elindeki çekici yerden {h} m yükseklikte durgun hâlden bırakıyor. Ay'da çekim ivmesi {g} m/s²'dir ve hava yoktur. Çekiç kaç saniyede yere düşer?",
          "On the surface of the Moon an astronaut lets go of a hammer from rest {h} m above the ground. The gravitational acceleration on the Moon is {g} m/s² and there is no air. In how many seconds does the hammer reach the ground?",
          "Auf der Mondoberfläche lässt ein Astronaut einen Hammer {h} m über dem Boden aus der Ruhe los. Die Fallbeschleunigung auf dem Mond beträgt {g} m/s², und es gibt keine Luft. Nach wie vielen Sekunden erreicht der Hammer den Boden?")),
        steps: X((w) => [
          w("h = ½·g·t² → t = √(2h/g).", "h = ½·g·t² → t = √(2h/g).", "h = ½·g·t² → t = √(2h/g)."),
          w("t = √(2·{h}/{g}) = {=sqrt(2*h/g):2} s.", "t = √(2·{h}/{g}) = {=sqrt(2*h/g):2} s.", "t = √(2·{h}/{g}) = {=sqrt(2*h/g):2} s.")]),
      },
      { // k2 Mars'ta kaya örneği
        vars: { g: 3.7, h: { values: [2, 5, 10] } },
        answer: "sqrt(2 * g * h)", unit: "m/s",
        distractors: ["sqrt(2 * 10 * h)", "g * h", "sqrt(g * h)", "2 * g * h"],
        figure: (v, f) => gokFig(f, v, { yapi: "kaya", x: 120, hpx: 130, h: "h = " + f.n(v.h) + " m", not: FC(f, "Mars yüzeyi", "surface of Mars", "Marsoberfläche"), not2: "v = ?" }),
        text: X((w) => w("Mars'taki bir keşif aracı, aldığı kaya örneğini {h} m yükseklikteki bir sırttan aşağıdaki kaba durgun hâlden bırakıyor. Mars'ta çekim ivmesi {g} m/s²'dir. Hava direnci önemsenmezse örnek kaba kaç m/s hızla düşer?",
          "A rover on Mars lets a rock sample fall from rest from a ridge {h} m above a container below. The gravitational acceleration on Mars is {g} m/s². Ignoring air resistance, at what speed, in m/s, does the sample land in the container?",
          "Ein Rover auf dem Mars lässt eine Gesteinsprobe von einem {h} m hohen Grat aus der Ruhe in einen Behälter fallen. Die Fallbeschleunigung auf dem Mars beträgt {g} m/s². Mit welcher Geschwindigkeit in m/s landet die Probe im Behälter, wenn der Luftwiderstand vernachlässigt wird?")),
        steps: X((w) => [
          w("Zamansız hız bağıntısı: v² = 2·g·h.", "Time-independent equation: v² = 2·g·h.", "Zeitfreie Gleichung: v² = 2·g·h."),
          w("v = √(2·{g}·{h}) = {=sqrt(2*g*h):2} m/s.", "v = √(2·{g}·{h}) = {=sqrt(2*g*h):2} m/s.", "v = √(2·{g}·{h}) = {=sqrt(2*g*h):2} m/s.")]),
      },
      { // k3 Dünya'daki süreden Ay'daki süreye
        vars: { g: 1.6, tD: { values: [0.4, 0.6, 0.8] } },
        answer: "tD * sqrt(10 / g)",
        distractors: ["tD * 10 / g", "tD * sqrt(g / 10)", "tD", "tD * g / 10"],
        figure: (v, f) => gokFig(f, v, { hpx: 110, h: "h", not: FC(f, "Dünya: " + f.n(v.tD) + " s", "Earth: " + f.n(v.tD) + " s", "Erde: " + f.n(v.tD) + " s"), not2: FC(f, "Ay: ?", "Moon: ?", "Mond: ?") }),
        text: X((w) => w("Dünya'da (g = 10 m/s²) belli bir yükseklikten durgun hâlden bırakılan bir bilye {tD} s'de yere düşüyor. Aynı deney, çekim ivmesi {g} m/s² olan Ay'da aynı yükseklikten yapılırsa bilye kaç saniyede düşer? (Hava direnci önemsiz)",
          "On Earth (g = 10 m/s²) a ball released from rest from a certain height reaches the ground in {tD} s. If the same experiment is done on the Moon, where the gravitational acceleration is {g} m/s², from the same height, how many seconds does the fall take? (Air resistance negligible)",
          "Auf der Erde (g = 10 m/s²) erreicht eine aus einer bestimmten Höhe losgelassene Kugel den Boden nach {tD} s. Wie viele Sekunden dauert der Fall, wenn derselbe Versuch aus derselben Höhe auf dem Mond mit einer Fallbeschleunigung von {g} m/s² durchgeführt wird? (Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("h aynı olduğundan g·t² sabittir: 10·{tD}² = {g}·t².", "Since h is the same, g·t² is the same: 10·{tD}² = {g}·t².", "Da h gleich ist, ist g·t² gleich: 10·{tD}² = {g}·t²."),
          w("t = {tD}·√(10/{g}) = {=tD*sqrt(10/g):2} s.", "t = {tD}·√(10/{g}) = {=tD*sqrt(10/g):2} s.", "t = {tD}·√(10/{g}) = {=tD*sqrt(10/g):2} s.")]),
      },
      { // k4 Merkür'de inişte kopan parça
        vars: { g: 3.7, t: { values: [2, 3, 4] } },
        answer: "g * t", unit: "m/s", decimals: 1,
        distractors: ["10 * t", "g * t / 2", "g * t * t / 2", "g / t"],
        figure: (v, f) => gokFig(f, v, { yapi: "heli", x: 96, hpx: 150, not: FC(f, "Merkür, t = " + f.n(v.t) + " s", "Mercury, t = " + f.n(v.t) + " s", "Merkur, t = " + f.n(v.t) + " s"), not2: "v = ?" }),
        text: X((w) => w("Merkür yüzeyine yaklaşan bir iniş aracı havada asılı dururken alt kısmından bir koruma kapağı kopuyor ve kapak durgun hâlden düşmeye başlıyor. Merkür'de çekim ivmesi {g} m/s²'dir ve atmosfer yok sayılabilir. Kapağın {t} s sonraki hızı kaç m/s'dir? (Kapak bu sürede yere çarpmıyor.)",
          "A lander hovering above the surface of Mercury loses a protective cover from its underside, and the cover starts to fall from rest. The gravitational acceleration on Mercury is {g} m/s² and the atmosphere can be ignored. What is the speed of the cover {t} s later, in m/s? (It does not hit the ground within this time.)",
          "Von einem über der Merkuroberfläche schwebenden Lander löst sich eine Schutzklappe und beginnt aus der Ruhe zu fallen. Die Fallbeschleunigung auf dem Merkur beträgt {g} m/s², eine Atmosphäre gibt es praktisch nicht. Wie groß ist die Geschwindigkeit der Klappe nach {t} s in m/s? (Sie trifft in dieser Zeit nicht auf den Boden.)")),
        steps: X((w) => [
          w("Durgun başlayan cisim için v = g·t.", "For a body starting from rest v = g·t.", "Für einen aus der Ruhe startenden Körper gilt v = g·t."),
          w("v = {g}·{t} = {=g*t:1} m/s.", "v = {g}·{t} = {=g*t:1} m/s.", "v = {g}·{t} = {=g*t:1} m/s.")]),
      },
      { // k5 Ay'da tüy ve çekiç: düşülen yol
        vars: { g: 1.6, t: { values: [1, 1.5, 2] } },
        answer: "g * t * t / 2", unit: "m", decimals: 2,
        distractors: ["10 * t * t / 2", "g * t", "g * t * t", "g * t / 2"],
        figure: (v, f) => { const s = gokFig(f, v, { hpx: 140, not: FC(f, "Ay yüzeyi", "Moon's surface", "Mondoberfläche"), not2: "t = " + f.n(v.t) + " s" }); s.add(f.poly([[118, 50], [132, 44], [128, 58]], "obj"), f.text(112, 52, FC(f, "tüy", "feather", "Feder"), { a: "end", halo: true })); return s; },
        text: X((w) => w("Ay'da bir astronot, bir çekiç ile bir tüyü aynı yükseklikten aynı anda serbest bırakıyor; ikisi yan yana düşüyor. Ay'da çekim ivmesi {g} m/s² olduğuna göre, bırakıldıktan {t} s sonra cisimlerin her biri kaç metre düşmüş olur? (Henüz yere değmiyorlar.)",
          "On the Moon an astronaut releases a hammer and a feather from the same height at the same time; they fall side by side. The gravitational acceleration on the Moon is {g} m/s². How many metres has each of them fallen {t} s after release? (They have not reached the ground yet.)",
          "Auf dem Mond lässt ein Astronaut einen Hammer und eine Feder gleichzeitig aus derselben Höhe los; beide fallen nebeneinander. Die Fallbeschleunigung auf dem Mond beträgt {g} m/s². Wie viele Meter ist jeder der beiden {t} s nach dem Loslassen gefallen? (Sie haben den Boden noch nicht erreicht.)")),
        steps: X((w) => [
          w("Havasız ortamda kütleden bağımsız olarak h = ½·g·t².", "Without air, independent of mass, h = ½·g·t².", "Ohne Luft gilt unabhängig von der Masse h = ½·g·t²."),
          w("h = ½·{g}·{t}² = {=g*t*t/2:2} m.", "h = ½·{g}·{t}² = {=g*t*t/2:2} m.", "h = ½·{g}·{t}² = {=g*t*t/2:2} m.")]),
      },
    ],
  });
})();
