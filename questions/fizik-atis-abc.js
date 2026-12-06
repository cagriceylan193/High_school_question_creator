// FİZİK · Atış hareketleri — ek şablonlar (Maarif 2026, 11. sınıf, FİZ.11.1.2–11.1.3)
//   merdivene yatay atış: ilk düşülen basamak (şekilli, zor), havada çarpışma: yatay atılan ile
//   düşey yukarı atılan top (şekilli, zor), hareketli kamyonetten atış: bağıl hız yargıları,
//   fıskiyelerde menzil–açı (tamamlayıcı açılar) sıralaması, balkondan yukarı atış: konum–zaman
//   grafiği yorumu (yazılı, şekilli).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden
// hesaplar. Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.  g = 10 m/s².
// Çeldiriciler bilinen yanılgılara karşılık gelir; 'where' koşulları ekranda (yuvarlanmış hâlde)
// hepsinin birbirinden ve doğru cevaptan farklı olmasını sağlar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "atis", grade: 11, ...t });
  // ifadeler k ondalıkla yuvarlanınca hepsi farklı olsun (ikili koşullar)
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  // Kurgu yardımcıları: basamaklı yüzeye yatay atış şekli (nesne ve süs kurguya göre)
  const basamakSekli = (v, f, o) => {
    const sw = 36, sh = (sw * v.h) / v.w, x0 = 96, y0 = 46, N = 6;
    const s = f.svg(36 + x0 + N * sw + 10, Math.round(y0 + N * sh + 34));
    const p = [[14, y0], [x0, y0]];
    for (let i = 1; i <= N; i++) p.push([x0 + (i - 1) * sw, y0 + i * sh], [x0 + i * sw, y0 + i * sh]);
    let nums = "", deco = "";
    for (let i = 1; i <= N; i++) {
      nums += f.text(x0 + (i - 0.5) * sw, y0 + i * sh - 9, String(i), { cls: "mut" });
      if (o.su) deco += f.rect(x0 + (i - 1) * sw + 1, y0 + i * sh - 5, sw - 2, 5, "liq");
      if (o.koltuk) deco += f.rect(x0 + (i - 1) * sw + 25, y0 + i * sh - 12, 10, 10, "thin", 2);
    }
    const nesne = o.kup ? f.rect(x0 - 16, y0 - 12, 14, 10, "obj", 2) : f.circle(x0 - 7, y0 - 7, o.r || 6);
    s.add(
      f.polyline(p, "track"), deco, nesne, o.ek ? o.ek(x0, y0) : "",
      f.arrow(x0 - 1, y0 - 7, x0 + 34, y0 - 7, "acc", 8),
      f.text(x0 + 38, y0 - 19, "v_0 = " + f.$("v0") + " m/s", { a: "start" }),
      nums,
      f.dimV(x0 + 2 * sw - 9, y0 + 2 * sh, y0 + 3 * sh, f.$("h") + " cm", true),
      f.line(x0 + 2 * sw, y0 + 3 * sh + 10, x0 + 3 * sw, y0 + 3 * sh + 10, "thin"),
      f.line(x0 + 2 * sw, y0 + 3 * sh + 5, x0 + 2 * sw, y0 + 3 * sh + 15, "thin"),
      f.line(x0 + 3 * sw, y0 + 3 * sh + 5, x0 + 3 * sw, y0 + 3 * sh + 15, "thin"),
      f.text(x0 + 2 * sw - 5, y0 + 3 * sh + 10, f.$("w") + " cm", { cls: "mut", a: "end" }),
      f.text(x0 + N * sw + 4, y0 + N * sh + 14, "…", { cls: "mut" }),
    );
    return s;
  };
  const basamakAdim = (ad) => ({
    tr: [`Basamak köşeleri, en üst kenardan başlayan ve eğimi h / w = {h} / {w} olan bir doğru üzerindedir; ${ad.tr} bu doğrunun altına geçtiği yerden sonraki ilk basamağa düşer.`, "Yatayda x = υ₀·t, düşeyde y = ½·g·t². Doğruyu kestiği an: ½·g·t² / (υ₀·t) = h / w → t = 2·υ₀·h / (g·w) = {=2*v0*h/(10*w):3} s.", "Bu ana kadarki yatay yol, basamak genişliği cinsinden: x / w = 2·υ₀²·h / (g·w²) = {r:2}.", "{r:2} tam sayı olmadığından {=n-1}. basamağın köşesi aşılır; cevap {n}. basamak."],
    en: [`The step corners lie on a line from the top edge with slope h / w = {h} / {w}; ${ad.en} lands on the first step after it passes below this line.`, "Horizontally x = υ₀·t, vertically y = ½·g·t². Crossing the line: ½·g·t² / (υ₀·t) = h / w → t = 2·υ₀·h / (g·w) = {=2*v0*h/(10*w):3} s.", "Horizontal distance until then, in step depths: x / w = 2·υ₀²·h / (g·w²) = {r:2}.", "{r:2} is not whole, so the corner of step {=n-1} is cleared; the answer is step {n}."],
    de: [`Die Stufenkanten liegen auf einer Geraden ab der oberen Kante mit Steigung h / w = {h} / {w}; ${ad.de} landet auf der ersten Stufe, nachdem sie/er unter diese Gerade gelangt.`, "Waagerecht x = υ₀·t, senkrecht y = ½·g·t². Schnitt mit der Geraden: ½·g·t² / (υ₀·t) = h / w → t = 2·υ₀·h / (g·w) = {=2*v0*h/(10*w):3} s.", "Waagerechter Weg bis dahin, in Stufentiefen: x / w = 2·υ₀²·h / (g·w²) = {r:2}.", "{r:2} ist nicht ganzzahlig, die Kante von Stufe {=n-1} wird überflogen; Antwort: Stufe {n}."],
  });
  // Havada çarpışma kurguları için ortak şekil: soldaki yükseklikten yatay atılan K, d uzaktan düşey atılan L
  const carpismaSekli = (v, f, o) => {
    const s = f.svg(340, 224);
    const gy = 186, tx = 64, tw = 26, top = 38, lx = 244;
    s.add(
      o.zemin === "su" ? f.su(10, 330, gy) + f.line(tx - 20, gy, tx + tw + 4, gy) : f.ground(10, 330, gy),
      o.sol(tx, tw, top, gy),
      f.circle(tx + tw + 8, top - 8, 6),
      f.arrow(tx + tw + 16, top - 8, tx + tw + 62, top - 8, "acc", 8),
      f.text(tx + tw + 66, top - 20, "v_K = " + f.$("vK") + " m/s", { a: "start" }),
      f.text(tx + tw + 8, top - 24, "K", { cls: "b" }),
      o.sag(lx, gy),
      f.circle(lx, gy - 30, 6),
      f.arrow(lx, gy - 38, lx, gy - 80, "acc", 8),
      f.text(lx + 12, gy - 70, v.q ? "v_L = " + f.$("vL") + " m/s" : "v_L", { a: "start" }),
      f.text(lx - 16, gy - 32, "L", { cls: "b" }),
      f.dimH(tx + tw, lx, gy + 14, f.$("d") + " m", true),
      f.dimV(tx - 12, top, gy, v.q ? "?" : f.$("H") + " m", true),
    );
    return s;
  };
  const carpismaAdim = (K, L) => ({
    tr: [`İki cisim aynı anda atılır; havadayken ikisinin de ivmesi g = 10 m/s² aşağıdır, düşeyde ikisi de aynı ½·g·t² kadar geri kalır.`, `Yatayda yalnız ${K.tr} hareket eder: υ_K·t = d → t = {d} / {vK} = {t} s.`, `{if:q|${L.tr} için: h = υ_L·t − 5·t² = {vL} · {t} − 5 · {t}² = {h} m.|${K.tr} için: h = H − 5·t² = {H} − {=5*t*t} = {h} m.}`, "Cevap {h} m."],
    en: [`Both are launched at the same moment; in the air both accelerate at g = 10 m/s² downwards, so vertically both lose the same ½·g·t².`, `Only ${K.en} moves horizontally: υ_K·t = d → t = {d} / {vK} = {t} s.`, `{if:q|For ${L.en}: h = υ_L·t − 5·t² = {vL} · {t} − 5 · {t}² = {h} m.|For ${K.en}: h = H − 5·t² = {H} − {=5*t*t} = {h} m.}`, "Answer {h} m."],
    de: [`Beide starten gleichzeitig; in der Luft haben beide g = 10 m/s² nach unten und verlieren senkrecht dieselben ½·g·t².`, `Waagerecht bewegt sich nur ${K.de}: υ_K·t = d → t = {d} / {vK} = {t} s.`, `{if:q|Für ${L.de}: h = υ_L·t − 5·t² = {vL} · {t} − 5 · {t}² = {h} m.|Für ${K.de}: h = H − 5·t² = {H} − {=5*t*t} = {h} m.}`, "Antwort {h} m."],
  });
  // Yukarı atış + konum–zaman grafiği kurguları: grafik + bağlam simgesi; madde metinleri nesneye göre
  const yukariGrafik = (v, f, ikon, yl) => {
    const s = f.svg(360, 210);
    const pts = [];
    for (let i = 0; i <= 40; i++) { const t = (v.tf * i) / 40; pts.push([t, v.h0 + v.v0 * t - 5 * t * t]); }
    s.add(f.graph({ x: 48, y: 30, w: 220, h: 150, xmax: v.tf, ymax: v.hm * 1.12, xticks: [v.t1, v.tf], yticks: [v.h0], pts, fx: (t) => f.n(t), fy: (y) => f.n(y), xLabel: "t (s)", yLabel: f.t(yl) }), ikon(322, 96));
    return s;
  };
  // n: { g: tr tamlayan ("Dalgıcın"), ad: tr yalın ("Dalgıç"), en: "the diver", de: "der Springer", deA: "den Springer" }, z: zemin { tr: "suya", trAbl: "su yüzeyinden", en: "the water", de: "auf das Wasser" }
  const yukariParca = (n, z) => [
    { text: T(`${n.g} ilk sürati kaç m/s'dir?`, `What is the initial (upward) speed of ${n.en}, in m/s?`, `Mit welcher Anfangsgeschwindigkeit in m/s bewegt sich ${n.de} nach oben?`) },
    { text: T(`${n.g} ${z.trAbl} en büyük yüksekliği kaç m'dir?`, `What is the greatest height of ${n.en} above ${z.en}, in m?`, `Welche größte Höhe in m über ${z.deD} erreicht ${n.de}?`) },
    { text: T(`t = {tq} s anında ${n.g.toLowerCase()} sürati kaç m/s'dir?`, `What is the speed of ${n.en} at t = {tq} s, in m/s?`, `Wie groß ist die Geschwindigkeit bei t = {tq} s in m/s?`) },
    { text: T(`t = {tq} s anında ${n.g.toLowerCase()} hareket yönü nedir?`, `In which direction is ${n.en} moving at t = {tq} s?`, `In welche Richtung bewegt sich ${n.de} bei t = {tq} s?`) },
    { text: T(`${n.ad} ${z.tr} kaç m/s süratle çarpar?`, `At what speed, in m/s, does ${n.en} hit ${z.en}?`, `Mit welcher Geschwindigkeit in m/s trifft ${n.de} ${z.de}?`),
      solution: T(`Tepeden ${z.tr} serbest düşme süresi {tf} − {t1} = {=tf-t1} s → υ = g·t = 10 · {=tf-t1} = {vy} m/s (ya da υ = √(2·g·h<sub>maks</sub>) = √(20 · {hm}) = {vy} m/s)`, "Free fall from the top lasts {tf} − {t1} = {=tf-t1} s → υ = g·t = 10 · {=tf-t1} = {vy} m/s (or υ = √(2·g·h<sub>max</sub>) = √(20 · {hm}) = {vy} m/s)", "Der freie Fall vom Hochpunkt dauert {tf} − {t1} = {=tf-t1} s → υ = g·t = 10 · {=tf-t1} = {vy} m/s (oder υ = √(2·g·h<sub>max</sub>) = √(20 · {hm}) = {vy} m/s)") },
    { model: T(
      `Konum–zaman grafiğinin eğimi hızı verir. Tepe noktasında ({t1} s) teğet yataydır, eğim sıfırdır: ${n.ad.toLowerCase()} o an durur. Bu görüşe katılmam: hava direnci önemsiz olduğundan yalnızca ağırlık etki eder; ivme her an (tepede de) g = 10 m/s², düşey aşağıdır. Hız sıfır olsa da değişmeye devam eder: hemen önce yukarı, hemen sonra aşağıdır. İvme sıfır olsaydı tepede asılı kalırdı. Grafiğin parabol olması da ivmenin sabit olduğunu gösterir.`,
      `The slope of a position–time graph gives the velocity. At the highest point ({t1} s) the tangent is horizontal and the slope is zero: ${n.en} is momentarily at rest. I disagree: with negligible air resistance only the weight acts, so the acceleration is always (also at the top) g = 10 m/s², vertically down. The velocity is zero but keeps changing: just before it points up, just after it points down. With zero acceleration it would stay at the top. The parabolic graph also shows constant acceleration.`,
      `Die Steigung eines Ort-Zeit-Diagramms ist die Geschwindigkeit. Im Hochpunkt ({t1} s) ist die Tangente waagerecht, die Steigung null: ${n.de} ruht kurz. Ich stimme nicht zu: Bei vernachlässigbarem Luftwiderstand wirkt nur die Gewichtskraft, die Beschleunigung ist immer (auch oben) g = 10 m/s² nach unten. Die Geschwindigkeit ist null, ändert sich aber weiter: kurz davor nach oben, kurz danach nach unten. Wäre die Beschleunigung null, bliebe der Körper oben. Auch die Parabelform zeigt konstante Beschleunigung.`) },
  ];
  const TRIG = T(
    "(sin 30° = cos 60° = 0,5; sin 37° = cos 53° = 0,6; sin 45° = cos 45° = √2/2; sin 53° = cos 37° = 0,8; sin 60° = cos 30° = √3/2; g = 10 m/s²)",
    "(sin 30° = cos 60° = 0.5; sin 37° = cos 53° = 0.6; sin 45° = cos 45° = √2/2; sin 53° = cos 37° = 0.8; sin 60° = cos 30° = √3/2; g = 10 m/s²)",
    "(sin 30° = cos 60° = 0,5; sin 37° = cos 53° = 0,6; sin 45° = cos 45° = √2/2; sin 53° = cos 37° = 0,8; sin 60° = cos 30° = √3/2; g = 10 m/s²)",
  );

  // ---------- 1) Merdivene yatay atış: ilk düşülen basamak (şekilli, zor) ----------
  // Basamak köşeleri eğimi h/w olan doğru üzerinde. Parabol bu doğruyu x* = 2·v0²·h/(g·w) noktasında keser;
  // r = x*/w = 2·v0²·h/(g·w²) → ilk düşülen basamak n = ⌈r⌉ (r tam sayı değil).  h, w cm cinsinden: r = 20·v0²·h / w².
  add({
    id: "fiz11-atis-merdiven-basamak", level: 3,
    vars: {
      h: { values: [14, 15, 16, 17, 18, 19, 20] },
      w: { values: [24, 25, 26, 27, 28, 29, 30, 32, 35] },
      v0: { min: 1.5, max: 5, step: 0.25 },
      r: "20 * v0 * v0 * h / (w * w)",
      n: "ceil(r)",
      d1: "n - 1",                        // köşe doğrusunu kestiği basamağı aşağı yuvarlamak
      d2: "ceil(sqrt(r))",                // ilk basamağın düşme süresiyle doğrusal oran kurmak
      d3: "ceil(r / 2)",                  // t = 2·v0·tanα/g'deki 2'yi unutmak
      d4: "ceil(r * w * w / (h * h))",    // tanα = w/h almak (h ile w'yi karıştırmak)
    },
    where: ["r - floor(r) >= 0.1", "r - floor(r) <= 0.9", "n >= 3", "n <= 12", "d4 <= 40", "d4 != n", "d4 != n + 1"],
    answer: "n", decimals: 0, unit: "",
    distractors: ["d1", "d2", "d3", "d4", "n + 1", "n - 2", "n + 2"],
    text: T(
      "Uzun bir merdivenin her basamağının yüksekliği {h} cm, genişliği {w} cm'dir. Merdivenin en üst sahanlığının kenarından küçük bir bilye, şekildeki gibi {v0} m/s süratle yatay doğrultuda fırlıyor. Basamaklar sahanlıktan aşağı doğru 1, 2, 3, … diye numaralandığına göre bilye ilk olarak kaçıncı basamağın üzerine düşer? (Hava direnci ve bilyenin boyutu önemsiz, g = 10 m/s²)",
      "Every step of a long staircase is {h} cm high and {w} cm deep. A small marble leaves the edge of the top landing horizontally at {v0} m/s, as shown. The steps are numbered 1, 2, 3, … downwards from the landing. On which step does the marble land first? (Ignore air resistance and the size of the marble, g = 10 m/s²)",
      "Jede Stufe einer langen Treppe ist {h} cm hoch und {w} cm tief. Eine kleine Murmel verlässt die Kante des obersten Treppenabsatzes wie abgebildet waagerecht mit {v0} m/s. Die Stufen sind vom Absatz aus nach unten mit 1, 2, 3, … nummeriert. Auf welcher Stufe landet die Murmel zuerst? (Luftwiderstand und Größe der Murmel vernachlässigbar, g = 10 m/s²)",
    ),
    figure: (v, f) => {
      const sw = 36, sh = (sw * v.h) / v.w, x0 = 96, y0 = 46, N = 6;
      const s = f.svg(36 + x0 + N * sw + 10, Math.round(y0 + N * sh + 34));
      const p = [[14, y0], [x0, y0]];
      for (let i = 1; i <= N; i++) p.push([x0 + (i - 1) * sw, y0 + i * sh], [x0 + i * sw, y0 + i * sh]);
      let nums = "";
      for (let i = 1; i <= N; i++) nums += f.text(x0 + (i - 0.5) * sw, y0 + i * sh - 9, String(i), { cls: "mut" });
      s.add(
        f.polyline(p, "track"),
        f.circle(x0 - 7, y0 - 7, 6),
        f.arrow(x0 - 1, y0 - 7, x0 + 34, y0 - 7, "acc", 8),
        f.text(x0 + 38, y0 - 19, "v_0 = " + f.$("v0") + " m/s", { a: "start" }),
        nums,
        // ölçüler merdivenin altındaki boş bölgede: 3. basamağın yüksekliği ve genişliği
        f.dimV(x0 + 2 * sw - 9, y0 + 2 * sh, y0 + 3 * sh, f.$("h") + " cm", true),
        f.line(x0 + 2 * sw, y0 + 3 * sh + 10, x0 + 3 * sw, y0 + 3 * sh + 10, "thin"),
        f.line(x0 + 2 * sw, y0 + 3 * sh + 5, x0 + 2 * sw, y0 + 3 * sh + 15, "thin"),
        f.line(x0 + 3 * sw, y0 + 3 * sh + 5, x0 + 3 * sw, y0 + 3 * sh + 15, "thin"),
        f.text(x0 + 2 * sw - 5, y0 + 3 * sh + 10, f.$("w") + " cm", { cls: "mut", a: "end" }),
        f.text(x0 + N * sw + 4, y0 + N * sh + 14, "…", { cls: "mut" }),
      );
      return s;
    },
    // Kurgular: basamaklı yüzeylere yatay atış (köşe doğrusu ile parabolün kesişimi); bağlam, nesne ve şekil değişir.
    scenarios: [
      {}, // 1: merdiven sahanlığından bilye (ana şablon)
      { // 2: stadyum tribünü, en üst sıradan yuvarlanan top
        text: T(
          "Bir stadyum tribününün her sırasının yüksekliği {h} cm, derinliği {w} cm'dir. En üst sıranın kenarından küçük bir top, şekildeki gibi {v0} m/s süratle yatay doğrultuda yuvarlanıp boşluğa çıkıyor. Sıralar en üstten aşağı doğru 1, 2, 3, … diye numaralandığına göre top ilk olarak kaçıncı sıraya düşer? (Hava direnci ve topun boyutu önemsiz, g = 10 m/s²)",
          "Each row of a stadium stand is {h} cm high and {w} cm deep. A small ball rolls off the edge of the top row horizontally at {v0} m/s, as shown. The rows are numbered 1, 2, 3, … downwards from the top. Onto which row does the ball fall first? (Ignore air resistance and the size of the ball, g = 10 m/s²)",
          "Jede Reihe einer Stadiontribüne ist {h} cm hoch und {w} cm tief. Ein kleiner Ball rollt wie abgebildet mit {v0} m/s waagerecht über die Kante der obersten Reihe. Die Reihen sind von oben nach unten mit 1, 2, 3, … nummeriert. Auf welche Reihe fällt der Ball zuerst? (Luftwiderstand und Ballgröße vernachlässigbar, g = 10 m/s²)",
        ),
        figure: (v, f) => basamakSekli(v, f, { koltuk: true, r: 7 }),
        steps: basamakAdim({ tr: "top", en: "the ball", de: "der Ball" }),
      },
      { // 3: süs şelalesi basamakları, suyla sürüklenen pinpon topu
        text: T(
          "Bir parktaki süs şelalesi, her birinin yüksekliği {h} cm ve genişliği {w} cm olan basamaklardan oluşuyor. Suyla sürüklenen bir pinpon topu en üst havuzun kenarından {v0} m/s süratle yatay olarak ayrılıyor. Basamaklar yukarıdan aşağı 1, 2, 3, … diye numaralandığına göre pinpon topu ilk olarak kaçıncı basamağa düşer? (Hava direnci ve topun boyutu önemsiz, g = 10 m/s²)",
          "An ornamental cascade in a park consists of steps each {h} cm high and {w} cm wide. A table-tennis ball carried by the water leaves the edge of the top pool horizontally at {v0} m/s. The steps are numbered 1, 2, 3, … from the top. On which step does the ball land first? (Ignore air resistance and the size of the ball, g = 10 m/s²)",
          "Eine Zierkaskade im Park besteht aus Stufen von je {h} cm Höhe und {w} cm Breite. Ein vom Wasser mitgerissener Tischtennisball verlässt die Kante des obersten Beckens waagerecht mit {v0} m/s. Die Stufen sind von oben mit 1, 2, 3, … nummeriert. Auf welcher Stufe landet der Ball zuerst? (Luftwiderstand und Ballgröße vernachlässigbar, g = 10 m/s²)",
        ),
        figure: (v, f) => basamakSekli(v, f, { su: true, r: 5, ek: (x0, y0) => f.rect(14, y0 - 5, x0 - 16, 5, "liq") }),
        steps: basamakAdim({ tr: "pinpon topu", en: "the ball", de: "der Ball" }),
      },
      { // 4: basamaklı vitrin standı, raftan çıkan oyuncak araba
        text: T(
          "Bir oyuncakçıdaki basamaklı vitrin standının her basamağının yüksekliği {h} cm, derinliği {w} cm'dir. En üst rafta itilen küçük bir oyuncak araba, rafın kenarından {v0} m/s süratle yatay olarak fırlıyor. Basamaklar yukarıdan aşağı 1, 2, 3, … diye numaralandığına göre araba ilk olarak kaçıncı basamağa düşer? (Hava direnci ve arabanın boyutu önemsiz, g = 10 m/s²)",
          "In a toy shop, each step of a stepped display stand is {h} cm high and {w} cm deep. A small toy car pushed along the top shelf leaves its edge horizontally at {v0} m/s. The steps are numbered 1, 2, 3, … from the top. On which step does the car land first? (Ignore air resistance and the size of the car, g = 10 m/s²)",
          "In einem Spielwarenladen ist jede Stufe eines Stufenregals {h} cm hoch und {w} cm tief. Ein auf dem obersten Brett angeschobenes Spielzeugauto verlässt die Kante waagerecht mit {v0} m/s. Die Stufen sind von oben mit 1, 2, 3, … nummeriert. Auf welcher Stufe landet das Auto zuerst? (Luftwiderstand und Autogröße vernachlässigbar, g = 10 m/s²)",
        ),
        figure: (v, f) => basamakSekli(v, f, { kup: true }),
        steps: basamakAdim({ tr: "araba", en: "the car", de: "das Auto" }),
      },
      { // 5: antik tiyatronun taş basamakları, tenis topu
        text: T(
          "Antik bir tiyatronun taş oturma basamaklarının her birinin yüksekliği {h} cm, derinliği {w} cm'dir. Bir ziyaretçinin en üst basamaktan elinden kaçırdığı tenis topu, basamağın kenarından {v0} m/s süratle yatay olarak çıkıyor. Basamaklar yukarıdan aşağı 1, 2, 3, … diye numaralandığına göre top ilk olarak kaçıncı basamağa düşer? (Hava direnci ve topun boyutu önemsiz, g = 10 m/s²)",
          "Each stone seating step of an ancient theatre is {h} cm high and {w} cm deep. A tennis ball dropped by a visitor on the top step leaves its edge horizontally at {v0} m/s. The steps are numbered 1, 2, 3, … from the top. On which step does the ball land first? (Ignore air resistance and the size of the ball, g = 10 m/s²)",
          "Jede steinerne Sitzstufe eines antiken Theaters ist {h} cm hoch und {w} cm tief. Ein Tennisball, der einem Besucher auf der obersten Stufe entgleitet, verlässt die Kante waagerecht mit {v0} m/s. Die Stufen sind von oben mit 1, 2, 3, … nummeriert. Auf welcher Stufe landet der Ball zuerst? (Luftwiderstand und Ballgröße vernachlässigbar, g = 10 m/s²)",
        ),
        figure: (v, f) => basamakSekli(v, f, { r: 6, ek: (x0, y0) => f.insan(40, y0, "") }),
        steps: basamakAdim({ tr: "top", en: "the ball", de: "der Ball" }),
      },
    ],

  });

  // ---------- 2) Havada çarpışma: yatay atılan K, düşey yukarı atılan L (şekilli, zor) ----------
  // Aynı anda atılırlar. Yatay: vK·t = d → t = d / vK. Düşey: H − ½gt² = vL·t − ½gt² → H = vL·t.
  // Çarpışma yüksekliği h = H − 5t² = vL·t − 5t².  q = 0: H verilir; q = 1: vL verilir (H verilmez).
  add({
    id: "fiz11-atis-havada-carpisma", level: 3,
    vars: {
      q: { values: [0, 1] },
      t: { values: [1, 2, 3, 4] },
      vK: { values: [4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20] },
      H: { min: 20, max: 120 },
      d: "vK * t",
      vL: "H / t",
      h: "H - 5 * t * t",
      d1: "if(q, vL * t, H - 10 * t * t)",          // q=1: L'nin ivmesini unutmak; q=0: ½'yi unutmak
      d2: "5 * t * t",                              // düşülen yolu yükseklik sanmak
      d3: "if(q, vL * vL / 20, H / 2)",             // "tepede çarpışır" / "ortada buluşur"
      d4: "if(q, vL * t + 5 * t * t, H - 5 * t)",   // işaret hatası / t'nin karesini almamak
      d5: "if(q, vL * t - 10 * t * t, H - d)",      // ½'yi unutmak / yatay yolu düşey düşüş sanmak
    },
    where: [
      "H - 10 * t * t > 0", "H - d > 0", "d <= 60", "q == 0 || vL == round(vL)", "vL <= 40", "h >= 5",
      ...distinct(["h", "d1", "d2", "d3", "d4", "d5"], 0),
    ],
    answer: "h", unit: "m",
    distractors: ["d1", "d2", "d3", "d4", "d5"],
    text: T(
      "{if:q|Bir kulenin|Yerden {H} m yükseklikteki bir kulenin} tepesinden K topu {vK} m/s süratle yatay olarak atılıyor. Aynı anda, kulenin dibinden {d} m uzaktaki yer noktasına yerleştirilmiş bir atış makinesi, L topunu {if:q|{vL} m/s süratle |}düşey yukarı doğru fırlatıyor. Toplar şekildeki gibi aynı düşey düzlemde hareket ediyor ve havada çarpışıyor. Buna göre çarpışma yerden kaç m yükseklikte olur? (Hava direnci önemsiz, g = 10 m/s²)",
      "Ball K is thrown horizontally at {vK} m/s from the top of a tower{if:q|| {H} m high}. At the same moment a launcher on the ground {d} m from the foot of the tower fires ball L vertically upwards{if:q| at {vL} m/s|}. The balls move in the same vertical plane, as shown, and collide in mid-air. At what height above the ground, in m, do they collide? (Ignore air resistance, g = 10 m/s²)",
      "Von der Spitze eines {if:q||{H} m hohen }Turms wird die Kugel K mit {vK} m/s waagerecht geworfen. Im selben Augenblick schießt eine Wurfmaschine, die {d} m vom Fuß des Turms entfernt am Boden steht, die Kugel L {if:q|mit {vL} m/s |}senkrecht nach oben. Die Kugeln bewegen sich wie abgebildet in derselben senkrechten Ebene und stoßen in der Luft zusammen. In welcher Höhe in m über dem Boden stoßen sie zusammen? (Luftwiderstand vernachlässigbar, g = 10 m/s²)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 224);
      const gy = 186, tx = 64, tw = 26, top = 38, lx = 244;
      s.add(
        f.ground(10, 330, gy),
        f.rect(tx, top, tw, gy - top),
        f.circle(tx + tw + 8, top - 8, 7),
        f.arrow(tx + tw + 16, top - 8, tx + tw + 62, top - 8, "acc", 8),
        f.text(tx + tw + 66, top - 20, "v_K = " + f.$("vK") + " m/s", { a: "start" }),
        f.text(tx + tw + 8, top - 24, "K", { cls: "b" }),
        f.circle(lx, gy - 8, 7),
        f.arrow(lx, gy - 16, lx, gy - 62, "acc", 8),
        f.text(lx + 12, gy - 54, v.q ? "v_L = " + f.$("vL") + " m/s" : "v_L", { a: "start" }),
        f.text(lx - 16, gy - 10, "L", { cls: "b" }),
        f.dimH(tx + tw, lx, gy + 14, f.$("d") + " m", true),
        f.dimV(tx - 12, top, gy, v.q ? "?" : f.$("H") + " m", true),
      );
      return s;
    },
    // Kurgular: yatay atılan ile düşey yukarı atılanın havada çarpışması; bağlam, nesneler ve şekil değişir (fizik aynı: h = H − 5t²).
    scenarios: [
      {}, // 1: kule ve atış makinesi (ana şablon)
      { // 2: balkondan su balonu, bahçeden yukarı atılan top
        text: T(
          "{if:q|Bir evin|Yerden {H} m yükseklikteki bir evin} balkonundan bir çocuk, K su balonunu {vK} m/s süratle yatay olarak atıyor. Aynı anda, evin dibinden {d} m uzakta bahçede duran arkadaşı L topunu {if:q|{vL} m/s süratle |}düşey yukarı doğru atıyor. Balon ile top aynı düşey düzlemde hareket ediyor ve havada çarpışıyor. Buna göre çarpışma yerden kaç m yükseklikte olur? (Cisimlerin boyutu ve hava direnci önemsiz, g = 10 m/s²)",
          "From the balcony of a house{if:q|| {H} m above the ground} a child throws water balloon K horizontally at {vK} m/s. At the same moment a friend standing in the garden {d} m from the foot of the house throws ball L vertically upwards{if:q| at {vL} m/s|}. They move in the same vertical plane and collide in mid-air. At what height above the ground, in m, do they collide? (Ignore sizes and air resistance, g = 10 m/s²)",
          "Von einem Balkon {if:q||in {H} m Höhe }wirft ein Kind den Wasserballon K waagerecht mit {vK} m/s. Gleichzeitig wirft ein Freund, der {d} m vom Haus entfernt im Garten steht, den Ball L senkrecht nach oben{if:q| mit {vL} m/s|}. Beide bewegen sich in derselben senkrechten Ebene und stoßen in der Luft zusammen. In welcher Höhe in m über dem Boden? (Größen und Luftwiderstand vernachlässigbar, g = 10 m/s²)",
        ),
        figure: (v, f) => carpismaSekli(v, f, { sol: (tx, tw, top, gy) => f.rect(tx - 20, top, tw + 20, gy - top, "thin") + f.line(tx + tw, top + 6, tx + tw + 14, top + 6, "ln thick"), sag: (lx, gy) => f.insan(lx + 24, gy, "") }),
        steps: carpismaAdim({ tr: "balon", en: "the balloon", de: "der Ballon" }, { tr: "top", en: "the ball", de: "den Ball" }),
      },
      { // 3: deniz kıyısındaki kayalıktan atılan taş, kayıktan yukarı atılan taş
        text: T(
          "{if:q|Denize bakan bir kayalığın|Deniz yüzeyinden {H} m yükseklikteki bir kayalığın} tepesinden K taşı {vK} m/s süratle yatay olarak atılıyor. Aynı anda, kayalığın dibinden {d} m uzakta duran bir kayıktaki balıkçı L taşını {if:q|{vL} m/s süratle |}düşey yukarı doğru atıyor (kayığın yüksekliği önemsiz). Taşlar aynı düşey düzlemde hareket ediyor ve havada çarpışıyor. Buna göre çarpışma deniz yüzeyinden kaç m yükseklikte olur? (Hava direnci önemsiz, g = 10 m/s²)",
          "Stone K is thrown horizontally at {vK} m/s from the top of a sea cliff{if:q|| {H} m above the water}. At the same moment a fisherman in a boat {d} m from the foot of the cliff throws stone L vertically upwards{if:q| at {vL} m/s|} (ignore the boat's height). The stones move in the same vertical plane and collide in mid-air. At what height above the sea, in m, do they collide? (Ignore air resistance, g = 10 m/s²)",
          "Von der Spitze einer {if:q||{H} m hohen }Klippe am Meer wird der Stein K waagerecht mit {vK} m/s geworfen. Gleichzeitig wirft ein Fischer in einem Boot {d} m vom Klippenfuß den Stein L senkrecht nach oben{if:q| mit {vL} m/s|} (Bootshöhe vernachlässigbar). Beide bewegen sich in derselben senkrechten Ebene und stoßen in der Luft zusammen. In welcher Höhe in m über dem Meer? (Luftwiderstand vernachlässigbar, g = 10 m/s²)",
        ),
        figure: (v, f) => carpismaSekli(v, f, { zemin: "su", sol: (tx, tw, top, gy) => f.path(`M 14 ${top} L ${tx + tw} ${top} L ${tx + tw + 6} ${gy}`, "ln"), sag: (lx, gy) => f.tekne(lx + 10, gy - 2, "") }),
        steps: carpismaAdim({ tr: "K taşı", en: "stone K", de: "Stein K" }, { tr: "L taşı", en: "stone L", de: "Stein L" }),
      },
      { // 4: robot yarışması; direk üstündeki robot kolu halka atıyor, yerdeki robot top fırlatıyor
        text: T(
          "Bir robot yarışmasında {if:q|uzun bir direğin|yerden {H} m yükseklikteki bir direğin} tepesindeki robot kolu, K halkasını {vK} m/s süratle yatay olarak fırlatıyor. Aynı anda, direğin dibinden {d} m uzaktaki yer robotu L topunu {if:q|{vL} m/s süratle |}düşey yukarı fırlatıyor. Halka ile top aynı düşey düzlemde hareket ediyor ve havada çarpışıyor. Buna göre çarpışma yerden kaç m yükseklikte olur? (Cisimlerin boyutu ve hava direnci önemsiz, g = 10 m/s²)",
          "In a robot contest a robot arm on top of a tall pole{if:q|| {H} m high} launches ring K horizontally at {vK} m/s. At the same moment a ground robot {d} m from the foot of the pole launches ball L vertically upwards{if:q| at {vL} m/s|}. They move in the same vertical plane and collide in mid-air. At what height above the ground, in m, do they collide? (Ignore sizes and air resistance, g = 10 m/s²)",
          "Bei einem Roboterwettbewerb schleudert ein Roboterarm auf einem {if:q||{H} m hohen }Mast den Ring K waagerecht mit {vK} m/s. Gleichzeitig schießt ein Bodenroboter {d} m vom Mastfuß den Ball L senkrecht nach oben{if:q| mit {vL} m/s|}. Beide bewegen sich in derselben senkrechten Ebene und stoßen in der Luft zusammen. In welcher Höhe in m über dem Boden? (Größen und Luftwiderstand vernachlässigbar, g = 10 m/s²)",
        ),
        figure: (v, f) => carpismaSekli(v, f, { sol: (tx, tw, top, gy) => f.rect(tx + 8, top, 10, gy - top, "thin") + f.line(tx + 18, top + 2, tx + tw + 2, top - 4, "ln thick"), sag: (lx, gy) => f.rect(lx - 14, gy - 14, 28, 12, "obj", 3) + f.circle(lx - 8, gy - 2, 3) + f.circle(lx + 8, gy - 2, 3) }),
        steps: carpismaAdim({ tr: "halka", en: "the ring", de: "der Ring" }, { tr: "top", en: "the ball", de: "den Ball" }),
      },
      { // 5: oyun parkı kaydırak kulesi; çocuk yatay atar, babası yukarı atar
        text: T(
          "Bir oyun parkında {if:q|kaydırak kulesinin|yerden {H} m yükseklikteki kaydırak kulesinin} tepesindeki bir çocuk, K plastik topunu {vK} m/s süratle yatay olarak atıyor. Aynı anda, kulenin dibinden {d} m uzakta duran babası L topunu {if:q|{vL} m/s süratle |}düşey yukarı doğru atıyor. Toplar aynı düşey düzlemde hareket ediyor ve havada çarpışıyor. Buna göre çarpışma yerden kaç m yükseklikte olur? (Topların boyutu ve hava direnci önemsiz, g = 10 m/s²)",
          "In a playground a child at the top of a slide tower{if:q|| {H} m high} throws plastic ball K horizontally at {vK} m/s. At the same moment the child's father, standing {d} m from the foot of the tower, throws ball L vertically upwards{if:q| at {vL} m/s|}. The balls move in the same vertical plane and collide in mid-air. At what height above the ground, in m, do they collide? (Ignore sizes and air resistance, g = 10 m/s²)",
          "Auf einem Spielplatz wirft ein Kind oben auf einem {if:q||{H} m hohen }Rutschenturm den Plastikball K waagerecht mit {vK} m/s. Gleichzeitig wirft sein Vater, der {d} m vom Turmfuß entfernt steht, den Ball L senkrecht nach oben{if:q| mit {vL} m/s|}. Beide bewegen sich in derselben senkrechten Ebene und stoßen in der Luft zusammen. In welcher Höhe in m über dem Boden? (Größen und Luftwiderstand vernachlässigbar, g = 10 m/s²)",
        ),
        figure: (v, f) => carpismaSekli(v, f, { sol: (tx, tw, top, gy) => f.line(tx, top, tx, gy) + f.line(tx + tw, top, tx + tw, gy) + f.line(tx, top, tx + tw, top, "ln thick") + f.path(`M ${tx} ${top + 10} Q ${tx - 30} ${gy - 60} ${tx - 50} ${gy}`, "ln"), sag: (lx, gy) => f.insan(lx + 24, gy, "") }),
        steps: carpismaAdim({ tr: "K topu", en: "ball K", de: "Ball K" }, { tr: "L topu", en: "ball L", de: "Ball L" }),
      },
    ],

  });

  // ---------- 3) Hareketli kamyonetten düşey atış: bağıl hız yargıları ----------
  // Kamyonete göre düşey u; yere göre ilk hız (V, u) → |v| = √(V² + u²); tepe noktasında yere göre hız V (yatay).
  // Top havada T = 2u/g kalır, yatayda hep V ile gider. Kamyonet sabit hızlıysa top öğrencinin eline düşer;
  // hızlanıyorsa (q=1) geride, yavaşlıyorsa (q=2) önde kalır.
  add({
    id: "fiz11-atis-kamyonet-bagil-yargi", level: 2,
    vars: {
      p: { min: 1, max: 15 },
      V: "pick(p, 8, 6, 12, 5, 12, 9, 15, 8, 16, 12, 20, 15, 24, 24, 21)",
      u: "pick(p, 6, 8, 5, 12, 9, 12, 8, 15, 12, 16, 15, 20, 7, 10, 20)",
      vg: "pick(p, 10, 10, 13, 13, 15, 15, 17, 17, 20, 20, 25, 25, 25, 26, 29)",
      q: { values: [0, 0, 1, 2] },
      a: { values: [1, 1.5, 2, 2.5, 3] },
      s1: { values: [0, 1] }, s3: { values: [0, 1] },
      Tu: "2 * u / 10",
    },
    // yavaşlayan kamyonet top havadayken durmasın
    where: ["q != 2 || V - a * Tu >= 2"],
    statements: [
      { text: T("Yerdeki gözlemciye göre top, yörüngesinin tepe noktasından {if:s1|{V}|0} m/s süratle geçer.", "For the observer on the ground, the ball passes the highest point of its path at {if:s1|{V}|0} m/s.", "Für den Beobachter am Boden durchläuft der Ball den höchsten Punkt seiner Bahn mit {if:s1|{V}|0} m/s."),
        truth: "s1" },
      { text: T("Top, yeniden öğrencinin eline düşer.", "The ball falls back into the student's hand.", "Der Ball fällt wieder in die Hand des Schülers."),
        truth: "q == 0" },
      { text: T("Yerdeki gözlemciye göre topun atıldığı andaki sürati {if:s3|{vg}|{u}} m/s'dir.", "For the observer on the ground, the speed of the ball just after it is thrown is {if:s3|{vg}|{u}} m/s.", "Für den Beobachter am Boden hat der Ball direkt nach dem Abwurf die Geschwindigkeit {if:s3|{vg}|{u}} m/s."),
        truth: "s3" },
    ],
    // yanılgılı öğrenci: tepede sürat 0 sanır, top her durumda ele düşer sanır, yere göre sürati kamyonete göre sürat (u) sanır
    lures: [["1 - s1", "1", "1 - s3"]],
    text: T(
      "Düz ve yatay bir yolda giden bir kamyonetin açık kasasında duran bir öğrenci, elindeki topu kamyonete göre düşey yukarı doğru {u} m/s süratle atıyor. Top atıldığı anda kamyonetin yere göre sürati {V} m/s'dir ve top havadayken kamyonet {if:q == 0|sabit hızla gitmeye devam ediyor|{if:q == 1|{a} m/s² büyüklüğünde ivmeyle hızlanıyor|fren yaparak {a} m/s² büyüklüğünde ivmeyle yavaşlıyor}}. Hava direnci önemsiz olduğuna göre (g = 10 m/s²),",
      "A student standing on the open back of a pick-up truck on a straight, level road throws a ball vertically upwards at {u} m/s relative to the truck. When the ball is thrown, the truck moves at {V} m/s relative to the ground, and while the ball is in the air the truck {if:q == 0|keeps moving at constant velocity|{if:q == 1|speeds up with an acceleration of {a} m/s²|brakes and slows down with a deceleration of {a} m/s²}}. Ignoring air resistance (g = 10 m/s²),",
      "Ein Schüler steht auf der offenen Ladefläche eines Pick-ups auf einer geraden, ebenen Straße und wirft einen Ball relativ zum Fahrzeug mit {u} m/s senkrecht nach oben. Beim Abwurf fährt der Pick-up mit {V} m/s relativ zum Boden; während der Ball in der Luft ist, {if:q == 0|fährt der Pick-up mit konstanter Geschwindigkeit weiter|{if:q == 1|beschleunigt der Pick-up mit {a} m/s²|bremst der Pick-up mit einer Verzögerung von {a} m/s²}}. Ohne Luftwiderstand (g = 10 m/s²) gilt:",
    ),
    // Kurgular: hareketli araçtan araca göre düşey atış (yere göre eğik atış); araç, atan kişi ve nesne değişir.
    scenarios: [
      {}, // 1: kamyonet kasasında öğrenci (ana şablon)
      { // 2: yük treninin açık vagonunda işçi, anahtar takımı çantası
        statements: [
          { text: T("Raylar yanındaki gözlemciye göre çanta, yörüngesinin tepe noktasından {if:s1|{V}|0} m/s süratle geçer.", "For an observer beside the track, the bag passes the highest point of its path at {if:s1|{V}|0} m/s.", "Für einen Beobachter neben dem Gleis durchläuft die Tasche den höchsten Punkt ihrer Bahn mit {if:s1|{V}|0} m/s.") },
          { text: T("Çanta yeniden işçinin eline düşer.", "The bag falls back into the worker's hand.", "Die Tasche fällt wieder in die Hand des Arbeiters.") },
          { text: T("Raylar yanındaki gözlemciye göre çantanın atıldığı andaki sürati {if:s3|{vg}|{u}} m/s'dir.", "For the observer beside the track, the speed of the bag just after it is thrown is {if:s3|{vg}|{u}} m/s.", "Für den Beobachter neben dem Gleis hat die Tasche direkt nach dem Abwurf die Geschwindigkeit {if:s3|{vg}|{u}} m/s.") },
        ],
        text: T(
          "Düz bir hatta giden bir yük treninin açık vagonunda duran bir işçi, küçük bir alet çantasını trene göre düşey yukarı doğru {u} m/s süratle atıyor. Çanta atıldığı anda trenin yere göre sürati {V} m/s'dir ve çanta havadayken tren {if:q == 0|sabit hızla gitmeye devam ediyor|{if:q == 1|{a} m/s² büyüklüğünde ivmeyle hızlanıyor|fren yaparak {a} m/s² büyüklüğünde ivmeyle yavaşlıyor}}. Hava direnci önemsiz olduğuna göre (g = 10 m/s²),",
          "A worker standing in an open wagon of a freight train on a straight track throws a small tool bag vertically upwards at {u} m/s relative to the train. When it is thrown, the train moves at {V} m/s relative to the ground, and while the bag is in the air the train {if:q == 0|keeps moving at constant velocity|{if:q == 1|speeds up with an acceleration of {a} m/s²|brakes with a deceleration of {a} m/s²}}. Ignoring air resistance (g = 10 m/s²),",
          "Ein Arbeiter steht in einem offenen Wagen eines Güterzugs auf gerader Strecke und wirft eine kleine Werkzeugtasche relativ zum Zug mit {u} m/s senkrecht nach oben. Beim Abwurf fährt der Zug mit {V} m/s relativ zum Boden; während die Tasche in der Luft ist, {if:q == 0|fährt der Zug mit konstanter Geschwindigkeit weiter|{if:q == 1|beschleunigt der Zug mit {a} m/s²|bremst der Zug mit {a} m/s²}}. Ohne Luftwiderstand (g = 10 m/s²) gilt:",
        ),
        figure: (v, f) => {
          const s = f.svg(320, 120);
          s.add(f.line(10, 104, 310, 104, "ln thick"), f.rect(60, 70, 160, 30, "thin", 2), f.circle(90, 104, 6), f.circle(190, 104, 6), f.insan(140, 70, ""), f.rect(146, 18, 10, 8, "obj", 1), f.arrow(151, 16, 151, 0, "acc", 6), f.arrow(230, 86, 270, 86, "acc"), f.text(250, 76, f.$("V") + " m/s", { cls: "mut", size: 10 }));
          return s;
        },
      },
      { // 3: düzgün açık denizde ilerleyen bir teknenin güvertesinde çocuk, top
        statements: [
          { text: T("Kıyıdaki gözlemciye göre top, yörüngesinin tepe noktasından {if:s1|{V}|0} m/s süratle geçer.", "For an observer on the shore, the ball passes the highest point of its path at {if:s1|{V}|0} m/s.", "Für einen Beobachter am Ufer durchläuft der Ball den höchsten Punkt seiner Bahn mit {if:s1|{V}|0} m/s.") },
          { text: T("Top yeniden çocuğun eline düşer.", "The ball falls back into the child's hand.", "Der Ball fällt wieder in die Hand des Kindes.") },
          { text: T("Kıyıdaki gözlemciye göre topun atıldığı andaki sürati {if:s3|{vg}|{u}} m/s'dir.", "For the observer on the shore, the speed of the ball just after it is thrown is {if:s3|{vg}|{u}} m/s.", "Für den Beobachter am Ufer hat der Ball direkt nach dem Abwurf die Geschwindigkeit {if:s3|{vg}|{u}} m/s.") },
        ],
        text: T(
          "Durgun bir gölde düz bir doğrultuda ilerleyen bir motorlu teknenin güvertesindeki bir çocuk, topunu tekneye göre düşey yukarı doğru {u} m/s süratle atıyor. Top atıldığı anda teknenin kıyıya göre sürati {V} m/s'dir ve top havadayken tekne {if:q == 0|sabit hızla gitmeye devam ediyor|{if:q == 1|{a} m/s² büyüklüğünde ivmeyle hızlanıyor|motoru kısılarak {a} m/s² büyüklüğünde ivmeyle yavaşlıyor}}. Hava direnci önemsiz olduğuna göre (g = 10 m/s²),",
          "A child on the deck of a motorboat moving in a straight line on a calm lake throws a ball vertically upwards at {u} m/s relative to the boat. When it is thrown, the boat moves at {V} m/s relative to the shore, and while the ball is in the air the boat {if:q == 0|keeps moving at constant velocity|{if:q == 1|speeds up with an acceleration of {a} m/s²|throttles back and slows down at {a} m/s²}}. Ignoring air resistance (g = 10 m/s²),",
          "Ein Kind auf dem Deck eines Motorboots, das auf einem ruhigen See geradeaus fährt, wirft seinen Ball relativ zum Boot mit {u} m/s senkrecht nach oben. Beim Abwurf fährt das Boot mit {V} m/s relativ zum Ufer; während der Ball in der Luft ist, {if:q == 0|fährt das Boot mit konstanter Geschwindigkeit weiter|{if:q == 1|beschleunigt das Boot mit {a} m/s²|wird das Boot mit {a} m/s² langsamer}}. Ohne Luftwiderstand (g = 10 m/s²) gilt:",
        ),
        figure: (v, f) => {
          const s = f.svg(320, 120);
          s.add(f.su(10, 310, 104), f.tekne(150, 100, "", 120), f.insan(140, 88, ""), f.circle(156, 34, 5), f.arrow(156, 26, 156, 6, "acc", 6), f.arrow(230, 70, 270, 70, "acc"), f.text(250, 60, f.$("V") + " m/s", { cls: "mut", size: 10 }));
          return s;
        },
      },
      { // 4: üstü açık otomobilde yolcu, elma
        statements: [
          { text: T("Yol kenarındaki gözlemciye göre elma, yörüngesinin tepe noktasından {if:s1|{V}|0} m/s süratle geçer.", "For an observer at the roadside, the apple passes the highest point of its path at {if:s1|{V}|0} m/s.", "Für einen Beobachter am Straßenrand durchläuft der Apfel den höchsten Punkt seiner Bahn mit {if:s1|{V}|0} m/s.") },
          { text: T("Elma yeniden yolcunun eline düşer.", "The apple falls back into the passenger's hand.", "Der Apfel fällt wieder in die Hand des Beifahrers.") },
          { text: T("Yol kenarındaki gözlemciye göre elmanın atıldığı andaki sürati {if:s3|{vg}|{u}} m/s'dir.", "For the roadside observer, the speed of the apple just after it is thrown is {if:s3|{vg}|{u}} m/s.", "Für den Beobachter am Straßenrand hat der Apfel direkt nach dem Abwurf die Geschwindigkeit {if:s3|{vg}|{u}} m/s.") },
        ],
        text: T(
          "Üstü açık bir otomobilin ön koltuğundaki yolcu, elindeki elmayı otomobile göre düşey yukarı doğru {u} m/s süratle atıyor. Elma atıldığı anda otomobilin yere göre sürati {V} m/s'dir ve elma havadayken otomobil {if:q == 0|düz yolda sabit hızla gitmeye devam ediyor|{if:q == 1|{a} m/s² büyüklüğünde ivmeyle hızlanıyor|fren yaparak {a} m/s² büyüklüğünde ivmeyle yavaşlıyor}}. Hava direnci önemsiz olduğuna göre (g = 10 m/s²),",
          "The front-seat passenger of a convertible throws an apple vertically upwards at {u} m/s relative to the car. When it is thrown, the car moves at {V} m/s relative to the ground, and while the apple is in the air the car {if:q == 0|keeps going at constant velocity on the straight road|{if:q == 1|speeds up with an acceleration of {a} m/s²|brakes with a deceleration of {a} m/s²}}. Ignoring air resistance (g = 10 m/s²),",
          "Der Beifahrer eines Cabrios wirft einen Apfel relativ zum Auto mit {u} m/s senkrecht nach oben. Beim Abwurf fährt das Auto mit {V} m/s relativ zum Boden; während der Apfel in der Luft ist, {if:q == 0|fährt das Auto auf gerader Straße gleichförmig weiter|{if:q == 1|beschleunigt das Auto mit {a} m/s²|bremst das Auto mit {a} m/s²}}. Ohne Luftwiderstand (g = 10 m/s²) gilt:",
        ),
        figure: (v, f) => {
          const s = f.svg(320, 120);
          s.add(f.ground(10, 310, 104), f.car(100, 102, 110, ""), f.circle(150, 30, 5, "obj"), f.arrow(150, 22, 150, 4, "acc", 6), f.arrow(230, 80, 270, 80, "acc"), f.text(250, 70, f.$("V") + " m/s", { cls: "mut", size: 10 }));
          return s;
        },
      },
      { // 5: üstü açık tur otobüsünde rehber, şapka
        statements: [
          { text: T("Kaldırımdaki gözlemciye göre şapka, yörüngesinin tepe noktasından {if:s1|{V}|0} m/s süratle geçer.", "For an observer on the pavement, the hat passes the highest point of its path at {if:s1|{V}|0} m/s.", "Für einen Beobachter auf dem Gehweg durchläuft der Hut den höchsten Punkt seiner Bahn mit {if:s1|{V}|0} m/s.") },
          { text: T("Şapka yeniden rehberin eline düşer.", "The hat falls back into the guide's hand.", "Der Hut fällt wieder in die Hand der Reiseleiterin.") },
          { text: T("Kaldırımdaki gözlemciye göre şapkanın atıldığı andaki sürati {if:s3|{vg}|{u}} m/s'dir.", "For the observer on the pavement, the speed of the hat just after it is thrown is {if:s3|{vg}|{u}} m/s.", "Für den Beobachter auf dem Gehweg hat der Hut direkt nach dem Abwurf die Geschwindigkeit {if:s3|{vg}|{u}} m/s.") },
        ],
        text: T(
          "Üstü açık bir tur otobüsünün üst katındaki rehber, şapkasını otobüse göre düşey yukarı doğru {u} m/s süratle atıyor. Şapka atıldığı anda otobüsün yere göre sürati {V} m/s'dir ve şapka havadayken otobüs {if:q == 0|düz caddede sabit hızla gitmeye devam ediyor|{if:q == 1|{a} m/s² büyüklüğünde ivmeyle hızlanıyor|fren yaparak {a} m/s² büyüklüğünde ivmeyle yavaşlıyor}}. Hava direnci önemsiz kabul edildiğine göre (g = 10 m/s²),",
          "A guide on the open top deck of a sightseeing bus throws her hat vertically upwards at {u} m/s relative to the bus. When it is thrown, the bus moves at {V} m/s relative to the ground, and while the hat is in the air the bus {if:q == 0|keeps going at constant velocity along the straight street|{if:q == 1|speeds up with an acceleration of {a} m/s²|brakes with a deceleration of {a} m/s²}}. Treating air resistance as negligible (g = 10 m/s²),",
          "Eine Reiseleiterin auf dem offenen Oberdeck eines Stadtrundfahrtbusses wirft ihren Hut relativ zum Bus mit {u} m/s senkrecht nach oben. Beim Abwurf fährt der Bus mit {V} m/s relativ zum Boden; während der Hut in der Luft ist, {if:q == 0|fährt der Bus auf gerader Straße gleichförmig weiter|{if:q == 1|beschleunigt der Bus mit {a} m/s²|bremst der Bus mit {a} m/s²}}. Bei vernachlässigtem Luftwiderstand (g = 10 m/s²) gilt:",
        ),
        figure: (v, f) => {
          const s = f.svg(320, 130);
          s.add(f.ground(10, 310, 114), f.rect(50, 60, 180, 48, "thin", 6), f.line(50, 76, 230, 76, "thin"), f.circle(90, 112, 7), f.circle(190, 112, 7), f.insan(140, 60, ""), f.path("M 134 14 h 12 v -6 h -12 z", "obj"), f.arrow(140, 6, 140, 0, "acc", 5), f.arrow(240, 90, 280, 90, "acc"), f.text(260, 80, f.$("V") + " m/s", { cls: "mut", size: 10 }));
          return s;
        },
      },
    ],

  });

  // ---------- 4) Fıskiyeler: menzil–açı ilişkisi sıralaması ----------
  // Aynı yükseklikten atış: R = v²·sin2θ / g ; sin2θ = 2·sinθ·cosθ → 30°/60°: √3/2, 37°/53°: 0,96, 45°: 1.
  // Tamamlayıcı açılarda (aynı süratle) menziller eşittir.
  const S2 = (a) => `if(${a} == 45, 1, if(${a} == 37 or ${a} == 53, 0.96, sqrt(3) / 2))`;
  const sg = (x, y) => `if(round(1000 * (${x})) > round(1000 * (${y})), 1, if(round(1000 * (${x})) < round(1000 * (${y})), -1, 0))`;
  add({
    id: "fiz11-atis-fiskiye-menzil-siralama", level: 2,
    vars: {
      aK: { values: [30, 37, 45, 53, 60] }, aL0: { values: [30, 37, 45, 53, 60] }, aM: { values: [30, 37, 45, 53, 60] },
      vK: { values: [6, 8, 10, 12] }, vL0: { values: [6, 8, 10, 12] }, vM: { values: [6, 8, 10, 12] },
      eq: { values: [0, 0, 1] },        // eq = 1: eşit menzilli (tamamlayıcı açı) durumlara izin ver
      tm: { values: [0, 0, 0, 1] },     // tm = 1: K ile L aynı süratle tamamlayıcı açılarla (menzilleri eşit)
      aL: "if(tm, 90 - aK, aL0)", vL: "if(tm, vK, vL0)",
      RK: `vK * vK * ${S2("aK")} / 10`, RL: `vL * vL * ${S2("aL")} / 10`, RM: `vM * vM * ${S2("aM")} / 10`,
      // pairwise işaretler: doğru sıra, "büyük açı → uzak" yanılgısı, "yalnız sürat" yanılgısı
      rKL: sg("RK", "RL"), rKM: sg("RK", "RM"), rLM: sg("RL", "RM"),
      aKL: sg("aK", "aL"), aKM: sg("aK", "aM"), aLM: sg("aL", "aM"),
      wKL: sg("vK", "vL"), wKM: sg("vK", "vM"), wLM: sg("vL", "vM"),
    },
    where: [
      "aK != aL and aK != aM and aL != aM",            // üç farklı açı
      "not (rKL == aKL and rKM == aKM and rLM == aLM)", // açı yanılgısı doğruya denk gelmesin
      "not (rKL == wKL and rKM == wKM and rLM == wLM)", // sürat yanılgısı doğruya denk gelmesin
      "eq == 1 || tm == 1 || (rKL != 0 and rKM != 0 and rLM != 0)",
      "not (rKL == 0 and rKM == 0)",
    ],
    items: { K: "RK", L: "RL", M: "RM" },
    // yanılgı şıkları: "açı büyükse su uzağa gider", "yalnız sürat belirler"
    lures: [{ K: "aK", L: "aL", M: "aM" }, { K: "vK", L: "vL", M: "vM" }],
    symbol: "X",
    text: T(
      "Bir bahçedeki K, L ve M fıskiyelerinin uçları yer seviyesindedir. Su, K fıskiyesinden yatayla {aK}° açı yapacak biçimde {vK} m/s süratle; L fıskiyesinden {aL}° açıyla {vL} m/s süratle; M fıskiyesinden {aM}° açıyla {vM} m/s süratle çıkıyor. Suyun yere düştüğü noktaların fıskiye uçlarına yatay uzaklıkları X<sub>K</sub>, X<sub>L</sub> ve X<sub>M</sub> olduğuna göre bunlar arasındaki ilişki nedir? (Hava direnci önemsiz) " + TRIG.tr,
      "The nozzles of sprinklers K, L and M in a garden are at ground level. Water leaves K at {vK} m/s at {aK}° above the horizontal, L at {vL} m/s at {aL}° and M at {vM} m/s at {aM}°. The horizontal distances from the nozzles to where the water lands are X<sub>K</sub>, X<sub>L</sub> and X<sub>M</sub>. How are they related? (Ignore air resistance) " + TRIG.en,
      "Die Düsen der Rasensprenger K, L und M in einem Garten liegen auf Bodenhöhe. Das Wasser verlässt K mit {vK} m/s unter {aK}° zur Waagerechten, L mit {vL} m/s unter {aL}° und M mit {vM} m/s unter {aM}°. Die waagerechten Abstände der Auftreffpunkte von den Düsen sind X<sub>K</sub>, X<sub>L</sub> und X<sub>M</sub>. Wie verhalten sie sich zueinander? (Luftwiderstand vernachlässigbar) " + TRIG.de,
    ),
    // Kurgular: aynı seviyeden eğik atışta menzil = υ²·sin2θ / g sıralaması; atış aracı ve bağlam değişir (tamamlayıcı açı tuzağı korunur).
    scenarios: [
      {}, // 1: bahçe fıskiyeleri (ana şablon)
      { // 2: okul bilim şenliğinde üç mancınık modeli
        text: T(
          "Bir bilim şenliğinde K, L ve M mancınık modelleri, yere konmuş birer topu aynı seviyeden fırlatıyor. K topu yatayla {aK}° açıyla {vK} m/s süratle; L topu {aL}° açıyla {vL} m/s süratle; M topu {aM}° açıyla {vM} m/s süratle fırlatılıyor. Topların yere düştüğü noktaların fırlatma noktalarına yatay uzaklıkları X<sub>K</sub>, X<sub>L</sub> ve X<sub>M</sub> olduğuna göre bunlar arasındaki ilişki nedir? (Hava direnci önemsiz) " + TRIG.tr,
          "At a science fair, catapult models K, L and M launch balls from ground level. Ball K leaves at {vK} m/s at {aK}° above the horizontal, ball L at {vL} m/s at {aL}° and ball M at {vM} m/s at {aM}°. The horizontal distances from the launch points to where the balls land are X<sub>K</sub>, X<sub>L</sub> and X<sub>M</sub>. How are they related? (Ignore air resistance) " + TRIG.en,
          "Auf einem Wissenschaftsfest schleudern die Katapultmodelle K, L und M Bälle aus Bodenhöhe. Ball K startet mit {vK} m/s unter {aK}°, Ball L mit {vL} m/s unter {aL}° und Ball M mit {vM} m/s unter {aM}° zur Waagerechten. Die waagerechten Abstände der Landepunkte von den Abschusspunkten sind X<sub>K</sub>, X<sub>L</sub> und X<sub>M</sub>. Wie verhalten sie sich zueinander? (Luftwiderstand vernachlässigbar) " + TRIG.de,
        ),
        figure: (v, f) => {
          const s = f.svg(330, 112);
          s.add(f.ground(10, 320, 84));
          ["K", "L", "M"].forEach((k, i) => { const x = 40 + i * 100; s.add(f.rect(x - 16, 70, 32, 12, "obj", 2), f.line(x - 10, 70, x + 14, 46, "ln thick"), f.circle(x + 16, 42, 5), f.text(x, 98, k, { cls: "b" })); });
          return s;
        },
      },
      { // 3: üç futbolcunun yerdeki topa vurduğu uzun paslar
        text: T(
          "Bir antrenmanda K, L ve M futbolcuları yerdeki toplara vurarak uzun pas çalışıyor. K'nin topu yatayla {aK}° açıyla {vK} m/s süratle; L'ninki {aL}° açıyla {vL} m/s süratle; M'ninki {aM}° açıyla {vM} m/s süratle havalanıyor. Topların ilk kez yere düştüğü noktaların vuruş noktalarına yatay uzaklıkları X<sub>K</sub>, X<sub>L</sub> ve X<sub>M</sub> olduğuna göre bunlar arasındaki ilişki nedir? (Hava direnci ve topların dönmesi önemsiz) " + TRIG.tr,
          "In a training session footballers K, L and M practise long passes by kicking balls off the ground. K's ball leaves at {vK} m/s at {aK}° above the horizontal, L's at {vL} m/s at {aL}° and M's at {vM} m/s at {aM}°. The horizontal distances from the kick points to where the balls first land are X<sub>K</sub>, X<sub>L</sub> and X<sub>M</sub>. How are they related? (Ignore air resistance and spin) " + TRIG.en,
          "Im Training üben die Fußballer K, L und M lange Pässe, indem sie Bälle vom Boden schießen. K's Ball startet mit {vK} m/s unter {aK}°, L's mit {vL} m/s unter {aL}° und M's mit {vM} m/s unter {aM}° zur Waagerechten. Die waagerechten Abstände der ersten Aufschlagpunkte von den Schusspunkten sind X<sub>K</sub>, X<sub>L</sub> und X<sub>M</sub>. Wie verhalten sie sich zueinander? (Luftwiderstand und Drall vernachlässigbar) " + TRIG.de,
        ),
        figure: (v, f) => {
          const s = f.svg(330, 120);
          s.add(f.ground(10, 320, 94));
          ["K", "L", "M"].forEach((k, i) => { const x = 40 + i * 100; s.add(f.kosucu(x, 94, ""), f.circle(x + 14, 88, 5), f.text(x, 108, k, { cls: "b" })); });
          return s;
        },
      },
      { // 4: itfaiye tatbikatında yer seviyesindeki üç hortum
        text: T(
          "Bir itfaiye tatbikatında K, L ve M hortumlarının ağızları yer seviyesinde tutuluyor. Su, K hortumundan yatayla {aK}° açıyla {vK} m/s süratle; L hortumundan {aL}° açıyla {vL} m/s süratle; M hortumundan {aM}° açıyla {vM} m/s süratle çıkıyor. Suyun yere düştüğü noktaların hortum ağızlarına yatay uzaklıkları X<sub>K</sub>, X<sub>L</sub> ve X<sub>M</sub> olduğuna göre bunlar arasındaki ilişki nedir? (Hava direnci önemsiz) " + TRIG.tr,
          "In a fire drill the nozzles of hoses K, L and M are held at ground level. Water leaves K at {vK} m/s at {aK}° above the horizontal, L at {vL} m/s at {aL}° and M at {vM} m/s at {aM}°. The horizontal distances from the nozzles to where the water lands are X<sub>K</sub>, X<sub>L</sub> and X<sub>M</sub>. How are they related? (Ignore air resistance) " + TRIG.en,
          "Bei einer Feuerwehrübung werden die Strahlrohre der Schläuche K, L und M auf Bodenhöhe gehalten. Das Wasser verlässt K mit {vK} m/s unter {aK}°, L mit {vL} m/s unter {aL}° und M mit {vM} m/s unter {aM}° zur Waagerechten. Die waagerechten Abstände der Auftreffpunkte von den Strahlrohren sind X<sub>K</sub>, X<sub>L</sub> und X<sub>M</sub>. Wie verhalten sie sich zueinander? (Luftwiderstand vernachlässigbar) " + TRIG.de,
        ),
        figure: (v, f) => {
          const s = f.svg(330, 112);
          s.add(f.ground(10, 320, 84));
          ["K", "L", "M"].forEach((k, i) => { const x = 40 + i * 100; s.add(f.path(`M ${x - 26} 82 q 10 -4 20 -2`, "ln thick"), f.line(x - 6, 80, x + 8, 70, "ln thick"), f.path(`M ${x + 8} 70 q 20 -30 40 0`, "dash"), f.text(x, 98, k, { cls: "b" })); });
          return s;
        },
      },
      { // 5: oyun parkındaki üç su topu (oyuncak top atar) istasyonu
        text: T(
          "Bir su parkındaki K, L ve M oyuncak su toplarının namluları yer seviyesindedir. Su, K'den yatayla {aK}° açıyla {vK} m/s süratle; L'den {aL}° açıyla {vL} m/s süratle; M'den {aM}° açıyla {vM} m/s süratle fışkırıyor. Suyun yere düştüğü noktaların namlulara yatay uzaklıkları X<sub>K</sub>, X<sub>L</sub> ve X<sub>M</sub> olduğuna göre bunlar arasındaki ilişki nedir? (Hava direnci önemsiz) " + TRIG.tr,
          "The muzzles of toy water cannons K, L and M in a water park are at ground level. Water shoots out of K at {vK} m/s at {aK}° above the horizontal, out of L at {vL} m/s at {aL}° and out of M at {vM} m/s at {aM}°. The horizontal distances from the muzzles to where the water lands are X<sub>K</sub>, X<sub>L</sub> and X<sub>M</sub>. How are they related? (Ignore air resistance) " + TRIG.en,
          "Die Mündungen der Spielzeug-Wasserkanonen K, L und M in einem Wasserpark liegen auf Bodenhöhe. Wasser schießt aus K mit {vK} m/s unter {aK}°, aus L mit {vL} m/s unter {aL}° und aus M mit {vM} m/s unter {aM}° zur Waagerechten. Die waagerechten Abstände der Auftreffpunkte von den Mündungen sind X<sub>K</sub>, X<sub>L</sub> und X<sub>M</sub>. Wie verhalten sie sich zueinander? (Luftwiderstand vernachlässigbar) " + TRIG.de,
        ),
        figure: (v, f) => {
          const s = f.svg(330, 112);
          s.add(f.ground(10, 320, 84));
          ["K", "L", "M"].forEach((k, i) => { const x = 40 + i * 100; s.add(f.circle(x - 6, 76, 8, "obj"), f.line(x - 4, 72, x + 14, 58, "ln thick"), f.text(x, 98, k, { cls: "b" })); });
          return s;
        },
      },
    ],

  });

  // ---------- 5) Yazılı: balkondan yukarı atış, konum–zaman grafiği (MEB yazılı biçimi, şekilli) ----------
  // y(t) = h0 + v0·t − 5t² ; tepe t1 = v0/g ; h_maks = h0 + 5·t1² = 5·td² ; yere iniş tf = t1 + td.
  QB.add({
    id: "yazili-atis-balkon-grafik",
    subject: "fizik", topic: "atis", grade: 11, level: 2,
    outcome: "FİZ.11.1.2",
    vars: {
      t1: { values: [0.5, 1, 1.5, 2, 2.5, 3] },
      td: { min: 1, max: 6, step: 0.5 },
      h0: "5 * (td * td - t1 * t1)",
      tf: "t1 + td",
      tq: { min: 0.5, max: 8, step: 0.5 },
      v0: "10 * t1",
      hm: "5 * td * td",
      vq: "10 * abs(t1 - tq)",
      vy: "10 * td",
    },
    where: ["h0 >= 5", "h0 <= 60", "tq < tf", "tq != t1"],
    text: T(
      "Bir öğrenci, yerden {h0} m yükseklikteki bir balkondan bir topu düşey yukarı doğru atıyor. Top yükselip geri iniyor ve balkonun hizasından geçerek yere düşüyor. Topun yerden yüksekliğinin zamana göre grafiği şekildeki gibidir; grafikte top {t1} s anında en yüksek noktadadır ve {tf} s anında yere çarpar. Hava direnci önemsiz olduğuna göre (g = 10 m/s²) aşağıdaki soruları cevaplayınız.",
      "A student throws a ball vertically upwards from a balcony {h0} m above the ground. The ball rises, comes back down, passes the level of the balcony and lands on the ground. The graph shows the height of the ball above the ground against time; the ball is at its highest point at t = {t1} s and hits the ground at t = {tf} s. Ignoring air resistance (g = 10 m/s²), answer the following questions.",
      "Ein Schüler wirft einen Ball von einem Balkon in {h0} m Höhe senkrecht nach oben. Der Ball steigt, fällt zurück, passiert die Balkonhöhe und landet auf dem Boden. Das Diagramm zeigt die Höhe des Balls über dem Boden in Abhängigkeit von der Zeit; bei t = {t1} s ist der Ball am höchsten Punkt, bei t = {tf} s trifft er auf den Boden. Ohne Luftwiderstand (g = 10 m/s²): Beantworte die folgenden Fragen.",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 210);
      const pts = [];
      for (let i = 0; i <= 40; i++) { const t = (v.tf * i) / 40; pts.push([t, v.h0 + v.v0 * t - 5 * t * t]); }
      s.add(
        f.graph({
          x: 48, y: 30, w: 220, h: 150, xmax: v.tf, ymax: v.hm * 1.12,
          xticks: [v.t1, v.tf], yticks: [v.h0], pts,
          fx: (t) => f.n(t), fy: (y) => f.n(y),
          xLabel: f.t(T("t (s)", "t (s)", "t (s)")), yLabel: f.t(T("yükseklik (m)", "height (m)", "Höhe (m)")),
        }),
      );
      return s;
    },
    parts: [
      {
        kind: "number", points: 2, unit: "m/s", answer: "v0",
        text: T("Topun atılma sürati kaç m/s'dir?", "What is the launch speed of the ball, in m/s?", "Mit welcher Geschwindigkeit in m/s wurde der Ball abgeworfen?"),
        partial: [{ points: 1, text: T("Tepe noktasında hızın sıfır olduğunu (grafiğin eğiminin sıfır olduğunu) belirtir.", "States that the velocity is zero at the highest point (the slope of the graph is zero).", "Gibt an, dass die Geschwindigkeit im höchsten Punkt null ist (Steigung des Graphen null).") }],
        solution: T(
          "Tepe noktasında hız sıfırdır: 0 = v<sub>0</sub> − g·t<sub>1</sub> → v<sub>0</sub> = g·t<sub>1</sub> = 10 · {t1} = {v0} m/s",
          "At the highest point the velocity is zero: 0 = v<sub>0</sub> − g·t<sub>1</sub> → v<sub>0</sub> = g·t<sub>1</sub> = 10 · {t1} = {v0} m/s",
          "Im höchsten Punkt ist die Geschwindigkeit null: 0 = v<sub>0</sub> − g·t<sub>1</sub> → v<sub>0</sub> = g·t<sub>1</sub> = 10 · {t1} = {v0} m/s",
        ),
      },
      {
        kind: "number", points: 2, unit: "m", answer: "hm",
        text: T("Topun yerden en büyük yüksekliği kaç m'dir?", "What is the greatest height of the ball above the ground, in m?", "Welche größte Höhe in m über dem Boden erreicht der Ball?"),
        partial: [{ points: 1, text: T("Balkondan itibaren yükselme miktarını v<sub>0</sub>²/(2g) ya da ½·g·t<sub>1</sub>² ile bulur.", "Finds the rise above the balcony as v<sub>0</sub>²/(2g) or ½·g·t<sub>1</sub>².", "Bestimmt den Anstieg über dem Balkon als v<sub>0</sub>²/(2g) oder ½·g·t<sub>1</sub>².") }],
        solution: T(
          "Balkondan yükselme: ½·g·t<sub>1</sub>² = 5 · {t1}² = {=5*t1*t1} m → h<sub>maks</sub> = {h0} + {=5*t1*t1} = {hm} m. (Sağlama: tepeden yere {=tf-t1} s'de serbest düşer: 5 · {=tf-t1}² = {hm} m.)",
          "Rise above the balcony: ½·g·t<sub>1</sub>² = 5 · {t1}² = {=5*t1*t1} m → h<sub>max</sub> = {h0} + {=5*t1*t1} = {hm} m. (Check: from the top it falls freely for {=tf-t1} s: 5 · {=tf-t1}² = {hm} m.)",
          "Anstieg über dem Balkon: ½·g·t<sub>1</sub>² = 5 · {t1}² = {=5*t1*t1} m → h<sub>max</sub> = {h0} + {=5*t1*t1} = {hm} m. (Probe: Vom höchsten Punkt fällt er {=tf-t1} s frei: 5 · {=tf-t1}² = {hm} m.)",
        ),
      },
      {
        kind: "number", points: 2, unit: "m/s", answer: "vq",
        text: T("t = {tq} s anında topun sürati kaç m/s'dir?", "What is the speed of the ball at t = {tq} s, in m/s?", "Wie groß ist die Geschwindigkeit des Balls bei t = {tq} s in m/s?"),
        solution: T(
          "v = v<sub>0</sub> − g·t = {v0} − 10 · {tq} = {=v0-10*tq} m/s → sürat {vq} m/s",
          "v = v<sub>0</sub> − g·t = {v0} − 10 · {tq} = {=v0-10*tq} m/s → speed {vq} m/s",
          "v = v<sub>0</sub> − g·t = {v0} − 10 · {tq} = {=v0-10*tq} m/s → Betrag {vq} m/s",
        ),
      },
      {
        kind: "select", points: 1,
        text: T("t = {tq} s anında topun hareket yönü nedir?", "In which direction is the ball moving at t = {tq} s?", "In welche Richtung bewegt sich der Ball bei t = {tq} s?"),
        options: [T("Yukarı", "Upwards", "Nach oben"), T("Aşağı", "Downwards", "Nach unten")],
        answer: "if(tq < t1, 1, 2)",
        solution: T(
          "{tq} s {if:tq < t1|tepe anından ({t1} s) öncedir; grafik yükselmektedir (eğim pozitif): yukarı.|tepe anından ({t1} s) sonradır; grafik alçalmaktadır (eğim negatif): aşağı.}",
          "{tq} s is {if:tq < t1|before the top ({t1} s); the graph is rising (positive slope): upwards.|after the top ({t1} s); the graph is falling (negative slope): downwards.}",
          "{tq} s liegt {if:tq < t1|vor dem Hochpunkt ({t1} s); der Graph steigt (positive Steigung): nach oben.|nach dem Hochpunkt ({t1} s); der Graph fällt (negative Steigung): nach unten.}",
        ),
      },
      {
        kind: "number", points: 2, unit: "m/s", answer: "vy",
        text: T("Top yere kaç m/s süratle çarpar?", "At what speed, in m/s, does the ball hit the ground?", "Mit welcher Geschwindigkeit in m/s trifft der Ball auf den Boden?"),
        partial: [{ points: 1, text: T("Tepeden yere düşme süresini t<sub>f</sub> − t<sub>1</sub> olarak grafikten okur.", "Reads the fall time from the top to the ground, t<sub>f</sub> − t<sub>1</sub>, from the graph.", "Liest die Fallzeit vom Hochpunkt bis zum Boden, t<sub>f</sub> − t<sub>1</sub>, aus dem Diagramm ab.") }],
        solution: T(
          "Tepeden yere serbest düşme süresi {tf} − {t1} = {=tf-t1} s → v = g·t = 10 · {=tf-t1} = {vy} m/s (ya da v = √(2·g·h<sub>maks</sub>) = √(20 · {hm}) = {vy} m/s)",
          "Free fall from the top to the ground lasts {tf} − {t1} = {=tf-t1} s → v = g·t = 10 · {=tf-t1} = {vy} m/s (or v = √(2·g·h<sub>max</sub>) = √(20 · {hm}) = {vy} m/s)",
          "Der freie Fall vom Hochpunkt zum Boden dauert {tf} − {t1} = {=tf-t1} s → v = g·t = 10 · {=tf-t1} = {vy} m/s (oder v = √(2·g·h<sub>max</sub>) = √(20 · {hm}) = {vy} m/s)",
        ),
      },
      {
        kind: "text",
        text: T("Grafiğin tepe noktasındaki eğiminin fiziksel anlamını açıklayınız. Bir arkadaşınız “tepe noktasında hız sıfır olduğuna göre ivme de sıfırdır” diyor. Bu görüşe katılıp katılmadığınızı gerekçesiyle yazınız.", "Explain the physical meaning of the slope of the graph at its highest point. A classmate says: “Since the velocity is zero at the top, the acceleration is zero there too.” Say whether you agree, with a reason.", "Erkläre die physikalische Bedeutung der Steigung des Graphen im Hochpunkt. Eine Mitschülerin sagt: „Weil die Geschwindigkeit oben null ist, ist dort auch die Beschleunigung null.“ Begründe, ob du zustimmst."),
        model: T(
          "Konum–zaman grafiğinin eğimi hızı verir. Tepe noktasında ({t1} s) teğet yataydır, eğim sıfırdır: top o an durur. Bu görüşe katılmam: topa yalnızca ağırlık etki eder, bu yüzden ivme her an (tepede de) g = 10 m/s², düşey aşağıdır. Hız sıfır olsa da değişmeye devam eder: hemen önce yukarı, hemen sonra aşağıdır. İvme sıfır olsaydı top tepede asılı kalırdı. Grafiğin parabol olması da ivmenin sabit olduğunu gösterir.",
          "The slope of a position–time graph gives the velocity. At the highest point ({t1} s) the tangent is horizontal, the slope is zero: the ball is momentarily at rest. I disagree with the classmate: only the weight acts on the ball, so the acceleration is always (also at the top) g = 10 m/s², vertically down. The velocity is zero but keeps changing: just before it points up, just after it points down. If the acceleration were zero the ball would stay at the top. The parabolic shape of the graph also shows constant acceleration.",
          "Die Steigung eines Ort-Zeit-Diagramms ist die Geschwindigkeit. Im Hochpunkt ({t1} s) ist die Tangente waagerecht, die Steigung null: Der Ball ruht kurz. Ich stimme nicht zu: Auf den Ball wirkt nur die Gewichtskraft, daher ist die Beschleunigung immer (auch oben) g = 10 m/s² senkrecht nach unten. Die Geschwindigkeit ist null, ändert sich aber weiter: kurz davor zeigt sie nach oben, kurz danach nach unten. Wäre die Beschleunigung null, bliebe der Ball oben stehen. Auch die Parabelform des Graphen zeigt eine konstante Beschleunigung.",
        ),
        rubric: [
          { points: 1, text: T("Eğimin hız olduğunu ve tepede sıfır olduğunu belirtir.", "States that the slope is the velocity and that it is zero at the top.", "Gibt an, dass die Steigung die Geschwindigkeit ist und oben null ist.") },
          { points: 2, text: T("İvmenin tepede de g = 10 m/s² (aşağı) olduğunu, görüşe katılmadığını gerekçesiyle yazar.", "States, with a reason, that the acceleration at the top is still g = 10 m/s² (down) and disagrees.", "Begründet, dass die Beschleunigung oben weiterhin g = 10 m/s² (nach unten) ist, und widerspricht.") },
          { points: 1, text: T("Hızın tepede yön değiştirdiğini ya da parabolün sabit ivmeyi gösterdiğini açıklar.", "Explains that the velocity changes direction at the top or that the parabola shows constant acceleration.", "Erklärt, dass die Geschwindigkeit oben die Richtung wechselt oder die Parabel konstante Beschleunigung zeigt.") },
        ],
      },
    ],
    // Kurgular: yükseltilmiş bir noktadan düşey yukarı atış, yükseklik–zaman grafiği; bağlam, nesne ve zemin değişir.
    scenarios: [
      {}, // 1: balkondan top (ana şablon)
      { // 2: tramplenden yukarı sıçrayan dalgıç, havuz
        text: T(
          "Bir dalgıç, su yüzeyinden {h0} m yükseklikteki bir tramplenden düşey yukarı doğru sıçrıyor; yükselip geri iniyor, tramplenin yanından geçerek suya giriyor. Dalgıcın (nokta cisim kabul ediniz) su yüzeyinden yüksekliğinin zamana göre grafiği şekildeki gibidir; dalgıç {t1} s anında en yüksek noktadadır ve {tf} s anında suya girer. Hava direnci önemsiz olduğuna göre (g = 10 m/s²) aşağıdaki soruları cevaplayınız.",
          "A diver jumps vertically upwards from a springboard {h0} m above the water; the diver rises, comes back down, passes the board and enters the water. The graph shows the diver's height above the water (treat the diver as a point) against time; the diver is highest at t = {t1} s and enters the water at t = {tf} s. Ignoring air resistance (g = 10 m/s²), answer the following questions.",
          "Ein Springer springt von einem {h0} m über dem Wasser liegenden Sprungbrett senkrecht nach oben, steigt, fällt am Brett vorbei und taucht ins Wasser. Das Diagramm zeigt die Höhe über dem Wasser (als Massenpunkt) über der Zeit; bei t = {t1} s ist er am höchsten, bei t = {tf} s taucht er ein. Ohne Luftwiderstand (g = 10 m/s²): Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => yukariGrafik(v, f, (x, y) => f.line(x - 24, y, x + 6, y, "ln thick") + f.insan(x - 4, y, "") + f.su(x - 30, x + 30, y + 30), { tr: "su üstü yükseklik (m)", en: "height above water (m)", de: "Höhe über Wasser (m)" }),
        parts: yukariParca({ g: "Dalgıcın", ad: "Dalgıç", en: "the diver", de: "der Springer" }, { tr: "suya", trAbl: "su yüzeyinden", en: "the water", de: "auf das Wasser", deD: "dem Wasser" }),
      },
      { // 3: motoru sönen model roket, yere düşüş
        text: T(
          "Düşey yukarı fırlatılan bir model roketin motoru, roket yerden {h0} m yükseklikteyken sönüyor. Roket bu andan sonra yalnız yer çekiminin etkisinde önce yükseliyor, sonra paraşütü açılmadan yere düşüyor. Motor söndükten sonra roketin yerden yüksekliğinin zamana göre grafiği şekildeki gibidir (t = 0: motorun söndüğü an); roket {t1} s anında en yüksek noktadadır ve {tf} s anında yere çarpar. Hava direnci önemsiz olduğuna göre (g = 10 m/s²) aşağıdaki soruları cevaplayınız.",
          "The engine of a model rocket launched vertically burns out when the rocket is {h0} m above the ground. From then on only gravity acts: the rocket first rises and then falls to the ground without its parachute opening. The graph shows its height above the ground against time after burn-out (t = 0 at burn-out); it is highest at t = {t1} s and hits the ground at t = {tf} s. Ignoring air resistance (g = 10 m/s²), answer the following questions.",
          "Der Motor einer senkrecht gestarteten Modellrakete brennt in {h0} m Höhe aus. Danach wirkt nur die Schwerkraft: Die Rakete steigt weiter und fällt dann ohne geöffneten Fallschirm zu Boden. Das Diagramm zeigt die Höhe über dem Boden ab Brennschluss (t = 0); bei t = {t1} s ist sie am höchsten, bei t = {tf} s schlägt sie auf. Ohne Luftwiderstand (g = 10 m/s²): Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => yukariGrafik(v, f, (x, y) => f.poly([[x, y - 30], [x + 6, y - 18], [x + 6, y], [x - 6, y], [x - 6, y - 18]], "obj") + f.ground(x - 30, x + 30, y + 26), { tr: "yükseklik (m)", en: "height (m)", de: "Höhe (m)" }),
        parts: yukariParca({ g: "Roketin", ad: "Roket", en: "the rocket", de: "die Rakete" }, { tr: "yere", trAbl: "yerden", en: "the ground", de: "auf den Boden", deD: "dem Boden" }),
      },
      { // 4: inşaat iskelesi; yukarı atılan eldiven paketi yakalanamıyor
        text: T(
          "Bir inşaat işçisi, yerden {h0} m yükseklikteki iskeleden üst kattaki arkadaşına bir eldiven paketini düşey yukarı doğru atıyor; arkadaşı paketi yakalayamıyor ve paket iskelenin yanından geçerek yere düşüyor. Paketin yerden yüksekliğinin zamana göre grafiği şekildeki gibidir; paket {t1} s anında en yüksek noktadadır ve {tf} s anında yere çarpar. Hava direnci önemsiz olduğuna göre (g = 10 m/s²) aşağıdaki soruları cevaplayınız.",
          "A construction worker on scaffolding {h0} m above the ground throws a pack of gloves vertically upwards to a colleague on the floor above; the colleague misses and the pack falls past the scaffolding to the ground. The graph shows the pack's height above the ground against time; it is highest at t = {t1} s and hits the ground at t = {tf} s. Ignoring air resistance (g = 10 m/s²), answer the following questions.",
          "Ein Bauarbeiter auf einem Gerüst in {h0} m Höhe wirft einem Kollegen ein Handschuhpaket senkrecht nach oben zu; der Kollege verfehlt es, und es fällt am Gerüst vorbei zu Boden. Das Diagramm zeigt die Höhe des Pakets über der Zeit; bei t = {t1} s ist es am höchsten, bei t = {tf} s trifft es auf. Ohne Luftwiderstand (g = 10 m/s²): Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => yukariGrafik(v, f, (x, y) => f.line(x - 20, y - 40, x - 20, y + 26) + f.line(x + 20, y - 40, x + 20, y + 26) + f.line(x - 20, y, x + 20, y, "ln thick") + f.line(x - 20, y - 40, x + 20, y - 40, "ln thick") + f.rect(x - 4, y - 14, 8, 6, "obj", 1), { tr: "yükseklik (m)", en: "height (m)", de: "Höhe (m)" }),
        parts: yukariParca({ g: "Paketin", ad: "Paket", en: "the pack", de: "das Paket" }, { tr: "yere", trAbl: "yerden", en: "the ground", de: "auf den Boden", deD: "dem Boden" }),
      },
      { // 5: deniz kıyısındaki kayalıktan yukarı atılan çakıl, denize düşer
        text: T(
          "Deniz yüzeyinden {h0} m yükseklikteki bir kayalığın kenarında duran bir çocuk, bir çakıl taşını düşey yukarı doğru atıyor. Taş yükselip geri iniyor, kayalığın kenarından geçerek denize düşüyor. Taşın deniz yüzeyinden yüksekliğinin zamana göre grafiği şekildeki gibidir; taş {t1} s anında en yüksek noktadadır ve {tf} s anında suya çarpar. Hava direnci önemsiz olduğuna göre (g = 10 m/s²) aşağıdaki soruları cevaplayınız.",
          "A child standing at the edge of a rock {h0} m above the sea throws a pebble vertically upwards. The pebble rises, comes back down, passes the edge and falls into the sea. The graph shows the pebble's height above the sea against time; it is highest at t = {t1} s and hits the water at t = {tf} s. Ignoring air resistance (g = 10 m/s²), answer the following questions.",
          "Ein Kind am Rand eines {h0} m über dem Meer liegenden Felsens wirft einen Kieselstein senkrecht nach oben. Der Stein steigt, fällt an der Kante vorbei ins Meer. Das Diagramm zeigt seine Höhe über dem Meer über der Zeit; bei t = {t1} s ist er am höchsten, bei t = {tf} s trifft er auf das Wasser. Ohne Luftwiderstand (g = 10 m/s²): Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => yukariGrafik(v, f, (x, y) => f.path(`M ${x - 30} ${y} L ${x} ${y} L ${x + 4} ${y + 28}`, "ln") + f.insan(x - 10, y, "") + f.su(x + 4, x + 36, y + 28), { tr: "deniz üstü yükseklik (m)", en: "height above sea (m)", de: "Höhe über dem Meer (m)" }),
        parts: yukariParca({ g: "Taşın", ad: "Taş", en: "the pebble", de: "der Stein" }, { tr: "suya", trAbl: "deniz yüzeyinden", en: "the sea", de: "auf das Wasser", deD: "dem Meer" }),
      },
    ],

  });

  QB.solve({
    "fiz11-atis-merdiven-basamak": {
      tr: [
        "Basamakların köşeleri, sahanlık kenarından başlayan ve eğimi tanα = h / w = {h} / {w} olan bir doğru üzerindedir. Bilye bu doğrunun altına geçtiği yerden sonraki ilk basamağa düşer.",
        "Bilye t anında yatayda x = v<sub>0</sub>·t, düşeyde y = ½·g·t² yol alır. Köşeler doğrusunu kestiği an: y / x = h / w → ½·g·t² = v<sub>0</sub>·t·h / w → t = 2·v<sub>0</sub>·h / (g·w) = 2 · {v0} · {=h/100} / (10 · {=w/100}) = {=2*v0*h/(10*w):3} s.",
        "Bu ana kadar alınan yatay yol x = v<sub>0</sub>·t = {=2*v0*v0*h/(10*w):3} m. Basamak genişliği cinsinden: x / w = 2·v<sub>0</sub>²·h / (g·w²) = {r:2}.",
        "{r:2} tam sayı olmadığından bilye {=n-1}. basamağın köşesini aşar ve {n}. basamağın üzerine düşer. (Sık hatalar: 2 çarpanını unutmak; {r:2} değerini aşağı yuvarlamak; ilk basamaktaki düşme süresiyle doğrusal oran kurmak; tanα'yı w / h almak.)",
      ],
      en: [
        "The corners of the steps lie on a line starting at the edge of the landing with slope tanα = h / w = {h} / {w}. The marble lands on the first step after the point where it passes below this line.",
        "At time t the marble has moved x = v<sub>0</sub>·t horizontally and y = ½·g·t² vertically. It crosses the corner line when y / x = h / w → ½·g·t² = v<sub>0</sub>·t·h / w → t = 2·v<sub>0</sub>·h / (g·w) = 2 · {v0} · {=h/100} / (10 · {=w/100}) = {=2*v0*h/(10*w):3} s.",
        "Horizontal distance up to then: x = v<sub>0</sub>·t = {=2*v0*v0*h/(10*w):3} m. In step depths: x / w = 2·v<sub>0</sub>²·h / (g·w²) = {r:2}.",
        "{r:2} is not a whole number, so the marble clears the corner of step {=n-1} and lands on step {n}. (Common mistakes: dropping the factor 2; rounding {r:2} down; scaling linearly from the fall time over the first step; taking tanα = w / h.)",
      ],
      de: [
        "Die Stufenkanten liegen auf einer Geraden, die an der Kante des Absatzes beginnt und die Steigung tanα = h / w = {h} / {w} hat. Die Murmel landet auf der ersten Stufe nach der Stelle, an der sie unter diese Gerade gelangt.",
        "Zur Zeit t hat die Murmel waagerecht x = v<sub>0</sub>·t und senkrecht y = ½·g·t² zurückgelegt. Sie schneidet die Kantengerade bei y / x = h / w → ½·g·t² = v<sub>0</sub>·t·h / w → t = 2·v<sub>0</sub>·h / (g·w) = 2 · {v0} · {=h/100} / (10 · {=w/100}) = {=2*v0*h/(10*w):3} s.",
        "Waagerechter Weg bis dahin: x = v<sub>0</sub>·t = {=2*v0*v0*h/(10*w):3} m. In Stufentiefen: x / w = 2·v<sub>0</sub>²·h / (g·w²) = {r:2}.",
        "{r:2} ist keine ganze Zahl, also fliegt die Murmel über die Kante von Stufe {=n-1} und landet auf Stufe {n}. (Häufige Fehler: den Faktor 2 vergessen; {r:2} abrunden; linear von der Fallzeit über der ersten Stufe hochrechnen; tanα = w / h nehmen.)",
      ],
    },
    "fiz11-atis-havada-carpisma": {
      tr: [
        "İki top da aynı anda atılır ve havadayken ikisinin de ivmesi g = 10 m/s², aşağı yöndedir; düşeyde ikisi de aynı ½·g·t² kadar “geri kalır”.",
        "Yatayda yalnız K hareket eder: v<sub>K</sub>·t = d → t = {d} / {vK} = {t} s. Çarpışma bu anda olur.",
        "{if:q|L için: h = v<sub>L</sub>·t − ½·g·t² = {vL} · {t} − 5 · {t}² = {=vL*t} − {=5*t*t} = {h} m. (Kulenin yüksekliği de bulunabilir: H = v<sub>L</sub>·t = {H} m.)|K için: h = H − ½·g·t² = {H} − 5 · {t}² = {H} − {=5*t*t} = {h} m. (L'nin sürati de bulunabilir: v<sub>L</sub> = H / t = {vL} m/s.)}",
        "Cevap {h} m. (Sık hatalar: {if:q|L'nin ivmesini unutmak ({=vL*t} m); çarpışmanın L'nin tepe noktasında olduğunu sanmak ({=vL*vL/20} m)|½ çarpanını unutmak; topların yolun ortasında buluştuğunu sanmak; düşülen yolu ({=5*t*t} m) yükseklik sanmak}.)",
      ],
      en: [
        "Both balls are thrown at the same moment and, while in the air, both accelerate at g = 10 m/s² downwards; vertically both “lose” the same ½·g·t².",
        "Only K moves horizontally: v<sub>K</sub>·t = d → t = {d} / {vK} = {t} s. The collision happens at this moment.",
        "{if:q|For L: h = v<sub>L</sub>·t − ½·g·t² = {vL} · {t} − 5 · {t}² = {=vL*t} − {=5*t*t} = {h} m. (The tower height follows too: H = v<sub>L</sub>·t = {H} m.)|For K: h = H − ½·g·t² = {H} − 5 · {t}² = {H} − {=5*t*t} = {h} m. (The speed of L follows too: v<sub>L</sub> = H / t = {vL} m/s.)}",
        "Answer {h} m. (Common mistakes: {if:q|forgetting the acceleration of L ({=vL*t} m); thinking they collide at L's highest point ({=vL*vL/20} m)|dropping the factor ½; thinking the balls meet half-way; taking the fall distance ({=5*t*t} m) as the height}.)",
      ],
      de: [
        "Beide Kugeln werden gleichzeitig geworfen und haben in der Luft beide die Beschleunigung g = 10 m/s² nach unten; senkrecht „verlieren“ beide dieselben ½·g·t².",
        "Waagerecht bewegt sich nur K: v<sub>K</sub>·t = d → t = {d} / {vK} = {t} s. In diesem Augenblick stoßen sie zusammen.",
        "{if:q|Für L: h = v<sub>L</sub>·t − ½·g·t² = {vL} · {t} − 5 · {t}² = {=vL*t} − {=5*t*t} = {h} m. (Auch die Turmhöhe folgt: H = v<sub>L</sub>·t = {H} m.)|Für K: h = H − ½·g·t² = {H} − 5 · {t}² = {H} − {=5*t*t} = {h} m. (Auch die Geschwindigkeit von L folgt: v<sub>L</sub> = H / t = {vL} m/s.)}",
        "Antwort {h} m. (Häufige Fehler: {if:q|die Beschleunigung von L vergessen ({=vL*t} m); annehmen, dass sie sich im höchsten Punkt von L treffen ({=vL*vL/20} m)|den Faktor ½ vergessen; annehmen, dass sie sich auf halber Höhe treffen; den Fallweg ({=5*t*t} m) für die Höhe halten}.)",
      ],
    },
    "fiz11-atis-kamyonet-bagil-yargi": {
      tr: [
        "Top atıldığı anda kamyonetin yatay hızını da taşır. Yere göre ilk hızın bileşenleri: yatay {V} m/s, düşey {u} m/s. Top havadayken yatayda ivme yoktur (yalnız ağırlık etki eder), yatay hız hep {V} m/s kalır.",
        "I. Tepe noktasında düşey hız sıfırdır ama yatay hız {V} m/s'dir; yere göre sürat {V} m/s'dir. → I {if:s1|doğru|yanlış} (tepede süratin 0 olduğunu sanmak sık bir yanılgıdır).",
        "II. Top havada T = 2·u / g = {Tu} s kalır ve yatayda {V} · {Tu} = {=V*Tu} m gider. {if:q == 0|Kamyonet de aynı sürede {=V*Tu} m gider; top öğrencinin eline düşer.|Kamyonet bu sürede {=V*Tu} {if:q == 1|+|−} ½ · {a} · {Tu}² = {=if(q==1, V*Tu + a*Tu*Tu/2, V*Tu - a*Tu*Tu/2):2} m gider; top öğrencinin {if:q == 1|{=a*Tu*Tu/2:2} m gerisine|{=a*Tu*Tu/2:2} m önüne} düşer.} → II {if:q == 0|doğru|yanlış}.",
        "III. Yere göre ilk sürat, iki dik bileşenin bileşkesidir: √({V}² + {u}²) = {vg} m/s. → III {if:s3|doğru|yanlış} (kamyonete göre sürat {u} m/s ile karıştırılmamalı).",
      ],
      en: [
        "When thrown, the ball also carries the truck's horizontal velocity. Its initial velocity relative to the ground has components {V} m/s horizontally and {u} m/s vertically. In the air there is no horizontal acceleration (only the weight acts), so the horizontal velocity stays {V} m/s.",
        "I. At the highest point the vertical velocity is zero but the horizontal velocity is {V} m/s; the speed relative to the ground is {V} m/s. → I is {if:s1|true|false} (thinking the speed is 0 at the top is a common misconception).",
        "II. The ball stays in the air for T = 2·u / g = {Tu} s and travels {V} · {Tu} = {=V*Tu} m horizontally. {if:q == 0|The truck also travels {=V*Tu} m in this time, so the ball falls back into the student's hand.|In this time the truck travels {=V*Tu} {if:q == 1|+|−} ½ · {a} · {Tu}² = {=if(q==1, V*Tu + a*Tu*Tu/2, V*Tu - a*Tu*Tu/2):2} m, so the ball lands {if:q == 1|{=a*Tu*Tu/2:2} m behind|{=a*Tu*Tu/2:2} m in front of} the student.} → II is {if:q == 0|true|false}.",
        "III. The initial speed relative to the ground is the resultant of two perpendicular components: √({V}² + {u}²) = {vg} m/s. → III is {if:s3|true|false} (not to be confused with the speed {u} m/s relative to the truck).",
      ],
      de: [
        "Beim Abwurf übernimmt der Ball auch die waagerechte Geschwindigkeit des Pick-ups. Seine Anfangsgeschwindigkeit relativ zum Boden hat die Komponenten {V} m/s waagerecht und {u} m/s senkrecht. In der Luft gibt es keine waagerechte Beschleunigung (nur die Gewichtskraft wirkt); die waagerechte Geschwindigkeit bleibt {V} m/s.",
        "I. Im höchsten Punkt ist die senkrechte Geschwindigkeit null, die waagerechte aber {V} m/s; relativ zum Boden beträgt die Geschwindigkeit {V} m/s. → I ist {if:s1|richtig|falsch} (zu glauben, sie sei oben 0, ist ein häufiger Irrtum).",
        "II. Der Ball ist T = 2·u / g = {Tu} s in der Luft und legt waagerecht {V} · {Tu} = {=V*Tu} m zurück. {if:q == 0|Der Pick-up fährt in dieser Zeit ebenfalls {=V*Tu} m; der Ball fällt in die Hand des Schülers.|Der Pick-up fährt in dieser Zeit {=V*Tu} {if:q == 1|+|−} ½ · {a} · {Tu}² = {=if(q==1, V*Tu + a*Tu*Tu/2, V*Tu - a*Tu*Tu/2):2} m; der Ball landet {if:q == 1|{=a*Tu*Tu/2:2} m hinter|{=a*Tu*Tu/2:2} m vor} dem Schüler.} → II ist {if:q == 0|richtig|falsch}.",
        "III. Die Anfangsgeschwindigkeit relativ zum Boden ist die Resultierende zweier senkrechter Komponenten: √({V}² + {u}²) = {vg} m/s. → III ist {if:s3|richtig|falsch} (nicht mit der Geschwindigkeit {u} m/s relativ zum Pick-up verwechseln).",
      ],
    },
    "fiz11-atis-fiskiye-menzil-siralama": {
      tr: [
        "Aynı yükseklikten atılan ve aynı yüksekliğe düşen suyun yatay menzili X = v²·sin2θ / g'dir (sin2θ = 2·sinθ·cosθ). 30° ve 60° için sin2θ = √3/2 ≈ 0,87; 37° ve 53° için 2 · 0,6 · 0,8 = 0,96; 45° için 1'dir. Tamamlayıcı açılar (toplamı 90°) aynı süratle aynı menzili verir.",
        "X<sub>K</sub> = {vK}² · {=if(aK==45,1,if(aK==37 or aK==53,0.96,sqrt(3)/2)):3} / 10 = {RK:2} m, X<sub>L</sub> = {vL}² · {=if(aL==45,1,if(aL==37 or aL==53,0.96,sqrt(3)/2)):3} / 10 = {RL:2} m, X<sub>M</sub> = {vM}² · {=if(aM==45,1,if(aM==37 or aM==53,0.96,sqrt(3)/2)):3} / 10 = {RM:2} m.",
        "Menzil hem sürate (karesiyle) hem açıya bağlıdır: açı büyüdükçe menzil büyümez (45°'ten sonra küçülür) ve yalnız sürate bakmak da yetmez. (Sık yanılgılar: “açısı büyük olan daha uzağa düşer”; “sürati büyük olan her zaman daha uzağa düşer”.)",
      ],
      en: [
        "For water launched from and landing at the same height the horizontal range is X = v²·sin2θ / g (sin2θ = 2·sinθ·cosθ). For 30° and 60°, sin2θ = √3/2 ≈ 0.87; for 37° and 53°, 2 · 0.6 · 0.8 = 0.96; for 45° it is 1. Complementary angles (adding up to 90°) give the same range at the same speed.",
        "X<sub>K</sub> = {vK}² · {=if(aK==45,1,if(aK==37 or aK==53,0.96,sqrt(3)/2)):3} / 10 = {RK:2} m, X<sub>L</sub> = {vL}² · {=if(aL==45,1,if(aL==37 or aL==53,0.96,sqrt(3)/2)):3} / 10 = {RL:2} m, X<sub>M</sub> = {vM}² · {=if(aM==45,1,if(aM==37 or aM==53,0.96,sqrt(3)/2)):3} / 10 = {RM:2} m.",
        "The range depends on both the speed (squared) and the angle: a larger angle does not mean a longer range (it gets shorter above 45°), and looking only at the speed is not enough either. (Common misconceptions: “the steeper jet lands farther”; “the faster jet always lands farther”.)",
      ],
      de: [
        "Für Wasser, das auf gleicher Höhe abgeworfen wird und landet, ist die Wurfweite X = v²·sin2θ / g (sin2θ = 2·sinθ·cosθ). Für 30° und 60° ist sin2θ = √3/2 ≈ 0,87; für 37° und 53° 2 · 0,6 · 0,8 = 0,96; für 45° 1. Komplementäre Winkel (Summe 90°) ergeben bei gleicher Geschwindigkeit dieselbe Weite.",
        "X<sub>K</sub> = {vK}² · {=if(aK==45,1,if(aK==37 or aK==53,0.96,sqrt(3)/2)):3} / 10 = {RK:2} m, X<sub>L</sub> = {vL}² · {=if(aL==45,1,if(aL==37 or aL==53,0.96,sqrt(3)/2)):3} / 10 = {RL:2} m, X<sub>M</sub> = {vM}² · {=if(aM==45,1,if(aM==37 or aM==53,0.96,sqrt(3)/2)):3} / 10 = {RM:2} m.",
        "Die Weite hängt von der Geschwindigkeit (quadratisch) und vom Winkel ab: Ein größerer Winkel bedeutet keine größere Weite (über 45° wird sie kleiner), und nur auf die Geschwindigkeit zu schauen reicht auch nicht. (Häufige Irrtümer: „Der steilere Strahl landet weiter“; „Der schnellere Strahl landet immer weiter“.)",
      ],
    },
  });
})();
