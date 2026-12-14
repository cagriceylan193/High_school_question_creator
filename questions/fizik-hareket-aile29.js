// FİZİK · hareket (9. ve 11. sınıf, zor) — aile-29 (#44).
// 9. sınıf: hareketli kaynakta yankı, aynı doğrultuda hızların toplanması (yürüyen bant, akıntı) ve ikinci karşılaşma.
// 11. sınıf: hareketli cisimden bırakılan cisim, ardışık katmanlarda düzgün yavaşlama, fren ve takip mesafesi.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile29.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const tieYok = (e, k) => "abs(abs(" + k + " * (" + e + ") - floor(" + k + " * (" + e + "))) - 0.5) > 0.000001";

  // Simge (40×26 kutu) zemine oturtulur: alt kenar yb
  const simgeZemin = (f, ad, cx, yb, k = 1.1) => f.simgeBuyuk(ad, cx, yb - 13 * k, k);
  // Otobüs (yan görünüş), alt kenar yb
  const otobus = (f, cx, yb) => f.rect(cx - 26, yb - 26, 52, 20, "obj", 3) + [0, 1, 2, 3].map((i) => f.rect(cx - 21 + i * 11, yb - 22, 8, 7, "thin")).join("") + f.circle(cx - 15, yb - 4, 4, "obj") + f.circle(cx + 15, yb - 4, 4, "obj");
  // Kamyon (yan görünüş), alt kenar yb, öne (sağa) bakar
  const kamyon = (f, cx, yb) => f.rect(cx - 28, yb - 28, 36, 22, "obj", 2) + f.poly([[cx + 10, yb - 6], [cx + 10, yb - 22], [cx + 20, yb - 22], [cx + 28, yb - 13], [cx + 28, yb - 6]], "obj") + f.circle(cx - 18, yb - 4, 4, "obj") + f.circle(cx - 6, yb - 4, 4, "obj") + f.circle(cx + 19, yb - 4, 4, "obj");
  const aracCiz = (f, ic, cx, yb) => (ic === "bus" ? otobus(f, cx, yb) : simgeZemin(f, ic, cx, yb, 1.1));
  // Yatay hız oku ve yazısı (dir: +1 sağa, −1 sola)
  const hizOku = (f, cx, y, dir, et) => f.arrow(cx - 18 * dir, y, cx + 18 * dir, y, "acc", 8) + f.text(cx, y - 12, et, { halo: true });
  // Ses dalgası yayları (kaynağın önünde, dir yönünde)
  const sesYay = (f, x, y, dir) => [8, 15, 22].map((r) => f.path(`M${x + dir * r * 0.5},${y - r} A${r} ${r} 0 0 ${dir > 0 ? 1 : 0} ${x + dir * r * 0.5},${y + r}`, "thin")).join("");

  // ---------- Yankı sahnesi: araç + duvar/kayalık (ya da şimşek) ----------
  const yankiFig = (f, o) => {
    const s = f.svg(360, o.su ? 188 : 175), y = 118, xw = 296;
    if (o.su) s.add(f.rect(10, y, xw - 10, 26, "liq"), f.line(10, y, xw, y, "liq-edge"));
    else s.add(f.ground(10, o.simsek ? 350 : xw, y));
    if (o.duvar) {
      s.add(f.poly([[xw, y + (o.su ? 26 : 0)], [xw, 44], [xw + 10, 30], [xw + 32, 26], [xw + 48, 40], [350, 50], [350, y + (o.su ? 26 : 0)]], "obj"));
      s.add(f.text(xw + 27, 16, o.duvar, { halo: true }));
    }
    if (o.simsek) s.add(f.poly([[64, 22], [46, 72], [58, 72], [50, y], [76, 62], [64, 62], [78, 22]], "obj"), f.text(88, 34, o.simsek, { a: "start", halo: true }));
    const cy = o.su ? y + 4 : y;
    s.add(simgeZemin(f, o.ic, o.x, cy, 1.2), hizOku(f, o.x, y - 56, o.dir, o.v));
    if (o.ses) s.add(sesYay(f, o.x + o.dir * 26, y - 18, o.dir));
    if (o.d) s.add(f.dimH(o.dimA != null ? o.dimA : o.x, o.dimB != null ? o.dimB : xw, y + (o.su ? 40 : 26), o.d, true));
    if (o.not) s.add(f.text(o.notSol ? 14 : 290, 16, o.not, { a: o.notSol ? "start" : "end", halo: true }));
    return s;
  };

  // ---------- Aile "hareket-hareketli-yanki" (9 | hareket | zor) ----------
  QB.add({
    id: "fiz9-hareket-hareketli-yanki-zor", subject: "fizik", topic: "hareket", grade: 9, level: 3,
    aile: "hareket-hareketli-yanki",
    unit: "m", decimals: 0,
    scenarios: [
      { // k1 kayalığa yaklaşan otomobil: korna anındaki uzaklık
        vars: { v: { values: [15, 20, 25] }, t: { values: [2, 3, 4] } },
        answer: "(340 + v) * t / 2",
        distractors: ["340 * t / 2", "(340 - v) * t / 2", "(340 + v) * t", "340 * t / 2 + v * t"],
        figure: (v, f) => yankiFig(f, { ic: "car", x: 70, dir: 1, v: "v = " + f.n(v.v) + " m/s", ses: true, duvar: FC(f, "kayalık", "cliff", "Felswand"), d: "d = ?", not: "t = " + f.n(v.t) + " s", notSol: true }),
        text: X((w) => w("Düz bir yolda {v} m/s sabit süratle dik bir kayalığa doğru giden bir otomobilin sürücüsü korna çalıyor ve kornanın yankısını {t} s sonra duyuyor. Korna çalındığı anda otomobil kayalıktan kaç m uzaktadır? (Havada sesin sürati 340 m/s)",
          "The driver of a car moving at a constant {v} m/s along a straight road towards a vertical cliff sounds the horn and hears its echo {t} s later. How far from the cliff, in m, is the car at the moment the horn sounds? (Speed of sound in air 340 m/s)",
          "Ein Auto fährt mit konstant {v} m/s auf gerader Straße auf eine senkrechte Felswand zu. Der Fahrer hupt und hört das Echo {t} s später. Wie weit ist das Auto beim Hupen von der Felswand entfernt, in m? (Schallgeschwindigkeit in Luft 340 m/s)")),
        steps: X((w) => [
          w("{t} s içinde sesin aldığı yol 340·{t} = {=340*t} m, otomobilin aldığı yol {v}·{t} = {=v*t} m; ses kayalığa gidip otomobile döndüğünden bu iki yolun toplamı 2d'dir.", "In {t} s the sound travels 340·{t} = {=340*t} m and the car {v}·{t} = {=v*t} m; since the sound goes to the cliff and back to the car, these add up to 2d.", "In {t} s legt der Schall 340·{t} = {=340*t} m zurück, das Auto {v}·{t} = {=v*t} m; da der Schall zur Wand und zurück zum Auto läuft, ist die Summe 2d."),
          w("2d = {=340*t} + {=v*t} = {=(340+v)*t} m → d = {=(340+v)*t/2} m.", "2d = {=340*t} + {=v*t} = {=(340+v)*t} m → d = {=(340+v)*t/2} m.", "2d = {=340*t} + {=v*t} = {=(340+v)*t} m → d = {=(340+v)*t/2} m.")]),
      },
      { // k2 buzdağına yaklaşan gemi: yankı duyulduğu andaki uzaklık
        vars: { v: { values: [5, 8, 10] }, t: { values: [4, 5, 6] } },
        answer: "(340 - v) * t / 2",
        distractors: ["(340 + v) * t / 2", "340 * t / 2", "(340 - v) * t", "(340 - 2 * v) * t"],
        figure: (v, f) => yankiFig(f, { su: true, ic: "boat", x: 90, dir: 1, v: "v = " + f.n(v.v) + " m/s", ses: true, duvar: FC(f, "buzdağı", "iceberg", "Eisberg"), d: FC(f, "yankı anında d = ?", "at the echo d = ?", "beim Echo d = ?"), not: "t = " + f.n(v.t) + " s", notSol: true }),
        text: X((w) => w("Sisli bir havada bir gemi {v} m/s sabit süratle önündeki buzdağına doğru ilerlerken sis düdüğünü çalıyor. Düdüğün buzdağından yansıyan sesi, düdük çalındıktan {t} s sonra gemiye ulaşıyor. Yankı duyulduğu anda gemi buzdağından kaç m uzaktadır? (Havada sesin sürati 340 m/s)",
          "On a foggy day a ship moving at a constant {v} m/s towards an iceberg ahead sounds its fog horn. The sound reflected from the iceberg reaches the ship {t} s after the horn. How far from the iceberg, in m, is the ship when it hears the echo? (Speed of sound in air 340 m/s)",
          "Bei Nebel fährt ein Schiff mit konstant {v} m/s auf einen Eisberg zu und gibt ein Nebelsignal. Der vom Eisberg zurückgeworfene Schall erreicht das Schiff {t} s nach dem Signal. Wie weit ist das Schiff beim Hören des Echos vom Eisberg entfernt, in m? (Schallgeschwindigkeit in Luft 340 m/s)")),
        steps: X((w) => [
          w("Düdük anındaki uzaklık d₁: ses ve geminin yolları toplamı 2d₁ → 2d₁ = (340 + {v})·{t} → d₁ = {=(340+v)*t/2} m.", "Distance at the horn d₁: the sound's and ship's paths add up to 2d₁ → 2d₁ = (340 + {v})·{t} → d₁ = {=(340+v)*t/2} m.", "Abstand beim Signal d₁: Schallweg und Schiffsweg ergeben 2d₁ → 2d₁ = (340 + {v})·{t} → d₁ = {=(340+v)*t/2} m."),
          w("Bu sürede gemi {=v*t} m daha yaklaşır: d₂ = {=(340+v)*t/2} − {=v*t} = {=(340-v)*t/2} m.", "Meanwhile the ship comes {=v*t} m closer: d₂ = {=(340+v)*t/2} − {=v*t} = {=(340-v)*t/2} m.", "In dieser Zeit kommt das Schiff {=v*t} m näher: d₂ = {=(340+v)*t/2} − {=v*t} = {=(340-v)*t/2} m.")]),
      },
      { // k3 rıhtım duvarından uzaklaşan motorbot: düdük anındaki uzaklık
        vars: { v: { values: [6, 8, 12] }, t: { values: [3, 4, 5] } },
        answer: "(340 - v) * t / 2",
        distractors: ["(340 + v) * t / 2", "340 * t / 2", "(340 - v) * t", "(340 + v) * t / 2 + v * t"],
        figure: (v, f) => yankiFig(f, { su: true, ic: "boat", x: 150, dir: -1, v: "v = " + f.n(v.v) + " m/s", duvar: FC(f, "rıhtım duvarı", "quay wall", "Kaimauer"), d: "d = ?", not: "t = " + f.n(v.t) + " s", notSol: true }),
        text: X((w) => w("Bir motorbot, limandaki dik rıhtım duvarından {v} m/s sabit süratle uzaklaşırken düdük çalıyor. Düdüğün duvardan yansıyan sesi motorbota {t} s sonra ulaşıyor. Düdük çalındığı anda motorbot duvardan kaç m uzaktadır? (Havada sesin sürati 340 m/s)",
          "A motorboat moving away from a vertical quay wall in the harbour at a constant {v} m/s sounds its whistle. The sound reflected from the wall reaches the boat {t} s later. How far from the wall, in m, is the boat when it whistles? (Speed of sound in air 340 m/s)",
          "Ein Motorboot entfernt sich mit konstant {v} m/s von einer senkrechten Kaimauer im Hafen und pfeift. Der von der Mauer zurückgeworfene Schall erreicht das Boot {t} s später. Wie weit ist das Boot beim Pfeifen von der Mauer entfernt, in m? (Schallgeschwindigkeit in Luft 340 m/s)")),
        steps: X((w) => [
          w("Ses önce d yolunu gidip duvara çarpar, sonra uzaklaşmış motorbota döner: sesin yolu d + (d + {v}·{t}) = 2d + {=v*t}.", "The sound first travels d to the wall, then back to the boat that has moved away: its path is d + (d + {v}·{t}) = 2d + {=v*t}.", "Der Schall läuft d bis zur Mauer und zurück zum weggefahrenen Boot: Weg d + (d + {v}·{t}) = 2d + {=v*t}."),
          w("340·{t} = 2d + {=v*t} → d = ({=340*t} − {=v*t})/2 = {=(340-v)*t/2} m.", "340·{t} = 2d + {=v*t} → d = ({=340*t} − {=v*t})/2 = {=(340-v)*t/2} m.", "340·{t} = 2d + {=v*t} → d = ({=340*t} − {=v*t})/2 = {=(340-v)*t/2} m.")]),
      },
      { // k4 dağa yaklaşan tren: süratin bulunması (ters soru)
        vars: { u: { values: [20, 25, 30] }, t: { values: [3, 4, 5] }, d: "(340 + u) * t / 2" },
        answer: "2 * d / t - 340", unit: "m/s", decimals: 0,
        distractors: ["d / t", "2 * d / t", "d / t - 170", "340 - d / t"],
        figure: (v, f) => yankiFig(f, { ic: "train", x: 70, dir: 1, v: "v = ?", ses: true, duvar: FC(f, "dağ yamacı", "mountain face", "Bergwand"), d: "d = " + f.n(v.d) + " m", not: "t = " + f.n(v.t) + " s", notSol: true }),
        text: X((w) => w("Düz bir rayda sabit süratle dik bir dağ yamacına doğru ilerleyen bir trenin makinisti, yamaçtan {d} m uzaktayken düdük çalıyor ve yankıyı {t} s sonra duyuyor. Trenin sürati kaç m/s'dir? (Havada sesin sürati 340 m/s)",
          "A train moving at constant speed on a straight track towards a steep mountain face sounds its whistle when it is {d} m from the face, and the driver hears the echo {t} s later. What is the train's speed, in m/s? (Speed of sound in air 340 m/s)",
          "Ein Zug fährt mit konstanter Geschwindigkeit auf gerader Strecke auf eine steile Bergwand zu. In {d} m Entfernung pfeift er, und der Lokführer hört das Echo {t} s später. Wie schnell fährt der Zug, in m/s? (Schallgeschwindigkeit in Luft 340 m/s)")),
        steps: X((w) => [
          w("Ses ile trenin {t} s'de aldığı yolların toplamı 2d'dir: 340·{t} + v·{t} = 2·{d} = {=2*d} m.", "In {t} s the sound's and the train's paths add up to 2d: 340·{t} + v·{t} = 2·{d} = {=2*d} m.", "In {t} s ergeben Schallweg und Zugweg 2d: 340·{t} + v·{t} = 2·{d} = {=2*d} m."),
          w("v = {=2*d}/{t} − 340 = {=2*d/t} − 340 = {=2*d/t-340} m/s.", "v = {=2*d}/{t} − 340 = {=2*d/t} − 340 = {=2*d/t-340} m/s.", "v = {=2*d}/{t} − 340 = {=2*d/t} − 340 = {=2*d/t-340} m/s.")]),
      },
      { // k5 şimşekten uzaklaşan bisikletli: gök gürültüsü (yansıma yok, gözlemci hareketli)
        vars: { v: { values: [5, 6, 8] }, t: { values: [3, 4, 5, 6] } },
        answer: "(340 - v) * t",
        distractors: ["340 * t", "(340 + v) * t", "(340 - v) * t / 2", "340 * t - 2 * v * t"],
        figure: (v, f) => yankiFig(f, { ic: "bike", x: 180, dir: 1, v: "v = " + f.n(v.v) + " m/s", simsek: FC(f, "şimşek", "lightning", "Blitz"), d: FC(f, "çakış anında d = ?", "at the flash d = ?", "beim Blitz d = ?"), dimA: 50, dimB: 180, not: "t = " + f.n(v.t) + " s" }),
        text: X((w) => w("Düz bir yolda {v} m/s sabit süratle giden bir bisikletli, tam arkasındaki yol üzerine düşen bir şimşeğin ışığını gördükten {t} s sonra gök gürültüsünü duyuyor. Şimşek çaktığı anda bisikletli şimşeğin düştüğü yerden kaç m uzaktadır? (Havada sesin sürati 340 m/s; ışığın ulaşma süresi önemsiz.)",
          "A cyclist riding at a constant {v} m/s on a straight road sees a lightning strike on the road directly behind and hears the thunder {t} s later. How far from the strike point, in m, is the cyclist at the moment of the flash? (Speed of sound in air 340 m/s; the light's travel time is negligible.)",
          "Eine Radfahrerin fährt mit konstant {v} m/s auf gerader Straße. Direkt hinter ihr schlägt ein Blitz auf der Straße ein; den Donner hört sie {t} s nach dem Blitz. Wie weit war sie beim Blitz von der Einschlagstelle entfernt, in m? (Schallgeschwindigkeit in Luft 340 m/s; Laufzeit des Lichts vernachlässigbar.)")),
        steps: X((w) => [
          w("Ses bisikletliye yetiştiğinde bisikletli {v}·{t} = {=v*t} m ilerlemiştir: sesin yolu d + {=v*t}.", "When the sound catches the cyclist, the cyclist has moved {v}·{t} = {=v*t} m: the sound's path is d + {=v*t}.", "Wenn der Schall sie einholt, ist sie {v}·{t} = {=v*t} m weitergefahren: Schallweg d + {=v*t}."),
          w("340·{t} = d + {=v*t} → d = {=340*t} − {=v*t} = {=(340-v)*t} m.", "340·{t} = d + {=v*t} → d = {=340*t} − {=v*t} = {=(340-v)*t} m.", "340·{t} = d + {=v*t} → d = {=340*t} − {=v*t} = {=(340-v)*t} m.")]),
      },
    ],
  });

  // ---------- Aynı doğrultuda hızlar: bant, merdiven, nehir, taşıyıcı, tren ----------
  const bantFig = (f, o) => {
    const s = f.svg(360, 192);
    if (o.tur === "bant" || o.tur === "robot") {
      const y = 112, x1 = 50, x2 = 300;
      s.add(f.rect(x1 - 10, y, x2 - x1 + 20, 16, "obj", 8), f.circle(x1, y + 8, 6, "obj"), f.circle(x2, y + 8, 6, "obj"));
      s.add(f.arrow(150, y + 32, 200, y + 32, "ln", 8), f.text(250, y + 32, o.vb, { a: "start", halo: true }));
      if (o.tur === "bant") s.add(f.kisi(110, y, 46, o.dir), hizOku(f, 110, y - 62, o.dir, o.vy));
      else s.add(simgeZemin(f, "robot", 110, y, 1.0), hizOku(f, 110, y - 44, o.dir, o.vy));
      s.add(f.dimH(x1, x2, y + 50, o.L, true));
    } else if (o.tur === "merdiven") {
      const xa = 40, ya = 150, xb = 290, yb = 40;
      s.add(f.ground(10, 120, ya), f.line(xb, yb, 350, yb), f.poly([[xa, ya], [xb, yb], [xb, yb + 14], [xa, ya + 14]], "obj"));
      for (let i = 1; i < 9; i++) { const x = xa + (xb - xa) * i / 9, y = ya + (yb - ya) * i / 9; s.add(f.line(x, y, x, y + 14, "thin")); }
      s.add(f.arrow(140, 128, 200, 102, "ln", 8), f.text(206, 120, o.vb, { a: "start", halo: true }));
      const px = 200, py = ya + (yb - ya) * (px - xa) / (xb - xa);
      s.add(f.kisi(px, py, 40, -1), f.arrow(px + 24, py - 54, px - 16, py - 36, "acc", 8), f.text(px + 30, py - 60, o.vy, { a: "start", halo: true }));
    } else if (o.tur === "nehir") {
      const y = 70;
      s.add(f.rect(10, y, 340, 60, "liq"), f.line(10, y, 350, y, "liq-edge"), f.line(10, y + 60, 350, y + 60));
      s.add(f.circle(60, y - 6, 4, "dot"), f.text(60, y - 20, "A", { cls: "b" }), f.circle(300, y - 6, 4, "dot"), f.text(300, y - 20, "B", { cls: "b" }));
      s.add(f.arrow(150, y + 48, 210, y + 48, "ln", 8), f.text(216, y + 48, o.vb, { a: "start", halo: true }));
      s.add(simgeZemin(f, "boat", 90, y + 8, 1.1), f.text(140, y + 18, o.vy, { a: "start", halo: true }));
      s.add(f.dimH(60, 300, y + 80, o.L, true));
    } else { // tren içinde yürüyen yolcu
      const y = 120;
      s.add(f.zemin("ray", 10, 350, y), f.rect(40, y - 70, 280, 62, "obj", 6), f.circle(80, y - 4, 6, "obj"), f.circle(280, y - 4, 6, "obj"));
      s.add(f.kisi(90, y - 12, 44, 1), hizOku(f, 120, y - 46, 1, o.vy));
      s.add(f.arrow(200, 30, 260, 30, "acc", 8), f.text(194, 30, o.vb, { a: "end", halo: true }));
      s.add(f.dimH(40, 320, y + 22, o.L, true));
    }
    const nx = o.tur === "merdiven" ? 8 : 352, na = o.tur === "merdiven" ? "start" : "end";
    if (o.not) s.add(f.text(nx, 16, o.not, { a: na, halo: true }));
    if (o.not2) s.add(f.text(nx, 34, o.not2, { a: na, halo: true }));
    return s;
  };

  // ---------- Aile "hareket-yuruyen-bant" (9 | hareket | zor) ----------
  QB.add({
    id: "fiz9-hareket-yuruyen-bant-zor", subject: "fizik", topic: "hareket", grade: 9, level: 3,
    aile: "hareket-yuruyen-bant",
    unit: "s", decimals: 1,
    scenarios: [
      { // k1 havalimanı bandı, bant yönünde yürüme
        vars: { L: { values: [48, 60, 72] }, t1: { values: [40, 48, 60] }, t2: { values: [30, 36] } },
        where: ["t2 < t1", tieYok("t1 * t2 / (t1 + t2)", 10)],
        answer: "t1 * t2 / (t1 + t2)",
        distractors: ["(t1 + t2) / 2", "t1 * t2 / (t1 - t2)", "t1 - t2", "(t1 + t2) / 4"],
        figure: (v, f) => bantFig(f, { tur: "bant", dir: 1, vb: FC(f, "bant", "walkway", "Band"), vy: FC(f, "yürüyüş", "walking", "Gehen"), L: "L = " + f.n(v.L) + " m", not: FC(f, "yalnız bant: ", "belt only: ", "nur Band: ") + f.n(v.t1) + " s", not2: FC(f, "yalnız yürüyüş: ", "walking only: ", "nur Gehen: ") + f.n(v.t2) + " s" }),
        text: X((w) => w("Bir havalimanındaki {L} m uzunluğundaki yürüyen bantta kımıldamadan duran bir yolcu bandın bir ucundan diğerine {t1} s'de taşınıyor. Aynı yolcu bandın yanındaki zeminde aynı uzunluğu kendi süratiyle yürüyerek {t2} s'de alıyor. Yolcu, çalışan bantın üzerinde bant yönünde aynı süratle yürürse bandın bir ucundan diğerine kaç s'de ulaşır?",
          "A passenger standing still on a {L} m long moving walkway at an airport is carried from one end to the other in {t1} s. Walking at her own pace on the floor beside it, she covers the same length in {t2} s. If she walks at the same pace on the running walkway in its direction, how many seconds does she need from one end to the other?",
          "Ein Fahrgast steht still auf einem {L} m langen Rollsteig am Flughafen und wird in {t1} s von einem Ende zum anderen befördert. Auf dem Boden daneben geht er dieselbe Strecke in {t2} s. Wie viele Sekunden braucht er, wenn er mit demselben Tempo auf dem laufenden Rollsteig in dessen Richtung geht?")),
        steps: X((w) => [
          w("Bandın sürati {L}/{t1} = {=L/t1:2} m/s, yürüme sürati {L}/{t2} = {=L/t2:2} m/s; aynı yönde oldukları için yere göre sürat {=L/t1+L/t2:2} m/s.", "Belt speed {L}/{t1} = {=L/t1:2} m/s, walking speed {L}/{t2} = {=L/t2:2} m/s; in the same direction they add: {=L/t1+L/t2:2} m/s relative to the ground.", "Bandgeschwindigkeit {L}/{t1} = {=L/t1:2} m/s, Gehgeschwindigkeit {L}/{t2} = {=L/t2:2} m/s; gleichgerichtet addieren sie sich: {=L/t1+L/t2:2} m/s gegenüber dem Boden."),
          w("t = {L}/{=L/t1+L/t2:2} = {=t1*t2/(t1+t2):1} s.", "t = {L}/{=L/t1+L/t2:2} = {=t1*t2/(t1+t2):1} s.", "t = {L}/{=L/t1+L/t2:2} = {=t1*t2/(t1+t2):1} s.")]),
      },
      { // k2 yukarı çalışan yürüyen merdivende aşağı inen çocuk
        vars: { t1: { values: [40, 50, 60] }, t2: { values: [20, 24, 30] } },
        where: [tieYok("t1 * t2 / (t1 - t2)", 10)],
        answer: "t1 * t2 / (t1 - t2)",
        distractors: ["t1 * t2 / (t1 + t2)", "t1 - t2", "t1 + t2", "(t1 + t2) / 2"],
        figure: (v, f) => bantFig(f, { tur: "merdiven", vb: FC(f, "merdiven", "escalator", "Rolltreppe"), vy: FC(f, "çocuk", "child", "Kind"), not: FC(f, "yalnız merdiven: ", "escalator only: ", "nur Treppe: ") + f.n(v.t1) + " s", not2: FC(f, "duran merdiven: ", "stopped escalator: ", "stehende Treppe: ") + f.n(v.t2) + " s" }),
        text: X((w) => w("Bir alışveriş merkezindeki yürüyen merdiven yukarı doğru çalışıyor; üzerinde kımıldamadan duran biri alttan üste {t1} s'de çıkıyor. Bir çocuk merdiven dururken üstten alta basamaklardan yürüyerek {t2} s'de iniyor. Çocuk, merdiven yukarı çalışırken üstten alta aynı süratle yürüyerek inmeye çalışırsa kaç s'de aşağı ulaşır?",
          "An escalator in a shopping centre runs upwards; a person standing still on it rides from bottom to top in {t1} s. When the escalator is stopped, a child walks down the steps from top to bottom in {t2} s. If the child walks down at the same pace while the escalator is running upwards, how many seconds does it take to reach the bottom?",
          "Eine Rolltreppe im Einkaufszentrum fährt aufwärts; wer still steht, ist in {t1} s oben. Bei stehender Treppe geht ein Kind die Stufen in {t2} s von oben nach unten. Wie viele Sekunden braucht das Kind nach unten, wenn es bei aufwärts laufender Treppe mit demselben Tempo hinuntergeht?")),
        steps: X((w) => [
          w("Merdiven boyu L ise merdiven sürati L/{t1}, çocuğun sürati L/{t2}; zıt yönlü oldukları için yere göre sürat L/{t2} − L/{t1} = L·{=1/t2-1/t1:4} (1/s cinsinden).", "With escalator length L: escalator speed L/{t1}, child's speed L/{t2}; opposite directions, so relative to the ground L/{t2} − L/{t1} = L·{=1/t2-1/t1:4} (per s).", "Bei der Treppenlänge L: Treppe L/{t1}, Kind L/{t2}; entgegengesetzt, also gegenüber dem Boden L/{t2} − L/{t1} = L·{=1/t2-1/t1:4} (pro s)."),
          w("t = L / (L·{=1/t2-1/t1:4}) = {t1}·{t2}/({t1} − {t2}) = {=t1*t2/(t1-t2):1} s.", "t = L / (L·{=1/t2-1/t1:4}) = {t1}·{t2}/({t1} − {t2}) = {=t1*t2/(t1-t2):1} s.", "t = L / (L·{=1/t2-1/t1:4}) = {t1}·{t2}/({t1} − {t2}) = {=t1*t2/(t1-t2):1} s.")]),
      },
      { // k3 nehirde gidiş-dönüş yapan kayık
        vars: { v: { values: [3, 4, 5] }, u: { values: [1, 2] }, d: { values: [600, 900, 1200] } },
        where: ["v > u + 0.5", tieYok("d / (v + u) + d / (v - u)", 1)],
        answer: "d / (v + u) + d / (v - u)", decimals: 0,
        distractors: ["2 * d / v", "2 * d / (v + u)", "2 * d / (v - u)", "d / (v + u) + d / v"],
        figure: (v, f) => bantFig(f, { tur: "nehir", vb: FC(f, "akıntı ", "current ", "Strömung ") + f.n(v.u) + " m/s", vy: FC(f, "kayık ", "boat ", "Boot ") + f.n(v.v) + " m/s", L: "d = " + f.n(v.d) + " m", not: "A → B → A" }),
        text: X((w) => w("Bir nehirde akıntının sürati {u} m/s'dir. Durgun suda {v} m/s süratle gidebilen bir kayık, akıntı yönünde {d} m aşağıdaki B iskelesine gidip hiç beklemeden A iskelesine geri dönüyor. Gidiş-dönüş kaç s sürer?",
          "In a river the current flows at {u} m/s. A rowing boat that can move at {v} m/s in still water goes {d} m downstream from pier A to pier B and returns to A without waiting. How many seconds does the round trip take?",
          "In einem Fluss strömt das Wasser mit {u} m/s. Ein Ruderboot, das im stehenden Wasser {v} m/s schafft, fährt {d} m stromabwärts vom Steg A zum Steg B und ohne Pause zurück nach A. Wie viele Sekunden dauert Hin- und Rückfahrt?")),
        steps: X((w) => [
          w("Gidişte sürat {v} + {u} = {=v+u} m/s → t₁ = {d}/{=v+u} = {=d/(v+u):1} s; dönüşte {v} − {u} = {=v-u} m/s → t₂ = {d}/{=v-u} = {=d/(v-u):1} s.", "Downstream {v} + {u} = {=v+u} m/s → t₁ = {d}/{=v+u} = {=d/(v+u):1} s; upstream {v} − {u} = {=v-u} m/s → t₂ = {d}/{=v-u} = {=d/(v-u):1} s.", "Stromabwärts {v} + {u} = {=v+u} m/s → t₁ = {d}/{=v+u} = {=d/(v+u):1} s; stromaufwärts {v} − {u} = {=v-u} m/s → t₂ = {d}/{=v-u} = {=d/(v-u):1} s."),
          w("Toplam t = {=d/(v+u):1} + {=d/(v-u):1} ≈ {=d/(v+u)+d/(v-u):0} s.", "Total t = {=d/(v+u):1} + {=d/(v-u):1} ≈ {=d/(v+u)+d/(v-u):0} s.", "Gesamt t = {=d/(v+u):1} + {=d/(v-u):1} ≈ {=d/(v+u)+d/(v-u):0} s.")]),
      },
      { // k4 taşıyıcı bantta robot: bandın sürati (ters soru)
        vars: { L: { values: [12, 18, 24] }, t1: { values: [6, 8] }, t2: { values: [12, 16, 24] } },
        where: ["t2 > t1", tieYok("(L / t1 - L / t2) / 2", 100)],
        answer: "(L / t1 - L / t2) / 2", unit: "m/s", decimals: 2,
        distractors: ["L / t1 - L / t2", "(L / t1 + L / t2) / 2", "L / t2", "L / t1"],
        figure: (v, f) => bantFig(f, { tur: "robot", dir: 1, vb: FC(f, "bant: ?", "belt: ?", "Band: ?"), vy: FC(f, "robot", "robot", "Roboter"), L: "L = " + f.n(v.L) + " m", not: FC(f, "bantla aynı yönde: ", "with the belt: ", "mit dem Band: ") + f.n(v.t1) + " s", not2: FC(f, "banda karşı: ", "against the belt: ", "gegen das Band: ") + f.n(v.t2) + " s" }),
        text: X((w) => w("Bir depodaki {L} m uzunluğundaki taşıyıcı bant sabit süratle çalışıyor. Bant üzerinde kendi sabit süratiyle giden bir taşıma robotu, bandın hareket yönünde bir uçtan diğerine {t1} s'de, banda karşı geri dönüşte ise {t2} s'de gidiyor. Bandın sürati kaç m/s'dir?",
          "A {L} m long conveyor belt in a warehouse runs at constant speed. A transport robot moving on the belt at its own constant speed goes from one end to the other in {t1} s in the belt's direction and back against the belt in {t2} s. What is the belt's speed, in m/s?",
          "In einem Lager läuft ein {L} m langes Förderband mit konstanter Geschwindigkeit. Ein Transportroboter fährt darauf mit eigener konstanter Geschwindigkeit in Bandrichtung in {t1} s von einem Ende zum anderen und gegen das Band in {t2} s zurück. Wie schnell läuft das Band, in m/s?")),
        steps: X((w) => [
          w("Bant yönünde v<sub>r</sub> + v<sub>b</sub> = {L}/{t1} = {=L/t1:2} m/s; banda karşı v<sub>r</sub> − v<sub>b</sub> = {L}/{t2} = {=L/t2:2} m/s.", "With the belt v<sub>r</sub> + v<sub>b</sub> = {L}/{t1} = {=L/t1:2} m/s; against it v<sub>r</sub> − v<sub>b</sub> = {L}/{t2} = {=L/t2:2} m/s.", "Mit dem Band v<sub>r</sub> + v<sub>b</sub> = {L}/{t1} = {=L/t1:2} m/s; dagegen v<sub>r</sub> − v<sub>b</sub> = {L}/{t2} = {=L/t2:2} m/s."),
          w("Taraf tarafa çıkarılırsa 2v<sub>b</sub> = {=L/t1-L/t2:2} → v<sub>b</sub> = {=(L/t1-L/t2)/2:2} m/s.", "Subtracting: 2v<sub>b</sub> = {=L/t1-L/t2:2} → v<sub>b</sub> = {=(L/t1-L/t2)/2:2} m/s.", "Subtraktion: 2v<sub>b</sub> = {=L/t1-L/t2:2} → v<sub>b</sub> = {=(L/t1-L/t2)/2:2} m/s.")]),
      },
      { // k5 giden trende öne yürüyen yolcu: yere göre alınan yol
        vars: { v: { values: [15, 20, 25] }, u: { values: [1, 1.5, 2] }, L: { values: [20, 24, 30] } },
        answer: "(v + u) * L / u", unit: "m", decimals: 0,
        distractors: ["v * L / u", "(v - u) * L / u", "(v + u) * L / v", "L"],
        figure: (v, f) => bantFig(f, { tur: "tren", vb: FC(f, "tren ", "train ", "Zug ") + f.n(v.v) + " m/s", vy: f.n(v.u) + " m/s", L: FC(f, "vagon: ", "carriage: ", "Wagen: ") + f.n(v.L) + " m" }),
        text: X((w) => w("Düz bir rayda {v} m/s sabit süratle giden bir trenin {L} m uzunluğundaki vagonunda bir yolcu, vagonun arka kapısından ön kapısına vagona göre {u} m/s sabit süratle yürüyor. Yolcu bu yürüyüş boyunca yere göre kaç m yol alır?",
          "In a {L} m long carriage of a train moving at a constant {v} m/s on a straight track, a passenger walks from the rear door to the front door at a constant {u} m/s relative to the carriage. How far, in m, does the passenger travel relative to the ground during this walk?",
          "In einem {L} m langen Wagen eines Zuges, der mit konstant {v} m/s auf gerader Strecke fährt, geht ein Fahrgast mit konstant {u} m/s relativ zum Wagen von der hinteren zur vorderen Tür. Welchen Weg in m legt er dabei gegenüber dem Boden zurück?")),
        steps: X((w) => [
          w("Yürüyüş süresi vagona göre bulunur: t = {L}/{u} = {=L/u:1} s.", "The walking time follows from the carriage frame: t = {L}/{u} = {=L/u:1} s.", "Die Gehzeit ergibt sich im Wagen: t = {L}/{u} = {=L/u:1} s."),
          w("Yere göre sürat {v} + {u} = {=v+u} m/s → yol = {=v+u}·{=L/u:1} = {=(v+u)*L/u:0} m.", "Speed relative to the ground {v} + {u} = {=v+u} m/s → distance = {=v+u}·{=L/u:1} = {=(v+u)*L/u:0} m.", "Geschwindigkeit gegenüber dem Boden {v} + {u} = {=v+u} m/s → Weg = {=v+u}·{=L/u:1} = {=(v+u)*L/u:0} m.")]),
      },
    ],
  });

  // ---------- İki hareketlinin karşılaşması: havuz, yol, pist ----------
  const karsiFig = (f, o) => {
    const s = f.svg(360, o.tur ? 172 : 186);
    if (o.tur === "havuz") {
      const y = 60;
      s.add(f.rect(30, y, 300, 56, "liq"), f.polyline([[30, y], [30, y + 56], [330, y + 56], [330, y]], "ln thick"), f.dashed(30, y + 28, 330, y + 28));
      s.add(f.circle(44, y + 14, 7, "obj"), f.text(44, y - 12, "K", { cls: "b" }), f.arrow(56, y + 14, 92, y + 14, "acc", 7), f.text(98, y + 14, f.n(o.v1) + " m/s", { a: "start", halo: true }));
      s.add(f.circle(316, y + 42, 7, "obj"), f.text(316, y - 12, "L", { cls: "b" }), f.arrow(304, y + 42, 268, y + 42, "acc", 7), f.text(262, y + 42, f.n(o.v2) + " m/s", { a: "end", halo: true }));
      s.add(f.dimH(30, 330, y + 78, o.L, true));
    } else if (o.tur === "pist") {
      const cx = 180, cy = 78, rx = 120, ry = 52;
      s.add(f.ellipse ? f.ellipse(cx, cy, rx, ry, "track") : f.path(`M${cx - rx},${cy} A${rx} ${ry} 0 1 1 ${cx + rx},${cy} A${rx} ${ry} 0 1 1 ${cx - rx},${cy}`, "track"));
      s.add(f.circle(cx, cy + ry, 6, "obj"), f.text(cx, cy + ry + 18, FC(f, "başlangıç", "start", "Start"), { cls: "mut" }));
      s.add(f.arrow(cx + 12, cy + ry + 8, cx + 52, cy + ry + 4, "acc", 7), f.text(cx + 66, cy + ry + 20, "K: " + f.n(o.v1) + " m/s", { a: "start", halo: true }));
      s.add(f.arrow(cx - 12, cy + ry + 8, cx - 52, cy + ry + 4, "acc", 7), f.text(cx - 66, cy + ry + 20, "L: " + f.n(o.v2) + " m/s", { a: "end", halo: true }));
      s.add(f.text(cx, cy, o.L, { halo: true }));
    } else {
      const y = 128, xa = 40, xb = 320;
      s.add(f.ground(20, 340, y), f.line(xa, y, xa, y - 64, "thin"), f.line(xb, y, xb, y - 64, "thin"));
      s.add(f.text(xa, y - 74, o.A, { cls: "b" }), f.text(xb, y - 74, o.B, { cls: "b" }));
      s.add(aracCiz(f, o.ic1, xa + 30, y), hizOku(f, xa + 30, y - 44, 1, o.e1));
      s.add(aracCiz(f, o.ic2, xb - 30, y), hizOku(f, xb - 30, y - 44, -1, o.e2));
      if (o.ari) s.add(f.circle(xa + 56, y - 28, 4, "dot"), f.arrow(xa + 62, y - 28, xa + 102, y - 28, "ln", 7), f.text(xa + 108, y - 28, o.ari, { a: "start", halo: true }));
      s.add(f.dimH(xa, xb, y + 26, o.L, true));
    }
    if (o.not) s.add(f.text(352, 16, o.not, { a: "end", halo: true }));
    if (o.not2) s.add(f.text(352, 34, o.not2, { a: "end", halo: true }));
    return s;
  };

  // ---------- Aile "hareket-ikinci-karsilasma" (9 | hareket | zor) ----------
  QB.add({
    id: "fiz9-hareket-ikinci-karsilasma-zor", subject: "fizik", topic: "hareket", grade: 9, level: 3,
    aile: "hareket-ikinci-karsilasma",
    unit: "m", decimals: 1,
    scenarios: [
      { // k1 havuzda iki yüzücü: ikinci karşılaşma yeri
        vars: { L: { values: [25, 50] }, v1: { values: [1.2, 1.5, 1.8] }, v2: { values: [1, 1.2] } },
        where: ["v1 <= 2 * v2", "v2 <= 2 * v1", "v1 > v2"],
        answer: "2 * L - 3 * L * v1 / (v1 + v2)",
        distractors: ["L * v1 / (v1 + v2)", "3 * L * v1 / (v1 + v2)", "L - L * v1 / (v1 + v2)", "2 * L * v1 / (v1 + v2)"],
        figure: (v, f) => karsiFig(f, { tur: "havuz", v1: v.v1, v2: v.v2, L: "L = " + f.n(v.L) + " m" }),
        text: X((w) => w("Boyu {L} m olan bir havuzun iki ucundan K ve L yüzücüleri aynı anda birbirine doğru yüzmeye başlıyor. K'nin sürati {v1} m/s, L'nin sürati {v2} m/s'dir; yüzücüler havuzun ucuna varınca zaman kaybetmeden geri dönüyor. Yüzücüler ikinci kez karşılaştıklarında K'nin başladığı uçtan kaç m uzaktadırlar?",
          "Swimmers K and L start at the same time from the two ends of a {L} m long pool, swimming towards each other. K swims at {v1} m/s and L at {v2} m/s; at the end of the pool each turns back without losing time. When they meet for the second time, how far are they, in m, from the end where K started?",
          "Die Schwimmer K und L starten gleichzeitig an den beiden Enden eines {L} m langen Beckens aufeinander zu. K schwimmt {v1} m/s, L {v2} m/s; am Beckenende wenden beide ohne Zeitverlust. Wie weit vom Startende von K sind sie bei der zweiten Begegnung entfernt, in m?")),
        steps: X((w) => [
          w("İlk karşılaşmada toplam yol L, ikinci karşılaşmada 3L'dir (ikisi de bir kez dönmüş olur): t = 3·{L}/({v1} + {v2}) = {=3*L/(v1+v2):2} s.", "At the first meeting the total path is L, at the second 3L (each has turned once): t = 3·{L}/({v1} + {v2}) = {=3*L/(v1+v2):2} s.", "Bei der ersten Begegnung ist der Gesamtweg L, bei der zweiten 3L (beide haben einmal gewendet): t = 3·{L}/({v1} + {v2}) = {=3*L/(v1+v2):2} s."),
          w("K'nin yolu {v1}·{=3*L/(v1+v2):2} = {=3*L*v1/(v1+v2):1} m; L m gidip döndüğünden K'nin ucundan uzaklık 2·{L} − {=3*L*v1/(v1+v2):1} = {=2*L-3*L*v1/(v1+v2):1} m.", "K's path is {v1}·{=3*L/(v1+v2):2} = {=3*L*v1/(v1+v2):1} m; it went L m and came back, so the distance from K's end is 2·{L} − {=3*L*v1/(v1+v2):1} = {=2*L-3*L*v1/(v1+v2):1} m.", "Weg von K: {v1}·{=3*L/(v1+v2):2} = {=3*L*v1/(v1+v2):1} m; nach L m hin und zurück ist der Abstand von K's Ende 2·{L} − {=3*L*v1/(v1+v2):1} = {=2*L-3*L*v1/(v1+v2):1} m.")]),
      },
      { // k2 gecikmeli çıkan otobüs: karşılaşma yeri
        vars: { d: { values: [240, 300, 360] }, v1: { values: [60, 80] }, v2: { values: [90, 100] }, t0: { values: [0.5, 1] } },
        answer: "v1 * t0 + (d - v1 * t0) * v1 / (v1 + v2)", unit: "km", decimals: 0,
        where: [tieYok("v1 * t0 + (d - v1 * t0) * v1 / (v1 + v2)", 1)],
        distractors: ["d * v1 / (v1 + v2)", "(d - v1 * t0) * v1 / (v1 + v2)", "d * v2 / (v1 + v2)", "d - v1 * t0 - (d - v1 * t0) * v1 / (v1 + v2)"],
        figure: (v, f) => karsiFig(f, { ic1: "car", ic2: "bus", A: "A", B: "B", e1: f.n(v.v1) + " km/h", e2: f.n(v.v2) + " km/h", L: "d = " + f.n(v.d) + " km", not: FC(f, "otobüs ", "bus ", "Bus ") + f.n(v.t0) + FC(f, " h sonra", " h later", " h später") }),
        text: X((w) => w("Aralarında {d} km bulunan A ve B şehirlerinden, A'dan bir otomobil {v1} km/h, B'den bir otobüs {v2} km/h sabit süratle aynı yol üzerinde birbirine doğru yola çıkıyor. Otobüs, otomobilden {t0} h sonra hareket ediyor. İki araç A şehrinden kaç km uzakta karşılaşır?",
          "Cities A and B are {d} km apart. A car leaves A at a constant {v1} km/h and a bus leaves B at a constant {v2} km/h on the same road towards each other; the bus sets off {t0} h after the car. How far from city A, in km, do the two vehicles meet?",
          "Die Städte A und B liegen {d} km auseinander. Ein Auto fährt in A mit konstant {v1} km/h los, ein Bus in B mit konstant {v2} km/h auf derselben Straße entgegen; der Bus startet {t0} h nach dem Auto. In welcher Entfernung von A in km treffen sie sich?")),
        steps: X((w) => [
          w("Otobüs çıkana kadar otomobil {v1}·{t0} = {=v1*t0} km gider; aralarında {=d-v1*t0} km kalır.", "Before the bus starts, the car covers {v1}·{t0} = {=v1*t0} km; {=d-v1*t0} km remain between them.", "Bis der Bus startet, fährt das Auto {v1}·{t0} = {=v1*t0} km; es bleiben {=d-v1*t0} km."),
          w("Bu aralık {=v1+v2} km/h ile kapanır: t = {=d-v1*t0}/{=v1+v2} = {=(d-v1*t0)/(v1+v2):2} h; A'ya uzaklık {=v1*t0} + {v1}·{=(d-v1*t0)/(v1+v2):2} ≈ {=v1*t0+(d-v1*t0)*v1/(v1+v2):0} km.", "This gap closes at {=v1+v2} km/h: t = {=d-v1*t0}/{=v1+v2} = {=(d-v1*t0)/(v1+v2):2} h; distance from A {=v1*t0} + {v1}·{=(d-v1*t0)/(v1+v2):2} ≈ {=v1*t0+(d-v1*t0)*v1/(v1+v2):0} km.", "Die Lücke schließt sich mit {=v1+v2} km/h: t = {=d-v1*t0}/{=v1+v2} = {=(d-v1*t0)/(v1+v2):2} h; Abstand von A {=v1*t0} + {v1}·{=(d-v1*t0)/(v1+v2):2} ≈ {=v1*t0+(d-v1*t0)*v1/(v1+v2):0} km.")]),
      },
      { // k3 iki bisikletli arasında gidip gelen arı: arının toplam yolu
        vars: { d: { values: [600, 900, 1200] }, v1: { values: [4, 5] }, v2: { values: [5, 6] }, u: { values: [10, 12, 15] } },
        answer: "u * d / (v1 + v2)", decimals: 0,
        where: [tieYok("u * d / (v1 + v2)", 1)],
        distractors: ["u * d / v1", "u * d / (u + v2)", "d", "u * d / (2 * (v1 + v2))"],
        figure: (v, f) => karsiFig(f, { ic1: "bike", ic2: "bike", A: "K", B: "L", e1: f.n(v.v1) + " m/s", e2: f.n(v.v2) + " m/s", L: "d = " + f.n(v.d) + " m", ari: FC(f, "arı ", "bee ", "Biene ") + f.n(v.u) + " m/s" }),
        text: X((w) => w("Aralarında {d} m bulunan K ve L bisikletlileri düz bir yolda birbirine doğru {v1} m/s ve {v2} m/s sabit süratlerle aynı anda harekete geçiyor. Aynı anda K'nin önünden kalkan bir arı {u} m/s sabit süratle L'ye uçuyor, ona varınca hemen K'ye dönüyor ve bisikletliler karşılaşana kadar böyle gidip geliyor. Arı toplam kaç m yol alır?",
          "Cyclists K and L, {d} m apart on a straight road, start at the same time towards each other at constant speeds of {v1} m/s and {v2} m/s. At the same moment a bee leaves the front of K and flies at a constant {u} m/s to L, turns back at once to K, and keeps shuttling until the cyclists meet. What total distance, in m, does the bee fly?",
          "Die Radfahrer K und L, {d} m voneinander entfernt, fahren gleichzeitig mit konstant {v1} m/s und {v2} m/s aufeinander zu. Im selben Moment fliegt eine Biene vor K mit konstant {u} m/s zu L, kehrt sofort zu K um und pendelt so, bis sich die Radfahrer treffen. Welchen Gesamtweg in m legt die Biene zurück?")),
        steps: X((w) => [
          w("Bisikletliler {v1} + {v2} = {=v1+v2} m/s ile yaklaşır: karşılaşma süresi {d}/{=v1+v2} = {=d/(v1+v2):1} s.", "The cyclists close in at {v1} + {v2} = {=v1+v2} m/s: they meet after {d}/{=v1+v2} = {=d/(v1+v2):1} s.", "Die Radfahrer nähern sich mit {v1} + {v2} = {=v1+v2} m/s: Treffzeit {d}/{=v1+v2} = {=d/(v1+v2):1} s."),
          w("Arı bu süre boyunca sabit süratle uçar: yol = {u}·{=d/(v1+v2):1} ≈ {=u*d/(v1+v2):0} m.", "The bee flies at constant speed all that time: distance = {u}·{=d/(v1+v2):1} ≈ {=u*d/(v1+v2):0} m.", "Die Biene fliegt die ganze Zeit mit konstanter Geschwindigkeit: Weg = {u}·{=d/(v1+v2):1} ≈ {=u*d/(v1+v2):0} m.")]),
      },
      { // k4 farklı saatte kalkan trenler: ikinci trenin sürati (ters soru)
        vars: { T1: { values: [3, 4] }, v1: { values: [60, 80, 90] }, w2: { values: [50, 70, 100, 120] }, d: "v1 * T1 + w2 * (T1 - 1)", x: "v1 * T1" },
        answer: "(d - x) / (T1 - 1)", unit: "km/h", decimals: 0,
        distractors: ["(d - x) / T1", "x / T1", "d / T1", "(d - x) / (T1 + 1)"],
        figure: (v, f) => karsiFig(f, { ic1: "train", ic2: "train", A: "P", B: "R", e1: "08.00", e2: "09.00", L: "d = " + f.n(v.d) + " km", not: FC(f, "karşılaşma: ", "meeting: ", "Treffen: ") + f.n(8 + v.T1) + ".00", not2: FC(f, "P'den ", "from P ", "ab P ") + f.n(v.x) + " km" }),
        text: X((w) => w("Aralarındaki ray uzunluğu {d} km olan P ve R istasyonlarından, P'den bir tren saat 08.00'de, R'den ikinci bir tren saat 09.00'da birbirine doğru sabit süratlerle kalkıyor. Trenler saat {=8+T1}.00'de, P'den {x} km uzakta karşılaşıyor. R'den kalkan trenin sürati kaç km/h'tir?",
          "Stations P and R are {d} km apart by rail. A train leaves P at 08:00 and a second train leaves R at 09:00, travelling towards each other at constant speeds. They meet at {=8+T1}:00, {x} km from P. What is the speed of the train from R, in km/h?",
          "Die Bahnhöfe P und R liegen {d} km Gleis auseinander. Ein Zug fährt um 08:00 in P ab, ein zweiter um 09:00 in R, beide mit konstanter Geschwindigkeit aufeinander zu. Sie treffen sich um {=8+T1}:00, {x} km von P entfernt. Wie schnell fährt der Zug aus R, in km/h?")),
        steps: X((w) => [
          w("R'den kalkan tren karşılaşmaya kadar {d} − {x} = {=d-x} km yol alır.", "The train from R covers {d} − {x} = {=d-x} km up to the meeting.", "Der Zug aus R legt bis zum Treffen {d} − {x} = {=d-x} km zurück."),
          w("Bu tren 09.00'da kalktığı için {=T1-1} h yolda kalır: v = {=d-x}/{=T1-1} = {=(d-x)/(T1-1)} km/h.", "It left at 09:00, so it travels for {=T1-1} h: v = {=d-x}/{=T1-1} = {=(d-x)/(T1-1)} km/h.", "Er fuhr um 09:00 ab, ist also {=T1-1} h unterwegs: v = {=d-x}/{=T1-1} = {=(d-x)/(T1-1)} km/h.")]),
      },
      { // k5 dairesel pistte zıt yönde koşanlar: ikinci karşılaşma anı
        vars: { C: { values: [300, 400] }, v1: { values: [4, 5, 6] }, v2: { values: [3, 3.5, 4] } },
        where: ["v1 > v2", tieYok("2 * C / (v1 + v2)", 10)],
        answer: "2 * C / (v1 + v2)", unit: "s", decimals: 1,
        distractors: ["C / (v1 + v2)", "2 * C / (v1 - v2)", "C / (v1 - v2)", "4 * C / (v1 + v2)"],
        figure: (v, f) => karsiFig(f, { tur: "pist", v1: v.v1, v2: v.v2, L: FC(f, "pist çevresi ", "track length ", "Bahnlänge ") + f.n(v.C) + " m" }),
        text: X((w) => w("Çevresi {C} m olan dairesel bir koşu pistinde K ve L koşucuları aynı noktadan aynı anda zıt yönlerde koşmaya başlıyor. K'nin sürati {v1} m/s, L'nin sürati {v2} m/s'dir ve süratler değişmiyor. Koşucular başladıktan kaç s sonra ikinci kez karşılaşır?",
          "On a circular running track {C} m long, runners K and L start from the same point at the same time in opposite directions. K runs at {v1} m/s and L at {v2} m/s, and their speeds do not change. How many seconds after the start do they meet for the second time?",
          "Auf einer kreisförmigen Laufbahn von {C} m Länge starten die Läufer K und L gleichzeitig am selben Punkt in entgegengesetzte Richtungen. K läuft {v1} m/s, L {v2} m/s; die Geschwindigkeiten ändern sich nicht. Wie viele Sekunden nach dem Start begegnen sie sich zum zweiten Mal?")),
        steps: X((w) => [
          w("Zıt yönde koştukları için her karşılaşmaya kadar ikisinin yolları toplamı bir tur, {C} m artar; ikinci karşılaşmada toplam yol 2·{C} = {=2*C} m.", "Running in opposite directions, their combined path grows by one lap, {C} m, between meetings; at the second meeting it is 2·{C} = {=2*C} m.", "Gegeneinander laufend wächst ihr gemeinsamer Weg zwischen zwei Begegnungen um eine Runde, {C} m; bei der zweiten Begegnung sind es 2·{C} = {=2*C} m."),
          w("t = {=2*C}/({v1} + {v2}) = {=2*C/(v1+v2):1} s.", "t = {=2*C}/({v1} + {v2}) = {=2*C/(v1+v2):1} s.", "t = {=2*C}/({v1} + {v2}) = {=2*C/(v1+v2):1} s.")]),
      },
    ],
  });

  // ---------- Dikey sahne: yerden yükseklik, cisim ve hız oku ----------
  const dikeyFig = (f, o) => {
    const s = f.svg(360, 236), yb = 214, x = 150;
    s.add(f.ground(20, 340, yb));
    const yc = yb - o.hpx;
    if (o.tur === "balon") s.add(f.balonSekli(x, yc - 72, 28, 34, { ip: 18, sepet: true }));
    else if (o.tur === "asansor") s.add(f.line(x - 30, 10, x - 30, yb, "thin"), f.line(x + 30, 10, x + 30, yb, "thin"), f.rect(x - 26, yc - 34, 52, 34, "obj"), f.line(x, 10, x, yc - 34, "thin"));
    else if (o.tur === "drone") s.add(f.rect(x - 16, yc - 12, 32, 10, "obj", 3), f.line(x - 30, yc - 12, x + 30, yc - 12), f.line(x - 30, yc - 12, x - 30, yc - 18), f.line(x + 30, yc - 12, x + 30, yc - 18), f.line(x - 42, yc - 19, x - 18, yc - 19, "thick"), f.line(x + 18, yc - 19, x + 42, yc - 19, "thick"), f.rect(x - 6, yc - 2, 12, 10, "obj"));
    else if (o.tur === "roket") s.add(f.rect(x - 4, yb - 12, 8, 12, "thin"), f.poly([[x, yb - 54], [x + 7, yb - 40], [x + 7, yb - 16], [x + 12, yb - 12], [x - 12, yb - 12], [x - 7, yb - 16], [x - 7, yb - 40]], "obj"));
    if (o.kuyu) {
      s.add(f.line(x - 22, 70, x - 22, yb), f.line(x + 22, 70, x + 22, yb), f.line(x - 22, yb, x + 22, yb));
      s.add(f.circle(x, 62, 6, "obj"), f.ground(20, x - 22, 70), f.ground(x + 22, 340, 70), f.kisi(x - 54, 70, 44, 1));
    }
    if (o.tur === "roket") s.add(f.dashed(x, yb - 62, x, 40), f.arrow(x + 30, yb - 60, x + 30, yb - 110, "acc", 8), f.text(x + 40, yb - 86, "a", { a: "start", halo: true }), f.dashed(x - 30, 40, x + 30, 40), f.dimV(x - 70, 40, yb, "H_{max} = ?", true));
    if (o.v) s.add(f.arrow(x + 50, yc - (o.yukari ? 0 : 36), x + 50, yc - (o.yukari ? 36 : 0), "acc", 8), f.text(x + 60, yc - 18, o.v, { a: "start", halo: true }));
    if (o.h) s.add(f.dashed(x - 30, yc, x - 70, yc), f.dimV(x - 70, o.kuyu ? 70 : yc, yb, o.h, true));
    if (o.not) s.add(f.text(352, 18, o.not, { a: "end", halo: true }));
    if (o.not2) s.add(f.text(352, 38, o.not2, { a: "end", halo: true }));
    return s;
  };

  // ---------- Aile "hareket-hareketli-birakma" (11 | hareket | zor) ----------
  QB.add({
    id: "fiz11-hareket-hareketli-birakma-zor", subject: "fizik", topic: "hareket", grade: 11, level: 3,
    aile: "hareket-hareketli-birakma",
    unit: "s", decimals: 1,
    scenarios: [
      { // k1 yükselen balondan bırakılan kum torbası: yere düşme süresi
        vars: { v0: { values: [4, 5, 8, 10] }, h: { values: [30, 45, 60, 80] } },
        answer: "(v0 + sqrt(v0 * v0 + 20 * h)) / 10",
        distractors: ["sqrt(2 * h / 10)", "(sqrt(v0 * v0 + 20 * h) - v0) / 10", "v0 / 10 + sqrt(2 * h / 10)", "2 * v0 / 10 + sqrt(2 * h / 10)"],
        figure: (v, f) => dikeyFig(f, { tur: "balon", hpx: 30 + v.h * 0.9, v: "v₀ = " + f.n(v.v0) + " m/s", yukari: true, h: "h = " + f.n(v.h) + " m", not: "g = 10 m/s²" }),
        text: X((w) => w("Sabit {v0} m/s süratle düşey olarak yükselen bir sıcak hava balonunun sepeti yerden {h} m yükseklikteyken sepetten bir kum torbası bırakılıyor. Kum torbası bırakıldıktan kaç s sonra yere çarpar? (g = 10 m/s², hava direnci önemsiz)",
          "A hot-air balloon is rising vertically at a constant {v0} m/s. When its basket is {h} m above the ground, a sandbag is released from the basket. How many seconds after release does the sandbag hit the ground? (g = 10 m/s², air resistance negligible)",
          "Ein Heißluftballon steigt senkrecht mit konstant {v0} m/s. Als der Korb {h} m über dem Boden ist, wird ein Sandsack losgelassen. Wie viele Sekunden nach dem Loslassen schlägt er auf dem Boden auf? (g = 10 m/s², Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Torba bırakıldığı an balonun hızına sahiptir: {v0} m/s yukarı. Önce {=v0/10:1} s yükselip {=v0*v0/20:2} m daha çıkar; en büyük yükseklik {=h+v0*v0/20:2} m.", "At release the bag has the balloon's velocity: {v0} m/s upwards. It first rises for {=v0/10:1} s, another {=v0*v0/20:2} m; maximum height {=h+v0*v0/20:2} m.", "Beim Loslassen hat der Sack die Ballongeschwindigkeit: {v0} m/s aufwärts. Er steigt noch {=v0/10:1} s und {=v0*v0/20:2} m; Gipfelhöhe {=h+v0*v0/20:2} m."),
          w("Oradan serbest düşme: √(2·{=h+v0*v0/20:2}/10) = {=sqrt(v0*v0+20*h)/10:2} s. Toplam t = {=v0/10:1} + {=sqrt(v0*v0+20*h)/10:2} ≈ {=(v0+sqrt(v0*v0+20*h))/10:1} s.", "Then free fall: √(2·{=h+v0*v0/20:2}/10) = {=sqrt(v0*v0+20*h)/10:2} s. Total t = {=v0/10:1} + {=sqrt(v0*v0+20*h)/10:2} ≈ {=(v0+sqrt(v0*v0+20*h))/10:1} s.", "Dann freier Fall: √(2·{=h+v0*v0/20:2}/10) = {=sqrt(v0*v0+20*h)/10:2} s. Gesamt t = {=v0/10:1} + {=sqrt(v0*v0+20*h)/10:2} ≈ {=(v0+sqrt(v0*v0+20*h))/10:1} s.")]),
      },
      { // k2 aşağı inen yük asansöründen düşen çekiç: yere çarpma sürati
        vars: { v0: { values: [2, 3, 4, 5] }, h: { values: [20, 35, 50, 70] } },
        answer: "sqrt(v0 * v0 + 20 * h)", unit: "m/s", decimals: 1,
        distractors: ["sqrt(20 * h)", "v0 + sqrt(20 * h)", "sqrt(20 * h) - v0", "sqrt(v0 * v0 + 10 * h)"],
        figure: (v, f) => dikeyFig(f, { tur: "asansor", hpx: 30 + v.h * 1.9, v: "v₀ = " + f.n(v.v0) + " m/s", yukari: false, h: "h = " + f.n(v.h) + " m", not: "g = 10 m/s²" }),
        text: X((w) => w("Bir inşaatta, üstü açık bir yük asansörü sabit {v0} m/s süratle aşağı inmektedir. Asansörün tabanı yerden {h} m yükseklikteyken kenarından bir çekiç düşüyor. Çekiç yere kaç m/s süratle çarpar? (g = 10 m/s², hava direnci önemsiz)",
          "At a building site an open goods lift is descending at a constant {v0} m/s. When the lift floor is {h} m above the ground, a hammer falls off its edge. With what speed, in m/s, does the hammer hit the ground? (g = 10 m/s², air resistance negligible)",
          "Auf einer Baustelle fährt ein offener Lastenaufzug mit konstant {v0} m/s abwärts. Als sein Boden {h} m über dem Grund ist, fällt ein Hammer über die Kante. Mit welcher Geschwindigkeit in m/s trifft der Hammer auf den Boden? (g = 10 m/s², Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Çekiç düştüğü an asansörün hızına sahiptir: {v0} m/s aşağı; sonra g ivmesiyle hızlanır.", "When it falls the hammer has the lift's velocity: {v0} m/s downwards; then it speeds up at g.", "Beim Herabfallen hat der Hammer die Aufzuggeschwindigkeit: {v0} m/s abwärts; dann beschleunigt er mit g."),
          w("v² = {v0}² + 2·10·{h} = {=v0*v0+20*h} → v = {=sqrt(v0*v0+20*h):1} m/s.", "v² = {v0}² + 2·10·{h} = {=v0*v0+20*h} → v = {=sqrt(v0*v0+20*h):1} m/s.", "v² = {v0}² + 2·10·{h} = {=v0*v0+20*h} → v = {=sqrt(v0*v0+20*h):1} m/s.")]),
      },
      { // k3 yükselen drondan kopan paket: yerden en büyük yükseklik
        vars: { v0: { values: [3, 4, 5, 6] }, h: { values: [25, 40, 50, 60] } },
        where: [tieYok("h + v0 * v0 / 20", 10)],
        answer: "h + v0 * v0 / 20", unit: "m", decimals: 1,
        distractors: ["h", "h + v0 * v0 / 10", "h - v0 * v0 / 20", "h + v0 / 10"],
        figure: (v, f) => dikeyFig(f, { tur: "drone", hpx: 40 + v.h * 2, v: "v₀ = " + f.n(v.v0) + " m/s", yukari: true, h: "h = " + f.n(v.h) + " m", not: "g = 10 m/s²", not2: "H_{max} = ?" }),
        text: X((w) => w("Bir dron, altına asılı küçük bir paketle sabit {v0} m/s süratle düşey olarak yükselirken, paket yerden {h} m yükseklikte askısından kopuyor. Paket yerden en çok kaç m yüksekliğe çıkar? (g = 10 m/s², hava direnci önemsiz)",
          "A drone carrying a small package is rising vertically at a constant {v0} m/s when the package breaks loose {h} m above the ground. What is the greatest height above the ground, in m, that the package reaches? (g = 10 m/s², air resistance negligible)",
          "Eine Drohne steigt mit einem kleinen Paket senkrecht mit konstant {v0} m/s, als sich das Paket {h} m über dem Boden löst. Welche größte Höhe über dem Boden in m erreicht das Paket? (g = 10 m/s², Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Kopma anında paketin hızı dronun hızıdır: {v0} m/s yukarı. Hızı {v0}/10 = {=v0/10:1} s içinde sıfıra iner.", "At the break the package moves with the drone: {v0} m/s upwards. Its speed drops to zero in {v0}/10 = {=v0/10:1} s.", "Beim Lösen hat das Paket die Drohnengeschwindigkeit: {v0} m/s aufwärts. In {v0}/10 = {=v0/10:1} s sinkt sie auf null."),
          w("Bu sürede ek yükseklik {v0}²/(2·10) = {=v0*v0/20:2} m → H = {h} + {=v0*v0/20:2} = {=h+v0*v0/20:1} m.", "Extra height in that time {v0}²/(2·10) = {=v0*v0/20:2} m → H = {h} + {=v0*v0/20:2} = {=h+v0*v0/20:1} m.", "Zusätzliche Höhe {v0}²/(2·10) = {=v0*v0/20:2} m → H = {h} + {=v0*v0/20:2} = {=h+v0*v0/20:1} m.")]),
      },
      { // k4 kuyuya bırakılan taş ve çarpma sesi: kuyu derinliği
        vars: { tf: { values: [2, 2.5, 3, 3.5, 4] }, t: "round(100 * (tf + 5 * tf * tf / 340)) / 100", u: "(sqrt(0.2 + t / 85) - 1 / sqrt(5)) * 170" },
        answer: "u * u", unit: "m", decimals: 0,
        distractors: ["5 * t * t", "10 * t * t", "5 * t * t / 4", "340 * t / 2"],
        figure: (v, f) => dikeyFig(f, { kuyu: true, hpx: 144, h: "h = ?", not: "t = " + f.n(v.t) + " s", not2: FC(f, "ses: 340 m/s", "sound: 340 m/s", "Schall: 340 m/s") }),
        text: X((w) => w("Bir kişi, derin ve kuru bir kuyunun ağzından küçük bir taşı serbest bırakıyor ve taşın kuyu tabanına çarpma sesini taşı bıraktıktan {t} s sonra duyuyor. Kuyu kaç m derinliktedir? (g = 10 m/s², havada sesin sürati 340 m/s, hava direnci önemsiz)",
          "A person releases a small stone at the mouth of a deep, dry well and hears the sound of it striking the bottom {t} s after letting go. How deep is the well, in m? (g = 10 m/s², speed of sound in air 340 m/s, air resistance negligible)",
          "Jemand lässt am Rand eines tiefen, trockenen Brunnens einen kleinen Stein los und hört den Aufschlag am Boden {t} s nach dem Loslassen. Wie tief ist der Brunnen, in m? (g = 10 m/s², Schallgeschwindigkeit in Luft 340 m/s, Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Toplam süre düşme süresi ile sesin çıkış süresinin toplamıdır: {t} = √(2h/10) + h/340.", "The total time is the fall time plus the sound's travel time up: {t} = √(2h/10) + h/340.", "Die Gesamtzeit ist Fallzeit plus Laufzeit des Schalls: {t} = √(2h/10) + h/340."),
          w("√h = x denirse x²/340 + x/√5 − {t} = 0 → x = {=u:3} → h = {=u*u:0} m (düşme {=sqrt(u*u/5):2} s, ses {=u*u/340:2} s).", "With x = √h: x²/340 + x/√5 − {t} = 0 → x = {=u:3} → h = {=u*u:0} m (fall {=sqrt(u*u/5):2} s, sound {=u*u/340:2} s).", "Mit x = √h: x²/340 + x/√5 − {t} = 0 → x = {=u:3} → h = {=u*u:0} m (Fall {=sqrt(u*u/5):2} s, Schall {=u*u/340:2} s).")]),
      },
      { // k5 model roket: motorlu hızlanma evresinden sonra en büyük yükseklik
        vars: { a: { values: [10, 15, 20] }, t1: { values: [2, 3, 4] } },
        answer: "a * t1 * t1 / 2 + (a * t1) * (a * t1) / 20", unit: "m", decimals: 0,
        distractors: ["a * t1 * t1 / 2", "(a * t1) * (a * t1) / 20", "a * t1 * t1", "a * t1 * t1 / 2 + (a * t1) * (a * t1) / 10"],
        figure: (v, f) => dikeyFig(f, { tur: "roket", hpx: 0, not: "a = " + f.n(v.a) + " m/s²", not2: FC(f, "motor süresi: ", "burn time: ", "Brenndauer: ") + f.n(v.t1) + " s" }),
        text: X((w) => w("Yerde durgun duran bir model roket ateşleniyor; motoru {t1} s boyunca rokete düşey yukarı yönde sabit {a} m/s² net ivme kazandırıyor, sonra yakıt bitiyor. Roket yerden en çok kaç m yüksekliğe çıkar? (g = 10 m/s², hava direnci önemsiz)",
          "A model rocket at rest on the ground is launched; its motor gives it a constant net upward acceleration of {a} m/s² for {t1} s, then the fuel runs out. What is the greatest height above the ground, in m, that the rocket reaches? (g = 10 m/s², air resistance negligible)",
          "Eine am Boden ruhende Modellrakete wird gezündet; der Motor erteilt ihr {t1} s lang eine konstante Nettobeschleunigung von {a} m/s² nach oben, dann ist der Treibstoff verbraucht. Welche größte Höhe über dem Boden in m erreicht sie? (g = 10 m/s², Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Motorlu evre: v₁ = {a}·{t1} = {=a*t1} m/s, h₁ = ½·{a}·{t1}² = {=a*t1*t1/2} m.", "Powered phase: v₁ = {a}·{t1} = {=a*t1} m/s, h₁ = ½·{a}·{t1}² = {=a*t1*t1/2} m.", "Antriebsphase: v₁ = {a}·{t1} = {=a*t1} m/s, h₁ = ½·{a}·{t1}² = {=a*t1*t1/2} m."),
          w("Yakıt bitince yalnız g etkir: ek yükseklik {=a*t1}²/(2·10) = {=(a*t1)*(a*t1)/20} m → H = {=a*t1*t1/2} + {=(a*t1)*(a*t1)/20} = {=a*t1*t1/2+(a*t1)*(a*t1)/20} m.", "After burnout only g acts: extra height {=a*t1}²/(2·10) = {=(a*t1)*(a*t1)/20} m → H = {=a*t1*t1/2} + {=(a*t1)*(a*t1)/20} = {=a*t1*t1/2+(a*t1)*(a*t1)/20} m.", "Nach Brennschluss wirkt nur g: zusätzliche Höhe {=a*t1}²/(2·10) = {=(a*t1)*(a*t1)/20} m → H = {=a*t1*t1/2} + {=(a*t1)*(a*t1)/20} = {=a*t1*t1/2+(a*t1)*(a*t1)/20} m.")]),
      },
    ],
  });

  // ---------- Yatay yavaşlama sahnesi: katman / zemin bölgeleri ----------
  const katmanFig = (f, o) => {
    const s = f.svg(360, 160), y = 110;
    if (o.tur === "tahta") {
      s.add(f.line(20, y - 20, 330, y - 20, "thin"));
      for (let i = 0; i < 6; i++) s.add(f.rect(150 + i * 26, y - 62, 10, 84, "obj"));
      s.add(f.rect(40, y - 24, 22, 8, "obj", 3), hizOku(f, 90, y - 44, 1, o.v0));
      s.add(f.text(225, y + 40, o.v1, { halo: true }));
    } else {
      const x1 = o.x1 || 150;
      s.add(f.zemin(o.z1 || "plain", 10, x1, y), f.zemin(o.z2 || "kar", x1, 350, y));
      if (o.bolge) s.add(f.text((x1 + 350) / 2, y + 30, o.bolge, { cls: "mut" }));
      if (o.bolge0) s.add(f.text((10 + x1) / 2, y + 30, o.bolge0, { cls: "mut" }));
      s.add(simgeZemin(f, o.ic, o.x || 60, y, 1.2), hizOku(f, o.x || 60, y - 48, 1, o.v0));
      if (o.d1) s.add(f.dimH(x1, x1 + (o.d1px || 90), y - 72, o.d1));
      if (o.dTop) s.add(f.dimH(o.dTop[0], o.dTop[1], y - 72, o.dTop[2]));
    }
    if (o.not) s.add(f.text(352, 16, o.not, { a: "end", halo: true }));
    if (o.not2) s.add(f.text(352, 34, o.not2, { a: "end", halo: true }));
    return s;
  };

  // ---------- Aile "hareket-ardisik-katman" (11 | hareket | zor) ----------
  QB.add({
    id: "fiz11-hareket-ardisik-katman-zor", subject: "fizik", topic: "hareket", grade: 11, level: 3,
    aile: "hareket-ardisik-katman",
    unit: "m", decimals: 0,
    scenarios: [
      { // k1 tahtaları delen mermi: tamamen delinen tahta sayısı
        vars: { v0: { values: [400, 500, 600] }, f: { values: [0.8, 0.85, 0.9, 0.95] }, v1: "f * v0" },
        answer: "floor(1 / (1 - f * f))", unit: "", decimals: 0,
        distractors: ["floor(1 / (1 - f))", "floor(1 / (1 - f * f)) + 1", "floor(1 / (1 - f * f)) - 1", "floor(2 / (1 - f * f))"],
        figure: (v, f) => katmanFig(f, { tur: "tahta", v0: "v₀ = " + f.n(v.v0) + " m/s", v1: FC(f, "1. tahtadan sonra ", "after plank 1: ", "nach Brett 1: ") + f.n(v.v1) + " m/s" }),
        text: X((w) => w("Bir atış deneyinde {v0} m/s süratle yatay giden bir mermi, art arda dizilmiş özdeş kalın tahtalara giriyor ve birinci tahtayı delip çıktığında sürati {v1} m/s oluyor. Merminin her tahtada aynı büyüklükte sabit yavaşlama gösterdiği varsayılırsa mermi en çok kaç tahtayı tamamen delip geçebilir?",
          "In a firing test a bullet moving horizontally at {v0} m/s enters a row of identical thick planks; after piercing the first plank its speed is {v1} m/s. Assuming the bullet decelerates uniformly by the same amount in every plank, how many planks at most can it pierce completely?",
          "Bei einem Schussversuch tritt eine waagerecht fliegende Kugel mit {v0} m/s in eine Reihe gleicher dicker Bretter ein; nach dem ersten Brett hat sie noch {v1} m/s. Wenn sie in jedem Brett gleich stark und gleichmäßig abgebremst wird: Wie viele Bretter kann sie höchstens vollständig durchschlagen?")),
        steps: X((w) => [
          w("Her tahtada v² aynı miktarda azalır (v² = v₀² − 2ad): bir tahta {v0}² − {v1}² = {=v0*v0-v1*v1} m²/s² kadar azaltır.", "In each plank v² drops by the same amount (v² = v₀² − 2ad): one plank removes {v0}² − {v1}² = {=v0*v0-v1*v1} m²/s².", "In jedem Brett sinkt v² um denselben Betrag (v² = v₀² − 2ad): ein Brett nimmt {v0}² − {v1}² = {=v0*v0-v1*v1} m²/s² weg."),
          w("Durana kadar {v0}²/{=v0*v0-v1*v1} = {=1/(1-f*f):2} tahta kalınlığı gider; tamamen delinen tahta sayısı {=floor(1/(1-f*f))}.", "Until it stops it travels {v0}²/{=v0*v0-v1*v1} = {=1/(1-f*f):2} plank thicknesses; planks pierced completely: {=floor(1/(1-f*f))}.", "Bis zum Stillstand legt sie {v0}²/{=v0*v0-v1*v1} = {=1/(1-f*f):2} Brettdicken zurück; vollständig durchschlagen: {=floor(1/(1-f*f))}.")]),
      },
      { // k2 kaçış rampasına giren kamyon: toplam durma yolu
        vars: { v0: { values: [20, 25, 30] }, d1: { values: [20, 30] }, v1: { values: [15, 18] } },
        where: ["v1 < v0", tieYok("d1 * v0 * v0 / (v0 * v0 - v1 * v1)", 1)],
        answer: "d1 * v0 * v0 / (v0 * v0 - v1 * v1)",
        distractors: ["d1 * v0 / (v0 - v1)", "d1 * v1 * v1 / (v0 * v0 - v1 * v1)", "d1 * v0 * v0 / (v1 * v1)", "2 * d1"],
        figure: (v, f) => katmanFig(f, { ic: "car", z1: "plain", z2: "beton", x1: 130, bolge: FC(f, "çakıl yatağı", "gravel bed", "Kiesbett"), v0: "v₀ = " + f.n(v.v0) + " m/s", d1: "d₁ = " + f.n(v.d1) + " m", d1px: 80, not: FC(f, "d₁ sonunda ", "after d₁ ", "nach d₁ ") + f.n(v.v1) + " m/s" }),
        text: X((w) => w("Freni boşalan bir kamyon {v0} m/s süratle yol kenarındaki yatay çakıllı kaçış yatağına giriyor ve düzgün yavaşlıyor. Yatağın ilk {d1} m'sinin sonunda sürati {v1} m/s'dir. Kamyon çakıl yatağına girdiği yerden kaç m sonra durur?",
          "A lorry whose brakes have failed enters a horizontal gravel escape bed beside the road at {v0} m/s and decelerates uniformly. At the end of the first {d1} m of the bed its speed is {v1} m/s. How far, in m, from the entrance of the bed does the lorry stop?",
          "Ein Lkw mit ausgefallenen Bremsen fährt mit {v0} m/s in ein waagerechtes Kiesbett neben der Straße und wird gleichmäßig abgebremst. Nach den ersten {d1} m hat er noch {v1} m/s. Wie weit hinter der Einfahrt in m kommt er zum Stehen?")),
        steps: X((w) => [
          w("İlk bölümden ivme: a = ({v0}² − {v1}²)/(2·{d1}) = {=(v0*v0-v1*v1)/(2*d1):2} m/s².", "Deceleration from the first part: a = ({v0}² − {v1}²)/(2·{d1}) = {=(v0*v0-v1*v1)/(2*d1):2} m/s².", "Verzögerung aus dem ersten Teil: a = ({v0}² − {v1}²)/(2·{d1}) = {=(v0*v0-v1*v1)/(2*d1):2} m/s²."),
          w("Toplam durma yolu d = {v0}²/(2a) = {=v0*v0}/{=(v0*v0-v1*v1)/d1:2} ≈ {=d1*v0*v0/(v0*v0-v1*v1):0} m.", "Total stopping distance d = {v0}²/(2a) = {=v0*v0}/{=(v0*v0-v1*v1)/d1:2} ≈ {=d1*v0*v0/(v0*v0-v1*v1):0} m.", "Gesamter Bremsweg d = {v0}²/(2a) = {=v0*v0}/{=(v0*v0-v1*v1)/d1:2} ≈ {=d1*v0*v0/(v0*v0-v1*v1):0} m.")]),
      },
      { // k3 durgun halden hızlanan yarış otomobili: hedef hıza kadar toplam yol
        vars: { d1: { values: [100, 150, 200] }, v1: { values: [20, 25, 30] }, vk: { values: [40, 50, 60] } },
        where: ["vk > v1 + 5"],
        answer: "d1 * vk * vk / (v1 * v1)",
        distractors: ["d1 * vk / v1", "d1 * vk * vk / (v1 * v1) - d1", "2 * d1 * vk / v1", "d1 + d1 * vk / v1"],
        figure: (v, f) => katmanFig(f, { ic: "car", z1: "beton", z2: "beton", x1: 60, v0: "v₀ = 0", dTop: [60, 200, "d₁ = " + f.n(v.d1) + " m"], not: FC(f, "d₁ sonunda ", "after d₁ ", "nach d₁ ") + f.n(v.v1) + " m/s", not2: FC(f, "hedef: ", "target: ", "Ziel: ") + f.n(v.vk) + " m/s" }),
        text: X((w) => w("Bir yarış pistinde durgun halden harekete geçen bir otomobil düz yolda sabit ivmeyle hızlanıyor; ilk {d1} m'nin sonunda sürati {v1} m/s oluyor. Aynı ivmeyle hızlanmayı sürdüren otomobilin sürati {vk} m/s'ye ulaştığında başlangıç noktasından kaç m uzaklaşmış olur?",
          "On a race track a car starting from rest speeds up with constant acceleration along a straight; at the end of the first {d1} m its speed is {v1} m/s. Keeping the same acceleration, how far, in m, from the start is the car when its speed reaches {vk} m/s?",
          "Auf einer Rennstrecke beschleunigt ein Auto aus dem Stand gleichmäßig auf einer Geraden; nach den ersten {d1} m hat es {v1} m/s. Wie weit vom Start in m ist es bei gleicher Beschleunigung, wenn es {vk} m/s erreicht?")),
        steps: X((w) => [
          w("İvme: a = {v1}²/(2·{d1}) = {=v1*v1/(2*d1):3} m/s².", "Acceleration: a = {v1}²/(2·{d1}) = {=v1*v1/(2*d1):3} m/s².", "Beschleunigung: a = {v1}²/(2·{d1}) = {=v1*v1/(2*d1):3} m/s²."),
          w("{vk} m/s için yol: {vk}²/(2a) = {d1}·({vk}/{v1})² ≈ {=d1*vk*vk/(v1*v1):0} m.", "Distance for {vk} m/s: {vk}²/(2a) = {d1}·({vk}/{v1})² ≈ {=d1*vk*vk/(v1*v1):0} m.", "Weg bis {vk} m/s: {vk}²/(2a) = {d1}·({vk}/{v1})² ≈ {=d1*vk*vk/(v1*v1):0} m.")]),
      },
      { // k4 buzdan kara geçen kızak: karda alınan yol (iki bölge)
        vars: { v0: { values: [8, 10, 12] }, a1: { values: [0.5, 1] }, d1: { values: [20, 30] }, a2: { values: [2, 4] } },
        where: ["v0 * v0 - 2 * a1 * d1 >= 9", tieYok("(v0 * v0 - 2 * a1 * d1) / (2 * a2)", 10)],
        answer: "(v0 * v0 - 2 * a1 * d1) / (2 * a2)", decimals: 1,
        distractors: ["v0 * v0 / (2 * a2)", "(v0 * v0 - 2 * a1 * d1) / (2 * a1)", "v0 * v0 / (2 * a2) - d1", "(v0 * v0 - a1 * d1) / (2 * a2)"],
        figure: (v, f) => katmanFig(f, { ic: "sled", z1: "buz", z2: "kar", x1: 200, bolge0: FC(f, "buz, a₁ = ", "ice, a₁ = ", "Eis, a₁ = ") + f.n(v.a1) + " m/s²", bolge: FC(f, "kar, a₂ = ", "snow, a₂ = ", "Schnee, a₂ = ") + f.n(v.a2) + " m/s²", v0: "v₀ = " + f.n(v.v0) + " m/s", dTop: [60, 200, "d₁ = " + f.n(v.d1) + " m"] }),
        text: X((w) => w("Yatay buzlu bir yüzeyde {v0} m/s süratle kaymaya başlayan bir kızak, buzda {a1} m/s² ile düzgün yavaşlayarak {d1} m gidiyor ve sonra kar kaplı yatay bölgeye geçiyor. Karda {a2} m/s² ile düzgün yavaşlayan kızak, kar bölgesinde kaç m gidip durur?",
          "A sled starts sliding at {v0} m/s on a horizontal icy surface, slows uniformly at {a1} m/s² over {d1} m of ice and then passes onto a horizontal snow-covered region. Slowing uniformly at {a2} m/s² on snow, how far, in m, does the sled travel on the snow before stopping?",
          "Ein Schlitten gleitet mit {v0} m/s auf waagerechtem Eis los, wird dort mit {a1} m/s² gleichmäßig über {d1} m abgebremst und gelangt dann auf eine waagerechte Schneefläche. Dort bremst er mit {a2} m/s². Wie weit in m fährt er auf dem Schnee bis zum Stillstand?")),
        steps: X((w) => [
          w("Buzun sonunda: v₁² = {v0}² − 2·{a1}·{d1} = {=v0*v0-2*a1*d1} m²/s².", "At the end of the ice: v₁² = {v0}² − 2·{a1}·{d1} = {=v0*v0-2*a1*d1} m²/s².", "Am Ende des Eises: v₁² = {v0}² − 2·{a1}·{d1} = {=v0*v0-2*a1*d1} m²/s²."),
          w("Karda: d₂ = v₁²/(2·{a2}) = {=v0*v0-2*a1*d1}/{=2*a2} = {=(v0*v0-2*a1*d1)/(2*a2):1} m.", "On snow: d₂ = v₁²/(2·{a2}) = {=v0*v0-2*a1*d1}/{=2*a2} = {=(v0*v0-2*a1*d1)/(2*a2):1} m.", "Auf Schnee: d₂ = v₁²/(2·{a2}) = {=v0*v0-2*a1*d1}/{=2*a2} = {=(v0*v0-2*a1*d1)/(2*a2):1} m.")]),
      },
      { // k5 kum havuzuna giren golf topu: kalan yol (oran)
        vars: { x: { values: [12, 18, 24, 30] }, n: { values: [2, 3] } },
        where: [tieYok("x / (n * n - 1)", 10)],
        answer: "x / (n * n - 1)", unit: "cm", decimals: 1,
        distractors: ["x / n", "x / (n - 1)", "x / (n * n)", "x * (n - 1) / n"],
        figure: (v, f) => katmanFig(f, { ic: "ball", z1: "cimen", z2: "beton", x1: 130, bolge: FC(f, "kum", "sand", "Sand"), v0: "v₀", d1: "x = " + f.n(v.x) + " cm", d1px: 90, not: FC(f, "x sonunda: v₀/", "after x: v₀/", "nach x: v₀/") + f.n(v.n) }),
        text: X((w) => w("Yatay yuvarlanan bir golf topu kum çukuruna giriyor ve kumda düzgün yavaşlıyor. Topun kuma girdiği andaki sürati v₀ ise kumda {x} cm ilerlediğinde sürati v₀/{n} oluyor. Top bu noktadan sonra kumda kaç cm daha ilerleyip durur?",
          "A golf ball rolling horizontally enters a sand bunker and decelerates uniformly in the sand. After {x} cm in the sand its speed has dropped to 1/{n} of its speed on entering. How many more cm does the ball travel in the sand before it stops?",
          "Ein waagerecht rollender Golfball gerät in einen Sandbunker und wird im Sand gleichmäßig abgebremst. Nach {x} cm im Sand ist seine Geschwindigkeit auf 1/{n} der Eintrittsgeschwindigkeit gesunken. Wie viele cm rollt er von dort noch bis zum Stillstand?")),
        steps: X((w) => [
          w("İlk {x} cm'de v² farkı v₀² − (v₀/{n})² = v₀²·{=(n*n-1)/(n*n):4}; bu değer 2a·x ile bulunur (x = {x} cm).", "Over the first {x} cm the drop in v² is v₀² − (v₀/{n})² = v₀²·{=(n*n-1)/(n*n):4}; this equals 2a·{x}.", "Auf den ersten {x} cm sinkt v² um v₀² − (v₀/{n})² = v₀²·{=(n*n-1)/(n*n):4}; das ist 2a·{x}."),
          w("Kalan yolda v² farkı (v₀/{n})² = v₀²/{=n*n}: kalan = {x}·1/({=n*n} − 1) = {=x/(n*n-1):1} cm.", "For the rest the drop in v² is (v₀/{n})² = v₀²/{=n*n}: remaining = {x}·1/({=n*n} − 1) = {=x/(n*n-1):1} cm.", "Für den Rest sinkt v² um (v₀/{n})² = v₀²/{=n*n}: Rest = {x}·1/({=n*n} − 1) = {=x/(n*n-1):1} cm.")]),
      },
    ],
  });

  // ---------- Takip / fren sahnesi ----------
  const frenFig = (f, o) => {
    const s = f.svg(360, 190), y = 128;
    s.add(f.zemin("beton", 10, 350, y));
    (o.araclar || []).forEach((a) => s.add(a.ic === "bus" ? otobus(f, a.x, y) : a.ic === "truck" ? kamyon(f, a.x, y) : simgeZemin(f, a.ic, a.x, y, 1.2), f.text(a.x, y - 42, a.et, { cls: "b" }), a.v ? hizOku(f, a.x, y - 62, 1, a.v) : ""));
    if (o.cizgi) s.add(f.line(o.cizgi, y - 2, o.cizgi, y + 8, "ln thick"), f.rect(o.cizgi + 10, y - 72, 14, 34, "obj", 3), f.circle(o.cizgi + 17, y - 63, 4, "obj"), f.circle(o.cizgi + 17, y - 49, 4, "dot"), f.line(o.cizgi + 17, y - 38, o.cizgi + 17, y, "thin"), f.text(o.cizgi + 4, y - 50, o.isik, { a: "end", halo: true }));
    if (o.engel && o.engelTur === "agac") s.add(f.rect(o.engel - 4, y - 14, 46, 12, "obj", 6), f.line(o.engel + 8, y - 14, o.engel + 2, y - 26), f.line(o.engel + 22, y - 14, o.engel + 30, y - 28), f.line(o.engel + 30, y - 14, o.engel + 40, y - 24), f.text(o.engel + 18, y - 38, o.engelEt, { halo: true }));
    else if (o.engel) s.add(f.line(o.engel, y, o.engel, y - 40, "ln thick"), f.poly([[o.engel, y - 40], [o.engel + 18, y - 34], [o.engel, y - 28]], "obj"), f.text(o.engel, y - 50, o.engelEt, { halo: true }));
    if (o.d) s.add(f.dimH(o.d[0], o.d[1], y + 30, o.d[2], true));
    if (o.not) s.add(f.text(352, 16, o.not, { a: "end", halo: true }));
    if (o.not2) s.add(f.text(352, 34, o.not2, { a: "end", halo: true }));
    return s;
  };

  // ---------- Aile "hareket-fren-takip" (11 | hareket | zor) ----------
  QB.add({
    id: "fiz11-hareket-fren-takip-zor", subject: "fizik", topic: "hareket", grade: 11, level: 3,
    aile: "hareket-fren-takip",
    unit: "m", decimals: 1,
    scenarios: [
      { // k1 aynı frenli iki araç: en küçük takip mesafesi
        vars: { v: { values: [20, 25, 30] }, a: { values: [6, 8] }, tr: { values: [0.6, 0.8, 1] } },
        answer: "v * tr",
        distractors: ["v * v / (2 * a)", "v * tr + v * v / (2 * a)", "v * tr / 2", "2 * v * tr"],
        figure: (v, f) => frenFig(f, { araclar: [{ ic: "car", x: 70, et: "K", v: f.n(v.v) + " m/s" }, { ic: "car", x: 250, et: "L", v: f.n(v.v) + " m/s" }], d: [90, 230, "d = ?"], not: FC(f, "tepki: ", "reaction: ", "Reaktion: ") + f.n(v.tr) + " s", not2: "a = " + f.n(v.a) + " m/s²" }),
        text: X((w) => w("Düz bir otoyolda K ve L otomobilleri aynı şeritte {v} m/s sabit süratle art arda gidiyor. Öndeki L aniden {a} m/s² ile frene basıyor; arkadaki K'nin sürücüsü {tr} s tepki süresinden sonra aynı büyüklükte ivmeyle frenliyor. Çarpışma olmaması için iki araç arasındaki ilk uzaklık en az kaç m olmalıdır? (Araçların boyları önemsiz)",
          "Cars K and L travel one behind the other in the same lane of a straight motorway at a constant {v} m/s. L, in front, suddenly brakes at {a} m/s²; the driver of K behind brakes with the same deceleration after a reaction time of {tr} s. What is the least initial gap, in m, so that they do not collide? (Lengths of the cars negligible)",
          "Die Autos K und L fahren auf gerader Autobahn hintereinander im selben Fahrstreifen mit konstant {v} m/s. Das vordere L bremst plötzlich mit {a} m/s²; die Fahrerin von K bremst nach {tr} s Reaktionszeit gleich stark. Wie groß muss der Anfangsabstand mindestens sein, damit sie nicht zusammenstoßen, in m? (Fahrzeuglängen vernachlässigbar)")),
        steps: X((w) => [
          w("L'nin durma yolu {v}²/(2·{a}) = {=v*v/(2*a):2} m; K'nin yolu tepki yolu {v}·{tr} = {=v*tr:1} m artı aynı fren yolu {=v*v/(2*a):2} m.", "L's stopping distance {v}²/(2·{a}) = {=v*v/(2*a):2} m; K's is the reaction distance {v}·{tr} = {=v*tr:1} m plus the same braking distance {=v*v/(2*a):2} m.", "Bremsweg von L {v}²/(2·{a}) = {=v*v/(2*a):2} m; K legt den Reaktionsweg {v}·{tr} = {=v*tr:1} m plus denselben Bremsweg {=v*v/(2*a):2} m zurück."),
          w("Fark tepki yoludur: d<sub>min</sub> = {=v*tr:1} m (K, L'den önce durmadığı için en yakın an duruş anıdır).", "The difference is the reaction distance: d<sub>min</sub> = {=v*tr:1} m (K never stops before L, so the closest moment is when they stop).", "Die Differenz ist der Reaktionsweg: d<sub>min</sub> = {=v*tr:1} m (K hält nie vor L, der kleinste Abstand tritt beim Stillstand auf).")]),
      },
      { // k2 arkadaki daha zayıf frenli: en küçük takip mesafesi
        vars: { v: { values: [20, 25] }, tr: { values: [0.8, 1] }, a1: { values: [7, 8] }, a2: { values: [4, 5] } },
        answer: "v * tr + v * v / (2 * a2) - v * v / (2 * a1)",
        distractors: ["v * tr", "v * v / (2 * a2) - v * v / (2 * a1)", "v * tr + v * v / (2 * a2)", "v * v / (2 * a2)"],
        figure: (v, f) => frenFig(f, { araclar: [{ ic: "truck", x: 70, et: FC(f, "kamyon", "lorry", "Lkw"), v: f.n(v.v) + " m/s" }, { ic: "car", x: 250, et: FC(f, "otomobil", "car", "Auto"), v: f.n(v.v) + " m/s" }], d: [90, 230, "d = ?"], not: FC(f, "tepki: ", "reaction: ", "Reaktion: ") + f.n(v.tr) + " s", not2: "a₁ = " + f.n(v.a1) + ", a₂ = " + f.n(v.a2) + " m/s²" }),
        text: X((w) => w("Bir otoyolda bir otomobil ve onu izleyen bir kamyon aynı şeritte {v} m/s sabit süratle gidiyor. Otomobil {a1} m/s² ile frene basıyor; kamyon sürücüsü {tr} s tepki süresinden sonra frenliyor, ancak ağır yüklü kamyon en çok {a2} m/s² ile yavaşlayabiliyor. Çarpışma olmaması için aralarındaki ilk uzaklık en az kaç m olmalıdır?",
          "On a motorway a car and a lorry following it travel in the same lane at a constant {v} m/s. The car brakes at {a1} m/s²; the lorry driver brakes after a reaction time of {tr} s, but the heavily loaded lorry can decelerate at most at {a2} m/s². What is the least initial gap, in m, so that they do not collide?",
          "Auf der Autobahn fahren ein Auto und ein nachfolgender Lkw im selben Fahrstreifen mit konstant {v} m/s. Das Auto bremst mit {a1} m/s²; der Lkw-Fahrer bremst nach {tr} s Reaktionszeit, doch der schwer beladene Lkw schafft höchstens {a2} m/s². Wie groß muss der Anfangsabstand mindestens sein, in m?")),
        steps: X((w) => [
          w("Otomobilin durma yolu {v}²/(2·{a1}) = {=v*v/(2*a1):2} m; kamyonunki {v}·{tr} + {v}²/(2·{a2}) = {=v*tr+v*v/(2*a2):2} m.", "The car's stopping distance {v}²/(2·{a1}) = {=v*v/(2*a1):2} m; the lorry's {v}·{tr} + {v}²/(2·{a2}) = {=v*tr+v*v/(2*a2):2} m.", "Bremsweg des Autos {v}²/(2·{a1}) = {=v*v/(2*a1):2} m; Anhalteweg des Lkw {v}·{tr} + {v}²/(2·{a2}) = {=v*tr+v*v/(2*a2):2} m."),
          w("Kamyon her an otomobilden hızlı olduğundan en yakın an kamyonun durduğu andır: d<sub>min</sub> = {=v*tr+v*v/(2*a2):2} − {=v*v/(2*a1):2} = {=v*tr+v*v/(2*a2)-v*v/(2*a1):1} m.", "The lorry is always faster than the car, so the closest moment is when it stops: d<sub>min</sub> = {=v*tr+v*v/(2*a2):2} − {=v*v/(2*a1):2} = {=v*tr+v*v/(2*a2)-v*v/(2*a1):1} m.", "Der Lkw ist stets schneller als das Auto, der kleinste Abstand tritt bei seinem Stillstand auf: d<sub>min</sub> = {=v*tr+v*v/(2*a2):2} − {=v*v/(2*a1):2} = {=v*tr+v*v/(2*a2)-v*v/(2*a1):1} m.")]),
      },
      { // k3 sarı ışıkta durabilmek için en büyük sürat
        vars: { x: { values: [35, 45, 55] }, tr: { values: [0.6, 0.8, 1] }, a: { values: [5, 6, 7] } },
        answer: "a * (sqrt(tr * tr + 2 * x / a) - tr)", unit: "m/s",
        distractors: ["sqrt(2 * a * x)", "x / tr", "sqrt(2 * a * x) - a * tr", "a * sqrt(tr * tr + 2 * x / a)"],
        figure: (v, f) => frenFig(f, { araclar: [{ ic: "car", x: 60, et: "", v: "v = ?" }], cizgi: 300, isik: FC(f, "sarı", "amber", "Gelb"), d: [80, 300, "x = " + f.n(v.x) + " m"], not: FC(f, "tepki: ", "reaction: ", "Reaktion: ") + f.n(v.tr) + " s", not2: "a = " + f.n(v.a) + " m/s²" }),
        text: X((w) => w("Bir kavşağa yaklaşan otomobil, durma çizgisine {x} m kala trafik ışığı sarıya dönüyor. Sürücü {tr} s tepki süresinden sonra frene basıyor ve otomobil {a} m/s² ile düzgün yavaşlıyor. Otomobilin durma çizgisini geçmeden durabilmesi için sarı ışık yandığı andaki sürati en çok kaç m/s olabilir?",
          "As a car approaches a junction, the traffic light turns amber when the car is {x} m from the stop line. The driver brakes after a reaction time of {tr} s and the car decelerates uniformly at {a} m/s². What is the greatest speed, in m/s, the car may have when the light turns amber so that it stops before the line?",
          "Ein Auto nähert sich einer Kreuzung; {x} m vor der Haltelinie springt die Ampel auf Gelb. Die Fahrerin bremst nach {tr} s Reaktionszeit, das Auto verzögert gleichmäßig mit {a} m/s². Wie groß darf die Geschwindigkeit beim Umspringen höchstens sein, damit es vor der Linie hält, in m/s?")),
        steps: X((w) => [
          w("Durma yolu = tepki yolu + fren yolu: v·{tr} + v²/(2·{a}) = {x}.", "Stopping distance = reaction distance + braking distance: v·{tr} + v²/(2·{a}) = {x}.", "Anhalteweg = Reaktionsweg + Bremsweg: v·{tr} + v²/(2·{a}) = {x}."),
          w("v² + {=2*a*tr:1}·v − {=2*a*x} = 0 → v = {a}·(√({tr}² + 2·{x}/{a}) − {tr}) = {=a*(sqrt(tr*tr+2*x/a)-tr):1} m/s.", "v² + {=2*a*tr:1}·v − {=2*a*x} = 0 → v = {a}·(√({tr}² + 2·{x}/{a}) − {tr}) = {=a*(sqrt(tr*tr+2*x/a)-tr):1} m/s.", "v² + {=2*a*tr:1}·v − {=2*a*x} = 0 → v = {a}·(√({tr}² + 2·{x}/{a}) − {tr}) = {=a*(sqrt(tr*tr+2*x/a)-tr):1} m/s.")]),
      },
      { // k4 yoldaki engele yaklaşan otobüs: durduğunda engele kalan uzaklık
        vars: { v: { values: [12, 15, 18] }, D: { values: [40, 50, 60] }, tr: { values: [0.7, 1] }, a: { values: [4, 5] } },
        where: ["D - v * tr - v * v / (2 * a) >= 2"],
        answer: "D - v * tr - v * v / (2 * a)",
        distractors: ["D - v * v / (2 * a)", "D - v * tr", "v * tr + v * v / (2 * a)", "D - v * tr - v * v / a"],
        figure: (v, f) => frenFig(f, { araclar: [{ ic: "bus", x: 60, et: FC(f, "otobüs", "bus", "Bus"), v: f.n(v.v) + " m/s" }], engel: 300, engelTur: "agac", engelEt: FC(f, "devrik ağaç", "fallen tree", "Baum"), d: [80, 296, "D = " + f.n(v.D) + " m"], not: FC(f, "tepki: ", "reaction: ", "Reaktion: ") + f.n(v.tr) + " s", not2: "a = " + f.n(v.a) + " m/s²" }),
        text: X((w) => w("{v} m/s sabit süratle giden bir otobüsün şoförü, {D} m ileride yola devrilmiş bir ağaç görüyor. Şoför {tr} s tepki süresinden sonra frene basıyor ve otobüs {a} m/s² ile düzgün yavaşlıyor. Otobüs durduğunda ağaca kaç m uzaklıktadır?",
          "The driver of a bus moving at a constant {v} m/s sees a tree that has fallen across the road {D} m ahead. The driver brakes after a reaction time of {tr} s and the bus decelerates uniformly at {a} m/s². How far, in m, from the tree is the bus when it stops?",
          "Der Fahrer eines Busses mit konstant {v} m/s sieht {D} m voraus einen umgestürzten Baum auf der Straße. Nach {tr} s Reaktionszeit bremst er, der Bus verzögert gleichmäßig mit {a} m/s². Wie weit ist der Bus beim Stillstand vom Baum entfernt, in m?")),
        steps: X((w) => [
          w("Tepki yolu {v}·{tr} = {=v*tr:1} m; fren yolu {v}²/(2·{a}) = {=v*v/(2*a):1} m; toplam {=v*tr+v*v/(2*a):1} m.", "Reaction distance {v}·{tr} = {=v*tr:1} m; braking distance {v}²/(2·{a}) = {=v*v/(2*a):1} m; total {=v*tr+v*v/(2*a):1} m.", "Reaktionsweg {v}·{tr} = {=v*tr:1} m; Bremsweg {v}²/(2·{a}) = {=v*v/(2*a):1} m; zusammen {=v*tr+v*v/(2*a):1} m."),
          w("Ağaca kalan uzaklık {D} − {=v*tr+v*v/(2*a):1} = {=D-v*tr-v*v/(2*a):1} m.", "Remaining distance to the tree {D} − {=v*tr+v*v/(2*a):1} = {=D-v*tr-v*v/(2*a):1} m.", "Restabstand zum Baum {D} − {=v*tr+v*v/(2*a):1} = {=D-v*tr-v*v/(2*a):1} m.")]),
      },
      { // k5 ölçülen durma yolundan tepki süresi (ters soru)
        vars: { v: { values: [20, 25, 30] }, a: { values: [6, 8] }, q: { values: [0.5, 0.7, 0.9, 1.1, 1.3] }, S: "round(v * q + v * v / (2 * a))" },
        answer: "(S - v * v / (2 * a)) / v", unit: "s", decimals: 2,
        distractors: ["S / v", "v / (2 * a)", "S / v - v / (2 * a) + 0.5", "(S - v * v / a) / v"],
        figure: (v, f) => frenFig(f, { araclar: [{ ic: "car", x: 60, et: "", v: f.n(v.v) + " m/s" }], engel: 300, engelEt: FC(f, "durma noktası", "stopping point", "Haltepunkt"), d: [60, 300, FC(f, "durma yolu ", "stopping distance ", "Anhalteweg ") + f.n(v.S) + " m"], not: "a = " + f.n(v.a) + " m/s²", not2: FC(f, "tepki süresi = ?", "reaction time = ?", "Reaktionszeit = ?") }),
        text: X((w) => w("Bir sürücü kursunda yapılan denemede {v} m/s sabit süratle giden bir otomobilin sürücüsü, yoldaki işaret lambası yandığı anda tepki verip frene basıyor. Otomobil frenlemede {a} m/s² ile düzgün yavaşlıyor ve lambanın yandığı noktadan {S} m sonra duruyor. Sürücünün tepki süresi kaç s'dir?",
          "In a driving-school test, a car moves at a constant {v} m/s; when a signal lamp on the road lights up, the driver reacts and brakes. While braking the car decelerates uniformly at {a} m/s² and stops {S} m beyond the point where the lamp lit. What is the driver's reaction time, in s?",
          "Bei einem Test in der Fahrschule fährt ein Auto mit konstant {v} m/s; leuchtet eine Signallampe auf, reagiert die Fahrerin und bremst. Beim Bremsen verzögert das Auto gleichmäßig mit {a} m/s² und hält {S} m nach dem Punkt, an dem die Lampe aufleuchtete. Wie groß ist die Reaktionszeit, in s?")),
        steps: X((w) => [
          w("Fren yolu {v}²/(2·{a}) = {=v*v/(2*a):2} m; tepki süresince alınan yol {S} − {=v*v/(2*a):2} = {=S-v*v/(2*a):2} m.", "Braking distance {v}²/(2·{a}) = {=v*v/(2*a):2} m; distance covered during the reaction {S} − {=v*v/(2*a):2} = {=S-v*v/(2*a):2} m.", "Bremsweg {v}²/(2·{a}) = {=v*v/(2*a):2} m; Reaktionsweg {S} − {=v*v/(2*a):2} = {=S-v*v/(2*a):2} m."),
          w("Tepki süresinde sürat değişmez: t = {=S-v*v/(2*a):2}/{v} = {=(S-v*v/(2*a))/v:2} s.", "The speed is unchanged during the reaction: t = {=S-v*v/(2*a):2}/{v} = {=(S-v*v/(2*a))/v:2} s.", "Während der Reaktion bleibt die Geschwindigkeit gleich: t = {=S-v*v/(2*a):2}/{v} = {=(S-v*v/(2*a))/v:2} s.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
