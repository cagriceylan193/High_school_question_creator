// FİZİK · vektörler (9. sınıf; Maarif 9.2.3–9.2.4) — aile-35 kalıpları (K14 parti 32, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile35.js) yeniden hesaplar.
//   aile35-nehir: akıntı ve tekne (aynı doğrultuda, zıt yönde, dik) hızlarının bileşkesi (orta)
//   aile35-rota: yol, yer değiştirme, ortalama sürat ve ortalama hız (orta)
//   aile35-skaler-kat: kareli zeminde vektörlerin skaler katı, farkı ve bileşkesi (orta)
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const r2 = (x) => Math.round(x * 100) / 100;

  // ---------- şekil: akıntıda tekne / rüzgârda dron ----------
  // o: {mod: aynı | zit | dik, sc (px/birim), vb, vc, birim, vbEt, vcEt, rEt, obj: tekne | dron}
  function nehirFig(f, o) {
    const s = f.svg(340, 170), sc = o.sc;
    const govde = (x, y) => (o.obj === "dron" ? f.dron(x, y - 8, "") : f.poly([[x - 22, y - 8], [x + 22, y - 8], [x + 14, y + 6], [x - 14, y + 6]]) + f.line(x, y - 8, x, y - 24));
    if (o.mod === "dik") {
      const sd = Math.min(100 / Math.max(o.vbDraw || o.vb, 1), 140 / Math.max(o.vc, 1));
      const x0 = 130, y0 = 118, xe = x0 + o.vc * sd, ye = y0 - (o.vbDraw || o.vb) * sd;
      s.add(govde(x0, y0 + 24));
      s.add(f.vektorOk(x0, y0, x0, ye, "", { nokta: 0 }), f.vektorOk(x0, y0, xe, y0, "", { nokta: 0, cls: "ln" }), f.dashed(x0, ye, xe, ye), f.dashed(xe, y0, xe, ye));
      s.add(f.vektorOk(x0, y0, xe, ye, "", { nokta: 0, cls: "ln thick" }));
      s.add(f.text(x0 - 8, (y0 + ye) / 2, o.vbEt, { a: "end", halo: true }), f.text(x0 + 30, y0 + 16, o.vcEt, { a: "start", halo: true }), f.text(xe + 14, (y0 + ye) / 2, o.rEt, { a: "start", halo: true }));
      if (o.vbDraw) s.add(f.text(332, 164, FC(f, "Şekil ölçekli değildir", "Figure not to scale", "Abbildung nicht maßstäblich"), { a: "end", cls: "mut", size: 11 }));
      return s;
    }
    if (o.mod === "bant") {
      s.add(f.rect(24, 98, 292, 16, "obj", 8), f.circle(32, 106, 5), f.circle(308, 106, 5), f.kisi(110, 98, 46, 1));
      s.add(f.vektorOk(130, 52, 130 + o.vb * sc, 52, "", { nokta: 0 }), f.text(130 + o.vb * sc / 2, 36, o.vbEt, { halo: true }));
      s.add(f.vektorOk(296, 134, 296 - o.vc * sc, 134, "", { nokta: 0, cls: "ln" }), f.text(296 - o.vc * sc / 2, 150, o.vcEt, { halo: true }));
      s.add(f.text(326, 78, o.rEt, { a: "end", halo: true }));
      return s;
    }
    const yb = 150, yt = 18, xb = 36;
    s.add(f.line(14, yt, 326, yt, "ln thick"), f.line(14, yb, 326, yb, "ln thick"));
    const x0 = 70;
    if (o.mod === "aynı") {
      s.add(govde(x0, 66));
      s.add(f.vektorOk(x0 + 30, 66, x0 + 30 + o.vb * sc, 66, "", { nokta: 0 }), f.vektorOk(x0 + 30, 110, x0 + 30 + o.vc * sc, 110, "", { nokta: 0, cls: "ln" }));
      s.add(f.text(x0 + 30 + o.vb * sc / 2, 50, o.vbEt, { halo: true }), f.text(x0 + 30 + o.vc * sc / 2, 126, o.vcEt, { halo: true }));
    } else {
      const xr = 300;
      s.add(govde(x0, 66));
      s.add(f.vektorOk(x0 + 30, 66, x0 + 30 + o.vb * sc, 66, "", { nokta: 0 }), f.vektorOk(xr, 110, xr - o.vc * sc, 110, "", { nokta: 0, cls: "ln" }));
      s.add(f.text(x0 + 30 + o.vb * sc / 2, 50, o.vbEt, { halo: true }), f.text(xr - o.vc * sc / 2, 126, o.vcEt, { halo: true }));
    }
    s.add(f.text(326, 84, o.rEt, { a: "end", halo: true }));
    return s;
  }

  // ======================= 1) akıntıda / rüzgârda hız bileşkesi =======================
  {
    const T4 = { i: { values: [1, 2, 3, 4] }, vb: "pick(i, 12, 15, 6, 24)", vc: "pick(i, 5, 8, 8, 7)", R: "pick(i, 13, 17, 10, 25)" };
    const T4m = { i: { values: [1, 2, 3, 4] }, vb: "pick(i, 3, 4, 12, 8)", vc: "pick(i, 4, 3, 5, 6)", R: "pick(i, 5, 5, 13, 10)" };
    QB.add({
      id: "fiz9-vektor-nehir-bilesik-hiz-orta", subject: "fizik", topic: "vektor", grade: 9, level: 2,
      aile: "aile35-nehir", unit: U("km/h"), decimals: 0,
      scenarios: [
        { // k1 akıntı yönünde
          vars: { vb: { values: [6, 8, 10, 12] }, vc: { values: [2, 3, 4, 5] } }, answer: "vb + vc",
          distractors: ["vb - vc", "sqrt(vb^2 + vc^2)", "vb * vc", "(vb + vc) / 2", "vb"],
          figure: (v, f) => nehirFig(f, { mod: "aynı", sc: 8, vb: v.vb, vc: v.vc, vbEt: FC(f, "tekne: ", "boat: ", "Boot: ") + f.n(v.vb) + " km/h", vcEt: FC(f, "akıntı: ", "current: ", "Strömung: ") + f.n(v.vc) + " km/h", rEt: FC(f, "kıyıya göre: ?", "w.r.t. bank: ?", "bez. Ufer: ?") }),
          text: X((w) => w("Bir nehirde akıntının hızı {vc} km/h'tir. Durgun suya göre {vb} km/h hızla giden bir tekne akıntı yönünde ilerliyor. Teknenin kıyıdaki sabit bir gözlemciye göre hızı kaç km/h'tir?",
            "The current in a river flows at {vc} km/h. A boat that moves at {vb} km/h relative to still water travels in the direction of the current. What is the velocity of the boat relative to a fixed observer on the bank, in km/h?",
            "Die Strömung eines Flusses beträgt {vc} km/h. Ein Boot, das relativ zum ruhenden Wasser {vb} km/h fährt, fährt in Strömungsrichtung. Wie groß ist die Geschwindigkeit des Bootes relativ zu einem ruhenden Beobachter am Ufer, in km/h?")),
          steps: X((w) => [
            w("Aynı doğrultu ve aynı yönde vektörler cebirsel olarak toplanır.", "Vectors along the same line and in the same direction add algebraically.", "Vektoren auf derselben Geraden und in gleicher Richtung addieren sich algebraisch."),
            w("v = {vb} + {vc} = {=vb+vc:0} km/h.", "v = {vb} + {vc} = {=vb+vc:0} km/h.", "v = {vb} + {vc} = {=vb+vc:0} km/h.")]),
        },
        { // k2 yürüyen bant, zıt yön
          vars: { vb: { values: [5, 6] }, vc: { values: [2, 3, 4] } }, answer: "vb - vc",
          distractors: ["vb + vc", "sqrt(vb^2 + vc^2)", "sqrt(vb^2 - vc^2)", "(vb - vc) * 2", "vb"],
          figure: (v, f) => nehirFig(f, { mod: "bant", sc: 9, vb: v.vb, vc: v.vc, vbEt: FC(f, "yolcu (banta göre): ", "passenger (rel. to belt): ", "Fahrgast (rel. Band): ") + f.n(v.vb) + " km/h", vcEt: FC(f, "bant: ", "belt: ", "Band: ") + f.n(v.vc) + " km/h", rEt: FC(f, "yere göre: ?", "w.r.t. ground: ?", "bez. Boden: ?") }),
          text: X((w) => w("Bir havalimanında yürüyen bant yere göre {vc} km/h hızla ilerliyor. Bir yolcu bantta, banda göre {vb} km/h hızla bandın hareket yönünün tersine yürüyor. Yolcunun yere göre hızının büyüklüğü kaç km/h'tir?",
            "At an airport a moving walkway travels at {vc} km/h relative to the ground. A passenger walks on it against its direction of motion at {vb} km/h relative to the walkway. What is the magnitude of the passenger's velocity relative to the ground, in km/h?",
            "Auf einem Flughafen bewegt sich ein Laufband mit {vc} km/h relativ zum Boden. Ein Fahrgast geht auf dem Band entgegen seiner Bewegungsrichtung mit {vb} km/h relativ zum Band. Wie groß ist der Betrag der Geschwindigkeit des Fahrgastes relativ zum Boden, in km/h?")),
          steps: X((w) => [
            w("Zıt yönlü, aynı doğrultulu vektörlerde büyüklükler çıkarılır; bileşke büyük olanın yönündedir.", "For opposite vectors on the same line the magnitudes are subtracted; the resultant points along the larger one.", "Bei entgegengesetzten Vektoren auf derselben Geraden werden die Beträge subtrahiert; die Resultierende zeigt in Richtung des größeren."),
            w("v = {vb} − {vc} = {=vb-vc:0} km/h.", "v = {vb} − {vc} = {=vb-vc:0} km/h.", "v = {vb} − {vc} = {=vb-vc:0} km/h.")]),
        },
        { // k3 dik: bileşke hız
          vars: T4, answer: "R",
          distractors: ["vb + vc", "abs(vb - vc)", "(vb + vc) / 2", "sqrt(vb * vc)", "vb^2 + vc^2"],
          figure: (v, f) => nehirFig(f, { mod: "dik", vb: v.vb, vc: v.vc, vbEt: FC(f, "tekne: ", "boat: ", "Boot: ") + f.n(v.vb) + " km/h", vcEt: FC(f, "akıntı: ", "current: ", "Strömung: ") + f.n(v.vc) + " km/h", rEt: "v = ?" }),
          text: X((w) => w("Akıntı hızı {vc} km/h olan bir nehirde, durgun suya göre {vb} km/h hızla giden bir motorlu tekne baş kısmı akıntıya tam dik olacak şekilde karşıya yöneliyor. Teknenin kıyıya göre hızının büyüklüğü kaç km/h'tir?",
            "In a river with a current of {vc} km/h, a motor boat moving at {vb} km/h relative to still water points exactly perpendicular to the current. What is the magnitude of the boat's velocity relative to the bank, in km/h?",
            "In einem Fluss mit {vc} km/h Strömung hält ein Motorboot mit {vb} km/h relativ zum ruhenden Wasser den Bug genau senkrecht zur Strömung. Wie groß ist der Betrag der Geschwindigkeit des Bootes relativ zum Ufer, in km/h?")),
          steps: X((w) => [
            w("Birbirine dik iki vektörün bileşkesi dik üçgenin hipotenüsüdür.", "The resultant of two perpendicular vectors is the hypotenuse of a right triangle.", "Die Resultierende zweier senkrechter Vektoren ist die Hypotenuse eines rechtwinkligen Dreiecks."),
            w("v = √({vb}² + {vc}²) = √{=vb^2+vc^2:0} = {R} km/h.", "v = √({vb}² + {vc}²) = √{=vb^2+vc^2:0} = {R} km/h.", "v = √({vb}² + {vc}²) = √{=vb^2+vc^2:0} = {R} km/h.")]),
        },
        { // k4 ters, dik: tekne hızı isteniyor (m/s)
          vars: T4m, unit: U("m/s"), answer: "vb",
          distractors: ["R - vc", "R + vc", "sqrt(R^2 + vc^2)", "R", "R * vc / (R + vc)"],
          figure: (v, f) => nehirFig(f, { mod: "dik", vbDraw: 1.2 * v.vc, vb: v.vb, vc: v.vc, vbEt: "v_b = ?", vcEt: FC(f, "akıntı: ", "current: ", "Strömung: ") + f.n(v.vc) + " m/s", rEt: FC(f, "kıyıya göre: ", "w.r.t. bank: ", "bez. Ufer: ") + f.n(v.R) + " m/s" }),
          text: X((w) => w("Akıntı hızı {vc} m/s olan bir ırmakta bir kayakçı, kayığını akıntıya dik doğrultuda sürüyor. Kayığın kıyıya göre hızının büyüklüğü {R} m/s ölçülüyor. Kayığın durgun suya göre hızı kaç m/s'dir?",
            "On a stream with a current of {vc} m/s a rower steers the boat perpendicular to the current. The boat's speed relative to the bank is measured as {R} m/s. What is the boat's speed relative to still water, in m/s?",
            "Auf einem Fluss mit {vc} m/s Strömung rudert ein Ruderer sein Boot senkrecht zur Strömung. Der Betrag der Geschwindigkeit des Bootes relativ zum Ufer wird mit {R} m/s gemessen. Wie groß ist die Geschwindigkeit des Bootes relativ zum ruhenden Wasser, in m/s?")),
          steps: X((w) => [
            w("Dik bileşenler: v_kıyı² = v_b² + v_akıntı².", "Perpendicular components: v_bank² = v_b² + v_current².", "Senkrechte Komponenten: v_Ufer² = v_b² + v_Strömung²."),
            w("v_b = √({R}² − {vc}²) = √{=R^2-vc^2:0} = {vb} m/s.", "v_b = √({R}² − {vc}²) = √{=R^2-vc^2:0} = {vb} m/s.", "v_b = √({R}² − {vc}²) = √{=R^2-vc^2:0} = {vb} m/s.")]),
        },
        { // k5 dron + rüzgâr, zıt yön: rüzgâr hızı isteniyor
          vars: { vd: { values: [12, 15, 20] }, vw: { values: [3, 5, 6, 8] }, R: "vd - vw" }, unit: U("m/s"), answer: "vw",
          distractors: ["vd + R", "R", "vd", "sqrt(vd^2 - R^2)", "vd * R / (vd + R)"],
          figure: (v, f) => nehirFig(f, { mod: "zıt", obj: "dron", sc: 8, vb: v.vd, vc: v.vw, vbEt: FC(f, "dron: ", "drone: ", "Drohne: ") + f.n(v.vd) + " m/s", vcEt: FC(f, "rüzgâr: ?", "wind: ?", "Wind: ?"), rEt: FC(f, "yere göre: ", "w.r.t. ground: ", "bez. Boden: ") + f.n(v.R) + " m/s" }),
          text: X((w) => w("Havada durgun iken {vd} m/s sürate ulaşabilen bir dron, tam karşıdan esen sabit bir rüzgâra karşı uçuyor ve yere göre {R} m/s hızla ilerliyor. Rüzgârın hızı kaç m/s'dir?",
            "A drone that can reach {vd} m/s in still air flies directly into a steady head wind and moves at {R} m/s relative to the ground. What is the wind speed, in m/s?",
            "Eine Drohne, die in ruhender Luft {vd} m/s erreicht, fliegt direkt gegen einen gleichmäßigen Gegenwind und bewegt sich mit {R} m/s relativ zum Boden. Wie groß ist die Windgeschwindigkeit, in m/s?")),
          steps: X((w) => [
            w("Karşıdan esen rüzgârda yere göre hız, dron hızından rüzgâr hızı çıkarılarak bulunur: R = v_d − v_r.", "Against a head wind the ground speed is the drone's speed minus the wind speed: R = v_d − v_w.", "Bei Gegenwind ist die Bodengeschwindigkeit gleich Drohnengeschwindigkeit minus Windgeschwindigkeit: R = v_d − v_w."),
            w("v_r = {vd} − {R} = {vw} m/s.", "v_w = {vd} − {R} = {vw} m/s.", "v_w = {vd} − {R} = {vw} m/s.")]),
        },
      ],
    });
  }

  // ---------- şekil: izlenen rota (yol ve yer değiştirme) ----------
  // o: {legs: [[dx, dy] (birim; +x doğu, +y kuzey)], birim: "km"|"m", q: yer değiştirme etiketi, legEt: [..], nok: ["A","B",...]}
  function rotaFig(f, o) {
    const s = f.svg(340, 190), P = [[0, 0]];
    for (const [dx, dy] of o.legs) { const p = P[P.length - 1]; P.push([p[0] + dx, p[1] + dy]); }
    const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
    const sc = Math.min(210 / Math.max(w, 1), 100 / Math.max(h, 1), 22);
    const ox = 70 + (210 - w * sc) / 2 - Math.min(...xs) * sc, oy = 34 + (100 - h * sc) / 2 + Math.max(...ys) * sc;
    const pts = P.map(([x, y]) => [ox + x * sc, oy - y * sc]);
    const cx = pts.reduce((t, p) => t + p[0], 0) / pts.length, cy = pts.reduce((t, p) => t + p[1], 0) / pts.length;
    s.add(f.polyline(pts, "plot"), f.dashed(pts[0][0], pts[0][1], pts[pts.length - 1][0], pts[pts.length - 1][1]));
    const dir = (i) => { const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; };
    pts.forEach(([x, y], i) => {
      let off;
      if (i === 0) { const d = dir(0); off = [-d[0], -d[1]]; } else if (i === pts.length - 1) off = dir(i - 1);
      else { const a = dir(i - 1), b = dir(i); off = [a[0] - b[0], a[1] - b[1]]; }
      const L = Math.hypot(off[0], off[1]) || 1;
      s.add(f.dot(x, y, 3.5), f.text(x + off[0] / L * 13, y + off[1] / L * 13, o.nok[i], { halo: true }));
    });
    o.legEt.forEach((t, i) => {
      const a = pts[i], b = pts[i + 1], d = dir(i), n = [-d[1], d[0]], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      const sg = (n[0] * (mx - cx) + n[1] * (my - cy)) >= 0 ? 1 : -1, horiz = Math.abs(d[0]) > Math.abs(d[1]);
      s.add(horiz ? f.text(mx, my + sg * n[1] * 14, t, { halo: true }) : f.text(mx + sg * n[0] * 8, my, t, { a: sg * n[0] > 0 ? "start" : "end", halo: true }));
    });
    s.add(f.arrow(322, 58, 322, 30, "ln", 7), f.text(322, 20, FC(f, "K", "N", "N")));
    if (o.q) s.add(f.text(332, 180, o.q, { a: "end", cls: "mut", halo: true }));
    return s;
  }

  // ======================= 2) yol - yer değiştirme: ortalama sürat ve ortalama hız =======================
  {
    const TR = { i: { values: [1, 2, 3, 4, 5] }, a: "pick(i, 3, 6, 5, 8, 9)", b: "pick(i, 4, 8, 12, 6, 12)", R: "pick(i, 5, 10, 13, 10, 15)" };
    const dis = (f, x) => f.n(x);
    QB.add({
      id: "fiz9-vektor-ortalama-surat-hiz-rota-orta", subject: "fizik", topic: "vektor", grade: 9, level: 2,
      aile: "aile35-rota", unit: U("km/h"), decimals: 1,
      scenarios: [
        { // k1 L rota, ortalama hız büyüklüğü
          vars: { ...TR, t: { values: [1, 2, 5] } }, answer: "R / t",
          distractors: ["(a + b) / t", "(a + b) / (2 * t)", "R / (2 * t)", "(b - a) / t", "R * t"],
          figure: (v, f) => rotaFig(f, { legs: [[v.a, 0], [0, v.b]], nok: ["A", "B", "C"], legEt: [f.n(v.a) + " km", f.n(v.b) + " km"], legSide: ["D", "R"], q: FC(f, "toplam süre: ", "total time: ", "Gesamtzeit: ") + f.n(v.t) + " h" }),
          text: X((w) => w("Bir bisikletçi A noktasından çıkıp doğuya {a} km, hemen ardından kuzeye {b} km gidiyor ve C noktasında durarak toplam {t} saat sürüyor. Bisikletçinin ortalama hızının büyüklüğü kaç km/h'tir?",
            "A cyclist leaves point A, rides {a} km east and then {b} km north, and stops at point C after a total of {t} h. What is the magnitude of the cyclist's average velocity, in km/h?",
            "Ein Radfahrer startet in A, fährt {a} km nach Osten und dann {b} km nach Norden und hält in C nach insgesamt {t} h. Wie groß ist der Betrag der Durchschnittsgeschwindigkeit des Radfahrers, in km/h?")),
          steps: X((w) => [
            w("Yer değiştirme, başlangıçtan sona çizilen vektördür: |Δr| = √({a}² + {b}²) = {R} km.", "The displacement is the vector from start to end: |Δr| = √({a}² + {b}²) = {R} km.", "Die Verschiebung ist der Vektor vom Start zum Ziel: |Δr| = √({a}² + {b}²) = {R} km."),
            w("Ortalama hız büyüklüğü = |Δr| / t = {R} / {t} = {=R/t:1} km/h.", "Average velocity magnitude = |Δr| / t = {R} / {t} = {=R/t:1} km/h.", "Betrag der Durchschnittsgeschwindigkeit = |Δr| / t = {R} / {t} = {=R/t:1} km/h.")]),
        },
        { // k2 üç parçalı zigzag, ortalama sürat
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [3, 4, 6] }, c: { values: [2, 3, 5] }, t: { values: [1, 2, 4] } }, answer: "(a + b + c) / t",
          distractors: ["sqrt((a + c)^2 + b^2) / t", "(a + c) / t", "(a + b + c) / (2 * t)", "(a + b) / t", "(a + b + c) * t"],
          figure: (v, f) => rotaFig(f, { legs: [[v.a, 0], [0, v.b], [v.c, 0]], nok: ["A", "B", "C", "D"], legEt: [f.n(v.a) + " km", f.n(v.b) + " km", f.n(v.c) + " km"], legSide: ["D", "L", "U"], q: FC(f, "toplam süre: ", "total time: ", "Gesamtzeit: ") + f.n(v.t) + " h" }),
          text: X((w) => w("Bir koşucu A noktasından başlayıp doğuya {a} km, kuzeye {b} km ve yeniden doğuya {c} km koşuyor; D noktasında bitirdiğinde {t} saat geçmiş oluyor. Koşucunun ortalama sürati kaç km/h'tir?",
            "A runner starts at point A and runs {a} km east, {b} km north and then {c} km east again, finishing at point D after {t} h. What is the runner's average speed, in km/h?",
            "Ein Läufer startet in A und läuft {a} km nach Osten, {b} km nach Norden und dann wieder {c} km nach Osten; in D kommt er nach {t} h an. Wie groß ist die Durchschnittsgeschwindigkeit (Durchschnittsbetrag, Sürat) des Läufers, in km/h?")),
          steps: X((w) => [
            w("Ortalama sürat, alınan toplam yolun süreye oranıdır (skalerdir). Toplam yol = {a} + {b} + {c} = {=a+b+c:0} km.", "Average speed is the total path length divided by the time (a scalar). Total path = {a} + {b} + {c} = {=a+b+c:0} km.", "Die mittlere Bahngeschwindigkeit ist die gesamte Weglänge geteilt durch die Zeit (ein Skalar). Gesamtweg = {a} + {b} + {c} = {=a+b+c:0} km."),
            w("Ortalama sürat = {=a+b+c:0} / {t} = {=(a+b+c)/t:1} km/h.", "Average speed = {=a+b+c:0} / {t} = {=(a+b+c)/t:1} km/h.", "Mittlere Bahngeschwindigkeit = {=a+b+c:0} / {t} = {=(a+b+c)/t:1} km/h.")]),
        },
        { // k3 ters: ortalama hız ve bir parça verilmiş, diğer parça
          vars: { ...TR, t: { values: [1, 2] }, v: "R / t" }, unit: U("km"), decimals: 0, answer: "b",
          distractors: ["v * t - a", "v * t + a", "v * t", "sqrt(v * t + a)", "a * v"],
          figure: (v, f) => rotaFig(f, { legs: [[-v.a, 0], [0, -v.b]], nok: ["A", "B", "C"], legEt: [f.n(v.a) + " km", "? km"], legSide: ["U", "R"], q: FC(f, "toplam süre: ", "total time: ", "Gesamtzeit: ") + f.n(v.t) + " h" }),
          text: X((w) => w("Bir araç A noktasından çıkıp önce batıya {a} km, sonra güneye bir miktar gidiyor ve {t} saat sonra C noktasına ulaşıyor. Aracın bu yolculuktaki ortalama hızının büyüklüğü {=v:1} km/h olduğuna göre güneye kaç km gitmiştir?",
            "A vehicle leaves point A, drives {a} km west and then some distance south, and reaches point C after {t} h. If the magnitude of its average velocity for the trip is {=v:1} km/h, how many km did it drive south?",
            "Ein Fahrzeug startet in A, fährt {a} km nach Westen und dann eine Strecke nach Süden und erreicht C nach {t} h. Wenn der Betrag der Durchschnittsgeschwindigkeit der Fahrt {=v:1} km/h beträgt, wie viele km ist es nach Süden gefahren?")),
          steps: X((w) => [
            w("|Δr| = v · t = {=v:1} · {t} = {R} km. Dik üçgende |Δr|² = {a}² + b².", "|Δr| = v · t = {=v:1} · {t} = {R} km. In the right triangle |Δr|² = {a}² + b².", "|Δr| = v · t = {=v:1} · {t} = {R} km. Im rechtwinkligen Dreieck gilt |Δr|² = {a}² + b²."),
            w("b = √({R}² − {a}²) = √{=R^2-a^2:0} = {b} km.", "b = √({R}² − {a}²) = √{=R^2-a^2:0} = {b} km.", "b = √({R}² − {a}²) = √{=R^2-a^2:0} = {b} km.")]),
        },
        { // k4 üç parçalı geri dönüşlü rota: ortalama hız
          vars: { i: { values: [1, 2, 3, 4] }, dx: "pick(i, 3, 6, 5, 8)", b: "pick(i, 4, 8, 12, 6)", R: "pick(i, 5, 10, 13, 10)", c: { values: [2, 4, 6] }, a: "dx + c", t: { values: [1, 2, 5] } },
          answer: "R / t", unit: U("m/s"), decimals: 1,
          distractors: ["(a + b + c) / t", "sqrt(a^2 + b^2) / t", "(a + b - c) / t", "R / (2 * t)", "(a - c + b) / t"],
          figure: (v, f) => rotaFig(f, { legs: [[v.a, 0], [0, v.b], [-v.c, 0]], nok: ["A", "B", "C", "D"], legEt: [f.n(v.a) + " m", f.n(v.b) + " m", f.n(v.c) + " m"], legSide: ["D", "R", "U"], q: FC(f, "toplam süre: ", "total time: ", "Gesamtzeit: ") + f.n(v.t) + " s" }),
          text: X((w) => w("Bir robot A noktasından başlayıp doğuya {a} m, kuzeye {b} m, sonra batıya {c} m gidiyor ve D noktasında durarak toplam {t} s harcıyor. Robotun ortalama hızının büyüklüğü kaç m/s'dir?",
            "A robot starts at point A and moves {a} m east, {b} m north and then {c} m west, stopping at point D after a total of {t} s. What is the magnitude of the robot's average velocity, in m/s?",
            "Ein Roboter startet in A und fährt {a} m nach Osten, {b} m nach Norden und dann {c} m nach Westen; in D hält er nach insgesamt {t} s. Wie groß ist der Betrag der Durchschnittsgeschwindigkeit des Roboters, in m/s?")),
          steps: X((w) => [
            w("Doğu–batı bileşeni: {a} − {c} = {dx} m; kuzey bileşeni {b} m. |Δr| = √({dx}² + {b}²) = {R} m.", "East–west component: {a} − {c} = {dx} m; north component {b} m. |Δr| = √({dx}² + {b}²) = {R} m.", "Ost–West-Komponente: {a} − {c} = {dx} m; Nord-Komponente {b} m. |Δr| = √({dx}² + {b}²) = {R} m."),
            w("Ortalama hız büyüklüğü = {R} / {t} = {=R/t:1} m/s.", "Average velocity magnitude = {R} / {t} = {=R/t:1} m/s.", "Betrag der Durchschnittsgeschwindigkeit = {R} / {t} = {=R/t:1} m/s.")]),
        },
        { // k5 yolun ve yer değiştirmenin farkı
          vars: { ...TR, t: { values: [1, 2, 5] } }, unit: U("km/h"), decimals: 1, answer: "(a + b - R) / t",
          distractors: ["R / t", "(a + b) / t", "(a + b + R) / t", "(a + b - R)", "(R - a) / t"],
          figure: (v, f) => rotaFig(f, { legs: [[0, v.b], [v.a, 0]], nok: ["A", "B", "C"], legEt: [f.n(v.b) + " km", f.n(v.a) + " km"], legSide: ["L", "U"], q: FC(f, "toplam süre: ", "total time: ", "Gesamtzeit: ") + f.n(v.t) + " h" }),
          text: X((w) => w("Bir kuryenin motosikleti A noktasından önce kuzeye {b} km, sonra doğuya {a} km gidip C noktasında duruyor; yolculuk {t} saat sürüyor. Motosikletin ortalama sürati, ortalama hızının büyüklüğünden kaç km/h fazladır?",
            "A courier's motorcycle goes {b} km north and then {a} km east from point A and stops at point C; the trip takes {t} h. By how many km/h is the average speed of the motorcycle greater than the magnitude of its average velocity?",
            "Das Motorrad eines Kuriers fährt von A zuerst {b} km nach Norden, dann {a} km nach Osten und hält in C; die Fahrt dauert {t} h. Um wie viel km/h ist die mittlere Bahngeschwindigkeit größer als der Betrag der Durchschnittsgeschwindigkeit?")),
          steps: X((w) => [
            w("Ortalama sürat = ({a} + {b}) / {t} = {=(a+b)/t:1} km/h; ortalama hız büyüklüğü = √({a}² + {b}²) / {t} = {R} / {t} = {=R/t:1} km/h.", "Average speed = ({a} + {b}) / {t} = {=(a+b)/t:1} km/h; average velocity magnitude = √({a}² + {b}²) / {t} = {R} / {t} = {=R/t:1} km/h.", "Mittlere Bahngeschwindigkeit = ({a} + {b}) / {t} = {=(a+b)/t:1} km/h; Betrag der Durchschnittsgeschwindigkeit = √({a}² + {b}²) / {t} = {R} / {t} = {=R/t:1} km/h."),
            w("Fark = {=(a+b)/t:1} − {=R/t:1} = {=(a+b-R)/t:1} km/h.", "Difference = {=(a+b)/t:1} − {=R/t:1} = {=(a+b-R)/t:1} km/h.", "Unterschied = {=(a+b)/t:1} − {=R/t:1} = {=(a+b-R)/t:1} km/h.")]),
        },
      ],
    });
  }

  // ======================= 3) kareli zeminde vektörlerin skaler katı, farkı ve toplamı =======================
  {
    // seçenek i: [K, L, M] bileşenleri (dx, dy) ve sonuç büyüklüğü (kare birimi)
    const OPT = {
      k1: [[[5, 1], [-2, 3]], [[7, 3], [-1, 5]], [[6, 2], [2, 4]], [[-1, 5], [5, -2]]],        // K + L = (3,4), (6,8), (8,6), (4,3)
      k2: [[[5, 1], [2, -3]], [[7, 3], [1, -5]], [[6, 5], [-2, -1]], [[1, 4], [-3, 1]]],       // K − L = (3,4), (6,8), (8,6), (4,3)
      k3: [[[2, 1], [-1, 2]], [[3, 2], [0, 4]], [[2, 3], [4, 0]], [[1, -1], [2, 5]]],          // 2K + L
      k4: [[[2, 1], [3, -1], [-2, 4]], [[4, 2], [2, 3], [0, 3]], [[3, 1], [3, 2], [2, 3]], [[1, 2], [1, 3], [2, -2]]], // K + L + M
      k5: [[[7, 0], [2, -2]], [[8, 0], [1, -4]], [[4, 2], [-2, -2]], [[0, 3], [-2, 0]]],       // K − 2L
    };
    const RES = [5, 10, 10, 5];
    const comp = (k, v, n, ax) => OPT[k][v.i - 1][n][ax];
    // vektörleri 16×10 kareli zemine yerleştir: her vektör kendi yatay bandına
    function izgFig(f, key, v, adlar, olcek, eksen) {
      const cols = 17, rows = 10, c = 17, vecs = OPT[key][v.i - 1];
      const bant = [1, 6, 11].slice(0, vecs.length);
      const vk = vecs.map(([dx, dy], n) => {
        const i0 = bant[n] + Math.max(0, -dx), j0 = Math.max(dy, 0) + 1 + (n % 2 ? 4 : 0);
        return [adlar[n], Math.min(i0, cols - Math.max(dx, 0)), Math.min(j0 + 0, rows), dx, dy];
      });
      const s = f.svg(340, 218);
      s.add(f.vektorIzgara({ x: 20, y: 10, cols, rows, c, vektorler: vk, olcek, eksen: !!eksen }));
      return s;
    }
    const S1 = (n, ax, k) => `pick(i, ${OPT[k].map((o) => o[n][ax]).join(", ")})`;
    const vars3 = (k, nVec) => {
      const o = { i: { values: [1, 2, 3, 4] }, s: { values: [1, 2, 3] }, R: "pick(i, 5, 10, 10, 5)" };
      for (let n = 0; n < nVec; n++) { o["x" + n] = S1(n, 0, k); o["y" + n] = S1(n, 1, k); }
      return o;
    };
    const mag = (a, b) => `sqrt((${a})^2 + (${b})^2)`;
    QB.add({
      id: "fiz9-vektor-skaler-kat-izgara-orta", subject: "fizik", topic: "vektor", grade: 9, level: 2,
      aile: "aile35-skaler-kat", unit: U("N"), decimals: 0,
      scenarios: [
        { // k1 K + L
          vars: vars3("k1", 2), answer: "s * R",
          distractors: [`s * (${mag("x0", "y0")} + ${mag("x1", "y1")})`, "s * (abs(x0 + x1) + abs(y0 + y1))", `s * ${mag("x0", "y0")}`, `s * ${mag("x0 - x1", "y0 - y1")}`, "s * R + s"],
          figure: (v, f) => izgFig(f, "k1", v, ["K", "L"], FC(f, "1 kare = ", "1 square = ", "1 Kästchen = ") + f.n(v.s) + " N"),
          text: X((w) => w("Kareli zeminde K ve L kuvvet vektörleri şekildeki gibi gösterilmiştir (1 kare = {s} N). Aynı cisme etki eden bu iki kuvvetin bileşkesinin büyüklüğü kaç N'dur?",
            "The force vectors K and L are drawn on a square grid as shown (1 square = {s} N). What is the magnitude of the resultant of these two forces acting on the same body, in N?",
            "Die Kraftvektoren K und L sind auf einem Kästchengitter wie abgebildet gezeichnet (1 Kästchen = {s} N). Wie groß ist der Betrag der Resultierenden dieser beiden Kräfte auf denselben Körper, in N?")),
          steps: X((w) => [
            w("Bileşenler (kare): K = ({x0}, {y0}), L = ({x1}, {y1}); toplam R = ({=x0+x1:0}, {=y0+y1:0}).", "Components (squares): K = ({x0}, {y0}), L = ({x1}, {y1}); sum R = ({=x0+x1:0}, {=y0+y1:0}).", "Komponenten (Kästchen): K = ({x0}, {y0}), L = ({x1}, {y1}); Summe R = ({=x0+x1:0}, {=y0+y1:0})."),
            w("|R| = √({=(x0+x1)^2:0} + {=(y0+y1)^2:0}) = {R} kare = {=s*R:0} N.", "|R| = √({=(x0+x1)^2:0} + {=(y0+y1)^2:0}) = {R} squares = {=s*R:0} N.", "|R| = √({=(x0+x1)^2:0} + {=(y0+y1)^2:0}) = {R} Kästchen = {=s*R:0} N.")]),
        },
        { // k2 hız değişimi |L − K|
          vars: vars3("k2", 2), unit: U("m/s"), answer: "s * R",
          distractors: [`s * (${mag("x0", "y0")} - ${mag("x1", "y1")})`, "s * (abs(x0 - x1) + abs(y0 - y1))", `s * ${mag("x0 + x1", "y0 + y1")}`, `s * ${mag("x0", "y0")}`, `s * ${mag("x1", "y1")}`],
          figure: (v, f) => izgFig(f, "k2", v, ["v₁", "v₂"], FC(f, "1 kare = ", "1 square = ", "1 Kästchen = ") + f.n(v.s) + " m/s"),
          text: X((w) => w("Bir bilye düz bir masada v₁ hızıyla gelip bir engele çarpıyor ve v₂ hızıyla ayrılıyor; iki hız vektörü kareli zeminde şekildeki gibidir (1 kare = {s} m/s). Çarpışma sırasında bilyenin hız değişiminin (Δv = v₂ − v₁) büyüklüğü kaç m/s'dir?",
            "A marble on a flat table arrives with velocity v₁, hits an obstacle and leaves with velocity v₂; the two velocity vectors are drawn on a square grid (1 square = {s} m/s). What is the magnitude of the change in velocity (Δv = v₂ − v₁) during the collision, in m/s?",
            "Eine Murmel rollt mit der Geschwindigkeit v₁ auf einem ebenen Tisch an, trifft ein Hindernis und verlässt es mit v₂; beide Geschwindigkeitsvektoren sind auf einem Kästchengitter gezeichnet (1 Kästchen = {s} m/s). Wie groß ist der Betrag der Geschwindigkeitsänderung (Δv = v₂ − v₁) beim Stoß, in m/s?")),
          steps: X((w) => [
            w("Bileşenler (kare): v₁ = ({x0}, {y0}), v₂ = ({x1}, {y1}); v₂ − v₁ vektörü ({=x1-x0:0}, {=y1-y0:0}) olur.", "Components (squares): v₁ = ({x0}, {y0}), v₂ = ({x1}, {y1}); the vector v₂ − v₁ is ({=x1-x0:0}, {=y1-y0:0}).", "Komponenten (Kästchen): v₁ = ({x0}, {y0}), v₂ = ({x1}, {y1}); der Vektor v₂ − v₁ ist ({=x1-x0:0}, {=y1-y0:0})."),
            w("|Δv| = √({=(x1-x0)^2:0} + {=(y1-y0)^2:0}) = {R} kare = {=s*R:0} m/s.", "|Δv| = √({=(x1-x0)^2:0} + {=(y1-y0)^2:0}) = {R} squares = {=s*R:0} m/s.", "|Δv| = √({=(x1-x0)^2:0} + {=(y1-y0)^2:0}) = {R} Kästchen = {=s*R:0} m/s.")]),
        },
        { // k3 2K + L (yer değiştirme)
          vars: vars3("k3", 2), unit: U("km"), answer: "s * R",
          distractors: [`s * (2 * ${mag("x0", "y0")} + ${mag("x1", "y1")})`, `s * ${mag("x0 + x1", "y0 + y1")}`, `s * ${mag("2 * x0 - x1", "2 * y0 - y1")}`, "s * (abs(2 * x0 + x1) + abs(2 * y0 + y1))", `s * ${mag("x0", "y0")}`],
          figure: (v, f) => izgFig(f, "k3", v, ["r₁", "r₂"], FC(f, "1 kare = ", "1 square = ", "1 Kästchen = ") + f.n(v.s) + " km"),
          text: X((w) => w("Bir kaşif, haritada kareli zeminde gösterilen r₁ yer değiştirmesini art arda iki kez yapıyor, ardından r₂ yer değiştirmesini yapıyor (1 kare = {s} km). Kaşifin toplam yer değiştirmesinin büyüklüğü kaç km'dir?",
            "An explorer makes the displacement r₁ shown on the square-grid map twice in succession and then the displacement r₂ (1 square = {s} km). What is the magnitude of the explorer's total displacement, in km?",
            "Ein Forscher führt die auf der Kästchenkarte gezeigte Verschiebung r₁ zweimal hintereinander aus und danach die Verschiebung r₂ (1 Kästchen = {s} km). Wie groß ist der Betrag der gesamten Verschiebung, in km?")),
          steps: X((w) => [
            w("2r₁ = ({=2*x0:0}, {=2*y0:0}); r₂ = ({x1}, {y1}); toplam = ({=2*x0+x1:0}, {=2*y0+y1:0}) kare.", "2r₁ = ({=2*x0:0}, {=2*y0:0}); r₂ = ({x1}, {y1}); sum = ({=2*x0+x1:0}, {=2*y0+y1:0}) squares.", "2r₁ = ({=2*x0:0}, {=2*y0:0}); r₂ = ({x1}, {y1}); Summe = ({=2*x0+x1:0}, {=2*y0+y1:0}) Kästchen."),
            w("Büyüklük = √({=(2*x0+x1)^2:0} + {=(2*y0+y1)^2:0}) = {R} kare = {=s*R:0} km.", "Magnitude = √({=(2*x0+x1)^2:0} + {=(2*y0+y1)^2:0}) = {R} squares = {=s*R:0} km.", "Betrag = √({=(2*x0+x1)^2:0} + {=(2*y0+y1)^2:0}) = {R} Kästchen = {=s*R:0} km.")]),
        },
        { // k4 üç kuvvet
          vars: vars3("k4", 3), answer: "s * R",
          distractors: [`s * (${mag("x0", "y0")} + ${mag("x1", "y1")} + ${mag("x2", "y2")})`, "s * (abs(x0 + x1 + x2) + abs(y0 + y1 + y2))", `s * ${mag("x0 + x1 - x2", "y0 + y1 - y2")}`, `s * ${mag("x0 + x1", "y0 + y1")}`, `s * ${mag("x2", "y2")}`],
          figure: (v, f) => izgFig(f, "k4", v, ["K", "L", "M"], FC(f, "1 kare = ", "1 square = ", "1 Kästchen = ") + f.n(v.s) + " N"),
          text: X((w) => w("Kareli zeminde bir cisme etki eden K, L ve M kuvvetleri şekildeki gibidir (1 kare = {s} N). Üç kuvvetin bileşkesinin büyüklüğü kaç N'dur?",
            "The forces K, L and M acting on a body are shown on a square grid (1 square = {s} N). What is the magnitude of the resultant of the three forces, in N?",
            "Die auf einen Körper wirkenden Kräfte K, L und M sind auf einem Kästchengitter gezeigt (1 Kästchen = {s} N). Wie groß ist der Betrag der Resultierenden der drei Kräfte, in N?")),
          steps: X((w) => [
            w("Bileşenleri ayrı ayrı topla: x: {x0} + {x1} + {x2} = {=x0+x1+x2:0}; y: {y0} + {y1} + {y2} = {=y0+y1+y2:0}.", "Add the components separately: x: {x0} + {x1} + {x2} = {=x0+x1+x2:0}; y: {y0} + {y1} + {y2} = {=y0+y1+y2:0}.", "Komponenten getrennt addieren: x: {x0} + {x1} + {x2} = {=x0+x1+x2:0}; y: {y0} + {y1} + {y2} = {=y0+y1+y2:0}."),
            w("|R| = √({=(x0+x1+x2)^2:0} + {=(y0+y1+y2)^2:0}) = {R} kare = {=s*R:0} N.", "|R| = √({=(x0+x1+x2)^2:0} + {=(y0+y1+y2)^2:0}) = {R} squares = {=s*R:0} N.", "|R| = √({=(x0+x1+x2)^2:0} + {=(y0+y1+y2)^2:0}) = {R} Kästchen = {=s*R:0} N.")]),
        },
        { // k5 K − 2L
          vars: vars3("k5", 2), answer: "s * R",
          distractors: [`s * (${mag("x0", "y0")} + 2 * ${mag("x1", "y1")})`, `s * ${mag("x0 + 2 * x1", "y0 + 2 * y1")}`, `s * ${mag("x0 - x1", "y0 - y1")}`, "s * (abs(x0 - 2 * x1) + abs(y0 - 2 * y1))", `s * ${mag("x0", "y0")}`],
          figure: (v, f) => izgFig(f, "k5", v, ["K", "L"], FC(f, "1 kare = ", "1 square = ", "1 Kästchen = ") + f.n(v.s) + " N", true),
          text: X((w) => w("Kareli zeminde K ve L kuvvetleri şekildeki gibidir (1 kare = {s} N). Bir cisme K kuvveti ile L kuvvetinin iki katının ters yönlüsü birlikte uygulanıyor (bileşke K − 2L). Bileşke kuvvetin büyüklüğü kaç N'dur?",
            "The forces K and L are shown on a square grid (1 square = {s} N). The force K and the opposite of twice the force L are applied together to a body (resultant K − 2L). What is the magnitude of the resultant force, in N?",
            "Die Kräfte K und L sind auf einem Kästchengitter gezeigt (1 Kästchen = {s} N). Auf einen Körper wirken gemeinsam die Kraft K und das Entgegengesetzte der doppelten Kraft L (Resultierende K − 2L). Wie groß ist der Betrag der Resultierenden, in N?")),
          steps: X((w) => [
            w("Ters yönlü 2L = ({=-2*x1:0}, {=-2*y1:0}); K = ({x0}, {y0}); toplam = ({=x0-2*x1:0}, {=y0-2*y1:0}) kare.", "Ters yönlü 2L = ({=-2*x1:0}, {=-2*y1:0}); K = ({x0}, {y0}); sum = ({=x0-2*x1:0}, {=y0-2*y1:0}) squares.", "Ters yönlü 2L = ({=-2*x1:0}, {=-2*y1:0}); K = ({x0}, {y0}); Summe = ({=x0-2*x1:0}, {=y0-2*y1:0}) Kästchen."),
            w("Büyüklük = √({=(x0-2*x1)^2:0} + {=(y0-2*y1)^2:0}) = {R} kare = {=s*R:0} N.", "Magnitude = √({=(x0-2*x1)^2:0} + {=(y0-2*y1)^2:0}) = {R} squares = {=s*R:0} N.", "Betrag = √({=(x0-2*x1)^2:0} + {=(y0-2*y1)^2:0}) = {R} Kästchen = {=s*R:0} N.")]),
        },
      ],
    });
  }

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
