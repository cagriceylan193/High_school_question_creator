// FİZİK · Düşey doğrultuda sabit ivmeli hareket (11. sınıf, kolay/orta/zor) — k11p4 (#185):
// aşağı doğru atış, eşit aralıklı pozlama (stroboskop, video kareleri, damlalar) ile serbest düşme ivmesi,
// yukarı atılan cismin bir noktadan iki kez geçişi ve düşey atışın hız-zaman grafiği.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-k11p4.js) yeniden hesaplar. g = 10 m/s² (Ay 1,6; Mars 3,7 m/s²).
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const tieYok = (e, k) => "abs(abs(" + k + " * (" + e + ") - floor(" + k + " * (" + e + "))) - 0.5) > 0.000001";
  const tamSayi = (e) => "abs((" + e + ") - floor((" + e + ") + 0.0000001)) < 0.000001";
  const G10 = X((w) => w("(Hava direnci önemsiz; g = 10 m/s²)", "(Air resistance negligible; g = 10 m/s²)", "(Luftwiderstand vernachlässigbar; g = 10 m/s²)"));
  const sonEk = (t, ek) => ({ tr: t.tr + " " + ek.tr, en: t.en + " " + ek.en, de: t.de + " " + ek.de });

  // =====================================================================================
  // Ortak düşey sahne: solda yapı (köprü, kuyu, kayalık, bina, Ay'daki iniş aracı), cisim (cx, yt)'de,
  // kesikli düşüş yolu, v₀ oku, yükseklik ölçüsü (sağda), süre yazısı (sağ altta).
  // o: {yapi, v0, h, t, v (alt sürat yazısı), cap, iki (iki cisim: [üst yazı A, üst yazı B])}
  const duseyFig = (f, o) => {
    const s = f.svg(320, 244), cx = 146, yt = 58, yb = 212;
    if (o.yapi === "kopru") {
      s.add(f.rect(8, yt, 132, 10), f.rect(52, yt + 10, 16, yb - yt - 6, "ghost"), f.su(8, 300, yb),
        f.line(16, yt - 16, 132, yt - 16, "thin"), f.line(20, yt - 16, 20, yt, "thin"), f.line(76, yt - 16, 76, yt, "thin"), f.line(130, yt - 16, 130, yt, "thin"));
    } else if (o.yapi === "kuyu") {
      s.add(f.ground(10, 124, yt), f.ground(168, 230, yt), f.rect(124, yt - 10, 10, yb - yt + 18), f.rect(158, yt - 10, 10, yb - yt + 18),
        f.rect(134, yb - 4, 24, 12, "liq"), f.line(134, yb - 4, 158, yb - 4, "thin"));
    } else if (o.yapi === "ucurum") {
      s.add(f.poly([[8, yt], [126, yt], [130, yt + 40], [124, yt + 90], [132, yb], [8, yb]]), f.ground(132, 300, yb));
    } else if (o.yapi === "bina") {
      s.add(f.rect(24, yt, 104, yb - yt), f.ground(8, 300, yb));
      for (let i = 0; i < 4; i++) s.add(f.rect(40, yt + 16 + i * 36, 22, 18, "ghost"), f.rect(88, yt + 16 + i * 36, 22, 18, "ghost"));
    } else if (o.yapi === "ay") {
      s.add(f.rect(36, yt, 96, 12), f.rect(56, yt - 30, 56, 30, "ghost"), f.line(44, yt + 12, 28, yb), f.line(124, yt + 12, 140, yb, "thin"),
        f.line(84, yt + 12, 84, yb, "thin"), f.dashed(8, yb, 300, yb), f.text(286, yb + 14, FC(f, "Ay yüzeyi", "Moon's surface", "Mondoberfläche"), { a: "end", cls: "mut" }));
    }
    if (o.iki) {
      s.add(f.circle(cx - 9, yt - 8, 6), f.circle(cx + 9, yt - 8, 6), f.text(cx - 9, yt - 22, "A", { cls: "b" }), f.text(cx + 9, yt - 22, "B", { cls: "b" }));
      s.add(f.text(166, 14, o.iki[0], { a: "start", cls: "mut", halo: true }), f.text(166, 32, o.iki[1], { a: "start", cls: "mut", halo: true }));
    } else {
      s.add(f.circle(cx, yt - 8, 6));
      if (o.v0) s.add(f.text(176, 24, o.v0, { a: "start", cls: "b", halo: true }));
    }
    s.add(f.dashed(cx, yt, cx, yb - 6));
    if (o.v0 || o.iki) s.add(f.arrow(cx + 18, yt - 16, cx + 18, yt + 22, "acc", 7));
    if (o.h !== undefined) s.add(f.dimV(250, yt - 8, o.yapi === "kuyu" ? yb - 4 : yb, o.h, false, true), f.dashed(cx + 10, yt - 8, 246, yt - 8));
    if (o.t) s.add(f.text(312, 238, o.t, { a: "end", cls: "b", halo: true }));
    if (o.v) s.add(f.text(cx - 14, yb - 22, o.v, { a: "end", cls: "b", halo: true }));
    if (o.cap) s.add(f.text(8, 14, o.cap, { a: "start", cls: "mut", halo: true }));
    return s;
  };
  const ms = (f, ad, v) => ad + " = " + (typeof v === "number" ? f.n(v) + " m/s" : v);

  // ---------- Aile "k11p4-asagi-atis" (11 | hareket | kolay) ----------
  QB.add({
    id: "fiz11-hareket-asagi-atis-kolay", subject: "fizik", topic: "hareket", grade: 11, level: 1,
    aile: "k11p4-asagi-atis",
    unit: "m", decimals: 2,
    scenarios: [
      { // k1 köprüden aşağı atılan taş: düşme yüksekliği
        vars: { g: 10, v0: { values: [2, 4, 5, 8] }, t: { values: [1.5, 2, 2.5] } },
        answer: "v0 * t + g * t * t / 2",
        distractors: ["g * t * t / 2", "v0 * t + g * t * t", "v0 * t / 2 + g * t * t / 2", "2 * v0 * t + g * t * t / 2"],
        figure: (v, f) => duseyFig(f, { yapi: "kopru", v0: ms(f, "v₀", v.v0), h: "h = ?", t: "t = " + f.n(v.t) + " s", cap: FC(f, "taş", "stone", "Stein") }),
        text: sonEk(X((w) => w("Bir köprünün korkuluğundan bir taş {v0} m/s süratle düşey aşağı doğru atılıyor ve {t} s sonra nehrin yüzeyine çarpıyor. Taşın atıldığı nokta nehir yüzeyinden kaç m yukarıdadır?",
          "A stone is thrown vertically downwards at {v0} m/s from the railing of a bridge and hits the surface of the river {t} s later. How many metres above the river surface was it thrown from?",
          "Ein Stein wird vom Geländer einer Brücke mit {v0} m/s senkrecht nach unten geworfen und trifft {t} s später auf die Wasseroberfläche des Flusses. Wie viele Meter über der Wasseroberfläche wurde er abgeworfen?")), G10),
        steps: X((w) => [
          w("Aşağı yönü pozitif alalım; ivme g = 10 m/s², ilk hız {v0} m/s.", "Take downwards as positive; acceleration g = 10 m/s², initial velocity {v0} m/s.", "Nach unten positiv; Beschleunigung g = 10 m/s², Anfangsgeschwindigkeit {v0} m/s."),
          w("h = v₀t + ½gt² = {v0}·{t} + ½·10·{t}² = {=v0*t+g*t*t/2:2} m.", "h = v₀t + ½gt² = {v0}·{t} + ½·10·{t}² = {=v0*t+g*t*t/2:2} m.", "h = v₀t + ½gt² = {v0}·{t} + ½·10·{t}² = {=v0*t+g*t*t/2:2} m.")]),
      },
      { // k2 kuyuya aşağı atılan bozuk para: suya çarpma sürati
        vars: { g: 10, v0: { values: [1, 2, 3, 4] }, t: { values: [0.8, 1, 1.2, 1.5] } },
        answer: "v0 + g * t", unit: "m/s", decimals: 0,
        distractors: ["g * t", "v0 + g * t / 2", "2 * v0 + g * t", "v0 * t + g * t * t / 2"],
        figure: (v, f) => duseyFig(f, { yapi: "kuyu", v0: ms(f, "v₀", v.v0), t: "t = " + f.n(v.t) + " s", v: "v = ?", cap: FC(f, "bozuk para", "coin", "Münze") }),
        text: sonEk(X((w) => w("Bir köy meydanındaki eski bir kuyunun ağzından bozuk para {v0} m/s süratle düşey aşağı doğru fırlatılıyor; para {t} s sonra kuyunun dibindeki suya ulaşıyor. Para suya kaç m/s süratle çarpar?",
          "A coin is flicked vertically downwards at {v0} m/s from the mouth of an old well in a village square; it reaches the water at the bottom {t} s later. At what speed, in m/s, does the coin hit the water?",
          "Eine Münze wird an der Öffnung eines alten Brunnens auf einem Dorfplatz mit {v0} m/s senkrecht nach unten geschnippt und erreicht {t} s später das Wasser am Grund. Mit wie viel m/s trifft die Münze auf das Wasser?")), G10),
        steps: X((w) => [
          w("Sürat her saniye g = 10 m/s artar: v = v₀ + gt.", "The speed increases by g = 10 m/s every second: v = v₀ + gt.", "Die Geschwindigkeit wächst pro Sekunde um g = 10 m/s: v = v₀ + gt."),
          w("v = {v0} + 10·{t} = {=v0+g*t:1} m/s.", "v = {v0} + 10·{t} = {=v0+g*t:1} m/s.", "v = {v0} + 10·{t} = {=v0+g*t:1} m/s.")]),
      },
      { // k3 kayalıktan aşağı atılan taş: yere varış süresi
        vars: { g: 10, v0: { values: [5, 10, 15] }, h: { values: [10, 15, 20, 30, 40, 60, 75] } },
        where: [tamSayi("sqrt(v0 * v0 + 2 * g * h)")],
        answer: "(sqrt(v0 * v0 + 2 * g * h) - v0) / g", unit: "s", decimals: 2,
        distractors: ["sqrt(2 * h / g)", "h / v0", "(sqrt(v0 * v0 + 2 * g * h) + v0) / g", "sqrt(v0 * v0 + 2 * g * h) / g"],
        figure: (v, f) => duseyFig(f, { yapi: "ucurum", v0: ms(f, "v₀", v.v0), h: f.n(v.h) + " m", t: "t = ?", cap: FC(f, "dağcının attığı taş", "climber's stone", "Stein der Kletterin") }),
        text: sonEk(X((w) => w("Bir dağcı, {h} m yüksekliğindeki dik bir kayalığın tepesinden küçük bir taşı {v0} m/s süratle düşey aşağı doğru atıyor. Taş kayalığın dibindeki zemine kaç s'de ulaşır?",
          "A climber throws a small stone vertically downwards at {v0} m/s from the top of a steep {h} m high rock face. How many seconds does the stone take to reach the ground at the foot of the rock face?",
          "Eine Kletterin wirft einen kleinen Stein vom oberen Rand einer {h} m hohen Felswand mit {v0} m/s senkrecht nach unten. Nach wie vielen Sekunden erreicht der Stein den Boden am Fuß der Wand?")), G10),
        steps: X((w) => [
          w("Zemine çarpma sürati: v² = v₀² + 2gh = {v0}² + 2·10·{h} → v = {=sqrt(v0*v0+2*g*h):0} m/s.", "Speed on reaching the ground: v² = v₀² + 2gh = {v0}² + 2·10·{h} → v = {=sqrt(v0*v0+2*g*h):0} m/s.", "Aufprallgeschwindigkeit: v² = v₀² + 2gh = {v0}² + 2·10·{h} → v = {=sqrt(v0*v0+2*g*h):0} m/s."),
          w("t = (v − v₀)/g = ({=sqrt(v0*v0+2*g*h):0} − {v0})/10 = {=(sqrt(v0*v0+2*g*h)-v0)/g:2} s.", "t = (v − v₀)/g = ({=sqrt(v0*v0+2*g*h):0} − {v0})/10 = {=(sqrt(v0*v0+2*g*h)-v0)/g:2} s.", "t = (v − v₀)/g = ({=sqrt(v0*v0+2*g*h):0} − {v0})/10 = {=(sqrt(v0*v0+2*g*h)-v0)/g:2} s.")]),
      },
      { // k4 binanın terasından aşağı fırlatılan su balonu: yere çarpma sürati
        vars: { g: 10, v0: { values: [5, 10, 15] }, h: { values: [10, 15, 20, 30] } },
        where: [tamSayi("sqrt(v0 * v0 + 2 * g * h)")],
        answer: "sqrt(v0 * v0 + 2 * g * h)", unit: "m/s", decimals: 1,
        distractors: ["sqrt(2 * g * h)", "v0 + sqrt(2 * g * h)", "sqrt(v0 * v0 + g * h)", "v0 + 2 * g * h / v0"],
        figure: (v, f) => duseyFig(f, { yapi: "bina", v0: ms(f, "v₀", v.v0), h: f.n(v.h) + " m", v: "v = ?", cap: FC(f, "su balonu", "water balloon", "Wasserballon") }),
        text: sonEk(X((w) => w("Bir yaz şenliğinde bir çocuk, {h} m yüksekliğindeki bir binanın terasından su dolu bir balonu {v0} m/s süratle düşey aşağı doğru fırlatıyor. Balon yere kaç m/s süratle çarpar?",
          "At a summer fair a child hurls a water-filled balloon vertically downwards at {v0} m/s from the roof terrace of a building {h} m high. At what speed, in m/s, does the balloon hit the ground?",
          "Bei einem Sommerfest schleudert ein Kind einen mit Wasser gefüllten Ballon von der Dachterrasse eines {h} m hohen Gebäudes mit {v0} m/s senkrecht nach unten. Mit wie viel m/s trifft der Ballon auf den Boden?")), G10),
        steps: X((w) => [
          w("Zamansız hız bağıntısı: v² = v₀² + 2gh.", "Time-independent relation: v² = v₀² + 2gh.", "Zeitfreie Beziehung: v² = v₀² + 2gh."),
          w("v² = {v0}² + 2·10·{h} = {=v0*v0+2*g*h} → v = {=sqrt(v0*v0+2*g*h):1} m/s.", "v² = {v0}² + 2·10·{h} = {=v0*v0+2*g*h} → v = {=sqrt(v0*v0+2*g*h):1} m/s.", "v² = {v0}² + 2·10·{h} = {=v0*v0+2*g*h} → v = {=sqrt(v0*v0+2*g*h):1} m/s.")]),
      },
      { // k5 Ay'da iniş aracı platformundan aşağı atılan numune kabı
        vars: { g: 1.6, v0: { values: [1, 2, 3] }, t: { values: [1.5, 2, 2.5, 3] } },
        answer: "v0 * t + g * t * t / 2",
        distractors: ["g * t * t / 2", "v0 * t + g * t * t", "v0 * t + 10 * t * t / 2", "v0 * t"],
        figure: (v, f) => duseyFig(f, { yapi: "ay", v0: ms(f, "v₀", v.v0), h: "h = ?", t: "t = " + f.n(v.t) + " s", cap: FC(f, "numune kabı (Ay)", "sample canister (Moon)", "Probenbehälter (Mond)") }),
        text: X((w) => w("Ay yüzeyindeki bir astronot, iniş aracının platformundan bir numune kabını {v0} m/s süratle düşey aşağı doğru fırlatıyor; kap {t} s sonra yüzeye değiyor. Platform Ay yüzeyinden kaç m yüksektedir? (Ay'da g = 1,6 m/s²; atmosfer yok)",
          "An astronaut on the Moon throws a sample canister vertically downwards at {v0} m/s from the platform of the lunar lander; the canister touches the surface {t} s later. How many metres above the lunar surface is the platform? (On the Moon g = 1.6 m/s²; no atmosphere)",
          "Eine Astronautin auf dem Mond wirft einen Probenbehälter von der Plattform der Landefähre mit {v0} m/s senkrecht nach unten; er berührt die Oberfläche {t} s später. Wie viele Meter über der Mondoberfläche liegt die Plattform? (Auf dem Mond g = 1,6 m/s²; keine Atmosphäre)")),
        steps: X((w) => [
          w("Aşağı yön pozitif; Ay'da ivme 1,6 m/s².", "Downwards positive; on the Moon the acceleration is 1.6 m/s².", "Nach unten positiv; auf dem Mond beträgt die Beschleunigung 1,6 m/s²."),
          w("h = v₀t + ½gt² = {v0}·{t} + ½·1,6·{t}² = {=v0*t+g*t*t/2:2} m.", "h = v₀t + ½gt² = {v0}·{t} + ½·1.6·{t}² = {=v0*t+g*t*t/2:2} m.", "h = v₀t + ½gt² = {v0}·{t} + ½·1,6·{t}² = {=v0*t+g*t*t/2:2} m.")]),
      },
    ],
  });

  // ---------- Aile "k11p4-asagi-atis" (11 | hareket | orta): ters soru ----------
  const VS = "sqrt(v0 * v0 + 2 * g * h)";
  QB.add({
    id: "fiz11-hareket-asagi-atis-orta", subject: "fizik", topic: "hareket", grade: 11, level: 2,
    aile: "k11p4-asagi-atis",
    unit: "m/s", decimals: 1,
    scenarios: [
      { // k1 köprü: yükseklik ve süre bilinirken atış sürati
        vars: { g: 10, h: { values: [25, 30, 45, 50, 60] }, t: { values: [2, 2.5, 3] } },
        where: ["h / t - g * t / 2 > 0.9", tamSayi("10 * (h / t - g * t / 2)")],
        answer: "h / t - g * t / 2",
        distractors: ["h / t", "h / t + g * t / 2", "h / t - g * t", "2 * h / t - g * t / 2"],
        figure: (v, f) => duseyFig(f, { yapi: "kopru", v0: "v₀ = ?", h: f.n(v.h) + " m", t: "t = " + f.n(v.t) + " s", cap: FC(f, "taş", "stone", "Stein") }),
        text: sonEk(X((w) => w("Nehir yüzeyinden {h} m yüksekteki bir köprünün korkuluğundan düşey aşağı doğru atılan taş, suya {t} s sonra çarpıyor. Taş kaç m/s süratle atılmıştır?",
          "A stone thrown vertically downwards from the railing of a bridge {h} m above the river surface hits the water {t} s later. At what speed, in m/s, was the stone thrown?",
          "Ein Stein, der vom Geländer einer Brücke {h} m über dem Fluss senkrecht nach unten geworfen wird, trifft {t} s später auf das Wasser. Mit wie viel m/s wurde er geworfen?")), G10),
        steps: X((w) => [
          w("h = v₀t + ½gt² → {h} = v₀·{t} + ½·10·{t}² = v₀·{t} + {=g*t*t/2:2}.", "h = v₀t + ½gt² → {h} = v₀·{t} + ½·10·{t}² = v₀·{t} + {=g*t*t/2:2}.", "h = v₀t + ½gt² → {h} = v₀·{t} + ½·10·{t}² = v₀·{t} + {=g*t*t/2:2}."),
          w("v₀ = ({h} − {=g*t*t/2:2})/{t} = {=h/t-g*t/2:1} m/s.", "v₀ = ({h} − {=g*t*t/2:2})/{t} = {=h/t-g*t/2:1} m/s.", "v₀ = ({h} − {=g*t*t/2:2})/{t} = {=h/t-g*t/2:1} m/s.")]),
      },
      { // k2 kuyu: derinlik ve suya çarpma sürati bilinirken atış sürati
        vars: { g: 10, v0: { values: [3, 5, 6, 8] }, h: { values: [2, 4, 8, 10, 13] } },
        where: [tamSayi(VS)],
        answer: "v0", decimals: 0,
        distractors: [VS + " - sqrt(2 * g * h)", "sqrt(" + VS + " * " + VS + " + 2 * g * h)", VS + " - g", "sqrt(" + VS + " * " + VS + " - g * h)"],
        figure: (v, f) => duseyFig(f, { yapi: "kuyu", v0: "v₀ = ?", h: f.n(v.h) + " m", v: "v = " + f.n(Math.sqrt(v.v0 * v.v0 + 20 * v.h)) + " m/s", cap: FC(f, "bozuk para", "coin", "Münze") }),
        text: sonEk(X((w) => w("Derinliği {h} m olan bir kuyunun ağzından düşey aşağı doğru fırlatılan bozuk para, dipteki suya {=" + VS + ":0} m/s süratle çarpıyor. Para kaç m/s süratle fırlatılmıştır?",
          "A coin flicked vertically downwards from the mouth of a well {h} m deep hits the water at the bottom at {=" + VS + ":0} m/s. At what speed, in m/s, was it flicked?",
          "Eine Münze wird an der Öffnung eines {h} m tiefen Brunnens senkrecht nach unten geschnippt und trifft mit {=" + VS + ":0} m/s auf das Wasser am Grund. Mit wie viel m/s wurde sie geschnippt?")), G10),
        steps: X((w) => [
          w("v² = v₀² + 2gh → v₀² = v² − 2gh = {=" + VS + ":0}² − 2·10·{h} = {=v0*v0}.", "v² = v₀² + 2gh → v₀² = v² − 2gh = {=" + VS + ":0}² − 2·10·{h} = {=v0*v0}.", "v² = v₀² + 2gh → v₀² = v² − 2gh = {=" + VS + ":0}² − 2·10·{h} = {=v0*v0}."),
          w("v₀ = {v0} m/s.", "v₀ = {v0} m/s.", "v₀ = {v0} m/s.")]),
      },
      { // k3 kayalık: t s sonraki hız bilinirken atış sürati
        vars: { g: 10, v0: { values: [2, 4, 5, 6] }, t: { values: [1, 1.5, 2] } },
        answer: "v0", decimals: 0,
        distractors: ["v0 + g * t / 2", "v0 + 2 * g * t", "(v0 + g * t) / 2", "(v0 + g * t) / t"],
        figure: (v, f) => duseyFig(f, { yapi: "ucurum", v0: "v₀ = ?", t: "t = " + f.n(v.t) + " s", v: "v = " + f.n(v.v0 + 10 * v.t) + " m/s", cap: FC(f, "dağcının attığı taş", "climber's stone", "Stein der Kletterin") }),
        text: sonEk(X((w) => w("Yüksek bir kayalığın tepesindeki dağcı, bir taşı düşey aşağı doğru atıyor. Taş henüz havadayken, atıldıktan {t} s sonra sürati {=v0+g*t:0} m/s oluyor. Taş kaç m/s süratle atılmıştır?",
          "A climber at the top of a high rock face throws a stone vertically downwards. While still in the air, {t} s after the throw, the stone's speed is {=v0+g*t:0} m/s. At what speed, in m/s, was it thrown?",
          "Eine Kletterin oben auf einer hohen Felswand wirft einen Stein senkrecht nach unten. Noch in der Luft, {t} s nach dem Wurf, hat er die Geschwindigkeit {=v0+g*t:0} m/s. Mit wie viel m/s wurde er geworfen?")), G10),
        steps: X((w) => [
          w("v = v₀ + gt → v₀ = v − gt.", "v = v₀ + gt → v₀ = v − gt.", "v = v₀ + gt → v₀ = v − gt."),
          w("v₀ = {=v0+g*t:0} − 10·{t} = {v0} m/s.", "v₀ = {=v0+g*t:0} − 10·{t} = {v0} m/s.", "v₀ = {=v0+g*t:0} − 10·{t} = {v0} m/s.")]),
      },
      { // k4 bina: atış ve çarpma süratleri bilinirken bina yüksekliği
        vars: { g: 10, v0: { values: [5, 10, 15] }, v: { values: [15, 20, 25, 30] } },
        where: ["v > v0 + 4"],
        answer: "(v * v - v0 * v0) / (2 * g)", unit: "m", decimals: 2,
        distractors: ["v * v / (2 * g)", "(v * v - v0 * v0) / g", "(v - v0) * (v - v0) / (2 * g)", "(v * v + v0 * v0) / (2 * g)"],
        figure: (v, f) => duseyFig(f, { yapi: "bina", v0: ms(f, "v₀", v.v0), h: "h = ?", v: "v = " + f.n(v.v) + " m/s", cap: FC(f, "su balonu", "water balloon", "Wasserballon") }),
        text: sonEk(X((w) => w("Bir binanın terasından {v0} m/s süratle düşey aşağı doğru fırlatılan su balonu yere {v} m/s süratle çarpıyor. Terasın yerden yüksekliği kaç m'dir?",
          "A water balloon hurled vertically downwards at {v0} m/s from the roof terrace of a building hits the ground at {v} m/s. How many metres above the ground is the terrace?",
          "Ein Wasserballon, der von der Dachterrasse eines Gebäudes mit {v0} m/s senkrecht nach unten geschleudert wird, trifft mit {v} m/s auf den Boden. Wie viele Meter liegt die Terrasse über dem Boden?")), G10),
        steps: X((w) => [
          w("v² = v₀² + 2gh → h = (v² − v₀²)/(2g).", "v² = v₀² + 2gh → h = (v² − v₀²)/(2g).", "v² = v₀² + 2gh → h = (v² − v₀²)/(2g)."),
          w("h = ({v}² − {v0}²)/20 = {=(v*v-v0*v0)/(2*g):2} m.", "h = ({v}² − {v0}²)/20 = {=(v*v-v0*v0)/(2*g):2} m.", "h = ({v}² − {v0}²)/20 = {=(v*v-v0*v0)/(2*g):2} m.")]),
      },
      { // k5 Ay: platform yüksekliği ve süre bilinirken atış sürati
        vars: { g: 1.6, h: { values: [6, 8, 10, 12] }, t: { values: [2, 2.5] } },
        where: ["h / t - g * t / 2 > 0.5"],
        answer: "h / t - g * t / 2",
        distractors: ["h / t", "h / t + g * t / 2", "h / t - g * t", "h / t - 10 * t / 2"],
        figure: (v, f) => duseyFig(f, { yapi: "ay", v0: "v₀ = ?", h: f.n(v.h) + " m", t: "t = " + f.n(v.t) + " s", cap: FC(f, "alet çantası (Ay)", "tool bag (Moon)", "Werkzeugtasche (Mond)") }),
        text: X((w) => w("Ay'daki bir astronot, yüzeyden {h} m yükseklikteki iniş aracı platformundan bir alet çantasını düşey aşağı doğru atıyor; çanta yüzeye {t} s sonra değiyor. Çanta kaç m/s süratle atılmıştır? (Ay'da g = 1,6 m/s²; atmosfer yok)",
          "An astronaut on the Moon throws a tool bag vertically downwards from the lander platform {h} m above the surface; the bag touches the surface {t} s later. At what speed, in m/s, was it thrown? (On the Moon g = 1.6 m/s²; no atmosphere)",
          "Eine Astronautin auf dem Mond wirft eine Werkzeugtasche von der Plattform der Landefähre {h} m über der Oberfläche senkrecht nach unten; die Tasche berührt die Oberfläche {t} s später. Mit wie viel m/s wurde sie geworfen? (Auf dem Mond g = 1,6 m/s²; keine Atmosphäre)")),
        steps: X((w) => [
          w("h = v₀t + ½gt² → {h} = v₀·{t} + ½·1,6·{t}² = v₀·{t} + {=g*t*t/2:2}.", "h = v₀t + ½gt² → {h} = v₀·{t} + ½·1.6·{t}² = v₀·{t} + {=g*t*t/2:2}.", "h = v₀t + ½gt² → {h} = v₀·{t} + ½·1,6·{t}² = v₀·{t} + {=g*t*t/2:2}."),
          w("v₀ = ({h} − {=g*t*t/2:2})/{t} = {=h/t-g*t/2:1} m/s.", "v₀ = ({h} − {=g*t*t/2:2})/{t} = {=h/t-g*t/2:1} m/s.", "v₀ = ({h} − {=g*t*t/2:2})/{t} = {=h/t-g*t/2:1} m/s.")]),
      },
    ],
  });

  // ---------- Aile "k11p4-asagi-atis" (11 | hareket | zor): iki cisim / iki adım ----------
  // A durgun bırakılır, d s sonra B aynı noktadan v0 ile aşağı atılır; ikisi aynı anda varır.
  // A'nın süresi: ½gT² = v0(T−d) + ½g(T−d)² → T = d(v0 − gd/2)/(v0 − gd)
  const TA = "(d * (v0 - g * d / 2) / (v0 - g * d))";
  const TH = "sqrt(2 * h / g)";
  QB.add({
    id: "fiz11-hareket-asagi-atis-zor", subject: "fizik", topic: "hareket", grade: 11, level: 3,
    aile: "k11p4-asagi-atis",
    unit: "m", decimals: 2,
    scenarios: [
      { // k1 köprü: biri bırakılan, biri sonra atılan iki taş aynı anda suya düşüyor → köprü yüksekliği
        vars: { g: 10, d: { values: [1, 2] }, v0: { values: [12, 15, 30, 40] } },
        where: ["v0 > g * d + 1", TA + " > d + 0.4", "g * " + TA + " * " + TA + " / 2 < 100", tieYok("g * " + TA + " * " + TA + " / 2", 100)],
        answer: "g * " + TA + " * " + TA + " / 2",
        distractors: ["g * d * d / 2 + v0 * d", "v0 * v0 / (2 * g)", "g * (" + TA + " + d) * (" + TA + " + d) / 2", "g * (" + TA + " - d) * (" + TA + " - d) / 2"],
        figure: (v, f) => duseyFig(f, { yapi: "kopru", iki: [FC(f, "A: v₀ = 0 (bırakılır)", "A: v₀ = 0 (dropped)", "A: v₀ = 0 (fallen gelassen)"), FC(f, "B: " + f.n(v.d) + " s sonra, " + f.n(v.v0) + " m/s", "B: " + f.n(v.d) + " s later, " + f.n(v.v0) + " m/s", "B: " + f.n(v.d) + " s später, " + f.n(v.v0) + " m/s")], h: "h = ?" }),
        text: sonEk(X((w) => w("Bir köprünün korkuluğundan A taşı durgun hâlden bırakılıyor. {d} s sonra aynı noktadan B taşı {v0} m/s süratle düşey aşağı doğru atılıyor ve iki taş nehrin yüzeyine aynı anda çarpıyor. Köprünün korkuluğu nehir yüzeyinden kaç m yüksektedir?",
          "Stone A is released from rest from the railing of a bridge. {d} s later stone B is thrown vertically downwards at {v0} m/s from the same point, and both stones hit the river surface at the same moment. How many metres above the river surface is the railing?",
          "Stein A wird vom Geländer einer Brücke aus der Ruhe losgelassen. {d} s später wird Stein B von derselben Stelle mit {v0} m/s senkrecht nach unten geworfen, und beide treffen gleichzeitig auf die Wasseroberfläche. Wie viele Meter liegt das Geländer über der Wasseroberfläche?")), G10),
        steps: X((w) => [
          w("A'nın düşme süresi T olsun; B, T − {d} s havada kalır: ½·10·T² = {v0}(T − {d}) + ½·10·(T − {d})² → T = {=" + TA + ":3} s.", "Let A fall for T; B is in the air for T − {d} s: ½·10·T² = {v0}(T − {d}) + ½·10·(T − {d})² → T = {=" + TA + ":3} s.", "A fällt die Zeit T; B ist T − {d} s in der Luft: ½·10·T² = {v0}(T − {d}) + ½·10·(T − {d})² → T = {=" + TA + ":3} s."),
          w("h = ½gT² = ½·10·{=" + TA + ":3}² = {=g*" + TA + "*" + TA + "/2:2} m.", "h = ½gT² = ½·10·{=" + TA + ":3}² = {=g*" + TA + "*" + TA + "/2:2} m.", "h = ½gT² = ½·10·{=" + TA + ":3}² = {=g*" + TA + "*" + TA + "/2:2} m.")]),
      },
      { // k2 kuyu: aşağı atılan paranın suya çarpma sesi ne zaman duyulur (ses 340 m/s)
        vars: { g: 10, v0: { values: [2, 3, 7, 12] }, h: { values: [17, 34, 51, 68] } },
        where: [tamSayi(VS)],
        answer: "(" + VS + " - v0) / g + h / 340", unit: "s",
        distractors: ["(" + VS + " - v0) / g", "sqrt(2 * h / g) + h / 340", "(" + VS + " - v0) / g + 2 * h / 340", "h / v0"],
        figure: (v, f) => duseyFig(f, { yapi: "kuyu", v0: ms(f, "v₀", v.v0), h: f.n(v.h) + " m", t: FC(f, "ses: 340 m/s", "sound: 340 m/s", "Schall: 340 m/s"), cap: FC(f, "bozuk para", "coin", "Münze") }),
        text: sonEk(X((w) => w("Derinliği {h} m olan bir maden kuyusunun ağzında duran biri, bozuk parayı {v0} m/s süratle düşey aşağı doğru fırlatıyor. Ses havada 340 m/s süratle yayıldığına göre, parayı fırlatan kişi paranın suya çarpma sesini fırlatmadan kaç s sonra duyar?",
          "Someone standing at the mouth of a mine shaft {h} m deep flicks a coin vertically downwards at {v0} m/s. Sound travels through air at 340 m/s. How many seconds after the throw does the person hear the coin hit the water?",
          "Jemand an der Öffnung eines {h} m tiefen Schachts schnippt eine Münze mit {v0} m/s senkrecht nach unten. Der Schall breitet sich in Luft mit 340 m/s aus. Wie viele Sekunden nach dem Wurf hört die Person den Aufprall auf dem Wasser?")), G10),
        steps: X((w) => [
          w("Düşüş: v = √(v₀² + 2gh) = {=" + VS + ":0} m/s, t₁ = (v − v₀)/g = {=(" + VS + "-v0)/g:2} s.", "Fall: v = √(v₀² + 2gh) = {=" + VS + ":0} m/s, t₁ = (v − v₀)/g = {=(" + VS + "-v0)/g:2} s.", "Fall: v = √(v₀² + 2gh) = {=" + VS + ":0} m/s, t₁ = (v − v₀)/g = {=(" + VS + "-v0)/g:2} s."),
          w("Sesin çıkışı: t₂ = {h}/340 = {=h/340:2} s; toplam t = {=(" + VS + "-v0)/g+h/340:2} s.", "Sound coming up: t₂ = {h}/340 = {=h/340:2} s; total t = {=(" + VS + "-v0)/g+h/340:2} s.", "Schall nach oben: t₂ = {h}/340 = {=h/340:2} s; gesamt t = {=(" + VS + "-v0)/g+h/340:2} s.")]),
      },
      { // k3 kayalık: önce bırakılan ve sonra atılan iki taş arasındaki uzaklık
        vars: { g: 10, d: { values: [0.5, 1] }, v0: { values: [5, 8, 15, 20] }, t: { values: [1, 2] } },
        where: ["g * d * t + g * d * d / 2 - v0 * t >= 1"],
        answer: "g * d * t + g * d * d / 2 - v0 * t", decimals: 2,
        distractors: ["g * d * d / 2", "g * (t + d) * (t + d) / 2", "g * d * t + g * d * d / 2", "g * d * t + g * d * d / 2 + v0 * t"],
        figure: (v, f) => duseyFig(f, { yapi: "ucurum", iki: [FC(f, "A: v₀ = 0 (bırakılır)", "A: v₀ = 0 (dropped)", "A: v₀ = 0 (fallen gelassen)"), FC(f, "B: " + f.n(v.d) + " s sonra, " + f.n(v.v0) + " m/s", "B: " + f.n(v.d) + " s later, " + f.n(v.v0) + " m/s", "B: " + f.n(v.d) + " s später, " + f.n(v.v0) + " m/s")], t: FC(f, "B'den " + f.n(v.t) + " s sonra: AB = ?", f.n(v.t) + " s after B: AB = ?", f.n(v.t) + " s nach B: AB = ?") }),
        text: sonEk(X((w) => w("Çok yüksek bir kayalığın tepesindeki dağcı, A taşını durgun hâlden bırakıyor; {d} s sonra B taşını aynı noktadan {v0} m/s süratle düşey aşağı doğru atıyor. B atıldıktan {t} s sonra, ikisi de henüz havadayken, taşlar arasındaki uzaklık kaç m olur?",
          "A climber at the top of a very high rock face releases stone A from rest; {d} s later the climber throws stone B vertically downwards at {v0} m/s from the same point. {t} s after B is thrown, with both still in the air, how many metres apart are the stones?",
          "Eine Kletterin oben auf einer sehr hohen Felswand lässt Stein A aus der Ruhe los; {d} s später wirft sie Stein B von derselben Stelle mit {v0} m/s senkrecht nach unten. Wie viele Meter liegen die Steine {t} s nach dem Wurf von B auseinander, solange beide noch in der Luft sind?")), G10),
        steps: X((w) => [
          w("A {=t+d} s düşmüştür: x_A = ½·10·{=t+d}² = {=g*(t+d)*(t+d)/2:2} m.", "A has fallen for {=t+d} s: x_A = ½·10·{=t+d}² = {=g*(t+d)*(t+d)/2:2} m.", "A ist {=t+d} s gefallen: x_A = ½·10·{=t+d}² = {=g*(t+d)*(t+d)/2:2} m."),
          w("B: x_B = {v0}·{t} + ½·10·{t}² = {=v0*t+g*t*t/2:2} m; uzaklık = {=g*d*t+g*d*d/2-v0*t:2} m (A hâlâ aşağıda).", "B: x_B = {v0}·{t} + ½·10·{t}² = {=v0*t+g*t*t/2:2} m; separation = {=g*d*t+g*d*d/2-v0*t:2} m (A is still lower).", "B: x_B = {v0}·{t} + ½·10·{t}² = {=v0*t+g*t*t/2:2} m; Abstand = {=g*d*t+g*d*d/2-v0*t:2} m (A ist noch tiefer).")]),
      },
      { // k4 bina: bırakılan balon ile sonra atılan balon aynı anda yere iner → ikincinin atış sürati
        vars: { g: 10, h: { values: [20, 45, 80] }, d: { values: [1, 2] } },
        where: [TH + " > d + 0.5"],
        answer: "(h - g * (" + TH + " - d) * (" + TH + " - d) / 2) / (" + TH + " - d)", unit: "m/s", decimals: 1,
        distractors: ["h / (" + TH + " - d)", "h / " + TH, "g * d", "(h - g * d * d / 2) / " + TH],
        figure: (v, f) => duseyFig(f, { yapi: "bina", iki: [FC(f, "A: v₀ = 0 (bırakılır)", "A: v₀ = 0 (dropped)", "A: v₀ = 0 (fallen gelassen)"), FC(f, "B: " + f.n(v.d) + " s sonra, v₀ = ?", "B: " + f.n(v.d) + " s later, v₀ = ?", "B: " + f.n(v.d) + " s später, v₀ = ?")], h: f.n(v.h) + " m", cap: FC(f, "su balonları", "water balloons", "Wasserballons") }),
        text: sonEk(X((w) => w("{h} m yüksekliğindeki bir binanın terasında iki arkadaştan biri, A su balonunu durgun hâlden bırakıyor. Diğeri {d} s sonra B balonunu aynı yükseklikten düşey aşağı doğru fırlatıyor ve balonlar yere aynı anda çarpıyor. B balonu kaç m/s süratle fırlatılmıştır?",
          "On the roof terrace of a building {h} m high, one of two friends releases water balloon A from rest. The other hurls balloon B vertically downwards from the same height {d} s later, and the balloons hit the ground at the same moment. At what speed, in m/s, was balloon B hurled?",
          "Auf der Dachterrasse eines {h} m hohen Gebäudes lässt eine von zwei Freundinnen den Wasserballon A aus der Ruhe los. Die andere schleudert {d} s später Ballon B aus derselben Höhe senkrecht nach unten, und beide treffen gleichzeitig auf den Boden. Mit wie viel m/s wurde Ballon B geschleudert?")), G10),
        steps: X((w) => [
          w("A'nın düşme süresi: {h} = ½·10·T² → T = {=" + TH + ":2} s; B {=" + TH + "-d:2} s havada kalır.", "A's fall time: {h} = ½·10·T² → T = {=" + TH + ":2} s; B is in the air for {=" + TH + "-d:2} s.", "Fallzeit von A: {h} = ½·10·T² → T = {=" + TH + ":2} s; B ist {=" + TH + "-d:2} s in der Luft."),
          w("{h} = v₀·{=" + TH + "-d:2} + ½·10·{=" + TH + "-d:2}² → v₀ = {=(h-g*(" + TH + "-d)*(" + TH + "-d)/2)/(" + TH + "-d):1} m/s.", "{h} = v₀·{=" + TH + "-d:2} + ½·10·{=" + TH + "-d:2}² → v₀ = {=(h-g*(" + TH + "-d)*(" + TH + "-d)/2)/(" + TH + "-d):1} m/s.", "{h} = v₀·{=" + TH + "-d:2} + ½·10·{=" + TH + "-d:2}² → v₀ = {=(h-g*(" + TH + "-d)*(" + TH + "-d)/2)/(" + TH + "-d):1} m/s.")]),
      },
      { // k5 Ay: aşağı atılan kap ile bırakılsaydı varış süresi farkı
        vars: { g: 1.6, h: { values: [5, 7.5, 10] }, v0: { values: [1, 2, 3] } },
        where: [tamSayi("10 * " + VS)],
        answer: TH + " - (" + VS + " - v0) / g", unit: "s",
        distractors: [TH, "(" + VS + " - v0) / g", "h / v0", TH + " - h / v0"],
        figure: (v, f) => duseyFig(f, { yapi: "ay", v0: ms(f, "v₀", v.v0), h: f.n(v.h) + " m", t: "Δt = ?", cap: FC(f, "numune kabı (Ay)", "sample canister (Moon)", "Probenbehälter (Mond)") }),
        text: X((w) => w("Ay'daki bir astronot, yüzeyden {h} m yükseklikteki platformdan bir numune kabını {v0} m/s süratle düşey aşağı doğru atıyor. Kap aynı noktadan durgun hâlden bırakılsaydı yüzeye kaç s daha geç ulaşırdı? (Ay'da g = 1,6 m/s²; atmosfer yok)",
          "An astronaut on the Moon throws a sample canister vertically downwards at {v0} m/s from a platform {h} m above the surface. How many seconds later would it have reached the surface if it had been released from rest at the same point? (On the Moon g = 1.6 m/s²; no atmosphere)",
          "Eine Astronautin auf dem Mond wirft einen Probenbehälter von einer Plattform {h} m über der Oberfläche mit {v0} m/s senkrecht nach unten. Wie viele Sekunden später hätte er die Oberfläche erreicht, wenn er an derselben Stelle aus der Ruhe losgelassen worden wäre? (Auf dem Mond g = 1,6 m/s²; keine Atmosphäre)")),
        steps: X((w) => [
          w("Atılan kap: v = √({v0}² + 2·1,6·{h}) = {=" + VS + ":1} m/s, t₁ = (v − v₀)/g = {=(" + VS + "-v0)/g:3} s.", "Thrown canister: v = √({v0}² + 2·1.6·{h}) = {=" + VS + ":1} m/s, t₁ = (v − v₀)/g = {=(" + VS + "-v0)/g:3} s.", "Geworfener Behälter: v = √({v0}² + 2·1,6·{h}) = {=" + VS + ":1} m/s, t₁ = (v − v₀)/g = {=(" + VS + "-v0)/g:3} s."),
          w("Bırakılsaydı: t₂ = √(2h/g) = {=" + TH + ":3} s; fark Δt = {=" + TH + "-(" + VS + "-v0)/g:2} s.", "If released: t₂ = √(2h/g) = {=" + TH + ":3} s; difference Δt = {=" + TH + "-(" + VS + "-v0)/g:2} s.", "Losgelassen: t₂ = √(2h/g) = {=" + TH + ":3} s; Unterschied Δt = {=" + TH + "-(" + VS + "-v0)/g:2} s.")]),
      },
    ],
  });


  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
