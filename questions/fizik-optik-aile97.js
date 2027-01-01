// FİZİK · Optik (10. sınıf bankası, kolay) — aile-97 (#103): Güneş ışınlarıyla (paralel ışık) oluşan gölge
// boyları ve saydam ortamdan havaya geçişte sınır açısı.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile97.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const tieYok = (e, k) => "abs(abs(" + k + " * (" + e + ") - floor(" + k + " * (" + e + "))) - 0.5) > 0.000001";

  // Güneş + paralel ışınlar + düşey cisim + yerdeki gölge. o: {tan (yükselme açısının tanjantı), cisimEt, golgeEt, duvar: {x}, aci}
  const gunesFig = (f, o) => {
    const s = f.svg(340, 232), yb = 186, x0 = 96, tn = o.tan, H = Math.min(120, 150 * tn);
    s.add(f.ground(16, 332, yb), f.circle(30, 30, 14, "lamp"));
    const xs = x0 + H / tn; // gölge ucu
    if (o.duvar) {
      const xw = o.duvar.x, yw = yb - (H - (xw - x0) * tn);
      s.add(f.rect(xw, 40, 14, yb - 40, "obj"), f.line(x0, yb, xw, yb, "ln thick"), f.line(xw, yb, xw, yw, "ln thick"),
        f.dashed(x0, yb - H, xw, yw), f.dimH(x0, xw, yb + 18, o.duvar.et, true), f.dimV(xw + 30, yw, yb, o.duvar.yEt));
    } else s.add(f.rect(x0, yb - 4, xs - x0, 4, "liq3"), f.line(x0, yb, xs, yb, "ln thick"), f.dashed(x0, yb - H, xs, yb), f.dimH(x0, xs, yb + 18, o.golgeEt, true));
    s.add(f.line(x0, yb, x0, yb - H, "ln thick"), f.text(x0 - 8, yb - H / 2, o.cisimEt, { a: "end", halo: true }));
    { const L = Math.sqrt(1 + tn * tn), ux = 1 / L, uy = tn / L, px = tn / L, py = -1 / L;
      for (let j = 1; j <= 2; j++) { const ex = x0 + j * 24 * px - 8 * ux, ey = yb - H + j * 24 * py - 8 * uy; s.add(f.arrow(ex - 56 * ux, ey - 56 * uy, ex, ey, "thin")); } }
    if (o.aci) s.add(f.text(xs - 34, yb - 10, o.aci, { a: "end", cls: "mut" }));
    (o.sag || []).forEach((t, i) => s.add(f.text(332, 22 + 20 * i, t, { a: "end" })));
    return s;
  };
  // İki ortam: altta yoğun ortam, üstte hava; ışın alttan O'ya gelir.
  const sinirFig = (f, o) => {
    const s = f.svg(340, 220), y0 = 104, xo = 170;
    s.add(f.rect(16, y0, 308, 100, "liq2"), f.line(16, y0, 324, y0, "liq-edge"), f.dashed(xo, 20, xo, 200),
      f.text(28, y0 - 14, o.ust || FC(f, "hava", "air", "Luft"), { a: "start", cls: "mut" }), f.text(28, y0 + 18, o.alt, { a: "start", halo: true }));
    const gi = (o.gelis || 40) * Math.PI / 180, L = 92, sx = xo - L * Math.sin(gi), sy = y0 + L * Math.cos(gi);
    s.add(f.arrow(sx, sy, xo, y0, "acc"), f.dot(xo, y0), f.text(xo - 6, y0 + 52, o.giEt || "c", { a: "end", cls: "mut" }));
    if (o.kirik) { const r = (o.kirik * Math.PI) / 180; s.add(f.arrow(xo, y0, xo + 88 * Math.sin(r), y0 - 88 * Math.cos(r), "acc"), f.text(xo + 12, y0 - 52, "r", { a: "start", cls: "mut" })); }
    else s.add(f.arrow(xo, y0, xo + 120, y0 - 1, "acc"), f.text(xo + 124, y0 - 12, FC(f, "yüzeyi yalar", "grazes the surface", "streift die Fläche"), { a: "end", size: 12, cls: "mut" }));
    (o.sag || []).forEach((t, i) => s.add(f.text(332, 22 + 20 * i, t, { a: "end" })));
    return s;
  };
  // ---------- Aile "optik-gunes-golge" (10 | optik | kolay) ----------
  QB.add({
    id: "fiz10-optik-gunes-golge-boy-kolay", subject: "fizik", topic: "optik", grade: 10, level: 1,
    aile: "optik-gunes-golge",
    unit: "m", decimals: 1,
    scenarios: [
      { // k1 çubuk–ağaç benzerliği
        vars: { h1: { values: [1, 1.5, 2] }, s1: { values: [0.8, 1.2, 1.6, 2.4] }, s2: { values: [6, 9, 12] } },
        where: [tieYok("h1 * s2 / s1", 10)],
        answer: "h1 * s2 / s1",
        distractors: ["s2 * s1 / h1", "h1 + s2 - s1", "h1 * s2", "s2 / h1"],
        figure: (v, f) => gunesFig(f, { tan: v.h1 / v.s1, cisimEt: "H = ?", golgeEt: f.n(v.s2) + " m", sag: [FC(f, "çubuk ", "stick ", "Stab ") + f.n(v.h1) + " m → " + FC(f, "gölge ", "shadow ", "Schatten ") + f.n(v.s1) + " m"] }),
        text: X((w) => w("Güneşli bir öğleden sonra, yere dik tutulan {h1} m'lik bir çubuğun gölgesi {s1} m ölçülüyor. Aynı anda yakındaki bir ağacın gölgesinin boyu {s2} m'dir. Ağacın boyu kaç metredir? (Güneş ışınları paralel kabul edilecek.)",
          "On a sunny afternoon a {h1} m stick held upright casts a shadow {s1} m long. At the same moment a nearby tree casts a shadow {s2} m long. How tall is the tree, in metres? (Treat the sunrays as parallel.)",
          "An einem sonnigen Nachmittag wirft ein senkrecht gehaltener Stab von {h1} m einen {s1} m langen Schatten. Im selben Moment ist der Schatten eines nahen Baumes {s2} m lang. Wie hoch ist der Baum in Metern? (Sonnenstrahlen als parallel annehmen.)")),
        steps: X((w) => [
          w("Işınlar paralel olduğundan boy/gölge oranı aynıdır: {h1}/{s1} = H/{s2}.", "The rays are parallel, so height/shadow is the same: {h1}/{s1} = H/{s2}.", "Da die Strahlen parallel sind, ist Höhe/Schatten gleich: {h1}/{s1} = H/{s2}."),
          w("H = {h1}·{s2}/{s1} = {=h1*s2/s1:1} m.", "H = {h1}·{s2}/{s1} = {=h1*s2/s1:1} m.", "H = {h1}·{s2}/{s1} = {=h1*s2/s1:1} m.")]),
      },
      { // k2 binanın gölgesi
        vars: { h1: { values: [1, 2] }, s1: { values: [1.5, 2.5, 3] }, H: { values: [12, 15, 18, 24] } },
        where: [tieYok("H * s1 / h1", 10)],
        answer: "H * s1 / h1",
        distractors: ["H * h1 / s1", "H + s1 - h1", "H * s1", "H / s1"],
        figure: (v, f) => gunesFig(f, { tan: v.h1 / v.s1, cisimEt: "H = " + v.H + " m", golgeEt: "? m", sag: [FC(f, "direk ", "post ", "Pfosten ") + f.n(v.h1) + " m → " + f.n(v.s1) + " m"] }),
        text: X((w) => w("Akşamüstü bir bahçede boyu {h1} m olan düşey bir direğin gölgesi {s1} m uzunluğundadır. Aynı anda yüksekliği {H} m olan bir binanın düz zemindeki gölgesi kaç metredir? (Güneş ışınları paralel kabul edilecek.)",
          "Late in the afternoon a vertical post {h1} m tall casts a shadow {s1} m long. At the same moment, how long, in metres, is the shadow of a {H} m tall building on level ground? (Treat the sunrays as parallel.)",
          "Am späten Nachmittag wirft ein senkrechter Pfosten von {h1} m einen {s1} m langen Schatten. Wie lang ist im selben Moment der Schatten eines {H} m hohen Gebäudes auf ebenem Boden in Metern? (Sonnenstrahlen als parallel annehmen.)")),
        steps: X((w) => [
          w("Her metre boy için gölge {s1}/{h1} = {=s1/h1:2} m'dir.", "Each metre of height gives {s1}/{h1} = {=s1/h1:2} m of shadow.", "Jeder Meter Höhe gibt {s1}/{h1} = {=s1/h1:2} m Schatten."),
          w("Bina gölgesi = {H}·{=s1/h1:2} = {=H*s1/h1:1} m.", "Building's shadow = {H}·{=s1/h1:2} = {=H*s1/h1:1} m.", "Schatten des Gebäudes = {H}·{=s1/h1:2} = {=H*s1/h1:1} m.")]),
      },
      { // k3 Güneş'in yükselme açısından gölge
        vars: { H: { values: [3, 6, 9, 12] }, sn: { values: [0.6, 0.8] }, th: "if(sn < 0.7, 37, 53)" },
        where: [tieYok("H * sqrt(1 - sn * sn) / sn", 10)],
        answer: "H * sqrt(1 - sn * sn) / sn",
        distractors: ["H * sn / sqrt(1 - sn * sn)", "H * sn", "H / sn", "H * sqrt(1 - sn * sn)"],
        figure: (v, f) => gunesFig(f, { tan: v.sn / Math.sqrt(1 - v.sn * v.sn), cisimEt: "H = " + v.H + " m", golgeEt: "? m", aci: v.th + "°" }),
        text: X((w) => w("Güneş ışınları yere yatayla {th}° açı yapacak biçimde gelirken, düz zemindeki {H} m yüksekliğinde bir bayrak direğinin gölgesi kaç metre olur? (sin 37° = 0,6; sin 53° = 0,8)",
          "When the sunrays reach the ground at {th}° to the horizontal, how long, in metres, is the shadow of a {H} m flagpole on level ground? (sin 37° = 0.6; sin 53° = 0.8)",
          "Wenn die Sonnenstrahlen unter {th}° zur Waagerechten auf den Boden treffen, wie lang ist der Schatten eines {H} m hohen Fahnenmastes auf ebenem Boden in Metern? (sin 37° = 0,6; sin 53° = 0,8)")),
        steps: X((w) => [
          w("Direk, gölge ve ışın dik üçgen oluşturur: tan {th}° = {H}/gölge.", "The pole, its shadow and the ray form a right triangle: tan {th}° = {H}/shadow.", "Mast, Schatten und Strahl bilden ein rechtwinkliges Dreieck: tan {th}° = {H}/Schatten."),
          w("Gölge = {H}/tan {th}° = {=H*sqrt(1-sn*sn)/sn:1} m.", "Shadow = {H}/tan {th}° = {=H*sqrt(1-sn*sn)/sn:1} m.", "Schatten = {H}/tan {th}° = {=H*sqrt(1-sn*sn)/sn:1} m.")]),
      },
      { // k4 gölgenin bir kısmı duvara düşer
        vars: { H: { values: [6, 8, 10] }, k: { values: [1.5, 2] }, d: { values: [4, 6, 8] } },
        where: ["H - d / k > 0.9", "H * k > d + 2", tieYok("H - d / k", 10)],
        answer: "H - d / k",
        distractors: ["H - d * k", "d / k", "H * k - d", "H - d"],
        figure: (v, f) => gunesFig(f, { tan: 1 / v.k, cisimEt: "H = " + v.H + " m", duvar: { x: 96 + v.d * Math.min(120, 150 / v.k) / v.H, et: "d = " + v.d + " m", yEt: "y = ?" }, sag: ["1 m → " + f.n(v.k) + " m " + FC(f, "gölge", "shadow", "Schatten")] }),
        text: X((w) => w("Boyu {H} m olan bir ağaç, yüksek bir duvardan {d} m uzaktadır. Bu sırada 1 m'lik düşey bir çubuğun düz zemindeki gölgesi {k} m'dir. Ağacın gölgesinin bir kısmı zemine, kalanı duvara düşüyor. Gölgenin duvardaki yüksekliği (y) kaç metredir?",
          "A tree {H} m tall stands {d} m from a high wall. At this time a 1 m vertical stick casts a {k} m shadow on level ground. Part of the tree's shadow falls on the ground and the rest on the wall. How high up the wall, in metres, does the shadow reach (y)?",
          "Ein {H} m hoher Baum steht {d} m von einer hohen Mauer entfernt. Ein 1 m langer senkrechter Stab wirft gerade einen {k} m langen Schatten auf ebenen Boden. Ein Teil des Baumschattens fällt auf den Boden, der Rest auf die Mauer. Wie hoch reicht der Schatten an der Mauer (y) in Metern?")),
        steps: X((w) => [
          w("Zemindeki {d} m'lik gölge, ağacın {d}/{k} = {=d/k:2} m'lik alt kısmından gelir.", "The {d} m of shadow on the ground comes from the bottom {d}/{k} = {=d/k:2} m of the tree.", "Die {d} m Schatten am Boden stammen von den unteren {d}/{k} = {=d/k:2} m des Baumes."),
          w("Duvara düşen: y = {H} − {=d/k:2} = {=H-d/k:1} m (ışınlar paralel, duvar düşey).", "On the wall: y = {H} − {=d/k:2} = {=H-d/k:1} m (parallel rays, vertical wall).", "An der Mauer: y = {H} − {=d/k:2} = {=H-d/k:1} m (parallele Strahlen, senkrechte Mauer).")]),
      },
      { // k5 gölge boyunun değişimi
        vars: { H: { values: [6, 12, 18, 24, 30] } },
        answer: "H * (4 / 3 - 3 / 4)",
        distractors: ["H * (4 / 3 + 3 / 4)", "H * 3 / 4", "H * 4 / 3", "H * (0.8 - 0.6)"],
        figure: (v, f) => gunesFig(f, { tan: 0.75, cisimEt: "H = " + v.H + " m", golgeEt: "?", aci: "53° → 37°" }),
        text: X((w) => w("Düz bir meydandaki {H} m yüksekliğindeki bir saat kulesine gelen Güneş ışınlarının yatayla yaptığı açı öğleden akşama doğru 53°'den 37°'ye iniyor. Bu sürede kulenin gölgesi kaç metre uzar? (sin 37° = 0,6; sin 53° = 0,8)",
          "The angle between the sunrays and the horizontal at a {H} m clock tower on a flat square drops from 53° to 37° between noon and evening. By how many metres does the tower's shadow lengthen? (sin 37° = 0.6; sin 53° = 0.8)",
          "Der Winkel der Sonnenstrahlen zur Waagerechten an einem {H} m hohen Uhrturm auf einem ebenen Platz sinkt vom Mittag zum Abend von 53° auf 37°. Um wie viele Meter wird der Schatten des Turms länger? (sin 37° = 0,6; sin 53° = 0,8)")),
        steps: X((w) => [
          w("53°'de gölge = {H}/tan 53° = {H}·3/4 = {=H*0.75:2} m; 37°'de gölge = {H}/tan 37° = {H}·4/3 = {=H*4/3:2} m.", "At 53° the shadow = {H}/tan 53° = {H}·3/4 = {=H*0.75:2} m; at 37° it is {H}/tan 37° = {H}·4/3 = {=H*4/3:2} m.", "Bei 53° Schatten = {H}/tan 53° = {H}·3/4 = {=H*0.75:2} m; bei 37° = {H}/tan 37° = {H}·4/3 = {=H*4/3:2} m."),
          w("Uzama = {=H*4/3:2} − {=H*0.75:2} = {=H*(4/3-3/4):1} m.", "Increase = {=H*4/3:2} − {=H*0.75:2} = {=H*(4/3-3/4):1} m.", "Zunahme = {=H*4/3:2} − {=H*0.75:2} = {=H*(4/3-3/4):1} m.")]),
      },
    ],
  });

  // ---------- Aile "optik-sinir-acisi" (10 | optik | kolay) ----------
  QB.add({
    id: "fiz10-optik-sinir-acisi-kolay", subject: "fizik", topic: "optik", grade: 10, level: 1,
    aile: "optik-sinir-acisi",
    unit: "", decimals: 2,
    scenarios: [
      { // k1 n'den sin c
        vars: { n: { values: [1.25, 1.5, 2, 2.5] } },
        answer: "1 / n",
        distractors: ["n - 1", "1 - 1 / n", "n / 2", "1 / (n * n)"],
        figure: (v, f) => sinirFig(f, { alt: "n = " + f.n(v.n), sag: ["sin c = ?"] }),
        text: X((w) => w("Kırılma indisi {n} olan saydam bir ortamdan havaya geçmeye çalışan ışık için sınır açısı c'dir. sin c kaçtır? (Havanın kırılma indisi 1 alınacak.)",
          "For light trying to pass from a transparent medium of refractive index {n} into air, the critical angle is c. What is sin c? (Take the refractive index of air as 1.)",
          "Für Licht, das aus einem durchsichtigen Stoff mit der Brechzahl {n} in Luft übertreten will, ist c der Grenzwinkel. Wie groß ist sin c? (Brechzahl der Luft = 1.)")),
        steps: X((w) => [
          w("Sınır açısında kırılan ışın yüzeyi yalar (r = 90°): {n}·sin c = 1·sin 90°.", "At the critical angle the refracted ray grazes the surface (r = 90°): {n}·sin c = 1·sin 90°.", "Beim Grenzwinkel streift der gebrochene Strahl die Fläche (r = 90°): {n}·sin c = 1·sin 90°."),
          w("sin c = 1/{n} = {=1/n:2}.", "sin c = 1/{n} = {=1/n:2}.", "sin c = 1/{n} = {=1/n:2}.")]),
      },
      { // k2 c'den n
        vars: { sc: { values: [0.5, 0.6, 0.8] }, th: "if(sc < 0.55, 30, if(sc < 0.7, 37, 53))" },
        answer: "1 / sc",
        distractors: ["sc", "1 / sqrt(1 - sc * sc)", "2 * sc", "1 + sc"],
        figure: (v, f) => sinirFig(f, { alt: "n = ?", giEt: "c = " + v.th + "°", gelis: v.th }),
        text: X((w) => w("Bir laboratuvarda, saydam bir plastik bloğun içinden havaya gönderilen ışığın sınır açısı {th}° olarak ölçülüyor. Plastiğin kırılma indisi kaçtır? (sin {th}° = {sc}; havanın kırılma indisi 1)",
          "In a laboratory the critical angle for light passing from a clear plastic block into air is measured as {th}°. What is the refractive index of the plastic? (sin {th}° = {sc}; refractive index of air = 1)",
          "Im Labor wird für Licht, das aus einem durchsichtigen Kunststoffblock in Luft übertritt, ein Grenzwinkel von {th}° gemessen. Wie groß ist die Brechzahl des Kunststoffs? (sin {th}° = {sc}; Brechzahl der Luft = 1)")),
        steps: X((w) => [
          w("n·sin c = 1 → n = 1/sin {th}°.", "n·sin c = 1 → n = 1/sin {th}°.", "n·sin c = 1 → n = 1/sin {th}°."),
          w("n = 1/{sc} = {=1/sc:2}.", "n = 1/{sc} = {=1/sc:2}.", "n = 1/{sc} = {=1/sc:2}.")]),
      },
      { // k3 iki saydam ortam
        vars: { n1: { values: [1.6, 2, 2.4] }, n2: { values: [1.2, 1.5] } },
        where: ["n2 < n1 - 0.2", tieYok("n2 / n1", 100)],
        answer: "n2 / n1",
        distractors: ["n1 / n2", "1 / n1", "n1 - n2", "1 / n2"],
        figure: (v, f) => sinirFig(f, { ust: "n₂ = " + f.n(v.n2), alt: "n₁ = " + f.n(v.n1), sag: ["sin c = ?"] }),
        text: X((w) => w("Bir optik lifin çekirdeğinin kırılma indisi n₁ = {n1}, onu saran kılıfın kırılma indisi n₂ = {n2} olarak veriliyor. Çekirdekten kılıfa geçmeye çalışan ışık için sınır açısı c olduğuna göre sin c kaçtır?",
          "The core of an optical fibre has refractive index {n1} and the cladding around it has refractive index {n2}. If c is the critical angle for light trying to pass from the core into the cladding, what is sin c?",
          "Der Kern einer Glasfaser hat die Brechzahl {n1}, der umgebende Mantel die Brechzahl {n2}. Wie groß ist sin c, wenn c der Grenzwinkel für Licht vom Kern in den Mantel ist?")),
        steps: X((w) => [
          w("Snell: {n1}·sin c = {n2}·sin 90°.", "Snell: {n1}·sin c = {n2}·sin 90°.", "Snellius: {n1}·sin c = {n2}·sin 90°."),
          w("sin c = {n2}/{n1} = {=n2/n1:2}.", "sin c = {n2}/{n1} = {=n2/n1:2}.", "sin c = {n2}/{n1} = {=n2/n1:2}.")]),
      },
      { // k4 ortamdaki ışık hızından
        vars: { v1: { values: [1.5, 1.8, 2, 2.25, 2.4] } },
        answer: "v1 / 3",
        distractors: ["3 / v1", "v1 / 3 * v1 / 3", "1 - v1 / 3", "v1 / 2"],
        figure: (v, f) => sinirFig(f, { alt: "v = " + f.n(v.v1) + "·10⁸ m/s", sag: ["sin c = ?"] }),
        text: X((w) => w("Işığın bir sıvı içindeki hızı {v1}·10⁸ m/s'dir. Bu sıvıdan havaya geçmeye çalışan ışık için sınır açısı c olduğuna göre sin c kaçtır? (Işığın havadaki hızı 3·10⁸ m/s)",
          "The speed of light in a liquid is {v1}·10⁸ m/s. If c is the critical angle for light trying to pass from this liquid into air, what is sin c? (Speed of light in air = 3·10⁸ m/s)",
          "Die Lichtgeschwindigkeit in einer Flüssigkeit beträgt {v1}·10⁸ m/s. Wie groß ist sin c, wenn c der Grenzwinkel für Licht aus dieser Flüssigkeit in Luft ist? (Lichtgeschwindigkeit in Luft = 3·10⁸ m/s)")),
        steps: X((w) => [
          w("Sıvının kırılma indisi n = 3/{v1} = {=3/v1:2}.", "Refractive index of the liquid n = 3/{v1} = {=3/v1:2}.", "Brechzahl der Flüssigkeit n = 3/{v1} = {=3/v1:2}."),
          w("sin c = 1/n = {v1}/3 = {=v1/3:2}.", "sin c = 1/n = {v1}/3 = {=v1/3:2}.", "sin c = 1/n = {v1}/3 = {=v1/3:2}.")]),
      },
      { // k5 sınırın altında kırılma
        vars: { n: { values: [1.1, 1.2, 1.25] }, si: { values: [0.5, 0.6, 0.8] }, th: "if(si < 0.55, 30, if(si < 0.7, 37, 53))" },
        where: ["n * si < 0.98", tieYok("n * si", 100)],
        answer: "n * si",
        distractors: ["si / n", "1 / n", "n * sqrt(1 - si * si)", "si"],
        figure: (v, f) => sinirFig(f, { alt: "n = " + f.n(v.n), giEt: v.th + "°", gelis: v.th, kirik: Math.asin(v.n * v.si) * 180 / Math.PI, sag: ["sin r = ?"] }),
        text: X((w) => w("Kırılma indisi {n} olan bir camın içindeki ışın, cam–hava yüzeyine {th}° gelme açısıyla düşüyor ve havaya geçiyor. Havadaki kırılma açısı r ise sin r kaçtır? (sin {th}° = {si}; havanın kırılma indisi 1)",
          "A ray inside glass of refractive index {n} strikes the glass–air surface at an angle of incidence of {th}° and passes into the air. If r is the angle of refraction in air, what is sin r? (sin {th}° = {si}; refractive index of air = 1)",
          "Ein Strahl in Glas mit der Brechzahl {n} trifft unter dem Einfallswinkel {th}° auf die Grenzfläche Glas–Luft und tritt in Luft aus. Wie groß ist sin r, wenn r der Brechungswinkel in Luft ist? (sin {th}° = {si}; Brechzahl der Luft = 1)")),
        steps: X((w) => [
          w("Sınır açısı: sin c = 1/{n} = {=1/n:2} > {si}, yani ışın tam yansımaz, havaya geçer.", "Critical angle: sin c = 1/{n} = {=1/n:2} > {si}, so there is no total reflection; the ray leaves.", "Grenzwinkel: sin c = 1/{n} = {=1/n:2} > {si}, also keine Totalreflexion; der Strahl tritt aus."),
          w("Snell: {n}·{si} = 1·sin r → sin r = {=n*si:2}.", "Snell: {n}·{si} = 1·sin r → sin r = {=n*si:2}.", "Snellius: {n}·{si} = 1·sin r → sin r = {=n*si:2}.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
