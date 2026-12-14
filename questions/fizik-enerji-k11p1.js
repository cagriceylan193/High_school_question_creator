// FİZİK · Mekanik enerji korunumu (11. sınıf, orta/zor) — k11p1 (#106): atışta yere/suya çarpma sürati
// (atış açısından bağımsız) ve yarım küre (kubbe) üzerinden kayan cismin yüzeyden ayrılması.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-k11p1.js) yeniden hesaplar. g = 10 m/s².
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const tieYok = (e, k) => "abs(abs(" + k + " * (" + e + ") - floor(" + k + " * (" + e + "))) - 0.5) > 0.000001";
  const r1 = (x) => Math.round(x * 10) / 10;

  // Eğik atış sahnesi: tür "bina" (çatıdan), "kayalik" (suya), "yer" (yerden, duvar üstünden), "kopru" (köprüden suya)
  const atisFig = (f, o) => {
    const s = f.svg(350, 230), yb = 200;
    let x0, y0, xL;
    if (o.tur === "yer") {
      x0 = 40; y0 = yb; xL = 316;
      s.add(f.ground(16, 340, yb), f.rect(196, yb - 70, 14, 70, "obj"), f.dimV(224, yb - 70, yb, o.h, false, true),
        f.path(`M ${x0} ${y0} Q 190 ${yb - 230} ${xL} ${yb}`, "dash"));
    } else if (o.tur === "kopru") {
      x0 = 120; y0 = yb - 112; xL = 286;
      s.add(f.su(16, 340, yb), f.rect(20, y0, 110, 10, "obj"), f.rect(30, y0 + 10, 14, yb - y0 - 10, "obj"),
        f.dimV(160, y0, yb, o.h, false, true), f.path(`M ${x0} ${y0} Q 200 ${y0 - 60} ${xL} ${yb}`, "dash"));
    } else {
      x0 = 130; y0 = yb - 118; xL = 326;
      if (o.tur === "kayalik") s.add(f.su(136, 340, yb), f.poly([[56, yb + 6], [56, y0], [130, y0], [136, yb + 6]], "obj"));
      else s.add(f.ground(46, 340, yb), f.rect(56, y0, 74, yb - y0, "obj"), f.rect(70, y0 + 20, 16, 20, "ghost"), f.rect(98, y0 + 20, 16, 20, "ghost"));
      s.add(f.dimV(44, y0, yb, o.h, true, true), f.path(`M ${x0} ${y0} Q 226 ${y0 - 90} ${xL} ${yb}`, "dash"));
    }
    s.add(f.circle(x0, y0 - 6, 6, "obj"), f.arrow(x0 + 4, y0 - 10, x0 + 44, y0 - 46, "acc"), f.text(x0 + 48, y0 - 54, o.v0, { a: "start", cls: "b", halo: true }));
    if (o.v) s.add(o.tur === "yer" ? f.text(340, 24, o.v, { a: "end", cls: "b", halo: true }) : f.text(xL - 34, yb - 18, o.v, { a: "end", cls: "b", halo: true }));
    if (o.ust) s.add(f.text(8, 18, o.ust, { a: "start", cls: "mut", halo: true }));
    return s;
  };

  // Yarım küre (kubbe) üzerinden kayan cisim: tepeden v₀ ile başlar, P noktasında yüzeyden ayrılır
  const kubbeFig = (f, o) => {
    const s = f.svg(340, 230), yb = 196, cx = 160, R = 112, th = (44 * Math.PI) / 180;
    const px = cx + R * Math.sin(th), py = yb - R * Math.cos(th);
    s.add(f.ground(16, 330, yb), f.path(`M ${cx - R} ${yb} A ${R} ${R} 0 0 1 ${cx + R} ${yb} Z`, o.buz ? "liq" : "liq2"));
    s.add(f.circle(cx, yb - R - 7, 7, "obj"));
    if (o.v0) s.add(f.arrow(cx + 10, yb - R - 18, cx + 50, yb - R - 18, "acc"), f.text(cx + 56, yb - R - 18, o.v0, { a: "start", cls: "b", halo: true }));
    s.add(f.dashed(cx, yb, px, py), f.dashed(cx, yb, cx, yb - R), f.circle(px, py, 3, "dot"), f.text(px + 10, py - 10, "P", { a: "start", cls: "b", halo: true }),
      f.path(`M ${px} ${py} Q ${r1(px + 50)} ${r1(py + 6)} ${r1(px + 74)} ${yb}`, "dash"),
      f.path(`M ${cx} ${yb - 36} A 36 36 0 0 1 ${r1(cx + 36 * Math.sin(th))} ${r1(yb - 36 * Math.cos(th))}`, "thin"), f.text(cx + 12, yb - 48, "θ", { cls: "mut" }));
    s.add(f.line(cx - R, yb + 14, cx, yb + 14, "thin"), f.line(cx - R, yb + 9, cx - R, yb + 19, "thin"), f.line(cx, yb + 9, cx, yb + 19, "thin"),
      f.text(cx - R / 2, yb + 26, o.R, { cls: "mut" }));
    if (o.sag) o.sag.forEach((t, i) => s.add(f.text(332, 20 + 18 * i, t, { a: "end", cls: i ? "mut" : "b", halo: true })));
    return s;
  };

  // ---------- Aile "k11p1-atis-carpma" (11 | enerji | orta) ----------
  QB.add({
    id: "fiz11-enerji-atis-carpma-surati-orta", subject: "fizik", topic: "enerji", grade: 11, level: 2,
    aile: "k11p1-atis-carpma",
    unit: "m/s", decimals: 1,
    scenarios: [
      { // k1 çatıdan bilinmeyen açıyla atılan top: yere çarpma sürati
        vars: { v0: { values: [10, 15, 20] }, h: { values: [15, 20, 25, 40] } },
        where: [tieYok("sqrt(v0 * v0 + 2 * 10 * h)", 10)],
        answer: "sqrt(v0 * v0 + 2 * 10 * h)",
        distractors: ["v0 + sqrt(2 * 10 * h)", "sqrt(2 * 10 * h)", "sqrt(v0 * v0 + 10 * h)", "sqrt(2 * 10 * h + v0 * v0 / 2)"],
        figure: (v, f) => atisFig(f, { tur: "bina", h: v.h + " m", v0: "v₀ = " + v.v0 + " m/s", v: "v = ?", ust: FC(f, "atış açısı bilinmiyor", "launch angle unknown", "Abwurfwinkel unbekannt") }),
        text: X((w) => w("Yerden {h} m yükseklikteki bir binanın çatısından bir top, yatayla bilinmeyen bir açı yapacak biçimde yukarı doğru {v0} m/s süratle atılıyor. Hava direnci önemsiz olduğuna göre top yere kaç m/s süratle çarpar? (g = 10 m/s²)",
          "A ball is thrown upwards at an unknown angle to the horizontal with a speed of {v0} m/s from the roof of a building {h} m above the ground. With air resistance negligible, at what speed, in m/s, does it hit the ground? (g = 10 m/s²)",
          "Ein Ball wird vom Dach eines {h} m hohen Gebäudes unter unbekanntem Winkel zur Waagerechten mit {v0} m/s schräg nach oben geworfen. Mit welcher Geschwindigkeit in m/s trifft er auf den Boden, wenn der Luftwiderstand vernachlässigbar ist? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Yalnız yer çekimi iş yapar; mekanik enerji korunur ve sonuç atış açısına bağlı değildir: ½mv₀² + mgh = ½mv².", "Only gravity does work, so mechanical energy is conserved and the result does not depend on the angle: ½mv₀² + mgh = ½mv².", "Nur die Schwerkraft verrichtet Arbeit; die mechanische Energie bleibt erhalten, und das Ergebnis hängt nicht vom Winkel ab: ½mv₀² + mgh = ½mv²."),
          w("v² = {=v0*v0} + 2·10·{h} = {=v0*v0+20*h} → v = {=sqrt(v0*v0+20*h):1} m/s.", "v² = {=v0*v0} + 2·10·{h} = {=v0*v0+20*h} → v = {=sqrt(v0*v0+20*h):1} m/s.", "v² = {=v0*v0} + 2·10·{h} = {=v0*v0+20*h} → v = {=sqrt(v0*v0+20*h):1} m/s.")]),
      },
      { // k2 kayalıktan denize atılan taş: kayalığın yüksekliği (ters soru)
        vars: { v0: { values: [5, 10, 15] }, v: { values: [20, 25, 30] } },
        where: ["v > v0 + 5", tieYok("(v * v - v0 * v0) / (2 * 10)", 10)],
        answer: "(v * v - v0 * v0) / (2 * 10)", unit: "m",
        distractors: ["v * v / (2 * 10)", "(v - v0) * (v - v0) / (2 * 10)", "(v * v + v0 * v0) / (2 * 10)", "(v * v - v0 * v0) / 10"],
        figure: (v, f) => atisFig(f, { tur: "kayalik", h: "h = ?", v0: "v₀ = " + v.v0 + " m/s", v: "v = " + v.v + " m/s" }),
        text: X((w) => w("Deniz kıyısındaki bir kayalığın tepesinden bir taş, eğik olarak yukarı doğru {v0} m/s süratle atılıyor ve deniz yüzeyine {v} m/s süratle çarpıyor. Hava direnci önemsiz olduğuna göre kayalığın tepesi deniz yüzeyinden kaç m yüksektedir? (g = 10 m/s²)",
          "A stone is thrown obliquely upwards at {v0} m/s from the top of a seaside cliff and hits the sea surface at {v} m/s. With air resistance negligible, how many metres above the sea surface is the top of the cliff? (g = 10 m/s²)",
          "Ein Stein wird von der Spitze einer Klippe am Meer mit {v0} m/s schräg nach oben geworfen und trifft mit {v} m/s auf die Meeresoberfläche. Wie viele Meter liegt die Klippenspitze über dem Meer, wenn der Luftwiderstand vernachlässigbar ist? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Enerji korunumu (açıdan bağımsız): ½mv₀² + mgh = ½mv² → g·h = (v² − v₀²)/2.", "Energy conservation (independent of the angle): ½mv₀² + mgh = ½mv² → g·h = (v² − v₀²)/2.", "Energieerhaltung (winkelunabhängig): ½mv₀² + mgh = ½mv² → g·h = (v² − v₀²)/2."),
          w("h = ({=v*v} − {=v0*v0})/(2·10) = {=(v*v-v0*v0)/20:1} m.", "h = ({=v*v} − {=v0*v0})/(2·10) = {=(v*v-v0*v0)/20:1} m.", "h = ({=v*v} − {=v0*v0})/(2·10) = {=(v*v-v0*v0)/20:1} m.")]),
      },
      { // k3 yerden atılan top, duvarın üstünden geçerken sürat
        vars: { v0: { values: [15, 20, 25] }, h: { values: [5, 8, 10] } },
        where: ["v0 * v0 > 20 * h + 25", tieYok("sqrt(v0 * v0 - 2 * 10 * h)", 10)],
        answer: "sqrt(v0 * v0 - 2 * 10 * h)",
        distractors: ["v0 - sqrt(2 * 10 * h)", "sqrt(v0 * v0 + 2 * 10 * h)", "sqrt(v0 * v0 - 10 * h)", "v0 * v0 / (2 * 10 * h)"],
        figure: (v, f) => atisFig(f, { tur: "yer", h: v.h + " m", v0: "v₀ = " + v.v0 + " m/s", v: FC(f, "duvar üstünde v = ?", "over the wall v = ?", "über der Mauer v = ?") }),
        text: X((w) => w("Bir futbolcu yerdeki topa vurarak topu eğik olarak {v0} m/s süratle yolluyor; top, yüksekliği {h} m olan bir duvarın tam üst kenarını sıyırarak geçiyor. Hava direnci önemsiz olduğuna göre top duvarın üst kenarından geçerken sürati kaç m/s'dir? (g = 10 m/s²)",
          "A footballer kicks a ball off the ground obliquely at {v0} m/s; the ball just grazes the top edge of a wall {h} m high. With air resistance negligible, what is the ball's speed, in m/s, as it passes the top of the wall? (g = 10 m/s²)",
          "Ein Fußballer schießt den Ball vom Boden schräg mit {v0} m/s; der Ball streift gerade die Oberkante einer {h} m hohen Mauer. Wie groß ist seine Geschwindigkeit in m/s über der Mauerkante, wenn der Luftwiderstand vernachlässigbar ist? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Duvar yüksekliğine çıkarken kinetik enerjinin mgh kadarı potansiyel enerjiye dönüşür: ½mv₀² = ½mv² + mgh.", "Rising to the wall's height, an amount mgh of kinetic energy becomes potential energy: ½mv₀² = ½mv² + mgh.", "Beim Steigen auf Mauerhöhe wird kinetische Energie im Betrag mgh zu Lageenergie: ½mv₀² = ½mv² + mgh."),
          w("v² = {=v0*v0} − 2·10·{h} = {=v0*v0-20*h} → v = {=sqrt(v0*v0-20*h):1} m/s (atış açısı gerekmez).", "v² = {=v0*v0} − 2·10·{h} = {=v0*v0-20*h} → v = {=sqrt(v0*v0-20*h):1} m/s (the angle is not needed).", "v² = {=v0*v0} − 2·10·{h} = {=v0*v0-20*h} → v = {=sqrt(v0*v0-20*h):1} m/s (der Winkel wird nicht gebraucht).")]),
      },
      { // k4 gözetleme kulesinden atılan top: yere çarparken kinetik enerji
        vars: { m: { values: [0.2, 0.4, 0.5] }, v0: { values: [10, 20] }, h: { values: [20, 30, 45] } },
        where: [tieYok("m * v0 * v0 / 2 + m * 10 * h", 10)],
        answer: "m * v0 * v0 / 2 + m * 10 * h", unit: "J",
        distractors: ["m * 10 * h", "m * v0 * v0 / 2", "m * v0 * v0 + m * 10 * h", "m * 10 * h - m * v0 * v0 / 2"],
        figure: (v, f) => atisFig(f, { tur: "bina", h: v.h + " m", v0: "v₀ = " + v.v0 + " m/s", v: "E_k = ?", ust: "m = " + f.n(v.m) + " kg" }),
        text: X((w) => w("Kütlesi {m} kg olan bir top, yerden {h} m yükseklikteki bir gözetleme kulesinin tepesinden eğik olarak {v0} m/s süratle atılıyor. Hava direnci önemsiz olduğuna göre top yere çarptığı anda kinetik enerjisi kaç J'dür? (g = 10 m/s²)",
          "A ball of mass {m} kg is thrown obliquely at {v0} m/s from the top of an observation tower {h} m above the ground. With air resistance negligible, what is its kinetic energy, in J, at the moment it hits the ground? (g = 10 m/s²)",
          "Ein Ball der Masse {m} kg wird von der Spitze eines {h} m hohen Aussichtsturms schräg mit {v0} m/s geworfen. Wie groß ist seine kinetische Energie in J beim Aufprall auf den Boden, wenn der Luftwiderstand vernachlässigbar ist? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Başlangıçta E_k = ½·{m}·{v0}² = {=m*v0*v0/2:1} J, E_p = {m}·10·{h} = {=m*10*h:1} J.", "Initially E_k = ½·{m}·{v0}² = {=m*v0*v0/2:1} J, E_p = {m}·10·{h} = {=m*10*h:1} J.", "Anfangs E_k = ½·{m}·{v0}² = {=m*v0*v0/2:1} J, E_p = {m}·10·{h} = {=m*10*h:1} J."),
          w("Yerde potansiyel enerjinin tamamı kinetik enerjiye eklenir: E_k = {=m*v0*v0/2:1} + {=m*10*h:1} = {=m*v0*v0/2+m*10*h:1} J.", "At the ground all the potential energy has been added to the kinetic energy: E_k = {=m*v0*v0/2:1} + {=m*10*h:1} = {=m*v0*v0/2+m*10*h:1} J.", "Am Boden ist die gesamte Lageenergie zur kinetischen Energie hinzugekommen: E_k = {=m*v0*v0/2:1} + {=m*10*h:1} = {=m*v0*v0/2+m*10*h:1} J.")]),
      },
      { // k5 köprüden suya: atış sürati (ters soru)
        vars: { h: { values: [5, 10, 15] }, v: { values: [15, 20, 25] } },
        where: ["v * v > 20 * h + 25", tieYok("sqrt(v * v - 2 * 10 * h)", 10)],
        answer: "sqrt(v * v - 2 * 10 * h)",
        distractors: ["v - sqrt(2 * 10 * h)", "sqrt(v * v + 2 * 10 * h)", "v - 10 * h / v", "sqrt(v * v - 10 * h)"],
        figure: (v, f) => atisFig(f, { tur: "kopru", h: v.h + " m", v0: "v₀ = ?", v: "v = " + v.v + " m/s" }),
        text: X((w) => w("Su yüzeyinden {h} m yükseklikteki bir köprünün korkuluğundan eğik olarak atılan küçük bir taş, nehre {v} m/s süratle çarpıyor. Hava direnci önemsiz olduğuna göre taş kaç m/s süratle atılmıştır? (g = 10 m/s²)",
          "A small pebble thrown obliquely from the railing of a bridge {h} m above the water hits the river at {v} m/s. With air resistance negligible, at what speed, in m/s, was it thrown? (g = 10 m/s²)",
          "Ein kleiner Stein wird vom Geländer einer Brücke {h} m über dem Wasser schräg geworfen und trifft mit {v} m/s auf den Fluss. Mit welcher Geschwindigkeit in m/s wurde er geworfen, wenn der Luftwiderstand vernachlässigbar ist? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Enerji korunumu: ½mv₀² + mgh = ½mv² → v₀² = v² − 2gh.", "Energy conservation: ½mv₀² + mgh = ½mv² → v₀² = v² − 2gh.", "Energieerhaltung: ½mv₀² + mgh = ½mv² → v₀² = v² − 2gh."),
          w("v₀² = {=v*v} − 2·10·{h} = {=v*v-20*h} → v₀ = {=sqrt(v*v-20*h):1} m/s.", "v₀² = {=v*v} − 2·10·{h} = {=v*v-20*h} → v₀ = {=sqrt(v*v-20*h):1} m/s.", "v₀² = {=v*v} − 2·10·{h} = {=v*v-20*h} → v₀ = {=sqrt(v*v-20*h):1} m/s.")]),
      },
    ],
  });

  // ---------- Aile "k11p1-kubbe-ayrilma" (11 | enerji | zor) ----------
  // Tepeden v₀ ile kayan cisim cos θ = (2 + v₀²/(gR))/3 olduğunda yüzeyden ayrılır (θ düşeyle).
  QB.add({
    id: "fiz11-enerji-kubbe-ayrilma-zor", subject: "fizik", topic: "enerji", grade: 11, level: 3,
    aile: "k11p1-kubbe-ayrilma",
    unit: "m", decimals: 1,
    scenarios: [
      { // k1 iglonun tepesinden kayan buz parçası (v₀ ≈ 0): ayrılma yüksekliği
        vars: { R: { values: [1.5, 2.4, 3, 3.6] } },
        answer: "2 * R / 3",
        distractors: ["R / 3", "R / 2", "R * 3 / 4", "R * sqrt(3) / 2"],
        figure: (v, f) => kubbeFig(f, { buz: true, R: "R = " + f.n(v.R) + " m", sag: [FC(f, "iglo (buz, sürtünmesiz)", "igloo (ice, frictionless)", "Iglu (Eis, reibungsfrei)"), "v₀ ≈ 0"] }),
        text: X((w) => w("Yarıçapı {R} m olan yarım küre biçimli bir iglonun tepesindeki küçük bir buz parçası, çok küçük bir hızla kaymaya başlıyor. Yüzey sürtünmesiz sayıldığına göre buz parçası iglonun yüzeyinden yerden kaç m yükseklikte ayrılır? (g = 10 m/s²)",
          "A small piece of ice at the top of a hemispherical igloo of radius {R} m starts sliding with a very small speed. Treating the surface as frictionless, at what height above the ground, in m, does the ice leave the igloo's surface? (g = 10 m/s²)",
          "Ein kleines Eisstück oben auf einem halbkugelförmigen Iglu mit Radius {R} m beginnt mit sehr kleiner Geschwindigkeit zu rutschen. Bei reibungsfreier Oberfläche: In welcher Höhe in m über dem Boden verlässt das Eisstück die Oberfläche? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Enerji: tepeden R(1 − cos θ) inince v² = 2gR(1 − cos θ). Ayrılma anında N = 0, yani merkezcil kuvveti yalnız mg cos θ sağlar: mg cos θ = mv²/R.", "Energy: after dropping R(1 − cos θ) from the top, v² = 2gR(1 − cos θ). At the moment it leaves, N = 0, so mg cos θ alone provides the centripetal force: mg cos θ = mv²/R.", "Energie: nach dem Absinken um R(1 − cos θ) ist v² = 2gR(1 − cos θ). Beim Ablösen ist N = 0, also liefert mg cos θ allein die Zentripetalkraft: mg cos θ = mv²/R."),
          w("g cos θ = 2g(1 − cos θ) → cos θ = 2/3; yükseklik = R cos θ = {=2*R/3:1} m.", "g cos θ = 2g(1 − cos θ) → cos θ = 2/3; height = R cos θ = {=2*R/3:1} m.", "g cos θ = 2g(1 − cos θ) → cos θ = 2/3; Höhe = R cos θ = {=2*R/3:1} m.")]),
      },
      { // k2 oyun parkı kubbesinin tepesinden v₀ ile kayan kutu: ayrılma yüksekliği
        vars: { R: { values: [2, 4, 5] }, v0: { values: [2, 3, 4] } },
        where: ["v0 * v0 < 10 * R - 2", tieYok("(2 * R + v0 * v0 / 10) / 3", 10)],
        answer: "(2 * R + v0 * v0 / 10) / 3",
        distractors: ["2 * R / 3", "(2 * R + v0 * v0 / 20) / 3", "2 * R / 3 - v0 * v0 / 30", "(R + v0 * v0 / 10) / 2"],
        figure: (v, f) => kubbeFig(f, { R: "R = " + v.R + " m", v0: "v₀ = " + v.v0 + " m/s", sag: [FC(f, "kubbe (sürtünmesiz)", "dome (frictionless)", "Kuppel (reibungsfrei)")] }),
        text: X((w) => w("Bir oyun parkındaki yarıçapı {R} m olan pürüzsüz, yarım küre biçimli kubbenin tepesinden küçük bir kutu {v0} m/s yatay hızla kaymaya başlıyor. Sürtünme önemsiz olduğuna göre kutu kubbenin yüzeyinden yerden kaç m yükseklikte ayrılır? (g = 10 m/s²)",
          "A small box starts sliding from the top of a smooth hemispherical dome of radius {R} m in a playground with a horizontal speed of {v0} m/s. With friction negligible, at what height above the ground, in m, does the box leave the dome's surface? (g = 10 m/s²)",
          "Eine kleine Kiste beginnt oben auf einer glatten, halbkugelförmigen Kuppel mit Radius {R} m auf einem Spielplatz mit {v0} m/s waagerecht zu rutschen. In welcher Höhe in m über dem Boden verlässt sie die Kuppel, wenn die Reibung vernachlässigbar ist? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Enerji: v² = v₀² + 2gR(1 − cos θ). Ayrılma (N = 0): g cos θ = v²/R.", "Energy: v² = v₀² + 2gR(1 − cos θ). Leaving (N = 0): g cos θ = v²/R.", "Energie: v² = v₀² + 2gR(1 − cos θ). Ablösen (N = 0): g cos θ = v²/R."),
          w("3gR cos θ = v₀² + 2gR → cos θ = (2 + {=v0*v0}/{=10*R})/3 = {=(2+v0*v0/(10*R))/3:3}; yükseklik R cos θ = {=(2*R+v0*v0/10)/3:1} m.", "3gR cos θ = v₀² + 2gR → cos θ = (2 + {=v0*v0}/{=10*R})/3 = {=(2+v0*v0/(10*R))/3:3}; height R cos θ = {=(2*R+v0*v0/10)/3:1} m.", "3gR cos θ = v₀² + 2gR → cos θ = (2 + {=v0*v0}/{=10*R})/3 = {=(2+v0*v0/(10*R))/3:3}; Höhe R cos θ = {=(2*R+v0*v0/10)/3:1} m.")]),
      },
      { // k3 yarım küre biçimli taş süsün tepesinden kayan ıslak sabun: ayrılma anındaki sürat
        vars: { R: { values: [0.6, 0.9, 1.2, 1.5] } },
        where: [tieYok("sqrt(2 * 10 * R / 3)", 10)],
        answer: "sqrt(2 * 10 * R / 3)", unit: "m/s",
        distractors: ["sqrt(2 * 10 * R)", "sqrt(10 * R)", "sqrt(10 * R / 3)", "sqrt(4 * 10 * R / 3)"],
        figure: (v, f) => kubbeFig(f, { R: "R = " + f.n(v.R) + " m", sag: [FC(f, "taş süs (ıslak, kaygan)", "stone ornament (wet, slippery)", "Steinkugel (nass, glatt)"), "v₀ ≈ 0"] }),
        text: X((w) => w("Bir bahçedeki yarıçapı {R} m olan yarım küre biçimli taş süsün tepesine bırakılan ıslak bir sabun parçası, çok küçük bir hızla kaymaya başlıyor. Sürtünme önemsiz olduğuna göre sabun, süsün yüzeyinden ayrıldığı anda kaç m/s süratle hareket eder? (g = 10 m/s²)",
          "A wet piece of soap placed on top of a hemispherical stone ornament of radius {R} m in a garden starts sliding with a very small speed. With friction negligible, at what speed, in m/s, is the soap moving at the moment it leaves the ornament's surface? (g = 10 m/s²)",
          "Ein nasses Stück Seife oben auf einer halbkugelförmigen Steinzierde mit Radius {R} m in einem Garten beginnt mit sehr kleiner Geschwindigkeit zu rutschen. Mit welcher Geschwindigkeit in m/s bewegt sie sich, wenn sie die Oberfläche verlässt, falls die Reibung vernachlässigbar ist? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Enerji v² = 2gR(1 − cos θ) ve ayrılma koşulu g cos θ = v²/R birlikte cos θ = 2/3 verir.", "Energy v² = 2gR(1 − cos θ) together with the leaving condition g cos θ = v²/R gives cos θ = 2/3.", "Energie v² = 2gR(1 − cos θ) und Ablösebedingung g cos θ = v²/R ergeben cos θ = 2/3."),
          w("v² = gR cos θ = 10·{R}·2/3 = {=20*R/3:2} → v = {=sqrt(20*R/3):1} m/s.", "v² = gR cos θ = 10·{R}·2/3 = {=20*R/3:2} → v = {=sqrt(20*R/3):1} m/s.", "v² = gR cos θ = 10·{R}·2/3 = {=20*R/3:2} → v = {=sqrt(20*R/3):1} m/s.")]),
      },
      { // k4 deney: tepeden v₀ ile itilen bilye d kadar alçalınca ayrılıyor → kubbenin yarıçapı
        vars: { d: { values: [0.4, 0.5, 0.8, 1] }, v0: { values: [1, 2, 3] } },
        where: [tieYok("3 * d + v0 * v0 / 10", 10)],
        answer: "3 * d + v0 * v0 / 10",
        distractors: ["3 * d", "3 * d - v0 * v0 / 10", "2 * d + v0 * v0 / 10", "3 * d + v0 * v0 / 20"],
        figure: (v, f) => kubbeFig(f, { R: "R = ?", v0: "v₀ = " + v.v0 + " m/s", sag: [FC(f, "metal kubbe (sürtünmesiz)", "metal dome (frictionless)", "Metallkuppel (reibungsfrei)"), FC(f, "P, tepeden " + f.n(v.d) + " m aşağıda", "P is " + f.n(v.d) + " m below the top", "P liegt " + f.n(v.d) + " m unter dem Scheitel")] }),
        text: X((w) => w("Bir laboratuvar deneyinde, sürtünmesiz yarım küre biçimli metal bir kubbenin tepesinden küçük bir bilye {v0} m/s yatay hızla kaydırılıyor. Bilye, tepenin {d} m aşağısındaki P noktasında kubbenin yüzeyinden ayrılıyor. Kubbenin yarıçapı kaç m'dir? (g = 10 m/s²)",
          "In a lab experiment a small marble is set sliding from the top of a frictionless hemispherical metal dome with a horizontal speed of {v0} m/s. The marble leaves the dome's surface at point P, {d} m below the top. What is the dome's radius, in m? (g = 10 m/s²)",
          "In einem Laborversuch wird eine kleine Kugel oben auf einer reibungsfreien, halbkugelförmigen Metallkuppel mit {v0} m/s waagerecht angestoßen. Sie verlässt die Kuppel im Punkt P, {d} m unter dem Scheitel. Wie groß ist der Radius der Kuppel in m? (g = 10 m/s²)")),
        steps: X((w) => [
          w("P'de hız (enerji): v² = v₀² + 2g·{d} = {=v0*v0+20*d:1} m²/s². Ayrılma (N = 0): v² = gR cos θ = g(R − {d}).", "Speed at P (energy): v² = v₀² + 2g·{d} = {=v0*v0+20*d:1} m²/s². Leaving (N = 0): v² = gR cos θ = g(R − {d}).", "Geschwindigkeit in P (Energie): v² = v₀² + 2g·{d} = {=v0*v0+20*d:1} m²/s². Ablösen (N = 0): v² = gR cos θ = g(R − {d})."),
          w("10(R − {d}) = {=v0*v0+20*d:1} → R = {d} + {=(v0*v0+20*d)/10:2} = {=3*d+v0*v0/10:1} m.", "10(R − {d}) = {=v0*v0+20*d:1} → R = {d} + {=(v0*v0+20*d)/10:2} = {=3*d+v0*v0/10:1} m.", "10(R − {d}) = {=v0*v0+20*d:1} → R = {d} + {=(v0*v0+20*d)/10:2} = {=3*d+v0*v0/10:1} m.")]),
      },
      { // k5 kayakçı, karla kaplı yuvarlak tepe: ayrılma anındaki kinetik enerji
        vars: { m: { values: [50, 60, 75] }, R: { values: [10, 15, 20] }, v0: { values: [4, 5, 6] } },
        where: ["v0 * v0 < 10 * R - 10"],
        answer: "m * (2 * 10 * R + v0 * v0) / 6", unit: "J", decimals: 0,
        distractors: ["m * (v0 * v0 / 2 + 10 * R)", "m * v0 * v0 / 2 + m * 10 * R / 3", "m * 10 * R / 3", "m * (2 * 10 * R + v0 * v0) / 3"],
        figure: (v, f) => kubbeFig(f, { buz: true, R: "R = " + v.R + " m", v0: "v₀ = " + v.v0 + " m/s", sag: [FC(f, "karlı tepe (sürtünmesiz)", "snowy hump (frictionless)", "Schneehügel (reibungsfrei)"), "m = " + v.m + " kg"] }),
        text: X((w) => w("Kütlesi (kayaklarıyla birlikte) {m} kg olan bir kayakçı, kesiti yarıçapı {R} m olan yarım çember biçimindeki karla kaplı yuvarlak bir tepenin en üst noktasından {v0} m/s süratle geçiyor ve hiç itiş yapmadan kaymayı sürdürüyor. Kar sürtünmesiz ve hava direnci önemsiz sayıldığına göre kayakçı tepenin yüzeyinden ayrıldığı anda kinetik enerjisi kaç J'dür? (g = 10 m/s²)",
          "A skier of mass {m} kg (with skis) passes over the highest point of a snow-covered rounded hump whose cross-section is a semicircle of radius {R} m at {v0} m/s and keeps sliding without pushing. Treating the snow as frictionless and air resistance as negligible, what is the skier's kinetic energy, in J, at the moment of leaving the hump's surface? (g = 10 m/s²)",
          "Ein Skifahrer der Masse {m} kg (mit Skiern) fährt mit {v0} m/s über den höchsten Punkt eines verschneiten runden Hügels, dessen Querschnitt ein Halbkreis mit Radius {R} m ist, und gleitet ohne Abstoßen weiter. Wie groß ist seine kinetische Energie in J beim Ablösen von der Oberfläche, wenn Schnee reibungsfrei und Luftwiderstand vernachlässigbar ist? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Enerji: v² = v₀² + 2gR(1 − cos θ); ayrılma (N = 0): v² = gR cos θ → cos θ = (2gR + v₀²)/(3gR) = {=(2*10*R+v0*v0)/(30*R):3}.", "Energy: v² = v₀² + 2gR(1 − cos θ); leaving (N = 0): v² = gR cos θ → cos θ = (2gR + v₀²)/(3gR) = {=(2*10*R+v0*v0)/(30*R):3}.", "Energie: v² = v₀² + 2gR(1 − cos θ); Ablösen (N = 0): v² = gR cos θ → cos θ = (2gR + v₀²)/(3gR) = {=(2*10*R+v0*v0)/(30*R):3}."),
          w("v² = (2gR + v₀²)/3 = {=(20*R+v0*v0)/3:1} m²/s² → E_k = ½·{m}·v² = {=m*(20*R+v0*v0)/6:0} J.", "v² = (2gR + v₀²)/3 = {=(20*R+v0*v0)/3:1} m²/s² → E_k = ½·{m}·v² = {=m*(20*R+v0*v0)/6:0} J.", "v² = (2gR + v₀²)/3 = {=(20*R+v0*v0)/3:1} m²/s² → E_k = ½·{m}·v² = {=m*(20*R+v0*v0)/6:0} J.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
