// FİZİK · atış (Maarif 11) — K14 parti 33, aile-36 (2026-12-13): 3 kolay test kalıbı.
//   1) tamamlayıcı açılı atışlarda uçuş süresi   2) tepe yüksekliğinden uçuş süresi   3) tepe noktasında kinetik enerji
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız benzetimle (tools/solvers-aile36.js) yeniden hesaplar. g = 10 m/s², hava direnci yok.
// sin37° = cos53° = 0,6; cos37° = sin53° = 0,8; sin60° = √3/2 (cos60° = 0,5).
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const D2R = Math.PI / 180;
  const yay = (f, x0, ys, aci, rad, et, dx) => { // açı yayı + etiket (başlangıç noktasında)
    const a = aci * D2R, m = a / 2;
    return f.path(`M ${x0 + rad} ${ys} A ${rad} ${rad} 0 0 0 ${(x0 + rad * Math.cos(a)).toFixed(1)} ${(ys - rad * Math.sin(a)).toFixed(1)}`, "thin") +
      f.text(x0 + (rad + 12) * Math.cos(m) + (dx || 0), ys - (rad + 12) * Math.sin(m), et, { cls: "mut", halo: true });
  };

  // ---------- 1) fiz11-atis-tamamlayici-aci-kolay: θ ve 90°−θ aynı menzil; uçuş süreleri sinüs oranıyla ----------
  // Aynı hızla θ₁ ve 90°−θ₁ açısıyla atılan cisimler aynı menzile düşer; T = 2·v₀·sinθ/g
  const ikiYol = (f, o) => {
    const s = f.svg(340, 190), x0 = o.x0 || 56, R = o.R || 214, yb = 150, th1 = o.th1, th2 = 90 - o.th1, H = (t) => R * Math.tan(t * D2R) / 4;
    s.add(f.atisYorungesi({ x0, yb, R, aci: th1 }), f.atisYorungesi({ x0, yb, R, aci: th2 }));
    const hi = Math.max(th1, th2), lo = Math.min(th1, th2), pt = (t, rad) => [x0 + rad * Math.cos(t * D2R), yb - rad * Math.sin(t * D2R)];
    const arc = (t, rad) => f.path(`M ${x0 + rad} ${yb} A ${rad} ${rad} 0 0 0 ${pt(t, rad)[0].toFixed(1)} ${pt(t, rad)[1].toFixed(1)}`, "thin");
    const l1 = pt(hi + 15, 50), l2 = pt(lo * 0.3, 66);
    s.add(arc(hi, 40), arc(lo, 30), f.text(l1[0], l1[1], hi + "°", { cls: "mut", halo: true }), f.text(l2[0], l2[1], lo + "°", { cls: "mut", halo: true }));
    s.add(f.text(x0 + R / 2, yb - H(th1) - 9, "T₁ = " + f.n(o.T1) + " s", { cls: "b", halo: true }), f.text(x0 + R / 2, yb - H(th2) - 9, "T₂ = ?", { cls: "b", halo: true }));
    s.add(f.dimH(x0, x0 + R, yb + 16, FC(f, "aynı menzil", "same range", "gleiche Reichweite"), true, true));
    if (o.dekor === "kale") s.add(f.line(x0 + R + 6, yb, x0 + R + 6, yb - 30, "ln thick"), f.line(x0 + R + 6, yb - 30, x0 + R + 26, yb - 30, "ln thick"), f.line(x0 + R + 26, yb - 30, x0 + R + 26, yb, "ln thick"), f.top(x0 - 14, yb - 7, 6, ""));
    else if (o.dekor === "hortum") s.add(f.rect(x0 - 40, yb - 12, 28, 12, "obj", 2), f.line(x0 - 12, yb - 8, x0 - 1, yb - 3, "ln thick"), f.rect(x0 + R + 6, yb - 8, 34, 8, "liq", 1));
    else if (o.dekor === "bayrak") s.add(f.bayrak(x0 + R + 8, yb, ""), f.top(x0 - 12, yb - 5, 4, ""));
    else if (o.dekor === "hedef") s.add(f.line(x0 + R + 10, yb, x0 + R + 10, yb - 36, "ln thick"), f.circle(x0 + R + 10, yb - 36, 6), f.insan(x0 - 22, yb, ""));
    else if (o.dekor === "mancinik") s.add(f.line(x0 - 30, yb, x0 - 8, yb - 22, "ln thick"), f.line(x0 - 8, yb - 22, x0 + 4, yb - 16, "ln thick"), f.line(x0 - 4, yb, x0 - 22, yb - 18, "thin"), f.rect(x0 + R + 6, yb - 20, 30, 20, "obj", 2));
    return s;
  };
  const SAT1 = "pick(w, 37, 53)";
  QB.add({
    id: "fiz11-atis-tamamlayici-aci-kolay", subject: "fizik", topic: "atis", grade: 11, level: 1,
    aile: "aile36-atis-tamamlayici", outcome: "FİZ.11.1.3", beceri: ["FBAB10"],
    unit: "s", decimals: 2,
    vars: { w: { values: [1, 2] }, z: { values: [1, 2, 3, 4] }, th1: SAT1, T1: "pick(w, 1.5, 2) * z", T2: "pick(w, 2, 1.5) * z" },
    answer: "T2", distractors: ["T1", "T1 * pick(w, 0.75, 4 / 3)", "T1 * pick(w, 0.8, 0.6)", "T1 * pick(w, 0.6, 0.8)"],
    steps: X((w) => [
      w("Aynı hızla atılan ve açıları birbirini 90°'ye tamamlayan cisimler aynı menzile düşer; uçuş süresi T = 2·v₀·sinθ / g olduğundan T₁ / T₂ = sinθ₁ / sinθ₂ olur (v₀ ve g aynı).",
        "Bodies thrown with the same speed at angles that add up to 90° land at the same range; since T = 2·v₀·sinθ / g, T₁ / T₂ = sinθ₁ / sinθ₂ (same v₀ and g).",
        "Körper, die mit gleichem Betrag der Geschwindigkeit unter Winkeln geworfen werden, die sich zu 90° ergänzen, landen in derselben Weite; wegen T = 2·v₀·sinθ / g gilt T₁ / T₂ = sinθ₁ / sinθ₂ (gleiches v₀ und g)."),
      w("T₂ = T₁ · sin{=90-th1}° / sin{th1}° = {T1} · {=sin(90-th1):1} / {=sin(th1):1} = {=T2:2} s.",
        "T₂ = T₁ · sin{=90-th1}° / sin{th1}° = {T1} · {=sin(90-th1):1} / {=sin(th1):1} = {=T2:2} s.",
        "T₂ = T₁ · sin{=90-th1}° / sin{th1}° = {T1} · {=sin(90-th1):1} / {=sin(th1):1} = {=T2:2} s."),
    ]),
    scenarios: [
      { // k1 futbol, kale arkası
        figure: (v, f) => ikiYol(f, { th1: v.th1, T1: v.T1, x0: 56, R: 214, dekor: "kale" }),
        text: X((w) => w("Bir futbolcu topa aynı hızla önce {th1}° ile, sonra {=90-th1}° ile vuruyor; top her iki atışta da vuruş noktasıyla aynı seviyedeki yere düşüyor (şekil). {th1}° açıyla vurulan topun uçuş süresi {T1} s ise {=90-th1}° açıyla vurulan topun uçuş süresi kaç s'dir? (Hava direnci önemsizdir.)",
          "A footballer kicks a ball with the same speed first at {th1}° and then at {=90-th1}°; both times the ball lands at the same level as the point of the kick (figure). If the flight time of the ball kicked at {th1}° is {T1} s, what is the flight time of the ball kicked at {=90-th1}°, in s? (Ignore air resistance.)",
          "Ein Fußballspieler schießt einen Ball mit gleichem Geschwindigkeitsbetrag zuerst unter {th1}° und dann unter {=90-th1}°; beide Male landet der Ball auf der Höhe des Schusspunkts (Abbildung). Beträgt die Flugzeit des unter {th1}° geschossenen Balls {T1} s, wie groß ist dann die Flugzeit des unter {=90-th1}° geschossenen Balls, in s? (Luftwiderstand vernachlässigen.)")),
      },
      { // k2 bahçe hortumu, su jeti
        figure: (v, f) => ikiYol(f, { th1: v.th1, T1: v.T1, x0: 66, R: 170, dekor: "hortum" }),
        text: X((w) => w("Bahçede bir hortumdan çıkan su jeti, suyun çıkış hızı değişmeden önce {th1}° ile, sonra {=90-th1}° ile tutuluyor; su iki durumda da ağızla aynı seviyedeki havuz kenarına düşüyor (şekil). {th1}° için bir su damlasının havada kalma süresi {T1} s ise {=90-th1}° için havada kalma süresi kaç s'dir?",
          "A water jet from a garden hose is held first at {th1}° and then at {=90-th1}° with the same exit speed; in both cases the water lands on the edge of the pool at the level of the nozzle (figure). If a water drop stays in the air for {T1} s at {th1}°, how long does it stay in the air at {=90-th1}°, in s?",
          "Der Wasserstrahl eines Gartenschlauchs wird bei gleichem Austrittsbetrag der Geschwindigkeit zuerst unter {th1}° und dann unter {=90-th1}° gehalten; in beiden Fällen trifft das Wasser auf den Beckenrand in Höhe der Düse (Abbildung). Bleibt ein Wassertropfen bei {th1}° {T1} s in der Luft, wie lange bleibt er bei {=90-th1}° in der Luft, in s?")),
      },
      { // k3 golf, bayrak
        figure: (v, f) => ikiYol(f, { th1: v.th1, T1: v.T1, x0: 50, R: 244, dekor: "bayrak" }),
        text: X((w) => w("Düz bir golf sahasında bir golfçü topu aynı vuruş hızıyla önce {th1}° ile, sonra {=90-th1}° ile vuruyor; iki vuruşta da top bayrağın bulunduğu aynı deliğe düşüyor (şekil). {th1}° açıyla yapılan vuruşta topun havada kalma süresi {T1} s ise {=90-th1}° açıyla yapılan vuruşta kaç s'dir?",
          "On a level golf course a golfer hits the ball with the same strike speed first at {th1}° and then at {=90-th1}°; in both shots the ball lands in the same hole marked by the flag (figure). If the ball is in the air for {T1} s at {th1}°, how long is it in the air at {=90-th1}°, in s?",
          "Auf einem ebenen Golfplatz schlägt ein Golfer den Ball mit gleicher Abschlaggeschwindigkeit zuerst unter {th1}° und dann unter {=90-th1}°; beide Male landet der Ball im selben Loch mit der Fahne (Abbildung). Ist der Ball bei {th1}° {T1} s in der Luft, wie lange ist er bei {=90-th1}° in der Luft, in s?")),
      },
      { // k4 okçu, hedef
        figure: (v, f) => ikiYol(f, { th1: v.th1, T1: v.T1, x0: 64, R: 200, dekor: "hedef" }),
        text: X((w) => w("Bir okçu, oku aynı hızla iki kez fırlatıyor: önce {th1}° ile, sonra {=90-th1}° ile; her iki ok da okçuyla aynı seviyedeki aynı hedef direğinin dibine saplanıyor (şekil). {th1}° ile atılan okun uçuş süresi {T1} s ise {=90-th1}° ile atılan okun uçuş süresi kaç s'dir?",
          "An archer shoots an arrow twice with the same speed: first at {th1}°, then at {=90-th1}°; both arrows stick into the ground at the foot of the same target post at the archer's level (figure). If the flight time of the arrow shot at {th1}° is {T1} s, what is the flight time of the arrow shot at {=90-th1}°, in s?",
          "Ein Bogenschütze schießt einen Pfeil zweimal mit gleichem Betrag der Geschwindigkeit: zuerst unter {th1}°, dann unter {=90-th1}°; beide Pfeile bohren sich am Fuß desselben Zielpfostens auf der Höhe des Schützen in den Boden (Abbildung). Beträgt die Flugzeit des unter {th1}° geschossenen Pfeils {T1} s, wie groß ist die Flugzeit des unter {=90-th1}° geschossenen Pfeils, in s?")),
      },
      { // k5 mancınık, kale kulesi/ kutu
        figure: (v, f) => ikiYol(f, { th1: v.th1, T1: v.T1, x0: 60, R: 150, dekor: "mancinik" }),
        text: X((w) => w("Bir mancınık, taş mermiyi aynı fırlatma hızıyla önce {th1}° ile, sonra {=90-th1}° ile atıyor; mermi iki atışta da mancınıkla aynı seviyedeki aynı sepete düşüyor (şekil). {th1}° ile atılan merminin uçuş süresi {T1} s ise {=90-th1}° ile atılan merminin uçuş süresi kaç s'dir?",
          "A catapult hurls a stone with the same launch speed first at {th1}° and then at {=90-th1}°; in both shots the stone lands in the same basket at the level of the catapult (figure). If the flight time at {th1}° is {T1} s, what is the flight time at {=90-th1}°, in s?",
          "Ein Katapult schleudert einen Stein mit gleichem Abschussbetrag der Geschwindigkeit zuerst unter {th1}° und dann unter {=90-th1}°; in beiden Schüssen landet der Stein im selben Korb auf Höhe des Katapults (Abbildung). Beträgt die Flugzeit bei {th1}° {T1} s, wie groß ist sie bei {=90-th1}°, in s?")),
      },
    ],
  });

  // ---------- 2) fiz11-atis-tepe-yuksekligi-ucus-suresi-kolay: tepe yüksekliği H → toplam uçuş süresi T = 2·√(2H/g) ----------
  const tepeFig = (f, o) => {
    if (o.dekor === "dusey") return f.dusayAtis({ obj: "top", v0: "", q: "H = " + f.n(o.H) + " m" });
    const s = f.svg(340, 180), x0 = o.x0 || 60, R = o.R || 200, yb = 150, aci = o.aci, Ht = R * Math.tan(aci * D2R) / 4;
    s.add(f.atisYorungesi({ x0, yb, R, aci, olcuH: "H = " + f.n(o.H) + " m" }));
    if (o.dekor === "kale") s.add(f.line(x0 + R + 8, yb, x0 + R + 8, yb - 28, "ln thick"), f.line(x0 + R + 8, yb - 28, x0 + R + 28, yb - 28, "ln thick"), f.line(x0 + R + 28, yb - 28, x0 + R + 28, yb, "ln thick"), f.top(x0 - 14, yb - 7, 6, ""));
    else if (o.dekor === "havuz") s.add(f.rect(x0 - 34, yb - 12, 24, 12, "obj", 2), f.rect(x0 + R + 6, yb - 6, 40, 6, "liq", 1));
    else if (o.dekor === "bayrak") s.add(f.bayrak(x0 + R + 8, yb, ""), f.top(x0 - 12, yb - 5, 4, ""));
    else if (o.dekor === "voleybol") s.add(f.line(x0 + R / 2, yb, x0 + R / 2, yb - 36, "ln thick"), f.line(x0 + R / 2 - 20, yb - 36, x0 + R / 2 + 20, yb - 36, "thin"), f.insan(x0 + R + 34, yb, ""));
    s.add(f.text(x0 + R / 2 + 4, yb - Ht - 10, FC(f, "tepe noktası", "highest point", "höchster Punkt"), { cls: "mut", halo: true }));
    return s;
  };
  QB.add({
    id: "fiz11-atis-tepe-yuksekligi-ucus-suresi-kolay", subject: "fizik", topic: "atis", grade: 11, level: 1,
    aile: "aile36-atis-tepe-sure", outcome: "FİZ.11.1.3", beceri: ["FBAB10"],
    unit: "s", decimals: 1,
    vars: { H: { values: [5, 20, 45, 80, 125] } },
    answer: "2 * sqrt(2 * H / 10)", distractors: ["sqrt(2 * H / 10)", "4 * sqrt(2 * H / 10)", "2 * sqrt(H / 10)", "sqrt(20 * H)"],
    steps: X((w) => [
      w("Cisim fırlatıldığı seviyeye döndüğünde yükselme ve alçalma süreleri eşittir. Tepeden serbest düşme: H = ½·g·t² → t = √(2H/g).",
        "When the body returns to the level it was launched from, the times of rise and fall are equal. Free fall from the top: H = ½·g·t² → t = √(2H/g).",
        "Kehrt der Körper auf die Abwurfhöhe zurück, sind Steig- und Fallzeit gleich. Freier Fall vom Scheitel: H = ½·g·t² → t = √(2H/g)."),
      w("t = √(2 · {H} / 10) = {=sqrt(2*H/10):1} s; toplam uçuş süresi T = 2t = {=2*sqrt(2*H/10):1} s.",
        "t = √(2 · {H} / 10) = {=sqrt(2*H/10):1} s; total flight time T = 2t = {=2*sqrt(2*H/10):1} s.",
        "t = √(2 · {H} / 10) = {=sqrt(2*H/10):1} s; gesamte Flugzeit T = 2t = {=2*sqrt(2*H/10):1} s."),
    ]),
    scenarios: [
      { // k1 futbol topu, eğik atış
        vars: { H: { values: [5, 11.25, 20, 45] } },
        figure: (v, f) => tepeFig(f, { H: v.H, aci: 55, dekor: "kale" }),
        text: X((w) => w("Yerden eğik atılan bir futbol topu yörüngesinin en yüksek noktasında yerden {H} m yüksektedir (şekil) ve atıldığı seviyedeki yere düşüyor. Topun havada kalma süresi kaç s'dir? (g = 10 m/s², hava direnci önemsizdir.)",
          "A football kicked obliquely from the ground is {H} m above the ground at the highest point of its path (figure) and lands at the level it was kicked from. How long is the ball in the air, in s? (g = 10 m/s², ignore air resistance.)",
          "Ein vom Boden schräg geschossener Fußball ist im höchsten Punkt seiner Bahn {H} m über dem Boden (Abbildung) und landet auf der Abschusshöhe. Wie lange ist der Ball in der Luft, in s? (g = 10 m/s², Luftwiderstand vernachlässigen.)")),
      },
      { // k2 düşey yukarı atış
        vars: { H: { values: [5, 20, 45, 80] } },
        figure: (v, f) => tepeFig(f, { H: v.H, dekor: "dusey" }),
        text: X((w) => w("Bir çocuğun düşey yukarı attığı top elinden çıktığı seviyeden en çok {H} m yükseliyor (şekil) ve aynı seviyeye geri dönüyor. Topun havada kalma süresi kaç s'dir? (g = 10 m/s², hava direnci önemsizdir.)",
          "A ball thrown vertically upwards by a child rises at most {H} m above the level of the hand (figure) and returns to the same level. How long is the ball in the air, in s? (g = 10 m/s², ignore air resistance.)",
          "Ein von einem Kind senkrecht nach oben geworfener Ball steigt höchstens {H} m über die Höhe der Hand (Abbildung) und kehrt auf dieselbe Höhe zurück. Wie lange ist der Ball in der Luft, in s? (g = 10 m/s², Luftwiderstand vernachlässigen.)")),
      },
      { // k3 fıskiye
        vars: { H: { values: [5, 11.25, 20, 45] } },
        figure: (v, f) => tepeFig(f, { H: v.H, aci: 60, dekor: "havuz" }),
        text: X((w) => w("Süs havuzundaki bir fıskiyeden eğik fırlayan su jetinin en yüksek noktası, ağız seviyesinden {H} m yüksektedir (şekil); su, ağızla aynı seviyedeki havuz yüzeyine düşüyor. Bir su damlasının havada kalma süresi kaç s'dir? (g = 10 m/s², hava direnci önemsizdir.)",
          "The highest point of the water jet shot obliquely from a fountain in an ornamental pool is {H} m above the level of the nozzle (figure); the water falls back onto the pool surface at nozzle level. How long does a water drop stay in the air, in s? (g = 10 m/s², ignore air resistance.)",
          "Der höchste Punkt des schräg aus einem Springbrunnen in einem Zierbecken schießenden Wasserstrahls liegt {H} m über der Düse (Abbildung); das Wasser fällt auf die Beckenoberfläche in Höhe der Düse zurück. Wie lange bleibt ein Wassertropfen in der Luft, in s? (g = 10 m/s², Luftwiderstand vernachlässigen.)")),
      },
      { // k4 golf
        vars: { H: { values: [5, 11.25, 20, 45] } },
        figure: (v, f) => tepeFig(f, { H: v.H, aci: 45, x0: 70, R: 230, dekor: "bayrak" }),
        text: X((w) => w("Bir golf topu, vuruş noktasıyla aynı seviyedeki deliğe düşerken yörüngesinin en yüksek noktasında vuruş seviyesinden {H} m yüksektedir (şekil). Topun havada kalma süresi kaç s'dir? (g = 10 m/s², hava direnci önemsizdir.)",
          "A golf ball falls into a hole at the level of the point of the strike and is {H} m above this level at the highest point of its path (figure). How long is the ball in the air, in s? (g = 10 m/s², ignore air resistance.)",
          "Ein Golfball fällt in ein Loch auf Höhe des Schlagpunkts und ist im höchsten Punkt seiner Bahn {H} m über dieser Höhe (Abbildung). Wie lange ist der Ball in der Luft, in s? (g = 10 m/s², Luftwiderstand vernachlässigen.)")),
      },
      { // k5 voleybol servisi (file üstünden)
        vars: { H: { values: [5, 11.25, 20, 45] } },
        figure: (v, f) => tepeFig(f, { H: v.H, aci: 50, x0: 92, R: 180, dekor: "voleybol" }),
        text: X((w) => w("Bir sporcunun yüksekten attığı voleybol topu, file üzerinden geçip attığı seviyeye iniyor; yörüngesinin en yüksek noktası bu seviyeden {H} m yukarıdadır (şekil). Topun havada kalma süresi kaç s'dir? (g = 10 m/s², hava direnci önemsizdir.)",
          "A volleyball served by a player passes over the net and comes down to the level it was served from; the highest point of its path is {H} m above this level (figure). How long is the ball in the air, in s? (g = 10 m/s², ignore air resistance.)",
          "Ein von einer Spielerin geschlagener Volleyball fliegt über das Netz und kommt auf die Höhe des Aufschlags zurück; der höchste Punkt seiner Bahn liegt {H} m über dieser Höhe (Abbildung). Wie lange ist der Ball in der Luft, in s? (g = 10 m/s², Luftwiderstand vernachlässigen.)")),
      },
    ],
  });

  // ---------- 3) fiz11-atis-tepe-kinetik-enerji-kolay: eğik atışta tepe noktasında E_k = ½·m·(v₀·cosθ)² ----------
  const tepeEFig = (f, o) => {
    const s = f.svg(340, 180), x0 = 74, R = 200, yb = 160, h0 = o.h0 || 0, aci = o.aci, ys = yb - h0, ra = aci * D2R;
    s.add(f.atisYorungesi({ x0, yb, R, aci, h0, adAci: aci + "°" }));
    const tx = x0 + 40 * Math.cos(ra), ty = ys - 40 * Math.sin(ra);
    s.add(f.arrow(x0, ys, tx, ty, "acc", 8), f.text(tx - 18, ty - 15, "v₀ = " + f.n(o.v) + " m/s", { cls: "b", halo: true }));
    const ta = Math.tan(ra), c = h0 + R * ta, ut = 0.5 * (R * ta) / c, xt = x0 + R * ut, yt = ys - R * ta * ut + c * ut * ut;
    s.add(f.dot(xt, yt, 3), f.arrow(xt - 20, yt, xt + 24, yt, "acc", 8), f.text(xt + 2, yt - 12, FC(f, "tepe: v_x", "top: v_x", "Scheitel: v_x"), { cls: "b", halo: true }));
    if (o.dekor === "top") s.add(f.top(x0 - 14, yb - 6, 5, ""));
    else if (o.dekor === "ok") s.add(f.insan(x0 - 34, yb, ""), f.path(`M ${x0 - 20} ${yb - 38} q 10 12 0 24`, "ln"), f.line(x0 - 20, yb - 38, x0 - 20, yb - 14, "thin"));
    else if (o.dekor === "mizrak") s.add(f.insan(x0 - 50, yb, ""), f.line(x0 - 42, yb - 28, x0 - 42 + 26 * Math.cos(ra), yb - 28 - 26 * Math.sin(ra), "ln thick"), f.dashed(x0 - 28, yb, x0 - 28, yb - 14));
    else if (o.dekor === "top2") s.add(f.circle(x0 - 18, ys - 6, 6), f.line(x0 - 30, ys - 12, x0 - 6, ys - 12, "ln thick"));
    else if (o.dekor === "voley") s.add(f.rect(x0 + R + 6, yb - 24, 30, 24, "obj", 2));
    return s;
  };
  QB.add({
    id: "fiz11-atis-tepe-kinetik-enerji-kolay", subject: "fizik", topic: "atis", grade: 11, level: 1,
    aile: "aile36-atis-tepe-enerji", outcome: "FİZ.11.1.3", beceri: ["FBAB10"],
    unit: "J", decimals: 1,
    steps: X((w) => [
      w("Eğik atışta yatay hız sabittir: v_x = v₀·cosθ. Tepe noktasında düşey hız sıfırdır, hız yalnız v_x'tir.",
        "In oblique projection the horizontal velocity is constant: v_x = v₀·cosθ. At the highest point the vertical velocity is zero, so the speed equals v_x.",
        "Beim schrägen Wurf ist die waagerechte Geschwindigkeit konstant: v_x = v₀·cosθ. Im höchsten Punkt ist die senkrechte Geschwindigkeit null, der Betrag der Geschwindigkeit ist also v_x."),
      w("v_x = {v} · {c} = {=v*c:1} m/s; E_k = ½ · {m} · {=v*c:1}² = {=0.5*m*(v*c)^2:1} J.",
        "v_x = {v} · {c} = {=v*c:1} m/s; E_k = ½ · {m} · {=v*c:1}² = {=0.5*m*(v*c)^2:1} J.",
        "v_x = {v} · {c} = {=v*c:1} m/s; E_k = ½ · {m} · {=v*c:1}² = {=0.5*m*(v*c)^2:1} J."),
    ]),
    scenarios: [
      { // k1 futbol topu 37°
        vars: { m: { values: [0.4, 0.5] }, v: { values: [20, 25, 30] }, th: { values: [37] }, c: { values: [0.8] }, sn: { values: [0.6] } },
        answer: "0.5 * m * (v * c) ^ 2", distractors: ["0.5 * m * v ^ 2", "0.5 * m * v ^ 2 * c", "0.5 * m * v ^ 2 * sn ^ 2", "0.25 * m * v ^ 2"],
        figure: (v, f) => tepeEFig(f, { v: v.v, aci: 37, dekor: "top" }),
        text: X((w) => w("Kütlesi {m} kg olan bir futbol topu yerden yatayla 37° açı yapacak biçimde {v} m/s hızla atılıyor (şekil). Topun yörüngesinin en yüksek noktasındaki kinetik enerjisi kaç J'dür? (Hava direnci önemsizdir; sin37° = 0,6, cos37° = 0,8.)",
          "A football of mass {m} kg is thrown from the ground at an angle of 37° above the horizontal with a speed of {v} m/s (figure). What is its kinetic energy at the highest point of its path, in J? (Ignore air resistance; sin37° = 0.6, cos37° = 0.8.)",
          "Ein Fußball der Masse {m} kg wird vom Boden unter 37° zur Waagerechten mit {v} m/s geworfen (Abbildung). Wie groß ist seine kinetische Energie im höchsten Punkt der Bahn, in J? (Luftwiderstand vernachlässigen; sin37° = 0,6, cos37° = 0,8.)")),
      },
      { // k2 ok, 53° (okçu)
        vars: { m: { values: [0.05, 0.1] }, v: { values: [30, 40, 50] }, th: { values: [53] }, c: { values: [0.6] }, sn: { values: [0.8] } },
        answer: "0.5 * m * (v * c) ^ 2", distractors: ["0.5 * m * v ^ 2", "0.5 * m * v ^ 2 * c", "0.5 * m * v ^ 2 * sn ^ 2", "0.25 * m * v ^ 2"],
        figure: (v, f) => tepeEFig(f, { v: v.v, aci: 53, dekor: "ok" }),
        text: X((w) => w("Kütlesi {m} kg olan bir ok, bir okçu tarafından yatayla 53° açı yapacak biçimde {v} m/s hızla fırlatılıyor (şekil). Okun yörüngesinin en yüksek noktasındaki kinetik enerjisi kaç J'dür? (Hava direnci önemsizdir; sin53° = 0,8, cos53° = 0,6.)",
          "An arrow of mass {m} kg is shot by an archer at an angle of 53° above the horizontal with a speed of {v} m/s (figure). What is its kinetic energy at the highest point of its path, in J? (Ignore air resistance; sin53° = 0.8, cos53° = 0.6.)",
          "Ein Pfeil der Masse {m} kg wird von einem Bogenschützen unter 53° zur Waagerechten mit {v} m/s abgeschossen (Abbildung). Wie groß ist seine kinetische Energie im höchsten Punkt der Bahn, in J? (Luftwiderstand vernachlässigen; sin53° = 0,8, cos53° = 0,6.)")),
      },
      { // k3 top gülle, uçurum kenarından 60°
        vars: { m: { values: [4, 5] }, v: { values: [20, 30, 40] }, th: { values: [60] }, c: { values: [0.5] }, sn: { values: [0.866] } },
        answer: "0.5 * m * (v * c) ^ 2", distractors: ["0.5 * m * v ^ 2", "0.5 * m * v ^ 2 * sn ^ 2", "0.5 * m * v ^ 2 * sn", "0.5 * m * v ^ 2 * c"],
        figure: (v, f) => tepeEFig(f, { v: v.v, aci: 60, h0: 40, dekor: "top2" }),
        text: X((w) => w("Bir kale surunun tepesinden, sur dibinden 40 m yükseklikteki bir noktadan, kütlesi {m} kg olan bir gülle yatayla 60° açı yapacak biçimde {v} m/s hızla atılıyor (şekil). Güllenin yörüngesinin en yüksek noktasındaki kinetik enerjisi kaç J'dür? (Hava direnci önemsizdir; cos60° = 0,5.)",
          "A cannonball of mass {m} kg is fired from the top of a castle wall, from a point 40 m above the foot of the wall, at an angle of 60° above the horizontal with a speed of {v} m/s (figure). What is its kinetic energy at the highest point of its path, in J? (Ignore air resistance; cos60° = 0.5.)",
          "Von der Mauerkrone einer Burg, aus 40 m Höhe über dem Mauerfuß, wird eine Kanonenkugel der Masse {m} kg unter 60° zur Waagerechten mit {v} m/s abgefeuert (Abbildung). Wie groß ist ihre kinetische Energie im höchsten Punkt der Bahn, in J? (Luftwiderstand vernachlässigen; cos60° = 0,5.)")),
      },
      { // k4 cirit (mızrak), 37°
        vars: { m: { values: [0.8] }, v: { values: [20, 25, 30] }, th: { values: [37] }, c: { values: [0.8] }, sn: { values: [0.6] } },
        answer: "0.5 * m * (v * c) ^ 2", distractors: ["0.5 * m * v ^ 2", "0.5 * m * v ^ 2 * c", "0.5 * m * v ^ 2 * sn ^ 2", "0.25 * m * v ^ 2"],
        figure: (v, f) => tepeEFig(f, { v: v.v, aci: 37, dekor: "mizrak" }),
        text: X((w) => w("Bir cirit sporcusu kütlesi {m} kg olan mızrağı yerden yatayla 37° açıyla {v} m/s hızla fırlatıyor (şekil). Mızrağın en yüksek noktasındaki kinetik enerjisi kaç J'dür? (Mızrak nokta cisim sayılır, hava direnci önemsizdir; sin37° = 0,6, cos37° = 0,8.)",
          "A javelin thrower throws a javelin of mass {m} kg from the ground at 37° above the horizontal with a speed of {v} m/s (figure). What is its kinetic energy at the highest point of its path, in J? (Treat the javelin as a point body, ignore air resistance; sin37° = 0.6, cos37° = 0.8.)",
          "Ein Speerwerfer wirft einen Speer der Masse {m} kg vom Boden unter 37° zur Waagerechten mit {v} m/s (Abbildung). Wie groß ist seine kinetische Energie im höchsten Punkt der Bahn, in J? (Den Speer als Massenpunkt behandeln, Luftwiderstand vernachlässigen; sin37° = 0,6, cos37° = 0,8.)")),
      },
      { // k5 voleybol, 53°, kasaya düşen
        vars: { m: { values: [0.25, 0.3] }, v: { values: [15, 20, 25] }, th: { values: [53] }, c: { values: [0.6] }, sn: { values: [0.8] } },
        answer: "0.5 * m * (v * c) ^ 2", distractors: ["0.5 * m * v ^ 2", "0.5 * m * v ^ 2 * c", "0.5 * m * v ^ 2 * sn ^ 2", "0.25 * m * v ^ 2"],
        figure: (v, f) => tepeEFig(f, { v: v.v, aci: 53, dekor: "voley" }),
        text: X((w) => w("Kütlesi {m} kg olan bir voleybol topu, bir sporcu tarafından yerden yatayla 53° açıyla {v} m/s hızla yukarı doğru vuruluyor ve yerdeki bir kasaya düşüyor (şekil). Topun en yüksek noktadaki kinetik enerjisi kaç J'dür? (Hava direnci önemsizdir; sin53° = 0,8, cos53° = 0,6.)",
          "A volleyball of mass {m} kg is hit upwards from the ground by a player at 53° above the horizontal with a speed of {v} m/s and lands in a crate on the ground (figure). What is its kinetic energy at the highest point, in J? (Ignore air resistance; sin53° = 0.8, cos53° = 0.6.)",
          "Ein Volleyball der Masse {m} kg wird von einer Spielerin vom Boden unter 53° zur Waagerechten mit {v} m/s nach oben geschlagen und fällt in eine Kiste am Boden (Abbildung). Wie groß ist seine kinetische Energie im höchsten Punkt, in J? (Luftwiderstand vernachlässigen; sin53° = 0,8, cos53° = 0,6.)")),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
