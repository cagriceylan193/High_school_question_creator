// FİZİK · enerji (11. sınıf) — K14 aile-39 (#69), YAZAR A: üç kolay test kalıbı.
//   enerji-hiz-degisimi    : net iş = kinetik enerji değişimi (otomobil, v–t grafiği, duvardan sekme, tren oranı, tahtayı delen mermi)
//   enerji-potansiyel-fark : yer çekimi potansiyel enerjisi değişimi (asansör, raf→masa, kuyudan depoya, drone oranı, direk dikme)
//   enerji-isi-kaybi       : sürtünme/direnç ile ısıya dönüşen enerji (kaydırak, iple iniş, kayan koli, yukarı atılan top, seken top)
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile39.js) yeniden hesaplar. g = 10 m/s².
(function () {
  "use strict";
  const { X } = QB.ORTAK;
  const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
  const L3 = (f, tr, en, de) => (f.lang === "en" ? en : f.lang === "de" ? de : tr);
  const O = { subject: "fizik", topic: "enerji", grade: 11, level: 1, celdiriciIsaret: true };

  // ================= 1) enerji-hiz-degisimi =================
  QB.add({
    id: "fiz11-enerji-hiz-degisimi-kolay", ...O, outcome: "FİZ.10.2.2",
    aile: "enerji-hiz-degisimi",
    unit: "J",
    scenarios: [
      { // k1 otomobil hızlanıyor (kJ)
        vars: { m: { values: [1000, 1200, 1500] }, v1: { values: [10, 15] }, v2: { values: [20, 25, 30] } },
        where: ex("m * (v2 * v2 - v1 * v1) / 2000", 0),
        answer: "m * (v2 * v2 - v1 * v1) / 2000", decimals: 0, unit: "kJ",
        distractors: ["m * (v2 - v1) * (v2 - v1) / 2000", "m * v2 * v2 / 2000", "m * (v2 * v2 - v1 * v1) / 1000", "m * (v2 * v2 + v1 * v1) / 2000"],
        figure: (v, f) => {
          const s = f.svg(340, 136), yg = 100, k = 3;
          s.add(f.ground(10, 330, yg), f.car(20, yg - 4, 60), f.car(196, yg - 4, 60),
            f.arrow(50, 52, 50 + k * v.v1, 52, "acc", 8), f.text(50, 36, "v₁ = " + f.n(v.v1) + " m/s", { halo: true, a: "start" }),
            f.arrow(226, 52, 226 + k * v.v2, 52, "acc", 8), f.text(226, 36, "v₂ = " + f.n(v.v2) + " m/s", { halo: true, a: "start" }),
            f.text(170, 124, "m = " + f.n(v.m) + " kg", { halo: true }));
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir otomobil, düz bir yolda hızını {v1} m/s'den {v2} m/s'ye çıkarıyor. Bu sürede otomobile etki eden net kuvvetin yaptığı iş kaç kJ'dür?",
          "A car of mass {m} kg increases its speed on a level road from {v1} m/s to {v2} m/s. How much work does the net force on the car do during this time, in kJ?",
          "Ein Auto der Masse {m} kg erhöht auf einer ebenen Straße seine Geschwindigkeit von {v1} m/s auf {v2} m/s. Wie viel Arbeit verrichtet die resultierende Kraft auf das Auto in dieser Zeit, in kJ?")),
        steps: X((w) => [
          w("İş–kinetik enerji teoremi: W_net = ΔE_k = ½·m·v₂² − ½·m·v₁².", "Work–kinetic energy theorem: W_net = ΔE_k = ½·m·v₂² − ½·m·v₁².", "Arbeitssatz: W_net = ΔE_kin = ½·m·v₂² − ½·m·v₁²."),
          w("W_net = ½·{m}·({=v2*v2} − {=v1*v1}) = {=m*(v2*v2-v1*v1)/2:0} J = {=m*(v2*v2-v1*v1)/2000:0} kJ.", "W_net = ½·{m}·({=v2*v2} − {=v1*v1}) = {=m*(v2*v2-v1*v1)/2:0} J = {=m*(v2*v2-v1*v1)/2000:0} kJ.", "W_net = ½·{m}·({=v2*v2} − {=v1*v1}) = {=m*(v2*v2-v1*v1)/2:0} J = {=m*(v2*v2-v1*v1)/2000:0} kJ.")]),
      },
      { // k2 scooter, hızlar v–t grafiğinden okunur
        vars: { m: { values: [80, 90, 100, 110] }, v1: { values: [2, 3, 4] }, v2: { values: [6, 7, 8] }, t1: { values: [4, 5, 6] } },
        answer: "m * (v2 * v2 - v1 * v1) / 2", decimals: 0, unit: "J",
        distractors: ["m * (v2 - v1) * (v2 - v1) / 2", "m * v2 * v2 / 2", "m * (v2 * v2 - v1 * v1)", "m * (v2 * v2 + v1 * v1) / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 206), Y = (u) => 160 - 13 * u, Xt = (t) => 52 + 27.5 * t;
          s.add(f.graph({ x: 52, y: 30, w: 220, h: 130, xmax: 8, ymax: 10, xticks: [v.t1], yticks: [v.v1, v.v2], pts: [[0, v.v1], [v.t1, v.v2], [8, v.v2]], fx: f.n, fy: f.n, xLabel: "t (s)", yLabel: "v (m/s)" }),
            f.dashed(52, Y(v.v2), Xt(v.t1), Y(v.v2)), f.dashed(Xt(v.t1), Y(v.v2), Xt(v.t1), 160),
            f.text(332, 44, "m = " + f.n(v.m) + " kg", { halo: true, a: "end" }));
          return s;
        },
        text: X((w) => w("Sürücüsüyle birlikte kütlesi {m} kg olan bir elektrikli scooter düz bir yolda ilerliyor; hızının zamana bağlı değişimi grafikte verilmiştir. 0–{t1} s aralığında scootera etki eden net kuvvetin yaptığı iş kaç J'dür?",
          "An electric scooter with its rider has a total mass of {m} kg and moves along a level road; the graph shows how its speed changes with time. How much work does the net force on the scooter do between 0 and {t1} s, in J?",
          "Ein Elektroroller hat mit Fahrer eine Masse von {m} kg und fährt auf einer ebenen Straße; das Diagramm zeigt seine Geschwindigkeit in Abhängigkeit von der Zeit. Wie viel Arbeit verrichtet die resultierende Kraft auf den Roller zwischen 0 und {t1} s, in J?")),
        steps: X((w) => [
          w("Grafikten: t = 0'da v₁ = {v1} m/s, t = {t1} s'de v₂ = {v2} m/s.", "From the graph: v₁ = {v1} m/s at t = 0 and v₂ = {v2} m/s at t = {t1} s.", "Aus dem Diagramm: v₁ = {v1} m/s bei t = 0 und v₂ = {v2} m/s bei t = {t1} s."),
          w("W_net = ΔE_k = ½·{m}·({=v2*v2} − {=v1*v1}) = {=m*(v2*v2-v1*v1)/2:0} J.", "W_net = ΔE_k = ½·{m}·({=v2*v2} − {=v1*v1}) = {=m*(v2*v2-v1*v1)/2:0} J.", "W_net = ΔE_kin = ½·{m}·({=v2*v2} − {=v1*v1}) = {=m*(v2*v2-v1*v1)/2:0} J.")]),
      },
      { // k3 tenis topu duvardan geri döner: kinetik enerjideki azalma (yön değişimi enerjiye girmez)
        vars: { m: { values: [55, 56, 60] }, v1: { values: [20, 24, 30] }, v2: { values: [12, 15, 18] } },
        where: ex("m * (v1 * v1 - v2 * v2) / 2000", 2),
        answer: "m * (v1 * v1 - v2 * v2) / 2000", decimals: 2, unit: "J",
        distractors: ["m * (v1 + v2) * (v1 + v2) / 2000", "m * (v1 - v2) * (v1 - v2) / 2000", "m * v1 * v1 / 2000", "m * (v1 * v1 - v2 * v2) / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 140), xw = 292, k = 2;
          s.add(f.duvar(xw, 14, 128, 1), f.text(20, 50, L3(f, "önce", "before", "vorher"), { cls: "mut", halo: true, a: "start" }), f.text(20, 106, L3(f, "sonra", "after", "nachher"), { cls: "mut", halo: true, a: "start" }),
            f.circle(xw - 90, 50, 8, "obj"), f.arrow(xw - 80, 50, xw - 80 + k * v.v1, 50, "acc", 8), f.text(xw - 80, 32, "v₁ = " + f.n(v.v1) + " m/s", { halo: true, a: "start" }),
            f.text(xw - 104, 50, "m = " + f.n(v.m) + " g", { halo: true, a: "end" }),
            f.circle(xw - 20, 106, 8, "obj"), f.arrow(xw - 30, 106, xw - 30 - k * v.v2, 106, "acc", 8), f.text(xw - 36 - k * v.v2, 106, "v₂ = " + f.n(v.v2) + " m/s", { halo: true, a: "end" }));
          return s;
        },
        text: X((w) => w("Kütlesi {m} g olan bir tenis topu, bir duvara dik doğrultuda {v1} m/s süratle çarpıyor ve aynı doğrultuda geri dönerek duvardan {v2} m/s süratle uzaklaşıyor. Çarpışma sırasında topun kinetik enerjisi kaç J azalır?",
          "A tennis ball of mass {m} g hits a wall head-on at {v1} m/s and bounces straight back, moving away from the wall at {v2} m/s. By how many joules does the ball's kinetic energy decrease in the collision?",
          "Ein Tennisball der Masse {m} g trifft senkrecht mit {v1} m/s auf eine Wand und prallt auf derselben Linie mit {v2} m/s zurück. Um wie viel Joule nimmt die kinetische Energie des Balls beim Stoß ab?")),
        steps: X((w) => [
          w("Kinetik enerji yalnız sürate bağlıdır, yön değişimi enerjiye girmez: m = {m} g = {=m/1000:3} kg.", "Kinetic energy depends only on speed; the change of direction does not enter: m = {m} g = {=m/1000:3} kg.", "Die kinetische Energie hängt nur vom Betrag der Geschwindigkeit ab, die Richtungsänderung spielt keine Rolle: m = {m} g = {=m/1000:3} kg."),
          w("Azalma = ½·m·(v₁² − v₂²) = ½·{=m/1000:3}·({=v1*v1} − {=v2*v2}) = {=m*(v1*v1-v2*v2)/2000:2} J.", "Decrease = ½·m·(v₁² − v₂²) = ½·{=m/1000:3}·({=v1*v1} − {=v2*v2}) = {=m*(v1*v1-v2*v2)/2000:2} J.", "Abnahme = ½·m·(v₁² − v₂²) = ½·{=m/1000:3}·({=v1*v1} − {=v2*v2}) = {=m*(v1*v1-v2*v2)/2000:2} J.")]),
      },
      { // k4 hızlı tren: aynı hız artışı için gereken işlerin oranı (v → n·v)
        vars: { n: { values: [2, 3, 4] } },
        answer: "n * n - 1", decimals: 0, unit: "",
        distractors: ["n - 1", "n", "n * n", "n * n + 1"],
        figure: (v, f) => {
          const s = f.svg(340, 120), yr = 96;
          s.add(f.zemin("ray", 10, 330, yr));
          [[60, "v = 0"], [170, "v"], [280, f.n(v.n) + "v"]].forEach(([x, et]) => s.add(f.simgeBuyuk("train", x, yr - 18, 1.4), f.text(x, yr - 52, et, { halo: true })));
          s.add(f.text(115, yr - 70, "W₁", { cls: "b", halo: true }), f.arrow(84, yr - 62, 146, yr - 62, "ln", 7), f.text(225, yr - 70, "W₂", { cls: "b", halo: true }), f.arrow(194, yr - 62, 256, yr - 62, "ln", 7));
          return s;
        },
        text: X((w) => w("Düz bir rayda duran bir hızlı tren önce durgun hâlden v süratine çıkarılıyor; bu sırada trene etki eden net kuvvetin yaptığı iş W₁'dir. Ardından tren v süratinden {n}v süratine çıkarılıyor; bu sırada net kuvvetin yaptığı iş W₂'dir. W₂/W₁ oranı kaçtır?",
          "A high-speed train on a straight track is first brought from rest to speed v; the net force on the train does work W₁. Then the train is brought from speed v to speed {n}v; the net force does work W₂. What is the ratio W₂/W₁?",
          "Ein Hochgeschwindigkeitszug auf gerader Strecke wird zuerst aus dem Stand auf die Geschwindigkeit v gebracht; die resultierende Kraft verrichtet dabei die Arbeit W₁. Danach wird er von v auf {n}v beschleunigt; die resultierende Kraft verrichtet dabei die Arbeit W₂. Wie groß ist das Verhältnis W₂/W₁?")),
        steps: X((w) => [
          w("W₁ = ½·m·v² − 0 = ½·m·v²; W₂ = ½·m·({n}v)² − ½·m·v² = ({=n*n} − 1)·½·m·v².", "W₁ = ½·m·v² − 0 = ½·m·v²; W₂ = ½·m·({n}v)² − ½·m·v² = ({=n*n} − 1)·½·m·v².", "W₁ = ½·m·v² − 0 = ½·m·v²; W₂ = ½·m·({n}v)² − ½·m·v² = ({=n*n} − 1)·½·m·v²."),
          w("W₂/W₁ = {=n*n} − 1 = {=n*n-1}: hız artışı aynı olsa da kinetik enerji sürat karesiyle arttığından ikinci iş daha büyüktür.", "W₂/W₁ = {=n*n} − 1 = {=n*n-1}: kinetic energy grows with the square of speed, so the second stage needs more work.", "W₂/W₁ = {=n*n} − 1 = {=n*n-1}: Die kinetische Energie wächst mit dem Quadrat der Geschwindigkeit, daher braucht die zweite Stufe mehr Arbeit.")]),
      },
      { // k5 tahta bloğu delip geçen mermi (kütle gram): direnç kuvvetinin işinin büyüklüğü
        vars: { m: { values: [5, 8, 10] }, v1: { values: [300, 400, 500] }, v2: { values: [100, 150, 200] } },
        where: ex("m * (v1 * v1 - v2 * v2) / 2000", 0),
        answer: "m * (v1 * v1 - v2 * v2) / 2000", decimals: 0, unit: "J",
        distractors: ["m * (v1 - v2) * (v1 - v2) / 2000", "m * v1 * v1 / 2000", "m * (v1 * v1 - v2 * v2) / 2", "m * (v1 * v1 - v2 * v2) / 1000"],
        figure: (v, f) => {
          const s = f.svg(340, 136), yb = 74, k = 1 / 6;
          s.add(f.ground(130, 230, 118), f.nesne("wood", 150, 40, 44, 78, ""),
            f.rect(18, yb - 3, 16, 6, "obj", 2), f.arrow(40, yb, 40 + k * v.v1, yb, "acc", 8), f.text(40, yb - 18, "v₁ = " + f.n(v.v1) + " m/s", { halo: true, a: "start" }), f.text(26, yb + 20, "m = " + f.n(v.m) + " g", { halo: true, a: "start" }),
            f.rect(214, yb - 3, 16, 6, "obj", 2), f.arrow(236, yb, 236 + k * v.v2, yb, "acc", 8), f.text(236, yb - 18, "v₂ = " + f.n(v.v2) + " m/s", { halo: true, a: "start" }));
          return s;
        },
        text: X((w) => w("Kütlesi {m} g olan bir mermi, {v1} m/s süratle yatay olarak kalın bir tahta bloğa giriyor ve bloğu delip {v2} m/s süratle çıkıyor. Blok içinde mermiye etki eden direnç kuvvetinin yaptığı işin büyüklüğü kaç J'dür? (Merminin yüksekliğindeki değişim önemsizdir.)",
          "A bullet of mass {m} g enters a thick wooden block horizontally at {v1} m/s, passes through it and leaves at {v2} m/s. What is the magnitude of the work done on the bullet by the resistive force inside the block, in J? (The change in the bullet's height is negligible.)",
          "Ein Geschoss der Masse {m} g dringt mit {v1} m/s waagerecht in einen dicken Holzblock ein, durchschlägt ihn und tritt mit {v2} m/s wieder aus. Wie groß ist der Betrag der Arbeit, die die Widerstandskraft im Block am Geschoss verrichtet, in J? (Die Höhenänderung des Geschosses ist vernachlässigbar.)")),
        steps: X((w) => [
          w("m = {m} g = {=m/1000:3} kg. Direnç kuvvetinin işi, merminin kinetik enerjisindeki değişime eşittir.", "m = {m} g = {=m/1000:3} kg. The work of the resistive force equals the change in the bullet's kinetic energy.", "m = {m} g = {=m/1000:3} kg. Die Arbeit der Widerstandskraft ist gleich der Änderung der kinetischen Energie des Geschosses."),
          w("|W| = ½·m·(v₁² − v₂²) = ½·{=m/1000:3}·({=v1*v1} − {=v2*v2}) = {=m*(v1*v1-v2*v2)/2000:0} J.", "|W| = ½·m·(v₁² − v₂²) = ½·{=m/1000:3}·({=v1*v1} − {=v2*v2}) = {=m*(v1*v1-v2*v2)/2000:0} J.", "|W| = ½·m·(v₁² − v₂²) = ½·{=m/1000:3}·({=v1*v1} − {=v2*v2}) = {=m*(v1*v1-v2*v2)/2000:0} J.")]),
      },
    ],
  });

  // ================= 2) enerji-potansiyel-fark =================
  QB.add({
    id: "fiz11-enerji-potansiyel-fark-kolay", ...O, outcome: "FİZ.10.2.4",
    aile: "enerji-potansiyel-fark",
    unit: "J",
    scenarios: [
      { // k1 asansörle kat çıkma (zemin kat 0), kat yüksekliği 3 m
        vars: { m: { values: [50, 60, 70, 80] }, n1: { values: [2, 3, 4] }, n2: { values: [7, 8, 10, 12] } },
        answer: "0.03 * m * (n2 - n1)", decimals: 1, unit: "kJ",
        distractors: ["0.03 * m * n2", "0.03 * m * (n2 - n1 + 1)", "0.003 * m * (n2 - n1)", "0.03 * m * (n2 + n1)"],
        figure: (v, f) => {
          const s = f.svg(340, 196), yg = 182, fh = 12, x1 = 130, x2 = 230, kat = (n) => L3(f, n + ". kat", "floor " + n, n + ". Stock");
          s.add(f.ground(20, 320, yg), f.rect(x1, yg - (v.n2 + 1) * fh, x2 - x1, (v.n2 + 1) * fh, "obj"));
          for (let i = 1; i <= v.n2; i++) s.add(f.line(x1, yg - i * fh, x2, yg - i * fh, "thin"));
          s.add(f.line(x1, yg - v.n1 * fh, x2, yg - v.n1 * fh), f.line(x1, yg - v.n2 * fh, x2, yg - v.n2 * fh),
            f.text(x1 - 8, yg - v.n1 * fh - 6, kat(v.n1), { halo: true, a: "end" }), f.text(x1 - 8, yg - v.n2 * fh - 6, kat(v.n2), { halo: true, a: "end" }),
            f.kisi(160, yg - v.n1 * fh, 11, 1), f.arrow(200, yg - v.n1 * fh - 3, 200, yg - v.n2 * fh + 3, "acc", 7),
            f.dimV(x2 + 10, yg - fh, yg, "3 m", false, true), f.text(x2 + 10, yg - v.n1 * fh - 6, "m = " + f.n(v.m) + " kg", { halo: true, a: "start" }));
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir kişi, katlar arası yüksekliğin 3 m olduğu bir binada asansörle {n1}. kattan {n2}. kata çıkıyor. Kişinin yer çekimi potansiyel enerjisi kaç kJ artar? (g = 10 m/s²; zemin katın numarası 0'dır)",
          "A person of mass {m} kg takes the lift in a building with 3 m between floors, from floor {n1} to floor {n2}. By how many kJ does the person's gravitational potential energy increase? (g = 10 m/s²; the ground floor is number 0)",
          "Eine Person der Masse {m} kg fährt in einem Gebäude mit 3 m Geschosshöhe mit dem Aufzug vom {n1}. in den {n2}. Stock. Um wie viele kJ nimmt ihre potenzielle Energie im Schwerefeld zu? (g = 10 m/s²; das Erdgeschoss hat die Nummer 0)")),
        steps: X((w) => [
          w("Yükselme: Δh = ({n2} − {n1})·3 = {=3*(n2-n1)} m.", "Rise: Δh = ({n2} − {n1})·3 = {=3*(n2-n1)} m.", "Höhenzunahme: Δh = ({n2} − {n1})·3 = {=3*(n2-n1)} m."),
          w("ΔE_p = m·g·Δh = {m}·10·{=3*(n2-n1)} = {=30*m*(n2-n1)} J = {=0.03*m*(n2-n1):1} kJ.", "ΔE_p = m·g·Δh = {m}·10·{=3*(n2-n1)} = {=30*m*(n2-n1)} J = {=0.03*m*(n2-n1):1} kJ.", "ΔE_pot = m·g·Δh = {m}·10·{=3*(n2-n1)} = {=30*m*(n2-n1)} J = {=0.03*m*(n2-n1):1} kJ.")]),
      },
      { // k2 saksı raftan masaya: azalma
        vars: { m: { values: [0.8, 1.2, 1.5, 2] }, h1: { values: [1.8, 2, 2.2] }, h2: { values: [0.7, 0.75, 0.8] } },
        answer: "10 * m * (h1 - h2)", decimals: 2, unit: "J",
        distractors: ["10 * m * h1", "10 * m * h2", "10 * m * (h1 + h2)", "m * (h1 - h2)"],
        figure: (v, f) => {
          const s = f.svg(340, 196), yg = 180, sc = 70, yS = yg - v.h1 * sc, yT = yg - v.h2 * sc;
          const saksi = (x, y, cls) => f.poly([[x - 12, y - 22], [x + 12, y - 22], [x + 8, y], [x - 8, y]], cls);
          s.add(f.ground(10, 330, yg), f.duvar(30, 10, yg, -1), f.rect(30, yS, 78, 6, "obj"), f.line(30, yS + 26, 52, yS + 6, "thin"), saksi(66, yS, "obj"),
            f.text(84, yS - 12, "m = " + f.n(v.m) + " kg", { halo: true, a: "start" }),
            f.rect(210, yT, 100, 7, "obj"), f.line(218, yT + 7, 218, yg), f.line(302, yT + 7, 302, yg), saksi(260, yT, "dash"),
            f.path(`M 70 ${yS - 30} Q 180 ${yS - 50} 254 ${yT - 30}`, "dash"), f.arrow(246, yT - 38, 256, yT - 28, "ln", 7),
            f.dimV(120, yS, yg, "h₁ = " + f.n(v.h1) + " m", false, true), f.dimV(200, yT, yg, "h₂ = " + f.n(v.h2) + " m", true, true));
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir saksı, yerden {h1} m yükseklikteki bir raftan alınıp yerden {h2} m yükseklikteki bir masanın üzerine konuyor. Saksının yer çekimi potansiyel enerjisi kaç J azalır? (g = 10 m/s²)",
          "A flower pot of mass {m} kg is taken from a shelf {h1} m above the floor and put on a table {h2} m above the floor. By how many joules does the pot's gravitational potential energy decrease? (g = 10 m/s²)",
          "Ein Blumentopf der Masse {m} kg wird von einem Regal in {h1} m Höhe über dem Boden genommen und auf einen Tisch in {h2} m Höhe gestellt. Um wie viel Joule nimmt seine potenzielle Energie im Schwerefeld ab? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Potansiyel enerji değişimi yalnız yükseklik farkına bağlıdır: Δh = h₁ − h₂ = {=h1-h2:2} m.", "The change in potential energy depends only on the height difference: Δh = h₁ − h₂ = {=h1-h2:2} m.", "Die Änderung der potenziellen Energie hängt nur vom Höhenunterschied ab: Δh = h₁ − h₂ = {=h1-h2:2} m."),
          w("Azalma = m·g·Δh = {m}·10·{=h1-h2:2} = {=10*m*(h1-h2):2} J.", "Decrease = m·g·Δh = {m}·10·{=h1-h2:2} = {=10*m*(h1-h2):2} J.", "Abnahme = m·g·Δh = {m}·10·{=h1-h2:2} = {=10*m*(h1-h2):2} J.")]),
      },
      { // k3 kuyudan (yerin altı) depoya (yerin üstü): yükseklik farkı h1 + h2
        vars: { V: { values: [200, 300, 500] }, h1: { values: [5, 8, 12] }, h2: { values: [4, 6, 10] } },
        where: "h2 != 2 * h1 && h1 != 2 * h2",
        answer: "V * (h1 + h2) / 100", decimals: 0, unit: "kJ",
        distractors: ["V * h2 / 100", "V * h1 / 100", "V * abs(h2 - h1) / 100", "V * (h1 + h2) / 1000"],
        figure: (v, f) => {
          const s = f.svg(340, 210), yg = 106, sc = 6, wy = yg + v.h1 * sc, tb = yg - v.h2 * sc, tt = tb - 16;
          s.add(f.ground(10, 110, yg), f.ground(150, 330, yg), f.line(110, yg, 110, wy + 12), f.line(150, yg, 150, wy + 12), f.line(110, wy + 12, 150, wy + 12),
            f.rect(111, wy, 38, 11, "liq"), f.line(111, wy, 149, wy, "liq-edge"),
            f.rect(190, tt, 50, 16, "obj", 2), f.line(196, tb, 196, yg), f.line(234, tb, 234, yg),
            f.polyline([[130, wy + 4], [130, tt - 8], [215, tt - 8], [215, tt]], "ln"),
            f.text(248, tt - 14, "V = " + f.n(v.V) + " L", { halo: true, a: "start" }),
            f.dimV(96, yg, wy, "h₁ = " + f.n(v.h1) + " m", true, true), f.dimV(262, tb, yg, "h₂ = " + f.n(v.h2) + " m", false, true));
          return s;
        },
        text: X((w) => w("Bir su pompası, su seviyesi yerin {h1} m altında olan bir kuyudan {V} L suyu, yerden {h2} m yükseklikteki bir depoya çıkarıyor. Suyun yer çekimi potansiyel enerjisi kaç kJ artar? (g = 10 m/s²; 1 L suyun kütlesi 1 kg'dır)",
          "A water pump raises {V} L of water from a well whose water level is {h1} m below the ground to a tank {h2} m above the ground. By how many kJ does the gravitational potential energy of the water increase? (g = 10 m/s²; 1 L of water has a mass of 1 kg)",
          "Eine Wasserpumpe fördert {V} L Wasser aus einem Brunnen, dessen Wasserspiegel {h1} m unter dem Boden liegt, in einen Tank {h2} m über dem Boden. Um wie viele kJ nimmt die potenzielle Energie des Wassers im Schwerefeld zu? (g = 10 m/s²; 1 L Wasser hat die Masse 1 kg)")),
        steps: X((w) => [
          w("Su yerin {h1} m altından yerin {h2} m üstüne çıkar: Δh = h₁ + h₂ = {=h1+h2} m; m = {V} kg.", "The water goes from {h1} m below the ground to {h2} m above it: Δh = h₁ + h₂ = {=h1+h2} m; m = {V} kg.", "Das Wasser steigt von {h1} m unter dem Boden auf {h2} m über dem Boden: Δh = h₁ + h₂ = {=h1+h2} m; m = {V} kg."),
          w("ΔE_p = m·g·Δh = {V}·10·{=h1+h2} = {=10*V*(h1+h2)} J = {=V*(h1+h2)/100} kJ.", "ΔE_p = m·g·Δh = {V}·10·{=h1+h2} = {=10*V*(h1+h2)} J = {=V*(h1+h2)/100} kJ.", "ΔE_pot = m·g·Δh = {V}·10·{=h1+h2} = {=10*V*(h1+h2)} J = {=V*(h1+h2)/100} kJ.")]),
      },
      { // k4 drone: kütle bilinmeden orantı (E ∝ h)
        vars: { E1: { values: [60, 90, 120, 150] }, h1: { values: [10, 15, 20, 30] }, h2: { values: [25, 40, 45, 60] } },
        where: ["h2 > h1", ex("E1 * h2 / h1", 0)],
        answer: "E1 * h2 / h1", decimals: 0, unit: "J",
        distractors: ["E1 * h1 / h2", "E1 + h2 - h1", "E1 * (h2 - h1) / h1", "E1 * h2 * h2 / (h1 * h1)"],
        figure: (v, f) => {
          const s = f.svg(340, 200), yg = 186, sc = 2.4, y1 = yg - v.h1 * sc, y2 = yg - v.h2 * sc;
          s.add(f.ground(10, 330, yg), f.dron(110, y1, ""), f.text(110, y1 - 20, "E₁ = " + f.n(v.E1) + " J", { halo: true }), f.dron(220, y2, ""), f.text(220, y2 - 20, "E₂ = ?", { cls: "b", halo: true }),
            f.dimV(150, y1 + 4, yg, "h₁ = " + f.n(v.h1) + " m", false, true), f.dimV(258, y2 + 4, yg, "h₂ = " + f.n(v.h2) + " m", false, true));
          return s;
        },
        text: X((w) => w("Bir drone (insansız hava aracı), yerden {h1} m yükseklikte havada asılı dururken yere göre yer çekimi potansiyel enerjisi {E1} J'dür. Drone düşey doğrultuda yükselip yerden {h2} m yükseklikte durduğunda yere göre potansiyel enerjisi kaç J olur?",
          "A drone hovering {h1} m above the ground has a gravitational potential energy of {E1} J relative to the ground. The drone rises vertically and hovers {h2} m above the ground. What is its potential energy relative to the ground now, in J?",
          "Eine Drohne schwebt {h1} m über dem Boden und hat bezogen auf den Boden eine potenzielle Energie von {E1} J. Sie steigt senkrecht und schwebt dann {h2} m über dem Boden. Wie groß ist jetzt ihre potenzielle Energie bezogen auf den Boden, in J?")),
        steps: X((w) => [
          w("E_p = m·g·h; kütle değişmediğinden potansiyel enerji yükseklikle doğru orantılıdır: E₂/E₁ = h₂/h₁.", "E_p = m·g·h; the mass does not change, so the potential energy is proportional to the height: E₂/E₁ = h₂/h₁.", "E_pot = m·g·h; die Masse ändert sich nicht, daher ist die potenzielle Energie proportional zur Höhe: E₂/E₁ = h₂/h₁."),
          w("E₂ = E₁·h₂/h₁ = {E1}·{h2}/{h1} = {=E1*h2/h1:0} J.", "E₂ = E₁·h₂/h₁ = {E1}·{h2}/{h1} = {=E1*h2/h1:0} J.", "E₂ = E₁·h₂/h₁ = {E1}·{h2}/{h1} = {=E1*h2/h1:0} J.")]),
      },
      { // k5 yerde yatan türdeş direk dikiliyor: ağırlık merkezi L/2 yükselir
        vars: { m: { values: [20, 30, 40, 50] }, L: { values: [5, 6, 8] } },
        answer: "10 * m * L / 2", decimals: 0, unit: "J",
        distractors: ["10 * m * L", "m * L / 2", "10 * m", "2.5 * m * L"],
        figure: (v, f) => {
          const s = f.svg(340, 200), yg = 186, sc = 18, px = v.L * sc;
          s.add(f.ground(10, 330, yg), f.rect(24, yg - 8, px, 8, "obj"), f.dimH(24, 24 + px, yg - 38, "L = " + f.n(v.L) + " m", false, true),
            f.text(24 + px / 2, yg - 20, "m = " + f.n(v.m) + " kg", { halo: true }),
            f.rect(266, yg - px, 8, px, "obj"), f.arrow(30 + px, yg - 60, 246, yg - 60, "ln", 8));
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg ve uzunluğu {L} m olan türdeş bir direk yerde yatay olarak duruyor. Direk, bir ucu yerde kalacak biçimde döndürülerek düşey konuma getiriliyor. Direğin yer çekimi potansiyel enerjisi kaç J artar? (g = 10 m/s²)",
          "A uniform pole of mass {m} kg and length {L} m lies horizontally on the ground. It is turned about one end, which stays on the ground, until it stands vertically. By how many joules does the pole's gravitational potential energy increase? (g = 10 m/s²)",
          "Ein homogener Mast der Masse {m} kg und der Länge {L} m liegt waagerecht auf dem Boden. Er wird um ein Ende, das auf dem Boden bleibt, gedreht, bis er senkrecht steht. Um wie viel Joule nimmt seine potenzielle Energie im Schwerefeld zu? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Türdeş direğin ağırlık merkezi ortasındadır; yerden yüksekliği yatayken ≈ 0, dikken L/2 = {=L/2:1} m'dir.", "The centre of gravity of the uniform pole is at its middle; its height is ≈ 0 when lying and L/2 = {=L/2:1} m when upright.", "Der Schwerpunkt des homogenen Mastes liegt in seiner Mitte; seine Höhe ist liegend ≈ 0 und stehend L/2 = {=L/2:1} m."),
          w("ΔE_p = m·g·L/2 = {m}·10·{=L/2:1} = {=5*m*L:0} J.", "ΔE_p = m·g·L/2 = {m}·10·{=L/2:1} = {=5*m*L:0} J.", "ΔE_pot = m·g·L/2 = {m}·10·{=L/2:1} = {=5*m*L:0} J.")]),
      },
    ],
  });

  // ================= 3) enerji-isi-kaybi =================
  QB.add({
    id: "fiz11-enerji-isi-kaybi-kolay", ...O, outcome: "FİZ.12.2.4",
    aile: "enerji-isi-kaybi",
    unit: "J",
    scenarios: [
      { // k1 kaydırak: mgh − ½mv²
        vars: { m: { values: [20, 25, 30, 40] }, h: { values: [2.5, 3, 4] }, v: { values: [3, 4, 5] } },
        where: "v * v < 8 * h",
        answer: "10 * m * h - m * v * v / 2", decimals: 0, unit: "J",
        distractors: ["10 * m * h", "m * v * v / 2", "10 * m * h + m * v * v / 2", "10 * m * h - m * v * v"],
        figure: (v, f) => {
          const s = f.svg(340, 196), yb = 176, sc = 28, top = yb - v.h * sc, o = { x0: 110, x1: 330, yb, h: v.h * sc, profil: "rampa", rw: 150 };
          s.add(f.kaykayYolu({ ...o, nesne: [{ x: 124, tur: "kisi", et: "m = " + f.n(v.m) + " kg" }], seviye: [{ y: top, x1: 92, x2: 116 }] }),
            f.dimV(92, top, yb, "h = " + f.n(v.h) + " m", true, true),
            f.arrow(272, yb - 14, 272 + 8 * v.v, yb - 14, "acc", 8), f.text(330, yb - 32, "v = " + f.n(v.v) + " m/s", { halo: true, a: "end" }));
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir çocuk, yerden {h} m yükseklikteki bir kaydırağın tepesinden durgun hâlde kaymaya başlıyor ve kaydırağın alt ucuna {v} m/s süratle ulaşıyor. Kayma sırasında sürtünme nedeniyle ısıya dönüşen enerji kaç J'dür? (g = 10 m/s²; alt ucun yerden yüksekliği önemsizdir)",
          "A child of mass {m} kg starts from rest at the top of a slide {h} m above the ground and reaches the bottom of the slide at {v} m/s. How much energy is turned into heat by friction during the slide, in J? (g = 10 m/s²; the height of the bottom end above the ground is negligible)",
          "Ein Kind der Masse {m} kg startet aus der Ruhe oben auf einer Rutsche in {h} m Höhe über dem Boden und erreicht das untere Ende mit {v} m/s. Wie viel Energie wird beim Rutschen durch Reibung in Wärme umgewandelt, in J? (g = 10 m/s²; die Höhe des unteren Endes über dem Boden ist vernachlässigbar)")),
        steps: X((w) => [
          w("Başta: E₁ = m·g·h = {m}·10·{h} = {=10*m*h:0} J. Sonda: E₂ = ½·m·v² = ½·{m}·{=v*v} = {=m*v*v/2:0} J.", "At the start: E₁ = m·g·h = {m}·10·{h} = {=10*m*h:0} J. At the end: E₂ = ½·m·v² = ½·{m}·{=v*v} = {=m*v*v/2:0} J.", "Am Anfang: E₁ = m·g·h = {m}·10·{h} = {=10*m*h:0} J. Am Ende: E₂ = ½·m·v² = ½·{m}·{=v*v} = {=m*v*v/2:0} J."),
          w("Isıya dönüşen enerji = E₁ − E₂ = {=10*m*h-m*v*v/2:0} J.", "Energy turned into heat = E₁ − E₂ = {=10*m*h-m*v*v/2:0} J.", "In Wärme umgewandelte Energie = E₁ − E₂ = {=10*m*h-m*v*v/2:0} J.")]),
      },
      { // k2 iple sabit süratle inen dağcı: kinetik enerji değişmez, mgΔh ısıya
        vars: { m: { values: [60, 70, 75, 80] }, dh: { values: [15, 20, 25, 30] }, v: { values: [1, 1.5, 2] } },
        answer: "10 * m * dh", decimals: 0, unit: "J",
        distractors: ["5 * m * dh", "m * v * v / 2", "10 * m * dh + m * v * v / 2", "m * dh"],
        figure: (v, f) => {
          const s = f.svg(340, 200), yg = 184, sc = 4.6, top = yg - v.dh * sc, ym = (top + yg) / 2;
          s.add(f.ground(10, 330, yg), f.rect(20, top, 100, yg - top, "obj"), f.dot(122, top + 2, 3), f.line(124, top + 2, 128, yg),
            f.kisi(142, ym + 20, 40, -1), f.arrow(172, ym - 22, 172, ym + 16, "acc", 8), f.text(180, ym - 14, "v = " + f.n(v.v) + " m/s", { halo: true, a: "start" }),
            f.text(180, ym + 12, "m = " + f.n(v.m) + " kg", { halo: true, a: "start" }),
            f.dashed(124, top, 262, top), f.dimV(262, top, yg, "Δh = " + f.n(v.dh) + " m", false, true));
          return s;
        },
        text: X((w) => w("Kütlesi donanımıyla birlikte {m} kg olan bir dağcı, {dh} m yüksekliğindeki bir kayalığın tepesinden dibine iple, sabit {v} m/s süratle iniyor. İnişte ip ve iniş aletindeki sürtünme nedeniyle ısıya dönüşen enerji kaç J'dür? (g = 10 m/s²)",
          "A climber whose mass with equipment is {m} kg descends on a rope from the top to the foot of a {dh} m high cliff at a constant speed of {v} m/s. How much energy is turned into heat by friction in the rope and the descender during the descent, in J? (g = 10 m/s²)",
          "Eine Kletterin, die mit Ausrüstung {m} kg wiegt, seilt sich mit konstant {v} m/s von der Spitze bis zum Fuß einer {dh} m hohen Felswand ab. Wie viel Energie wird dabei durch Reibung in Seil und Abseilgerät in Wärme umgewandelt, in J? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Sürat sabit olduğundan kinetik enerji değişmez; kaybolan mekanik enerji yalnız potansiyel enerjideki azalmadır.", "The speed is constant, so the kinetic energy does not change; the mechanical energy lost is only the decrease in potential energy.", "Die Geschwindigkeit ist konstant, die kinetische Energie ändert sich also nicht; die verlorene mechanische Energie ist nur die Abnahme der potenziellen Energie."),
          w("Isı = m·g·Δh = {m}·10·{dh} = {=10*m*dh:0} J.", "Heat = m·g·Δh = {m}·10·{dh} = {=10*m*dh:0} J.", "Wärme = m·g·Δh = {m}·10·{dh} = {=10*m*dh:0} J.")]),
      },
      { // k3 yatay zeminde kayıp duran koli: ½mv² (yol bilgisi gereksiz)
        vars: { m: { values: [4, 6, 8, 10] }, v: { values: [2, 3, 4, 5] }, x: { values: [2, 3, 4, 5] } },
        answer: "m * v * v / 2", decimals: 0, unit: "J",
        distractors: ["m * v * v", "m * v / 2", "10 * m * x", "m * v * v / 2 + 10 * m * x"],
        figure: (v, f) => {
          const s = f.svg(340, 170), yg = 110, sc = 50, x0 = 30, x2 = x0 + v.x * sc;
          s.add(f.zemin("beton", 10, 330, yg), f.nesne("parcel", x0, yg - 30, 40, 30, ""), f.rect(x2, yg - 30, 40, 30, "dash"),
            f.text(x0 + 20, 48, "m = " + f.n(v.m) + " kg", { halo: true }), f.arrow(x0 + 20, 66, x0 + 20 + 12 * v.v, 66, "acc", 8), f.text(x0 + 26 + 12 * v.v, 66, "v = " + f.n(v.v) + " m/s", { halo: true, a: "start" }),
            f.dimH(x0, x2, yg + 34, "x = " + f.n(v.x) + " m", true, true));
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir koli, yatay bir depo zemininde {v} m/s süratle kaymaya başlıyor ve {x} m yol aldıktan sonra duruyor. Bu sürede sürtünme nedeniyle ısıya dönüşen enerji kaç J'dür?",
          "A parcel of mass {m} kg starts sliding at {v} m/s on the horizontal floor of a warehouse and stops after travelling {x} m. How much energy is turned into heat by friction during this time, in J?",
          "Ein Paket der Masse {m} kg beginnt mit {v} m/s über den waagerechten Boden eines Lagers zu rutschen und bleibt nach {x} m stehen. Wie viel Energie wird dabei durch Reibung in Wärme umgewandelt, in J?")),
        steps: X((w) => [
          w("Zemin yatay, yükseklik değişmez; koli durduğunda kinetik enerjisinin tamamı ısıya dönüşmüştür (yolun uzunluğu sonucu değiştirmez).", "The floor is horizontal, so the height does not change; when the parcel stops, all its kinetic energy has become heat (the distance does not change the result).", "Der Boden ist waagerecht, die Höhe ändert sich nicht; wenn das Paket stillsteht, ist seine gesamte kinetische Energie in Wärme umgewandelt (die Strecke ändert das Ergebnis nicht)."),
          w("Isı = ½·m·v² = ½·{m}·{=v*v} = {=m*v*v/2:0} J.", "Heat = ½·m·v² = ½·{m}·{=v*v} = {=m*v*v/2:0} J.", "Wärme = ½·m·v² = ½·{m}·{=v*v} = {=m*v*v/2:0} J.")]),
      },
      { // k4 düşey yukarı atılan voleybol topu, hava direnci: ½mv₀² − mgh
        vars: { m: { values: [0.26, 0.27, 0.28] }, v0: { values: [12, 14, 16] }, h: { values: [5, 6, 7, 8] } },
        where: "v0 * v0 / 2 - 10 * h >= 10",
        answer: "m * v0 * v0 / 2 - 10 * m * h", decimals: 2, unit: "J",
        distractors: ["m * v0 * v0 / 2", "10 * m * h", "m * v0 * v0 / 2 + 10 * m * h", "m * v0 * v0 - 10 * m * h"],
        figure: (v, f) => {
          const s = f.svg(340, 196), yg = 186, y0 = yg - 10, sc = 13, top = y0 - v.h * sc;
          s.add(f.ground(10, 330, yg), f.circle(120, y0, 9, "obj"), f.arrow(120, y0 - 14, 120, y0 - 54, "acc", 8), f.text(128, y0 - 40, "v₀ = " + f.n(v.v0) + " m/s", { halo: true, a: "start" }),
            f.text(104, y0, "m = " + f.n(v.m) + " kg", { halo: true, a: "end" }),
            f.circle(120, top, 9, "dash"), f.dashed(132, top, 250, top), f.dashed(132, y0, 250, y0), f.dimV(250, top, y0, "h = " + f.n(v.h) + " m", false, true));
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir voleybol topu, düşey yukarı {v0} m/s süratle atılıyor ve atıldığı noktadan en çok {h} m yükseliyor. Top yükselirken hava direnci nedeniyle ısıya dönüşen enerji kaç J'dür? (g = 10 m/s²)",
          "A volleyball of mass {m} kg is thrown vertically upward at {v0} m/s and rises at most {h} m above the point of release. How much energy is turned into heat by air resistance while the ball rises, in J? (g = 10 m/s²)",
          "Ein Volleyball der Masse {m} kg wird mit {v0} m/s senkrecht nach oben geworfen und steigt höchstens {h} m über den Abwurfpunkt. Wie viel Energie wird beim Steigen durch den Luftwiderstand in Wärme umgewandelt, in J? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Atılışta: E₁ = ½·m·v₀² = ½·{m}·{=v0*v0} = {=m*v0*v0/2:2} J. Tepede (v = 0): E₂ = m·g·h = {m}·10·{h} = {=10*m*h:2} J.", "At release: E₁ = ½·m·v₀² = ½·{m}·{=v0*v0} = {=m*v0*v0/2:2} J. At the top (v = 0): E₂ = m·g·h = {m}·10·{h} = {=10*m*h:2} J.", "Beim Abwurf: E₁ = ½·m·v₀² = ½·{m}·{=v0*v0} = {=m*v0*v0/2:2} J. Oben (v = 0): E₂ = m·g·h = {m}·10·{h} = {=10*m*h:2} J."),
          w("Isı = E₁ − E₂ = {=m*v0*v0/2-10*m*h:2} J.", "Heat = E₁ − E₂ = {=m*v0*v0/2-10*m*h:2} J.", "Wärme = E₁ − E₂ = {=m*v0*v0/2-10*m*h:2} J.")]),
      },
      { // k5 bırakılıp seken basketbol topu: mg(h1 − h2)
        vars: { m: { values: [0.6, 0.62, 0.65] }, h1: { values: [1.5, 1.8, 2] }, h2: { values: [0.9, 1, 1.2] } },
        where: "h1 != 2 * h2",
        answer: "10 * m * (h1 - h2)", decimals: 2, unit: "J",
        distractors: ["10 * m * h1", "10 * m * h2", "10 * m * (h1 + h2)", "m * (h1 - h2)"],
        figure: (v, f) => {
          const s = f.svg(340, 196), yg = 182, sc = 64, y1 = yg - v.h1 * sc, y2 = yg - v.h2 * sc;
          s.add(f.ground(10, 330, yg), f.circle(110, y1, 10, "obj"), f.text(124, y1 - 6, "m = " + f.n(v.m) + " kg", { halo: true, a: "start" }),
            f.dashed(110, y1 + 10, 170, yg - 1), f.dashed(170, yg - 1, 230, y2 + 10), f.circle(230, y2, 10, "dash"),
            f.dimV(80, y1, yg, "h₁ = " + f.n(v.h1) + " m", true, true), f.dimV(262, y2, yg, "h₂ = " + f.n(v.h2) + " m", false, true));
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir basketbol topu yerden {h1} m yükseklikten serbest bırakılıyor; yere çarpıp sektikten sonra en çok {h2} m yüksekliğe çıkabiliyor. Bu süreçte ısıya ve sese dönüşen toplam enerji kaç J'dür? (g = 10 m/s²; hava direnci önemsizdir)",
          "A basketball of mass {m} kg is released from rest {h1} m above the ground; after hitting the ground and bouncing, it rises to a height of at most {h2} m. How much energy in total is turned into heat and sound in this process, in J? (g = 10 m/s²; air resistance is negligible)",
          "Ein Basketball der Masse {m} kg wird aus {h1} m Höhe über dem Boden losgelassen; nach dem Aufprall springt er höchstens auf {h2} m Höhe zurück. Wie viel Energie wird dabei insgesamt in Wärme und Schall umgewandelt, in J? (g = 10 m/s²; Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("En üst noktalarda top durgundur; mekanik enerji yalnız potansiyel enerjidir: E₁ = m·g·h₁, E₂ = m·g·h₂.", "At both highest points the ball is at rest; its mechanical energy is only potential energy: E₁ = m·g·h₁, E₂ = m·g·h₂.", "An beiden höchsten Punkten ruht der Ball; seine mechanische Energie ist nur potenzielle Energie: E₁ = m·g·h₁, E₂ = m·g·h₂."),
          w("Kayıp = m·g·(h₁ − h₂) = {m}·10·{=h1-h2:1} = {=10*m*(h1-h2):2} J.", "Loss = m·g·(h₁ − h₂) = {m}·10·{=h1-h2:1} = {=10*m*(h1-h2):2} J.", "Verlust = m·g·(h₁ − h₂) = {m}·10·{=h1-h2:1} = {=10*m*(h1-h2):2} J.")]),
      },
    ],
  });
})();
