// FİZİK · enerji (11. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile49.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- Aile "atis-enerji-surat" (11 | enerji | orta): atış hareketinde yükseklik değişimiyle sürat ve enerji (açıdan bağımsız) ----------
  // Ortak model: hava direnci önemsiz → mekanik enerji korunur: ½·v₀² = ½·v² + g·Δh; atış açısı sonuca girmez (g = 10 m/s²).
  {
    const { X, FC } = QB.ORTAK;
    const Ed = (e, d) => `abs(${Math.pow(10, d)} * (${e}) - round(${Math.pow(10, d)} * (${e}))) < 0.000001`;
    const et = (f, x, y, s, a = "middle") => f.text(x, y, s, { a, halo: true });
    const yol = (f, x0, y0, xc, yc, x1, y1) => f.path(`M${x0},${y0} Q${xc},${yc} ${x1},${y1}`, "dash");
    QB.add({
      id: "fiz11-enerji-atis-surat-orta", subject: "fizik", topic: "enerji", grade: 11, level: 2,
      aile: "atis-enerji-surat", celdiriciIsaret: true,
      unit: "m/s",
      scenarios: [
        { // k1 basketbol: topun pota çemberinden geçerken sürati
          vars: { v0: { values: [8, 9, 10, 12] }, v: { values: [6, 7, 8] }, h0: { values: [2, 2.2, 2.4] }, H: "h0 + (v0 * v0 - v * v) / 20" },
          where: ["H - h0 >= 0.6", "H - h0 <= 2.5", Ed("H", 2)],
          answer: "v", decimals: 1, unit: "m/s",
          distractors: ["v0", "sqrt(v0 * v0 + 20 * (H - h0))", "v0 - (H - h0)", "v0 * h0 / H"],
          figure: (v, f) => {
            const s = f.svg(340, 200), yg = 180, sc = 30, yb = yg - sc * v.h0, yh = yg - sc * v.H, xh = 260;
            s.add(f.line(14, yg, 326, yg, "ln thick"), f.simgeBuyuk("person", 60, yg - 26, 2), f.circle(76, yb, 6, "obj"),
              yol(f, 80, yb - 4, 160, yh - 90, xh - 10, yh - 4), f.line(xh + 30, yg, xh + 30, yh - 34), f.line(xh + 22, yh - 34, xh + 22, yh + 4, "ln thick"), f.line(xh - 14, yh, xh + 22, yh),
              f.dimV(96, yg, yb, f.n(v.h0) + " m"), f.dimV(316, yg, yh, f.n(v.H) + " m"), et(f, 70, yb - 14, "v₀ = " + f.n(v.v0) + " m/s", "end"), et(f, xh - 14, yh + 18, "v = ?", "end"));
            return s;
          },
          text: X((w) => w("Bir basketbolcu, topu yerden {h0} m yükseklikte elinden {v0} m/s süratle eğik olarak atıyor. Top, yerden {H} m yükseklikteki pota çemberinin içinden geçiyor. Hava direnci önemsiz olduğuna göre top çemberden geçerken sürati kaç m/s'dir? (g = 10 m/s²)",
            "A basketball player throws the ball obliquely at {v0} m/s, releasing it {h0} m above the floor. The ball passes through the hoop {H} m above the floor. With air resistance negligible, what is the ball's speed, in m/s, as it passes through the hoop? (g = 10 m/s²)",
            "Ein Basketballspieler wirft den Ball schräg mit {v0} m/s ab; der Abwurfpunkt liegt {h0} m über dem Boden. Der Ball fliegt durch den Korbring {H} m über dem Boden. Wie groß ist die Geschwindigkeit des Balls beim Durchgang durch den Ring, in m/s, wenn der Luftwiderstand vernachlässigbar ist? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Mekanik enerji korunur, atış açısı gerekmez: ½·v₀² = ½·v² + g·(H − h₀), yükselme {=H-h0:2} m.", "Mechanical energy is conserved; the launch angle is not needed: ½·v₀² = ½·v² + g·(H − h₀), the rise is {=H-h0:2} m.", "Die mechanische Energie bleibt erhalten, der Abwurfwinkel wird nicht gebraucht: ½·v₀² = ½·v² + g·(H − h₀), Höhenzunahme {=H-h0:2} m."),
            w("v² = {=v0*v0} − 20·{=H-h0:2} = {=v*v} → v = {v} m/s.", "v² = {=v0*v0} − 20·{=H-h0:2} = {=v*v} → v = {v} m/s.", "v² = {=v0*v0} − 20·{=H-h0:2} = {=v*v} → v = {v} m/s.")]),
        },
        { // k2 uçurumdan denize atılan taş → suya çarpma sürati
          vars: { v: { values: [20, 25, 30] }, v0: { values: [10, 15, 20] }, h: "(v * v - v0 * v0) / 20" },
          where: ["h >= 5", "h <= 40"],
          answer: "v", decimals: 1, unit: "m/s",
          distractors: ["v0 + sqrt(20 * h)", "sqrt(20 * h)", "sqrt(v0 * v0 + 10 * h)", "v0 + h / 2"],
          figure: (v, f) => {
            const s = f.svg(340, 200), yt = 66, ys = 184, xk = 110;
            s.add(f.poly([[14, yt], [xk, yt], [xk + 14, ys], [14, ys]], "obj"), f.path(`M${xk + 14},${ys} ` + Array.from({ length: 9 }, () => "q5,-4 10,0 q5,4 10,0").join(" "), "thin"),
              f.circle(xk - 6, yt - 6, 5, "obj"), yol(f, xk - 2, yt - 10, xk + 90, yt - 80, xk + 130, ys - 2), f.arrow(xk - 2, yt - 10, xk + 26, yt - 36),
              et(f, xk + 30, yt - 40, "v₀ = " + f.n(v.v0) + " m/s", "start"), f.dimV(280, yt, ys, f.n(v.h) + " m"), et(f, xk + 122, ys - 14, "v = ?", "end"));
            return s;
          },
          text: X((w) => w("Deniz yüzeyinden {h} m yüksekteki bir uçurumun kenarında duran bir kişi, bir taşı {v0} m/s süratle eğik olarak fırlatıyor. Taş bir süre sonra denize düşüyor. Hava direnci önemsiz olduğuna göre taşın suya çarptığı andaki sürati kaç m/s'dir? (g = 10 m/s²)",
            "A person standing at the edge of a cliff {h} m above the sea throws a stone obliquely at {v0} m/s. Some time later the stone falls into the sea. With air resistance negligible, what is the stone's speed, in m/s, at the moment it hits the water? (g = 10 m/s²)",
            "Eine Person steht am Rand einer Klippe {h} m über dem Meer und wirft einen Stein schräg mit {v0} m/s ab. Nach einiger Zeit fällt der Stein ins Meer. Wie groß ist seine Geschwindigkeit beim Auftreffen auf das Wasser, in m/s, wenn der Luftwiderstand vernachlässigbar ist? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Atış açısı ne olursa olsun mekanik enerji korunur: ½·v² = ½·v₀² + g·h.", "Whatever the launch angle, mechanical energy is conserved: ½·v² = ½·v₀² + g·h.", "Unabhängig vom Abwurfwinkel bleibt die mechanische Energie erhalten: ½·v² = ½·v₀² + g·h."),
            w("v² = {=v0*v0} + 20·{h} = {=v*v} → v = {v} m/s.", "v² = {=v0*v0} + 20·{h} = {=v*v} → v = {v} m/s.", "v² = {=v0*v0} + 20·{h} = {=v*v} → v = {v} m/s.")]),
        },
        { // k3 fıskiyeden çıkan su damlasının belli yükseklikteki süratinden çıkış sürati (ters)
          vars: { v0: { values: [10, 13] }, v: { values: [5, 6, 8, 12] }, H: "(v0 * v0 - v * v) / 20" },
          where: ["H >= 1", "H <= 8", Ed("H", 2)],
          answer: "v0", decimals: 1, unit: "m/s",
          distractors: ["v + sqrt(20 * H)", "sqrt(v * v + 10 * H)", "sqrt(20 * H)", "2 * v"],
          figure: (v, f) => {
            const s = f.svg(340, 200), yg = 180, xn = 110, yH = 100, xd = 137;
            s.add(f.rect(60, yg - 14, 200, 14, "obj", 2), f.rect(xn - 5, yg - 28, 10, 14, "obj", 1), yol(f, xn, yg - 28, xn + 50, 10, xn + 130, yg - 14),
              f.circle(xd, yH, 4, "obj"), f.dimV(62, yg - 28, yH, "", true), f.text(48, (yg - 28 + yH) / 2, f.n(v.H) + " m", { a: "end", cls: "mut", halo: true }), f.line(xd - 6, yH, 68, yH, "thin"), f.line(xn - 8, yg - 28, 68, yg - 28, "thin"),
              et(f, xd - 8, yH - 10, "v = " + f.n(v.v) + " m/s", "end"), et(f, xn + 14, yg - 36, "v₀ = ?", "start"), et(f, 300, yg - 22, FC(f, "havuz", "pool", "Becken"), "end"));
            return s;
          },
          text: X((w) => w("Bir parktaki fıskiyenin ağzından eğik olarak çıkan bir su damlası, fıskiye ağzından {H} m yukarıdaki bir noktadan {v} m/s süratle geçiyor. Hava direnci önemsiz olduğuna göre damla fıskiye ağzından kaç m/s süratle çıkmıştır? (g = 10 m/s²)",
            "A water drop leaves the nozzle of a park fountain obliquely and passes a point {H} m above the nozzle at {v} m/s. With air resistance negligible, at what speed, in m/s, did the drop leave the nozzle? (g = 10 m/s²)",
            "Ein Wassertropfen verlässt die Düse eines Springbrunnens im Park schräg und passiert einen Punkt {H} m über der Düse mit {v} m/s. Mit welcher Geschwindigkeit, in m/s, hat der Tropfen die Düse verlassen, wenn der Luftwiderstand vernachlässigbar ist? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Mekanik enerji korunur: ½·v₀² = ½·v² + g·H; yönü ve açıyı bilmek gerekmez.", "Mechanical energy is conserved: ½·v₀² = ½·v² + g·H; the direction and angle are not needed.", "Die mechanische Energie bleibt erhalten: ½·v₀² = ½·v² + g·H; Richtung und Winkel werden nicht gebraucht."),
            w("v₀² = {=v*v} + 20·{H} = {=v0*v0} → v₀ = {v0} m/s.", "v₀² = {=v*v} + 20·{H} = {=v0*v0} → v₀ = {v0} m/s.", "v₀² = {=v*v} + 20·{H} = {=v0*v0} → v₀ = {v0} m/s.")]),
        },
        { // k4 okçu: kendinden yüksekteki hedefe saplanan okun kinetik enerjisi
          vars: { m: { values: [0.02, 0.03, 0.04, 0.05] }, v0: { values: [40, 50, 60] }, h: { values: [5, 10, 15] } },
          where: [Ed("0.5 * m * v0 * v0 - 10 * m * h", 1)],
          answer: "0.5 * m * v0 * v0 - 10 * m * h", decimals: 1, unit: "J",
          distractors: ["0.5 * m * v0 * v0", "0.5 * m * v0 * v0 + 10 * m * h", "10 * m * h", "0.5 * m * v0 * v0 - m * h"],
          figure: (v, f) => {
            const s = f.svg(340, 190), yg = 172, yt = yg - 90;
            s.add(f.line(14, yg, 326, yg, "ln thick"), f.simgeBuyuk("person", 50, yg - 26, 2), f.line(60, yg - 40, 82, yg - 40, "thin"), f.arrow(64, yg - 40, 96, yg - 58),
              yol(f, 70, yg - 42, 180, yt - 90, 262, yt), f.rect(262, yt - 20, 10, 40, "obj", 2), f.line(267, yt + 20, 267, yg), f.line(250, yg - 1, 284, yg - 1),
              et(f, 100, yg - 66, "v₀ = " + f.n(v.v0) + " m/s", "start"), f.dimV(310, yg - 40, yt, f.n(v.h) + " m"), f.line(70, yg - 40, 306, yg - 40, "thin"),
              et(f, 256, yt + 34, FC(f, "hedef", "target", "Zielscheibe"), "end"), et(f, 140, yg - 10, FC(f, "ok: ", "arrow: ", "Pfeil: ") + f.n(1000 * v.m) + " g", "start"));
            return s;
          },
          text: X((w) => w("Bir okçu, kütlesi {=1000*m} g olan bir oku yayından {v0} m/s süratle eğik olarak fırlatıyor. Ok, atıldığı noktadan {h} m daha yüksekteki bir hedefe saplanıyor. Hava direnci önemsiz olduğuna göre ok hedefe saplanmadan hemen önce kinetik enerjisi kaç J'dür? (g = 10 m/s²)",
            "An archer shoots an arrow of mass {=1000*m} g obliquely from the bow at {v0} m/s. The arrow hits a target {h} m higher than the launch point. With air resistance negligible, what is the arrow's kinetic energy, in J, just before it hits the target? (g = 10 m/s²)",
            "Ein Bogenschütze schießt einen Pfeil der Masse {=1000*m} g schräg mit {v0} m/s ab. Der Pfeil trifft eine Zielscheibe, die {h} m höher liegt als der Abschusspunkt. Wie groß ist die kinetische Energie des Pfeils unmittelbar vor dem Auftreffen, in J, wenn der Luftwiderstand vernachlässigbar ist? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Başlangıç kinetik enerjisi ½·m·v₀² = ½·{m}·{=v0*v0} = {=0.5*m*v0*v0:1} J; yükselirken kazanılan potansiyel enerji m·g·h = {m}·10·{h} = {=10*m*h:1} J.", "Initial kinetic energy ½·m·v₀² = ½·{m}·{=v0*v0} = {=0.5*m*v0*v0:1} J; potential energy gained while rising m·g·h = {m}·10·{h} = {=10*m*h:1} J.", "Anfängliche kinetische Energie ½·m·v₀² = ½·{m}·{=v0*v0} = {=0.5*m*v0*v0:1} J; beim Steigen gewonnene potentielle Energie m·g·h = {m}·10·{h} = {=10*m*h:1} J."),
            w("Mekanik enerji korunur: E<sub>k</sub> = {=0.5*m*v0*v0:1} − {=10*m*h:1} = {=0.5*m*v0*v0-10*m*h:1} J.", "Mechanical energy is conserved: E<sub>k</sub> = {=0.5*m*v0*v0:1} − {=10*m*h:1} = {=0.5*m*v0*v0-10*m*h:1} J.", "Die mechanische Energie bleibt erhalten: E<sub>k</sub> = {=0.5*m*v0*v0:1} − {=10*m*h:1} = {=0.5*m*v0*v0-10*m*h:1} J.")]),
        },
        { // k5 voleybol servisi: tepe noktasındaki süratten en büyük yükselme
          vars: { v0: { values: [10, 12, 15] }, vt: { values: [6, 8, 9] } },
          where: ["vt < v0", Ed("(v0 * v0 - vt * vt) / 20", 2)],
          answer: "(v0 * v0 - vt * vt) / 20", decimals: 2, unit: "m",
          distractors: ["v0 * v0 / 20", "(v0 - vt) * (v0 - vt) / 20", "(v0 * v0 - vt * vt) / 10", "vt * vt / 20"],
          figure: (v, f) => {
            const s = f.svg(340, 190), yg = 172, yb = yg - 50, ytop = 40, xt = 190;
            s.add(f.line(14, yg, 326, yg, "ln thick"), f.simgeBuyuk("person", 50, yg - 26, 2), f.circle(66, yb, 6, "obj"),
              yol(f, 70, yb - 4, xt, ytop - (yb - ytop), 310, yb), f.circle(xt, ytop, 5, "obj"), f.arrow(xt + 8, ytop, xt + 50, ytop), et(f, xt + 56, ytop + 4, "v = " + f.n(v.vt) + " m/s", "start"),
              f.line(70, yb, 160, yb, "thin"), f.dimV(140, yb, ytop, "h = ?"), et(f, 80, yb - 30, "v₀ = " + f.n(v.v0) + " m/s", "end"));
            return s;
          },
          text: X((w) => w("Bir voleybolcu servis atarken topa eğik doğrultuda {v0} m/s sürat veriyor. Top yörüngesinin en yüksek noktasından {vt} m/s süratle geçiyor. Hava direnci önemsiz olduğuna göre top, vurulduğu noktadan en fazla kaç m yukarı çıkar? (g = 10 m/s²)",
            "Serving, a volleyball player gives the ball a speed of {v0} m/s in an oblique direction. The ball passes the highest point of its path at {vt} m/s. With air resistance negligible, how many metres at most does the ball rise above the point where it was hit? (g = 10 m/s²)",
            "Beim Aufschlag gibt eine Volleyballspielerin dem Ball schräg eine Geschwindigkeit von {v0} m/s. Der Ball durchläuft den höchsten Punkt seiner Bahn mit {vt} m/s. Wie viele Meter steigt der Ball höchstens über den Punkt, an dem er getroffen wurde, wenn der Luftwiderstand vernachlässigbar ist? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Tepe noktasında sürat sıfır değildir; top {vt} m/s ile geçer. Mekanik enerji korunur: ½·v₀² = ½·v<sub>t</sub>² + g·h.", "At the top the speed is not zero; the ball passes at {vt} m/s. Mechanical energy is conserved: ½·v₀² = ½·v<sub>t</sub>² + g·h.", "Im höchsten Punkt ist die Geschwindigkeit nicht null; der Ball hat dort {vt} m/s. Die mechanische Energie bleibt erhalten: ½·v₀² = ½·v<sub>t</sub>² + g·h."),
            w("h = ({=v0*v0} − {=vt*vt})/20 = {=(v0*v0-vt*vt)/20:2} m.", "h = ({=v0*v0} − {=vt*vt})/20 = {=(v0*v0-vt*vt)/20:2} m.", "h = ({=v0*v0} − {=vt*vt})/20 = {=(v0*v0-vt*vt)/20:2} m.")]),
        },
      ],
    });
  }
})();
