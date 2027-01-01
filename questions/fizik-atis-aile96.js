// FİZİK · Atışlar (11. sınıf, zor) — aile-96 (#96): eğik düzlemin tepesinden yatay atılan cismin eğik
// yüzeye çarpması ve yatay doğrultuda sabit rüzgâr kuvveti (sabit yatay ivme) altında atış hareketi.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile96.js) yeniden hesaplar. g = 10 m/s², sürtünme yok.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const tieYok = (e, k) => "abs(abs(" + k + " * (" + e + ") - floor(" + k + " * (" + e + "))) - 0.5) > 0.000001";
  const r1 = (x) => Math.round(x * 10) / 10;

  // Eğik düzlem: tepe solda (x0, y0), yüzey sağa doğru iner; top tepeden yatay atılır, yüzeye çarpar.
  const egikFig = (f, v, o) => {
    const s = f.svg(340, 230), x0 = 40, y0 = 56, yb = 206, tn = v.sn / v.cs, dx = (yb - y0) / tn, x1 = x0 + dx;
    s.add(f.ground(16, 332, yb), f.poly([[x0, y0], [x0, yb], [x1, yb]], "obj"));
    const R = 28, aR = Math.atan(tn);
    s.add(f.path(`M ${r1(x1 - R)} ${yb} A ${R} ${R} 0 0 1 ${r1(x1 - R * Math.cos(aR))} ${r1(yb - R * Math.sin(aR))}`, "thin"),
      f.text(x1 - R - 8, yb - 10, "θ", { a: "end", cls: "mut" }));
    const k = 0.62, X0 = k * dx, Y0 = k * (yb - y0), pts = [];
    for (let i = 0; i <= 16; i++) { const u = i / 16; pts.push([x0 + X0 * u, y0 - 0 + Y0 * u * u]); }
    s.add(f.polyline(pts, "acc"), f.dot(x0 + X0, y0 + Y0), f.circle(x0, y0 - 9, 8, "obj"),
      f.arrow(x0 + 10, y0 - 9, x0 + 54, y0 - 9, "acc"), f.text(x0 + 58, y0 - 9, o.v || "v₀", { a: "start", cls: "b" }));
    if (o.L) s.add(f.text(x0 + X0 / 2 + 6, y0 + Y0 / 2 + 14, o.L, { a: "end", halo: true }));
    if (o.dik) {
      const px = x0 + X0 / 2, py = y0 + Y0 / 4, ux = Math.cos(aR), uy = Math.sin(aR), t = (px - x0) * ux + (py - y0) * uy;
      const qx = x0 + t * ux, qy = y0 + t * uy;
      s.add(f.dashed(px, py, qx, qy), f.dot(px, py), f.text((px + qx) / 2 + 8, (py + qy) / 2 - 4, o.dik, { a: "start", halo: true, size: 12 }));
    }
    (o.sag || []).forEach((t, i) => s.add(f.text(332, 22 + 20 * i, t, { a: "end" })));
    return s;
  };
  // Rüzgârlı atış: yatay ivme ax (işaretli), dikey ilk hız vy0, yatay ilk hız vx0, yükseklik h.
  const ruzgarFig = (f, o) => {
    const s = f.svg(340, 236), yb = 206, g = 10, h = o.h || 0, vx = o.vx || 0, vy = o.vy || 0, ax = o.ax;
    const tf = (vy + Math.sqrt(vy * vy + 2 * g * h)) / g, P = [];
    for (let i = 0; i <= 30; i++) { const t = (tf * i) / 30; P.push([vx * t + 0.5 * ax * t * t, h + vy * t - 0.5 * g * t * t]); }
    const xs = P.map((p) => p[0]).concat([0]), ys = P.map((p) => p[1]);
    const xmin = Math.min(...xs), xmax = Math.max(...xs), ymax = Math.max(...ys, 1);
    const sc = Math.min(200 / Math.max(xmax - xmin, 1e-6), (o.balon ? 118 : 150) / ymax), ox = 170 - ((xmin + xmax) / 2) * sc;
    const M = ([x, y]) => [ox + x * sc, yb - y * sc];
    s.add(f.ground(16, 324, yb));
    const [lx, ly] = M([0, h]);
    const sol = xmax >= -xmin; // yörünge sağa gidiyorsa kule solda
    if (h > 0 && o.balon) s.add(f.circle(lx, ly - 44, 20, "obj"), f.line(lx - 16, ly - 32, lx - 6, ly - 22, "thin"), f.line(lx + 16, ly - 32, lx + 6, ly - 22, "thin"),
      f.rect(lx - 7, ly - 22, 14, 9, "obj"), f.line(lx, ly - 13, lx, ly - 8, "thin"), f.dashed(lx, ly + 9, lx, yb), f.dimV(lx - 46, ly, yb, "h = " + f.n(h) + " m", true));
    else if (h > 0) s.add(f.rect(sol ? lx - 34 : lx, ly + 9, 34, yb - ly - 9, "obj"), f.dimV(sol ? lx - 46 : lx + 46, ly + 9, yb, "h = " + f.n(h) + " m", sol));
    const [ex, ey] = M(P[P.length - 1]);
    s.add(f.polyline(P.map(M), "acc"), f.circle(lx, ly, 8, "obj"), f.dot(ex, ey));
    if (o.vSon) { const ux = vx + ax * tf, uy = vy - g * tf, n = Math.hypot(ux, uy); s.add(f.arrow(ex - (ux / n) * 44, ey + (uy / n) * 44, ex, ey, "ln"), f.text(ex - (ux / n) * 50 + (ux > 0 ? -6 : 6), ey + (uy / n) * 50, o.vSon, { a: ux > 0 ? "end" : "start", halo: true })); }
    if (o.vOk) s.add(f.arrow(lx + o.vOk[0] * 10, ly - o.vOk[1] * 10, lx + o.vOk[0] * 46, ly - o.vOk[1] * 46, "acc"), f.text(lx + o.vOk[0] * 54, ly - o.vOk[1] * 54 - 2, "v₀", { cls: "b" }));
    const wy = 24, d = ax > 0 ? 1 : -1, xa = d > 0 ? 24 : 64;
    for (let i = 0; i < 3; i++) s.add(f.arrow(xa, wy + i * 11, xa + d * 40, wy + i * 11, "thin"));
    s.add(f.text(72, wy + 11, FC(f, "rüzgâr", "wind", "Wind"), { a: "start", cls: "mut" }));
    (o.sag || []).forEach((t, i) => s.add(f.text(332, 22 + 20 * i, t, { a: "end" })));
    return s;
  };
  const SIN = X((w) => w("sin 37° = 0,6; sin 53° = 0,8", "sin 37° = 0.6; sin 53° = 0.8", "sin 37° = 0,6; sin 53° = 0,8"));
  const egikVars = { sn: { values: [0.6, 0.8] }, cs: "sqrt(1 - sn * sn)", th: "if(sn < 0.7, 37, 53)" };

  // ---------- Aile "atis-egik-duzleme-yatay" (11 | atis | zor) ----------
  QB.add({
    id: "fiz11-atis-egik-duzleme-yatay-atis-zor", subject: "fizik", topic: "atis", grade: 11, level: 3,
    aile: "atis-egik-duzleme-yatay",
    unit: "m", decimals: 1,
    scenarios: [
      { // k1 uçuş süresi
        vars: Object.assign({ v0: { values: [10, 15, 20, 30] } }, egikVars),
        where: [tieYok("2 * v0 * sn / (cs * 10)", 10)],
        answer: "2 * v0 * sn / (cs * 10)", unit: "s",
        distractors: ["v0 * sn / (cs * 10)", "2 * v0 * cs / (sn * 10)", "2 * v0 * sn / 10", "4 * v0 * sn / (cs * 10)"],
        figure: (v, f) => egikFig(f, v, { v: "v₀ = " + v.v0 + " m/s", sag: ["θ = " + v.th + "°"] }),
        text: X((w) => w("Eğim açısı θ = {th}° olan eğik bir yamacın tepesinden bir top {v0} m/s hızla yatay olarak atılıyor ve bir süre sonra yamaca çarpıyor. Topun havada kalma süresi kaç saniyedir? (g = 10 m/s²; " + SIN.tr + "; hava direnci yok)",
          "A ball is thrown horizontally at {v0} m/s from the top of a slope inclined at θ = {th}° and later hits the slope. How long, in seconds, is the ball in the air? (g = 10 m/s²; " + SIN.en + "; no air resistance)",
          "Von der Spitze eines Hangs mit dem Neigungswinkel θ = {th}° wird ein Ball mit {v0} m/s waagerecht geworfen und trifft später auf den Hang. Wie lange in Sekunden ist der Ball in der Luft? (g = 10 m/s²; " + SIN.de + "; kein Luftwiderstand)")),
        steps: X((w) => [
          w("Çarpma noktasında düşey yer değiştirme / yatay yer değiştirme = tan θ: (5t²)/({v0}·t) = tan {th}°.", "At the landing point vertical drop / horizontal distance = tan θ: (5t²)/({v0}·t) = tan {th}°.", "Im Auftreffpunkt gilt Fallhöhe / waagerechte Strecke = tan θ: (5t²)/({v0}·t) = tan {th}°."),
          w("t = 2·{v0}·tan {th}°/10 = {=2*v0*sn/(cs*10):1} s.", "t = 2·{v0}·tan {th}°/10 = {=2*v0*sn/(cs*10):1} s.", "t = 2·{v0}·tan {th}°/10 = {=2*v0*sn/(cs*10):1} s.")]),
      },
      { // k2 yamaç boyunca uzaklık
        vars: Object.assign({ v0: { values: [10, 15, 20] } }, egikVars),
        where: [tieYok("2 * v0 * v0 * sn / (10 * cs * cs)", 10)],
        answer: "2 * v0 * v0 * sn / (10 * cs * cs)",
        distractors: ["2 * v0 * v0 * sn / (10 * cs)", "v0 * v0 * sn / (10 * cs * cs)", "2 * v0 * v0 * sn * sn / (10 * cs * cs)", "2 * v0 * v0 * sn / (10 * cs * cs * cs)"],
        figure: (v, f) => egikFig(f, v, { v: "v₀ = " + v.v0 + " m/s", L: "L = ?", sag: ["θ = " + v.th + "°"] }),
        text: X((w) => w("Eğim açısı {th}° olan bir kayak atlama rampasının tepesinden bir kayakçı {v0} m/s hızla yatay doğrultuda havalanıyor ve rampanın eğik yüzeyine iniyor. Kayakçının, havalandığı noktadan eğik yüzey boyunca ölçülen iniş uzaklığı L kaç metredir? (g = 10 m/s²; " + SIN.tr + "; kayakçı noktasal, hava direnci yok)",
          "A skier leaves the top of a ski-jump slope inclined at {th}° horizontally at {v0} m/s and lands on the slope. What is the landing distance L, measured along the slope from the take-off point, in metres? (g = 10 m/s²; " + SIN.en + "; skier as a point, no air resistance)",
          "Ein Skispringer verlässt die Spitze eines Hangs mit {th}° Neigung waagerecht mit {v0} m/s und landet auf dem Hang. Wie groß ist die entlang des Hangs gemessene Landeweite L in Metern? (g = 10 m/s²; " + SIN.de + "; Springer punktförmig, kein Luftwiderstand)")),
        steps: X((w) => [
          w("Uçuş süresi t = 2·{v0}·tan θ/g = {=2*v0*sn/(cs*10):2} s; yatay yol x = {v0}·t = {=2*v0*v0*sn/(cs*10):1} m.", "Flight time t = 2·{v0}·tan θ/g = {=2*v0*sn/(cs*10):2} s; horizontal distance x = {v0}·t = {=2*v0*v0*sn/(cs*10):1} m.", "Flugzeit t = 2·{v0}·tan θ/g = {=2*v0*sn/(cs*10):2} s; waagerechte Strecke x = {v0}·t = {=2*v0*v0*sn/(cs*10):1} m."),
          w("L = x / cos θ = {=2*v0*v0*sn/(10*cs*cs):1} m.", "L = x / cos θ = {=2*v0*v0*sn/(10*cs*cs):1} m.", "L = x / cos θ = {=2*v0*v0*sn/(10*cs*cs):1} m.")]),
      },
      { // k3 hedef uzaklıktan atış hızı
        vars: Object.assign({ L: { values: [15, 30, 45, 60, 75] } }, egikVars),
        where: [tieYok("sqrt(10 * L * cs * cs / (2 * sn))", 10)],
        answer: "sqrt(10 * L * cs * cs / (2 * sn))", unit: "m/s",
        distractors: ["sqrt(10 * L * cs / (2 * sn))", "sqrt(10 * L * sn / (2 * cs * cs))", "sqrt(10 * L * cs * cs / sn)", "sqrt(2 * 10 * L * sn)"],
        figure: (v, f) => egikFig(f, v, { v: "v₀ = ?", L: "L = " + v.L + " m", sag: ["θ = " + v.th + "°"] }),
        text: X((w) => w("Eğim açısı {th}° olan bir tepenin zirvesinden yatay atılan bir taşın, eğik yüzey boyunca atış noktasından {L} m uzaklıktaki bir işarete düşmesi isteniyor. Taş kaç m/s hızla atılmalıdır? (g = 10 m/s²; " + SIN.tr + "; hava direnci yok)",
          "A stone thrown horizontally from the summit of a hill inclined at {th}° is to land on a marker {L} m from the launch point, measured along the slope. At what speed, in m/s, must it be thrown? (g = 10 m/s²; " + SIN.en + "; no air resistance)",
          "Ein vom Gipfel eines Hügels mit {th}° Neigung waagerecht geworfener Stein soll eine Markierung treffen, die entlang des Hangs {L} m vom Abwurfpunkt entfernt ist. Mit welcher Geschwindigkeit in m/s muss er geworfen werden? (g = 10 m/s²; " + SIN.de + "; kein Luftwiderstand)")),
        steps: X((w) => [
          w("Yatay: x = L·cos θ = {=L*cs:1} m = v₀·t; düşey: y = L·sin θ = {=L*sn:1} m = 5t² → t = {=sqrt(L*sn/5):2} s.", "Horizontal: x = L·cos θ = {=L*cs:1} m = v₀·t; vertical: y = L·sin θ = {=L*sn:1} m = 5t² → t = {=sqrt(L*sn/5):2} s.", "Waagerecht: x = L·cos θ = {=L*cs:1} m = v₀·t; senkrecht: y = L·sin θ = {=L*sn:1} m = 5t² → t = {=sqrt(L*sn/5):2} s."),
          w("v₀ = x/t = {=sqrt(10*L*cs*cs/(2*sn)):1} m/s.", "v₀ = x/t = {=sqrt(10*L*cs*cs/(2*sn)):1} m/s.", "v₀ = x/t = {=sqrt(10*L*cs*cs/(2*sn)):1} m/s.")]),
      },
      { // k4 çarpma hızı
        vars: Object.assign({ v0: { values: [6, 9, 12, 15] } }, egikVars),
        where: [tieYok("v0 * sqrt(1 + 4 * sn * sn / (cs * cs))", 10)],
        answer: "v0 * sqrt(1 + 4 * sn * sn / (cs * cs))", unit: "m/s",
        distractors: ["v0 * sqrt(1 + sn * sn / (cs * cs))", "2 * v0 * sn / cs", "v0 / cs", "v0 * (1 + 2 * sn / cs)"],
        figure: (v, f) => egikFig(f, v, { v: "v₀ = " + v.v0 + " m/s", sag: ["θ = " + v.th + "°", FC(f, "çarpma hızı = ?", "impact speed = ?", "Aufprallgeschw. = ?")] }),
        text: X((w) => w("Eğim açısı {th}° olan bir yamacın tepesindeki bir çocuk, elindeki topu {v0} m/s hızla yatay olarak fırlatıyor; top yamaca çarpıyor. Topun yamaca çarptığı andaki hızının büyüklüğü kaç m/s'dir? (g = 10 m/s²; " + SIN.tr + "; hava direnci yok)",
          "A child at the top of a slope inclined at {th}° throws a ball horizontally at {v0} m/s; the ball hits the slope. What is the ball's speed, in m/s, at the moment it hits the slope? (g = 10 m/s²; " + SIN.en + "; no air resistance)",
          "Ein Kind auf der Spitze eines Hangs mit {th}° Neigung wirft einen Ball waagerecht mit {v0} m/s; der Ball trifft auf den Hang. Wie groß ist seine Geschwindigkeit in m/s beim Auftreffen? (g = 10 m/s²; " + SIN.de + "; kein Luftwiderstand)")),
        steps: X((w) => [
          w("Uçuş süresi t = 2·{v0}·tan θ/g → düşey hız v_y = g·t = 2·{v0}·tan θ = {=2*v0*sn/cs:1} m/s.", "Flight time t = 2·{v0}·tan θ/g → vertical velocity v_y = g·t = 2·{v0}·tan θ = {=2*v0*sn/cs:1} m/s.", "Flugzeit t = 2·{v0}·tan θ/g → senkrechte Geschwindigkeit v_y = g·t = 2·{v0}·tan θ = {=2*v0*sn/cs:1} m/s."),
          w("v = √({v0}² + v_y²) = {=v0*sqrt(1+4*sn*sn/(cs*cs)):1} m/s.", "v = √({v0}² + v_y²) = {=v0*sqrt(1+4*sn*sn/(cs*cs)):1} m/s.", "v = √({v0}² + v_y²) = {=v0*sqrt(1+4*sn*sn/(cs*cs)):1} m/s.")]),
      },
      { // k5 yamaca en büyük dik uzaklık
        vars: Object.assign({ v0: { values: [10, 15, 20, 25] } }, egikVars),
        where: [tieYok("v0 * v0 * sn * sn / (2 * 10 * cs)", 10)],
        answer: "v0 * v0 * sn * sn / (2 * 10 * cs)",
        distractors: ["v0 * v0 * sn * sn / (2 * 10)", "v0 * v0 * sn / (2 * 10 * cs)", "v0 * v0 * sn * sn / (10 * cs)", "v0 * v0 / (2 * 10)"],
        figure: (v, f) => egikFig(f, v, { v: "v₀ = " + v.v0 + " m/s", dik: "d_{max} = ?", sag: ["θ = " + v.th + "°"] }),
        text: X((w) => w("Eğim açısı {th}° olan bir yamacın tepesinden {v0} m/s hızla yatay atılan bir top, yamaca çarpana kadar yamaçtan uzaklaşıp yeniden yaklaşıyor. Uçuş boyunca topun yamaç yüzeyine olan dik uzaklığı en fazla kaç metre olur? (g = 10 m/s²; " + SIN.tr + "; hava direnci yok)",
          "A ball thrown horizontally at {v0} m/s from the top of a slope inclined at {th}° first moves away from the slope and then back towards it until it lands. What is the greatest perpendicular distance, in metres, between the ball and the slope surface during the flight? (g = 10 m/s²; " + SIN.en + "; no air resistance)",
          "Ein vom Gipfel eines Hangs mit {th}° Neigung mit {v0} m/s waagerecht geworfener Ball entfernt sich zuerst vom Hang und nähert sich ihm dann wieder bis zum Aufprall. Wie groß ist der größte senkrechte Abstand zwischen Ball und Hangoberfläche in Metern? (g = 10 m/s²; " + SIN.de + "; kein Luftwiderstand)")),
        steps: X((w) => [
          w("Eksenleri yamaca paralel ve dik alalım: dik doğrultuda ilk hız {v0}·sin θ = {=v0*sn:1} m/s, dik ivme g·cos θ = {=10*cs:1} m/s² (yamaca doğru).", "Take axes along and perpendicular to the slope: the perpendicular initial velocity is {v0}·sin θ = {=v0*sn:1} m/s and the perpendicular acceleration is g·cos θ = {=10*cs:1} m/s² (towards the slope).", "Achsen parallel und senkrecht zum Hang: senkrechte Anfangsgeschwindigkeit {v0}·sin θ = {=v0*sn:1} m/s, senkrechte Beschleunigung g·cos θ = {=10*cs:1} m/s² (zum Hang hin)."),
          w("Dik hız sıfır olduğunda: d = ({v0}·sin θ)²/(2·g·cos θ) = {=v0*v0*sn*sn/(2*10*cs):1} m.", "When the perpendicular velocity is zero: d = ({v0}·sin θ)²/(2·g·cos θ) = {=v0*v0*sn*sn/(2*10*cs):1} m.", "Wenn die senkrechte Geschwindigkeit null ist: d = ({v0}·sin θ)²/(2·g·cos θ) = {=v0*v0*sn*sn/(2*10*cs):1} m.")]),
      },
    ],
  });

  // ---------- Aile "atis-ruzgar-ivmeli" (11 | atis | zor) ----------
  QB.add({
    id: "fiz11-atis-ruzgar-ivmeli-zor", subject: "fizik", topic: "atis", grade: 11, level: 3,
    aile: "atis-ruzgar-ivmeli",
    unit: "m", decimals: 1,
    scenarios: [
      { // k1 serbest bırakılan cisim rüzgârla kayar
        vars: { h: { values: [20, 45, 80] }, m: { values: [0.5, 1, 2] }, F: { values: [1, 2, 3, 4] } },
        where: [tieYok("F * h / (m * 10)", 10)],
        answer: "F * h / (m * 10)",
        distractors: ["F * h / (2 * m * 10)", "F * sqrt(2 * h / 10) / m", "F * h / 10", "2 * F * h / (m * 10)"],
        figure: (v, f) => ruzgarFig(f, { h: v.h, ax: v.F / v.m, sag: ["m = " + f.n(v.m) + " kg", "F = " + v.F + " N"] }),
        text: X((w) => w("Rüzgârlı bir günde, yerden {h} m yükseklikteki bir balkondan {m} kg kütleli bir top serbest bırakılıyor. Rüzgâr topa yatay doğrultuda sabit {F} N büyüklüğünde kuvvet uyguluyor. Top, bırakıldığı noktanın tam altındaki noktadan kaç m uzağa düşer? (g = 10 m/s²; rüzgâr kuvveti dışında hava direnci yok)",
          "On a windy day a ball of mass {m} kg is released from a balcony {h} m above the ground. The wind exerts a constant horizontal force of {F} N on the ball. How far, in m, from the point directly below the release point does the ball land? (g = 10 m/s²; no air resistance other than the wind force)",
          "An einem windigen Tag wird von einem Balkon {h} m über dem Boden ein Ball der Masse {m} kg losgelassen. Der Wind übt eine konstante waagerechte Kraft von {F} N auf ihn aus. Wie weit in m vom Punkt senkrecht unter der Abwurfstelle landet der Ball? (g = 10 m/s²; außer der Windkraft kein Luftwiderstand)")),
        steps: X((w) => [
          w("Düşey hareket rüzgârdan etkilenmez: t² = 2·{h}/10 = {=2*h/10} s². Yatay ivme a = {F}/{m} = {=F/m} m/s².", "The vertical motion is unaffected by the wind: t² = 2·{h}/10 = {=2*h/10} s². Horizontal acceleration a = {F}/{m} = {=F/m} m/s².", "Die senkrechte Bewegung bleibt unbeeinflusst: t² = 2·{h}/10 = {=2*h/10} s². Waagerechte Beschleunigung a = {F}/{m} = {=F/m} m/s²."),
          w("x = ½·a·t² = ½·{=F/m}·{=2*h/10} = {=F*h/(m*10):1} m.", "x = ½·a·t² = ½·{=F/m}·{=2*h/10} = {=F*h/(m*10):1} m.", "x = ½·a·t² = ½·{=F/m}·{=2*h/10} = {=F*h/(m*10):1} m.")]),
      },
      { // k2 rüzgâra karşı yatay atış
        vars: { h: { values: [20, 45, 80] }, v0: { values: [10, 15, 20] }, a: { values: [1, 2, 3, 4] } },
        where: ["v0 > a * sqrt(2 * h / 10) / 2 + 1", tieYok("v0 * sqrt(2 * h / 10) - a * h / 10", 10)],
        answer: "v0 * sqrt(2 * h / 10) - a * h / 10",
        distractors: ["v0 * sqrt(2 * h / 10)", "v0 * sqrt(2 * h / 10) + a * h / 10", "v0 * sqrt(2 * h / 10) - 2 * a * h / 10", "v0 * sqrt(2 * h / 10) - a * sqrt(2 * h / 10)"],
        figure: (v, f) => ruzgarFig(f, { h: v.h, vx: v.v0, ax: -v.a, vOk: [1, 0], sag: ["v₀ = " + v.v0 + " m/s", "a = " + v.a + " m/s²"] }),
        text: X((w) => w("Yerden {h} m yükseklikteki bir kulenin tepesinden bir top, {v0} m/s hızla yatay olarak atılıyor. Ters yönden esen rüzgâr topa, atış yönünün tersine {a} m/s² büyüklüğünde sabit yatay ivme kazandırıyor. Top, kulenin dibinden kaç m uzağa düşer? (g = 10 m/s²)",
          "A ball is thrown horizontally at {v0} m/s from the top of a tower {h} m above the ground. A headwind gives the ball a constant horizontal acceleration of {a} m/s² opposite to the direction of the throw. How far, in m, from the base of the tower does the ball land? (g = 10 m/s²)",
          "Von der Spitze eines {h} m hohen Turms wird ein Ball waagerecht mit {v0} m/s geworfen. Gegenwind erteilt ihm eine konstante waagerechte Beschleunigung von {a} m/s² entgegen der Wurfrichtung. Wie weit in m vom Fuß des Turms landet der Ball? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Düşey: {h} = 5t² → t = {=sqrt(2*h/10)} s.", "Vertical: {h} = 5t² → t = {=sqrt(2*h/10)} s.", "Senkrecht: {h} = 5t² → t = {=sqrt(2*h/10)} s."),
          w("Yatay: x = {v0}·t − ½·{a}·t² = {=v0*sqrt(2*h/10)} − {=a*h/10} = {=v0*sqrt(2*h/10)-a*h/10:1} m.", "Horizontal: x = {v0}·t − ½·{a}·t² = {=v0*sqrt(2*h/10)} − {=a*h/10} = {=v0*sqrt(2*h/10)-a*h/10:1} m.", "Waagerecht: x = {v0}·t − ½·{a}·t² = {=v0*sqrt(2*h/10)} − {=a*h/10} = {=v0*sqrt(2*h/10)-a*h/10:1} m.")]),
      },
      { // k3 yerden düşey atış, rüzgârla kayma
        vars: { v0: { values: [10, 15, 20, 30] }, a: { values: [1, 2, 3] } },
        where: [tieYok("2 * a * v0 * v0 / 100", 10)],
        answer: "2 * a * v0 * v0 / 100",
        distractors: ["a * v0 * v0 / 100", "4 * a * v0 * v0 / 100", "a * v0 * v0 / 200", "2 * a * v0 / 10"],
        figure: (v, f) => ruzgarFig(f, { vy: v.v0, ax: v.a, vOk: [0, 1], sag: ["v₀ = " + v.v0 + " m/s", "a = " + v.a + " m/s²"] }),
        text: X((w) => w("Yerdeki bir öğrenci, rüzgârlı bir havada topu {v0} m/s hızla düşey yukarı fırlatıyor. Rüzgâr topa yatay doğrultuda {a} m/s² büyüklüğünde sabit ivme kazandırıyor. Top, fırlatıldığı noktadan kaç m uzağa düşer? (g = 10 m/s²)",
          "On a windy day a student on the ground throws a ball straight up at {v0} m/s. The wind gives the ball a constant horizontal acceleration of {a} m/s². How far, in m, from the launch point does the ball land? (g = 10 m/s²)",
          "An einem windigen Tag wirft eine Schülerin auf dem Boden einen Ball mit {v0} m/s senkrecht nach oben. Der Wind erteilt ihm eine konstante waagerechte Beschleunigung von {a} m/s². Wie weit in m vom Abwurfpunkt landet der Ball? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Düşey hareket rüzgârdan bağımsız: uçuş süresi t = 2·{v0}/10 = {=2*v0/10} s.", "The vertical motion is independent of the wind: flight time t = 2·{v0}/10 = {=2*v0/10} s.", "Die senkrechte Bewegung ist windunabhängig: Flugzeit t = 2·{v0}/10 = {=2*v0/10} s."),
          w("Yatay ilk hız sıfır: x = ½·{a}·t² = {=2*a*v0*v0/100:1} m.", "Zero initial horizontal velocity: x = ½·{a}·t² = {=2*a*v0*v0/100:1} m.", "Waagerechte Anfangsgeschwindigkeit null: x = ½·{a}·t² = {=2*a*v0*v0/100:1} m.")]),
      },
      { // k4 atış noktasının altına geri düşme
        vars: { h: { values: [20, 45, 80] }, a: { values: [2, 3, 4, 5, 6] } },
        where: [tieYok("a * sqrt(2 * h / 10) / 2", 10)],
        answer: "a * sqrt(2 * h / 10) / 2", unit: "m/s",
        distractors: ["a * sqrt(2 * h / 10)", "a * sqrt(2 * h / 10) / 4", "sqrt(2 * 10 * h) / 2", "a * h / 10"],
        figure: (v, f) => ruzgarFig(f, { h: v.h, vx: v.a * Math.sqrt(v.h / 5) / 2, ax: -v.a, vOk: [1, 0], sag: ["h = " + v.h + " m", "a = " + v.a + " m/s²"] }),
        text: X((w) => w("Yerden {h} m yüksekteki bir pencereden, rüzgâra doğru yatay olarak bir kâğıt top fırlatılıyor. Rüzgâr topa, atış yönünün tersine {a} m/s² büyüklüğünde sabit yatay ivme kazandırıyor. Topun yere, atıldığı noktanın tam altına düşmesi için atış hızı kaç m/s olmalıdır? (g = 10 m/s²)",
          "From a window {h} m above the ground, a paper ball is thrown horizontally into the wind. The wind gives it a constant horizontal acceleration of {a} m/s² opposite to the throw. What must the launch speed be, in m/s, for the ball to land exactly below the launch point? (g = 10 m/s²)",
          "Aus einem Fenster {h} m über dem Boden wird eine Papierkugel waagerecht gegen den Wind geworfen. Der Wind erteilt ihr eine konstante waagerechte Beschleunigung von {a} m/s² entgegen der Wurfrichtung. Wie groß muss die Abwurfgeschwindigkeit in m/s sein, damit sie genau unter der Abwurfstelle landet? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Düşme süresi: t = √(2·{h}/10) = {=sqrt(2*h/10)} s.", "Fall time: t = √(2·{h}/10) = {=sqrt(2*h/10)} s.", "Fallzeit: t = √(2·{h}/10) = {=sqrt(2*h/10)} s."),
          w("Yatay yer değiştirme sıfır: v₀·t − ½·{a}·t² = 0 → v₀ = {a}·t/2 = {=a*sqrt(2*h/10)/2:1} m/s.", "Zero horizontal displacement: v₀·t − ½·{a}·t² = 0 → v₀ = {a}·t/2 = {=a*sqrt(2*h/10)/2:1} m/s.", "Waagerechte Verschiebung null: v₀·t − ½·{a}·t² = 0 → v₀ = {a}·t/2 = {=a*sqrt(2*h/10)/2:1} m/s.")]),
      },
      { // k5 rüzgârlı düşüşte yere çarpma hızı
        vars: { h: { values: [20, 45, 80] }, m: { values: [0.5, 1, 2] }, F: { values: [2, 3, 4, 6] } },
        where: [tieYok("sqrt(2 * h / 10) * sqrt(F * F / (m * m) + 100)", 10)],
        answer: "sqrt(2 * h / 10) * sqrt(F * F / (m * m) + 100)", unit: "m/s",
        distractors: ["sqrt(2 * 10 * h)", "sqrt(2 * 10 * h) + F * sqrt(2 * h / 10) / m", "F * sqrt(2 * h / 10) / m", "sqrt(2 * 10 * h + F * F / (m * m))"],
        figure: (v, f) => ruzgarFig(f, { h: v.h, ax: v.F / v.m, balon: true, vSon: "v = ?", sag: ["m = " + f.n(v.m) + " kg", "F = " + v.F + " N"] }),
        text: X((w) => w("{h} m yükseklikte duran bir sıcak hava balonundan {m} kg kütleli bir kum torbası serbest bırakılıyor. Rüzgâr torbaya yatay doğrultuda sabit {F} N büyüklüğünde kuvvet uyguluyor. Torba yere kaç m/s hızla çarpar? (g = 10 m/s²; rüzgâr kuvveti dışında hava direnci yok)",
          "A sandbag of mass {m} kg is released from a hot-air balloon hovering {h} m above the ground. The wind exerts a constant horizontal force of {F} N on the bag. At what speed, in m/s, does the bag hit the ground? (g = 10 m/s²; no air resistance other than the wind force)",
          "Aus einem in {h} m Höhe schwebenden Heißluftballon wird ein Sandsack der Masse {m} kg losgelassen. Der Wind übt eine konstante waagerechte Kraft von {F} N auf ihn aus. Mit welcher Geschwindigkeit in m/s trifft der Sack auf den Boden? (g = 10 m/s²; außer der Windkraft kein Luftwiderstand)")),
        steps: X((w) => [
          w("t = √(2·{h}/10) = {=sqrt(2*h/10)} s; düşey hız v_y = 10·t = {=10*sqrt(2*h/10)} m/s; yatay ivme a = {F}/{m} = {=F/m} m/s² → v_x = a·t = {=F/m*sqrt(2*h/10):1} m/s.", "t = √(2·{h}/10) = {=sqrt(2*h/10)} s; vertical speed v_y = 10·t = {=10*sqrt(2*h/10)} m/s; horizontal acceleration a = {F}/{m} = {=F/m} m/s² → v_x = a·t = {=F/m*sqrt(2*h/10):1} m/s.", "t = √(2·{h}/10) = {=sqrt(2*h/10)} s; senkrecht v_y = 10·t = {=10*sqrt(2*h/10)} m/s; waagerechte Beschleunigung a = {F}/{m} = {=F/m} m/s² → v_x = a·t = {=F/m*sqrt(2*h/10):1} m/s."),
          w("v = √(v_x² + v_y²) = {=sqrt(2*h/10)*sqrt(F*F/(m*m)+100):1} m/s.", "v = √(v_x² + v_y²) = {=sqrt(2*h/10)*sqrt(F*F/(m*m)+100):1} m/s.", "v = √(v_x² + v_y²) = {=sqrt(2*h/10)*sqrt(F*F/(m*m)+100):1} m/s.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
