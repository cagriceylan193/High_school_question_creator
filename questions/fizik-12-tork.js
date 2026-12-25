// FİZİK · 12. sınıf tork — yeni kalıplar (#225, dal gelistirme/225-12-fizik-2).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. g = 10 m/s² alınır.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-fizik-12-tork.js) yeniden hesaplar.
// Şekil yardımcıları bu dosyanın içindedir (figures.js'e dokunulmaz).
(function () {
  "use strict";
  const { FC } = QB.ORTAK;
  // Metin, çözüm ve alt soru yazılarında "E_k", "c_su" gibi yazımlar alt simgeye çevrilir ({…} yer tutucularına dokunulmaz)
  const altSimge = (o) => typeof o === "string" ? o.replace(/(\{[^{}]*\})|([A-Za-zΑ-Ωα-ωΔ])_([\p{L}\d]+)/gu, (m, b, h, i) => b || `${h}<sub>${i}</sub>`)
    : Array.isArray(o) ? o.map(altSimge) : Object.fromEntries(Object.entries(o).map(([k, v]) => [k, altSimge(v)]));
  const X = (fn) => altSimge(QB.ORTAK.X(fn)), L3 = (...a) => altSimge(QB.ORTAK.L3(...a));
  const H = (f, x, y, s, o) => f.text(x, y, s, Object.assign({ halo: true }, o || {}));
  const isInt = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;
  const dist = (exprs, k = 0) => { const f = Math.pow(10, k), out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`); return out; };
  void X; void FC; void L3; void H; void isInt; void dist;

  // ===== KALIPLAR BURAYA (aile başına bir blok) =====

  // =====================================================================================
  // Aile "t12b-disli" (12 | tork): dişli çark / zincir aktarımı — tork, diş sayısı, çevresel kuvvet (FİZ.12.1.1)
  // =====================================================================================
  // Dişli çizimi: n dişli, r yarıçaplı (px) çark; (cx, cy) merkez.
  const disCark = (f, cx, cy, r, n) => {
    const nd = Math.max(6, Math.round(n / 2)), pts = [];
    for (let i = 0; i < nd; i++) for (const [da, rr] of [[0, r - 3], [0.25, r + 3], [0.55, r + 3], [0.8, r - 3]]) { const a = (i + da) / nd * 2 * Math.PI; pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]); }
    return f.poly(pts) + f.dot(cx, cy, 3);
  };
  // Şekil: sade düzen; sayılar altta iki satır bilgi çubuğunda, geometride yalnız kısa simgeler (F, ℓ, R, 1, 2).
  // o: {k (düzenek 1-5), unk (N₂ bilinmiyor: yer tutucu çark), girisSatir (ikinci satır etiketi yerine)}
  const disliFig = (v, f, o) => {
    const k = o.k, sc = { 1: 0.62, 2: 0.6, 3: 0.8, 4: 0.7, 5: 0.6 }[k], sc2 = { 1: 0.62, 2: 0.6, 3: 0.55, 4: 0.5, 5: 0.6 }[k];
    const r1 = v.N1 * sc, r2 = o.unk ? { 1: 14, 2: 15, 3: 36, 4: 44, 5: 12 }[k] : v.N2 * sc2, s = f.svg(340, 198), cy = 62, cm = (x) => f.n(x) + " cm";
    const dis2 = (o.unk ? "N₂ = ?" : "N₂ = " + f.n(v.N2));
    const alt1 = "N₁ = " + f.n(v.N1) + ", " + dis2;
    const alt2 = (k === 4 ? "τ = " + f.n(v.T) + " N·m" : "F = " + f.n(v.F) + " N, ℓ = " + cm(v.lc)) + ", R = " + cm(v.Rcm);
    const tag = (x, y, t) => H(f, x, y, t, { cls: "b", size: 12 });
    const crank = (c1x, len) => { // dişli 1'in soluna yatay kol; ucundan aşağı dik kuvvet
      const tx = c1x - len;
      return f.line(tx, cy, c1x, cy, "ln thick") + f.rect(tx - 4, cy - 4, 8, 8, "obj") + f.arrow(tx, cy + 8, tx, cy + 38, "acc", 8) + H(f, tx + 10, cy + 26, "F", { cls: "b", a: "start" }) + H(f, tx + 16, cy - 12, "ℓ", { cls: "b" });
    };
    const base = () => s.add(H(f, 170, 168, alt1, { size: 12 }), H(f, 170, 186, alt2, { size: 12, cls: "mut" }));
    if (k === 1) { // bisiklet
      const len = r1 + 26, c1 = [24 + len, cy], c2 = [252, cy], Rw = 54;
      s.add(f.circle(c2[0], cy, Rw, "ghost"), disCark(f, c1[0], cy, r1, v.N1), disCark(f, c2[0], cy, r2, o.unk ? 22 : v.N2),
        f.line(c1[0], cy - r1, c2[0], cy - r2), f.line(c1[0], cy + r1, c2[0], cy + r2), crank(c1[0], len),
        f.line(c2[0], cy, c2[0] + Rw, cy, "dash"), H(f, c2[0] + Rw / 2, cy - 12, "R", { cls: "b" }), tag(c1[0] + 8, cy + r1 + 14, "1"), tag(c2[0], cy + Rw + 12, "2"));
      return base();
    }
    if (k === 2) { // el matkabı
      const len = r1 + 26, c1 = [24 + len, cy], c2 = [24 + len + r1 + r2, cy];
      s.add(disCark(f, c1[0], cy, r1, v.N1), disCark(f, c2[0], cy, r2, o.unk ? 12 : v.N2), crank(c1[0], len),
        f.line(c2[0], cy, 286, cy, "ln thick"), f.poly([[286, cy - 6], [312, cy], [286, cy + 6]]),
        f.circle(300, 112, 14, "ghost"), f.line(300, 112, 314, 112, "dash"), H(f, 307, 98, "R", { cls: "b" }), tag(c1[0] + 8, cy + r1 + 14, "1"), tag(c2[0] + 6, cy + r2 + 14, "2"));
      return base();
    }
    if (k === 3) { // el vinci
      const len = r1 + 26, c1 = [24 + len, cy], c2 = [24 + len + r1 + r2, cy], Rp = Math.round(r2 * 0.55);
      const xd = c2[0] + r2 + 6;
      s.add(disCark(f, c2[0], cy, r2, o.unk ? 60 : v.N2), disCark(f, c1[0], cy, r1, v.N1), crank(c1[0], len),
        f.line(c2[0], cy, xd + 8, cy, "ln thick"), f.rect(xd, cy - Rp, 16, 2 * Rp, "obj"), f.line(xd + 16, cy + Rp, xd + 16, 132), f.nesne("weight", xd, 132, 32, 26, ""),
        f.line(xd + 8, cy, xd + 8, cy - Rp, "dash"), H(f, xd + 30, cy - Rp / 2, "R", { cls: "b", size: 11 }), tag(c1[0] - 4, cy + r1 + 14, "1"), tag(c2[0], cy + r2 + 14, "2"));
      return base();
    }
    if (k === 4) { // motorlu kepenk
      const c1 = [78, cy], c2 = [78 + r1 + r2, cy], Rp = Math.round(r2 * 0.5), xd = 78 + r1 + r2 + r2 + 6;
      s.add(f.rect(4, cy - 14, 42, 28, "obj"), H(f, 25, cy, FC(f, "motor", "motor", "Motor"), { size: 10 }), f.line(46, cy, c1[0], cy, "ln thick"),
        disCark(f, c2[0], cy, r2, o.unk ? 60 : v.N2), disCark(f, c1[0], cy, r1, v.N1), f.line(c2[0], cy, xd + 8, cy, "ln thick"),
        f.rect(xd, cy - Rp, 16, 2 * Rp, "obj"), f.line(xd + 16, cy + Rp, xd + 16, 140), f.line(xd - 4, 140, xd + 36, 140, "ln thick"),
        f.line(xd + 8, cy, xd + 8, cy - Rp, "dash"), H(f, xd + 30, cy - Rp / 2, "R", { cls: "b", size: 11 }), tag(c1[0], cy + r1 + 14, "1"), tag(c2[0], cy + r2 + 14, "2"));
      return base();
    }
    const len = r1 + 26, c1 = [24 + len, cy], c2 = [24 + len + r1 + r2, cy]; // kahve değirmeni
    s.add(disCark(f, c1[0], cy, r1, v.N1), disCark(f, c2[0], cy, r2, o.unk ? 12 : v.N2), crank(c1[0], len),
      f.line(c2[0], cy, c2[0], 112, "ln thick"), f.rect(c2[0] - 30, 112, 60, 46, "obj", 4), f.poly([[c2[0] - 18, 118], [c2[0] + 18, 118], [c2[0], 148]], "ghost"),
      f.line(c2[0], 130, c2[0] + 18, 130, "dash"), H(f, c2[0] + 38, 130, "R", { cls: "b" }), tag(c1[0] + 8, cy + r1 + 14, "1"), tag(c2[0] + 12, cy + r2 + 12, "2"));
    return base();
  };

  // cihaz tablosu: rastgele değer kümeleri, giriş torku ifadesi ve tr/en/de tanıtım cümlesi (aynı model, ayrı düzenek)
  const DA = {
    1: { v: { F: { values: [150, 200, 250, 300] }, lc: { values: [16, 17, 18, 20] }, N1: { values: [36, 44, 48, 52] }, N2: { values: [12, 16, 18, 22] }, Rcm: { values: [33, 34, 35] }, eta: { values: [90, 92, 95] }, rpm: { values: [40, 50, 60, 80] }, t1: "F * lc / 100" },
      tr: "Bir bisiklette pedal kolu {lc} cm'dir; sürücü pedala dik biçimde {F} N kuvvet uygular. Pedal çarkı (ön dişli) {N1}, arka dişli {N2} dişlidir ve ikisi zincirle bağlıdır; arka dişli, yarıçapı {Rcm} cm olan arka tekerle aynı eksendedir.",
      en: "On a bicycle the pedal crank is {lc} cm long and the rider pushes the pedal with a perpendicular force of {F} N. The chainring (front sprocket) has {N1} teeth, the rear sprocket has {N2} teeth, they are joined by a chain, and the rear sprocket shares its axle with the rear wheel of radius {Rcm} cm.",
      de: "An einem Fahrrad ist die Tretkurbel {lc} cm lang, und der Fahrer tritt senkrecht mit {F} N auf das Pedal. Das Kettenblatt (vorn) hat {N1} Zähne, das hintere Ritzel {N2} Zähne, beide sind durch eine Kette verbunden; das Ritzel sitzt auf der Achse des Hinterrads mit dem Radius {Rcm} cm." },
    2: { v: { F: { values: [20, 25, 30, 40] }, lc: { values: [8, 10, 12, 15] }, N1: { values: [40, 48, 60] }, N2: { values: [10, 12, 15, 16] }, Rcm: { values: [0.3, 0.4, 0.5] }, eta: { values: [80, 85, 90] }, rpm: { values: [60, 90, 120] }, t1: "F * lc / 100" },
      tr: "Bir el matkabında kol {lc} cm'dir ve el koluna dik {F} N kuvvet uygular. Kolun bağlı olduğu büyük çark {N1}, uç mili üzerindeki küçük çark {N2} dişlidir ve çarklar doğrudan birbirine geçer; matkap ucunun yarıçapı {Rcm} cm'dir.",
      en: "In a hand drill the handle is {lc} cm long and the hand pushes perpendicular to it with {F} N. The large wheel on the handle has {N1} teeth, the small wheel on the bit shaft has {N2} teeth, they mesh directly, and the drill bit has a radius of {Rcm} cm.",
      de: "Bei einer Handbohrmaschine ist die Kurbel {lc} cm lang, und die Hand drückt senkrecht dazu mit {F} N. Das große Rad an der Kurbel hat {N1} Zähne, das kleine Rad auf der Bohrerwelle {N2} Zähne, beide greifen direkt ineinander; der Bohrer hat den Radius {Rcm} cm." },
    3: { v: { F: { values: [80, 100, 120, 150] }, lc: { values: [30, 35, 40] }, N1: { values: [12, 15, 16, 20] }, N2: { values: [48, 60, 72, 80] }, Rcm: { values: [8, 10, 12] }, eta: { values: [75, 80, 85] }, rpm: { values: [30, 40, 50] }, t1: "F * lc / 100" },
      tr: "Bir el vincinde kolun uzunluğu {lc} cm'dir ve kola dik {F} N kuvvet uygulanır. Kolun bağlı olduğu küçük dişli {N1}, halat tamburunun eksenindeki büyük dişli {N2} dişlidir; tamburun yarıçapı {Rcm} cm'dir.",
      en: "On a hand winch the crank is {lc} cm long and is pushed perpendicular to it with {F} N. The small gear on the crank has {N1} teeth, the large gear on the rope drum's axle has {N2} teeth, and the drum has a radius of {Rcm} cm.",
      de: "An einer Handwinde ist die Kurbel {lc} cm lang und wird senkrecht mit {F} N gedrückt. Das kleine Zahnrad an der Kurbel hat {N1} Zähne, das große Zahnrad auf der Achse der Seiltrommel {N2} Zähne; die Trommel hat den Radius {Rcm} cm." },
    4: { v: { T: { values: [2, 3, 4, 5] }, N1: { values: [12, 15, 16, 20] }, N2: { values: [60, 75, 80, 100] }, Rcm: { values: [8, 9, 10] }, eta: { values: [85, 90, 95] }, rpm: { values: [60, 90, 120] }, t1: "T" },
      tr: "Motorlu bir kepenkte motorun mil torku {T} N·m'dir. Motor milindeki küçük dişli {N1}, kepenk rulosunun eksenindeki büyük dişli {N2} dişlidir; rulonun yarıçapı {Rcm} cm'dir.",
      en: "In a motorised roller shutter the motor shaft torque is {T} N·m. The small gear on the motor shaft has {N1} teeth, the large gear on the shutter roll's axle has {N2} teeth, and the roll has a radius of {Rcm} cm.",
      de: "Bei einem motorisierten Rollladen beträgt das Wellendrehmoment des Motors {T} N·m. Das kleine Zahnrad auf der Motorwelle hat {N1} Zähne, das große Zahnrad auf der Achse der Rollladenwelle {N2} Zähne; die Welle hat den Radius {Rcm} cm." },
    5: { v: { F: { values: [10, 12, 15, 20] }, lc: { values: [8, 10, 12] }, N1: { values: [30, 36, 40] }, N2: { values: [10, 12, 15] }, Rcm: { values: [1.5, 2, 2.5] }, eta: { values: [80, 85, 90] }, rpm: { values: [60, 80, 100] }, t1: "F * lc / 100" },
      tr: "Elle çevrilen bir kahve değirmeninde kol {lc} cm'dir ve kola dik {F} N kuvvet uygulanır. Kolun çarkı {N1}, öğütücü konik milin çarkı {N2} dişlidir ve çarklar birbirine geçer; öğütücünün etkin yarıçapı {Rcm} cm'dir.",
      en: "In a hand-cranked coffee grinder the crank is {lc} cm long and is pushed perpendicular to it with {F} N. The crank wheel has {N1} teeth, the wheel on the burr shaft has {N2} teeth, they mesh, and the effective burr radius is {Rcm} cm.",
      de: "An einer handbetriebenen Kaffeemühle ist die Kurbel {lc} cm lang und wird senkrecht mit {F} N gedrückt. Das Kurbelrad hat {N1} Zähne, das Rad auf der Mahlwelle {N2} Zähne, beide greifen ineinander; der wirksame Mahlradius beträgt {Rcm} cm." },
  };
  const dKurgu = (k, q, extra) => {
    const d = DA[k], v = Object.assign({}, d.v, { t2: "t1 * N2 / N1" }, extra.vars || {});
    return Object.assign({
      vars: v, figure: (vv, f) => disliFig(vv, f, { k, unk: !!extra.unk }),
      text: X((w) => w(d.tr + " " + q.tr, d.en + " " + q.en, d.de + " " + q.de)),
      steps: X((w) => q.s(k, w)),
    }, extra.rest || {});
  };
  const DAk = (k, q, extra) => { const o = dKurgu(k, q, extra); return o; };
  const disliOnek = (k) => (k === 4 ? "T" : "F");
  void disliOnek; void DAk;
  const nz = (e) => isInt(e, 2);
  const gG = (k, w) => (k === 4 ? w("Giriş torku motor torkudur: τ₁ = {T} N·m.", "The input torque is the motor torque: τ₁ = {T} N·m.", "Das Eingangsdrehmoment ist das Motordrehmoment: τ₁ = {T} N·m.")
    : w("Giriş torku τ₁ = F·ℓ = {F} · {=lc/100} = {t1} N·m.", "Input torque τ₁ = F·ℓ = {F} · {=lc/100} = {t1} N·m.", "Eingangsdrehmoment τ₁ = F·ℓ = {F} · {=lc/100} = {t1} N·m."));

  // --- kolay: sürülen dişli torku
  const gQ1 = { s: (k, w) => [gG(k, w), w("Dişlilerde çevresel kuvvet ortaktır ve yarıçap diş sayısıyla orantılıdır: τ₂/τ₁ = N₂/N₁. τ₂ = {t1} · {N2} / {N1} = {y} N·m.", "The tooth force is common and the radius is proportional to the tooth count: τ₂/τ₁ = N₂/N₁. τ₂ = {t1} · {N2} / {N1} = {y} N·m.", "Die Zahnkraft ist gemeinsam und der Radius ist proportional zur Zähnezahl: τ₂/τ₁ = N₂/N₁. τ₂ = {t1} · {N2} / {N1} = {y} N·m.")], tr: "Dişliler arasında kayıp yoktur. Sürülen dişlinin (arka dişli, küçük çark, büyük dişli ya da rulo dişlisi) milindeki tork kaç N·m'dir?", en: "There are no losses between the gears. What is the torque, in N·m, on the shaft of the driven gear (rear sprocket, small wheel, large gear or roll gear)?", de: "Zwischen den Zahnrädern gibt es keine Verluste. Wie groß ist das Drehmoment in N·m an der Welle des angetriebenen Zahnrads (Ritzel, kleines Rad, großes Zahnrad bzw. Wellenrad)?" };
  const gDist1 = ["t1 * N1 / N2", "t1", "t1 * (N1 + N2) / N1", "t1 * N2 / (N1 + N2)"];
  QB.add({
    id: "fiz12-tork-t12b-disli-cikis-kolay", subject: "fizik", topic: "tork", grade: 12, level: 1, aile: "t12b-disli", outcome: "FİZ.12.1.1",
    unit: "N·m", decimals: 2,
    scenarios: [1, 2, 3, 4, 5].map((k) => Object.assign(dKurgu(k, gQ1, { vars: { y: "t1 * N2 / N1" } }), {
      where: [nz("y"), ...dist(["y", ...gDist1], 2)], answer: "y", distractors: gDist1,
    })),
  });


  // --- orta (ters soru): gereken diş sayısı
  const DAo = {
    1: ["Bir bisiklette pedal kolu {lc} cm'dir ve sürücü pedala dik {F} N kuvvet uygular. Pedal çarkı {N1} dişlidir ve zincirle arka dişliye bağlıdır.", "On a bicycle the pedal crank is {lc} cm long and the rider pushes the pedal perpendicularly with {F} N. The chainring has {N1} teeth and is joined by a chain to the rear sprocket.", "An einem Fahrrad ist die Tretkurbel {lc} cm lang, und der Fahrer tritt senkrecht mit {F} N auf das Pedal. Das Kettenblatt hat {N1} Zähne und ist über eine Kette mit dem hinteren Ritzel verbunden."],
    2: ["Bir el matkabında kol {lc} cm'dir ve el koluna dik {F} N kuvvet uygular. Kolun bağlı olduğu büyük çark {N1} dişlidir ve uç milindeki küçük çarka geçer.", "In a hand drill the handle is {lc} cm long and the hand pushes perpendicular to it with {F} N. The large wheel on the handle has {N1} teeth and meshes with the small wheel on the bit shaft.", "Bei einer Handbohrmaschine ist die Kurbel {lc} cm lang, und die Hand drückt senkrecht dazu mit {F} N. Das große Rad an der Kurbel hat {N1} Zähne und greift in das kleine Rad auf der Bohrerwelle."],
    3: ["Bir el vincinde kolun uzunluğu {lc} cm'dir ve kola dik {F} N kuvvet uygulanır. Kolun bağlı olduğu küçük dişli {N1} dişlidir ve tambur eksenindeki büyük dişliyi çevirir.", "On a hand winch the crank is {lc} cm long and is pushed perpendicular to it with {F} N. The small gear on the crank has {N1} teeth and turns the large gear on the drum axle.", "An einer Handwinde ist die Kurbel {lc} cm lang und wird senkrecht mit {F} N gedrückt. Das kleine Zahnrad an der Kurbel hat {N1} Zähne und dreht das große Zahnrad auf der Trommelachse."],
    4: ["Motorlu bir kepenkte motorun mil torku {T} N·m'dir. Motor milindeki küçük dişli {N1} dişlidir ve rulo eksenindeki büyük dişliyi çevirir.", "In a motorised roller shutter the motor shaft torque is {T} N·m. The small gear on the motor shaft has {N1} teeth and turns the large gear on the roll's axle.", "Bei einem motorisierten Rollladen beträgt das Wellendrehmoment des Motors {T} N·m. Das kleine Zahnrad auf der Motorwelle hat {N1} Zähne und dreht das große Zahnrad auf der Achse der Rollladenwelle."],
    5: ["Elle çevrilen bir kahve değirmeninde kol {lc} cm'dir ve kola dik {F} N kuvvet uygulanır. Kolun çarkı {N1} dişlidir ve öğütücü milindeki çarka geçer.", "In a hand-cranked coffee grinder the crank is {lc} cm long and is pushed perpendicular to it with {F} N. The crank wheel has {N1} teeth and meshes with the wheel on the burr shaft.", "An einer handbetriebenen Kaffeemühle ist die Kurbel {lc} cm lang und wird senkrecht mit {F} N gedrückt. Das Kurbelrad hat {N1} Zähne und greift in das Rad auf der Mahlwelle."],
  };
  const gDistO = ["N1 * N1 / N2", "N1 + N2", "N2 * N2 / N1", "abs(N1 - N2)"];
  QB.add({
    id: "fiz12-tork-t12b-disli-orta", subject: "fizik", topic: "tork", grade: 12, level: 2, aile: "t12b-disli", outcome: "FİZ.12.1.1",
    unit: "", decimals: 0,
    scenarios: [1, 2, 3, 4, 5].map((k) => {
      const d = DA[k], q = { tr: "Dişliler arasında kayıp yoktur ve sürülen dişlinin milinde τ₂ = {t2} N·m tork elde edilmek isteniyor. Sürülen dişlinin diş sayısı kaç olmalıdır?", en: "There are no losses between the gears and a torque of τ₂ = {t2} N·m is wanted on the shaft of the driven gear. How many teeth must the driven gear have?", de: "Zwischen den Zahnrädern gibt es keine Verluste, und an der Welle des angetriebenen Zahnrads soll ein Drehmoment von τ₂ = {t2} N·m entstehen. Wie viele Zähne muss das angetriebene Zahnrad haben?" };
      return {
        vars: Object.assign({}, d.v, { t2: "t1 * N2 / N1", y: "N2" }), where: [nz("t2"), ...dist(["y", ...gDistO])], answer: "y", distractors: gDistO,
        figure: (vv, f) => disliFig(vv, f, { k, unk: true }), text: X((w) => w(DAo[k][0] + " " + q.tr, DAo[k][1] + " " + q.en, DAo[k][2] + " " + q.de)),
        steps: X((w) => [gG(k, w), w("Kayıpsız aktarımda τ₂/τ₁ = N₂/N₁ olduğundan N₂ = N₁·τ₂/τ₁ = {N1} · {t2} / {t1}.", "With no losses τ₂/τ₁ = N₂/N₁, so N₂ = N₁·τ₂/τ₁ = {N1} · {t2} / {t1}.", "Ohne Verluste gilt τ₂/τ₁ = N₂/N₁, also N₂ = N₁·τ₂/τ₁ = {N1} · {t2} / {t1}."), w("N₂ = {y} diş.", "N₂ = {y} teeth.", "N₂ = {y} Zähne.")]),
      };
    }),
  });

  // --- zor: tork aktarımı + verim + çevresel kuvvet
  const gNoun = { 1: ["arka tekerin yolu itme kuvveti", "the force with which the rear wheel pushes on the road", "die Kraft, mit der das Hinterrad die Straße schiebt"], 2: ["matkap ucunun kesme kenarında oluşan çevresel kuvvet", "the tangential force at the cutting edge of the drill bit", "die Umfangskraft an der Schneide des Bohrers"], 3: ["tamburun halata uyguladığı kuvvet", "the force the drum exerts on the rope", "die Kraft, die die Trommel auf das Seil ausübt"], 4: ["rulonun perdeyi çeken kuvveti", "the force with which the roll pulls the shutter curtain", "die Kraft, mit der die Welle den Rollladenpanzer zieht"], 5: ["öğütücü yüzeyinde oluşan çevresel kuvvet", "the tangential force at the burr surface", "die Umfangskraft an der Mahlfläche"] };
  const gDistZ = ["t1 * N2 / N1 * 100 / Rcm", "t1 * N1 / N2 * eta / Rcm", "t1 * eta / Rcm", "t1 * N2 / N1 * eta / Rcm / 2"];
  QB.add({
    id: "fiz12-tork-t12b-disli-kuvvet-zor", subject: "fizik", topic: "tork", grade: 12, level: 3, aile: "t12b-disli", outcome: "FİZ.12.1.1",
    unit: "N", decimals: 0,
    scenarios: [1, 2, 3, 4, 5].map((k) => {
      const d = DA[k], q = {
        tr: "Aktarımdaki toplam verim yüzde {eta}'dir. Çıkış milindeki " + gNoun[k][0] + " kaç N'dur?", en: "The overall efficiency of the drive is {eta} percent. What is " + gNoun[k][1] + ", in N, at the output shaft?", de: "Der Gesamtwirkungsgrad des Antriebs beträgt {eta} Prozent. Wie groß ist " + gNoun[k][2] + " an der Ausgangswelle in N?" };
      q.tr = q.tr.replace("yüzde {eta}'dir", "yüzde {eta} olarak alınır");
      return {
        vars: Object.assign({}, d.v, { y: "t1 * N2 / N1 * eta / Rcm" }), where: [nz("t1 * N2 / N1"), "y >= 10", ...dist(["y", ...gDistZ])], answer: "y", distractors: gDistZ,
        figure: (vv, f) => disliFig(vv, f, { k }), text: X((w) => w(d.tr + " " + q.tr, d.en + " " + q.en, d.de + " " + q.de)),
        steps: X((w) => [gG(k, w).replace ? gG(k, w) : gG(k, w), w("Dişli aktarımı: τ₂ = τ₁·N₂/N₁ = {t1} · {N2} / {N1} = {=t1*N2/N1} N·m; verim uygulanınca kullanılabilir tork {=t1*N2/N1*eta/100} N·m olur.", "Gear drive: τ₂ = τ₁·N₂/N₁ = {t1} · {N2} / {N1} = {=t1*N2/N1} N·m; with the efficiency the usable torque is {=t1*N2/N1*eta/100} N·m.", "Zahnradantrieb: τ₂ = τ₁·N₂/N₁ = {t1} · {N2} / {N1} = {=t1*N2/N1} N·m; mit dem Wirkungsgrad ergibt sich ein nutzbares Drehmoment von {=t1*N2/N1*eta/100} N·m."),
          w("Çevresel kuvvet F = τ / R = {=t1*N2/N1*eta/100} / {=Rcm/100} = {y} N (R metreye çevrilir).", "Tangential force F = τ / R = {=t1*N2/N1*eta/100} / {=Rcm/100} = {y} N (R converted to metres).", "Umfangskraft F = τ / R = {=t1*N2/N1*eta/100} / {=Rcm/100} = {y} N (R in Meter umgerechnet).")]),
      };
    }),
  });

  // --- açık uçlu: kayıpsız çıkış torku, çıkış devri, çevresel kuvvet
  {
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    QB.add({
      id: "fiz12-tork-t12b-disli-aktarim-acik", subject: "fizik", topic: "tork", grade: 12, level: 3, aile: "t12b-disli", outcome: "FİZ.12.1.1", type: "yazili",
      parts: [
        P("N·m", "t2", 2, ["Kayıpsız kabul ederek sürülen dişlinin milindeki torku bulunuz (N·m).", "Assuming no losses, find the torque on the shaft of the driven gear (N·m).", "Berechne bei Verlustfreiheit das Drehmoment an der Welle des angetriebenen Zahnrads (N·m)."],
          ["τ₁ = {t1} N·m. Dişli oranı N₂/N₁ = {N2}/{N1}; τ₂ = τ₁·N₂/N₁ = {t2} N·m.", "τ₁ = {t1} N·m. Gear ratio N₂/N₁ = {N2}/{N1}; τ₂ = τ₁·N₂/N₁ = {t2} N·m.", "τ₁ = {t1} N·m. Übersetzung N₂/N₁ = {N2}/{N1}; τ₂ = τ₁·N₂/N₁ = {t2} N·m."]),
        P("dev/dk", "nn2", 1, ["Giriş çarkı dakikada {rpm} devir yaptığına göre sürülen dişlinin devri dakikada kaçtır?", "The input wheel turns at {rpm} revolutions per minute. How many revolutions per minute does the driven gear make?", "Das Eingangsrad dreht sich mit {rpm} Umdrehungen pro Minute. Wie viele Umdrehungen pro Minute macht das angetriebene Zahnrad?"],
          ["Aynı sürede geçen diş sayısı eşittir: N₁·n₁ = N₂·n₂ ⇒ n₂ = {rpm} · {N1} / {N2} = {nn2:1} dev/dk. (Tork artarken devir azalır, tersi de geçerli.)", "The same number of teeth pass in the same time: N₁·n₁ = N₂·n₂ ⇒ n₂ = {rpm} · {N1} / {N2} = {nn2:1} rpm. (Torque and speed trade off against each other.)", "In gleicher Zeit laufen gleich viele Zähne vorbei: N₁·n₁ = N₂·n₂ ⇒ n₂ = {rpm} · {N1} / {N2} = {nn2:1} U/min. (Drehmoment und Drehzahl verhalten sich gegenläufig.)"]),
        P("N", "Fo", 1, ["Toplam verim yüzde {eta} ise çıkış milindeki R yarıçaplı elemanın çevresinde oluşan kuvvet kaç N'dur?", "If the overall efficiency is {eta} percent, what is the tangential force, in N, at the element of radius R on the output shaft?", "Bei einem Gesamtwirkungsgrad von {eta} Prozent: Wie groß ist die Umfangskraft in N am Element mit dem Radius R auf der Ausgangswelle?"],
          ["Kullanılabilir tork τ = {t2} · {=eta/100} = {=t2*eta/100} N·m. F = τ/R = {=t2*eta/100} / {=Rcm/100} = {Fo:1} N.", "Usable torque τ = {t2} · {=eta/100} = {=t2*eta/100} N·m. F = τ/R = {=t2*eta/100} / {=Rcm/100} = {Fo:1} N.", "Nutzbares Drehmoment τ = {t2} · {=eta/100} = {=t2*eta/100} N·m. F = τ/R = {=t2*eta/100} / {=Rcm/100} = {Fo:1} N."]),
      ],
      scenarios: [1, 2, 3, 4, 5].map((k) => {
        const d = DA[k], tail = { tr: " Giriş çarkı dakikada {rpm} devir yapıyor. Aşağıdaki soruları yanıtlayınız. (Toplam verim yüzde {eta}.)", en: " The input wheel turns at {rpm} revolutions per minute. Answer the questions below. (Overall efficiency {eta} percent.)", de: " Das Eingangsrad dreht sich mit {rpm} Umdrehungen pro Minute. Beantworte die folgenden Fragen. (Gesamtwirkungsgrad {eta} Prozent.)" };
        return {
          vars: Object.assign({}, d.v, { t2: "t1 * N2 / N1", nn2: "rpm * N1 / N2", Fo: "t1 * N2 / N1 * eta / Rcm" }),
          where: [nz("t2"), isInt("nn2", 1), "Fo >= 10"], figure: (vv, f) => disliFig(vv, f, { k }),
          text: X((w) => w(d.tr + tail.tr, d.en + tail.en, d.de + tail.de)),
        };
      }),
    });
  }

  // =====================================================================================
  // Aile "t12b-eylemsizlik" (12 | tork): noktasal kütle sistemlerinde I = Σ m·r² ve dönme ekseninin değişmesi (FİZ.12.1.5)
  // =====================================================================================
  // Şekil: geometri + kısa simgeler; o: {k (düzenek 1-5), ax (1 | 2 | 12: çizilecek eksenler), unk (bilinmeyen kütlenin değişken adı)}
  const axM = (f, x, y, lab, dy) => f.circle(x, y, 7, "obj") + f.dot(x, y, 2.5) + H(f, x, y + dy, lab, { cls: "b", size: 12 });
  const mR = (m) => 6 + 1.6 * Math.sqrt(m);
  const dsk = (f, x, y, m) => f.circle(x, y, mR(m), "obj");
  const eyFig = (v, f, o) => {
    const k = o.k, s = f.svg(340, 196), mt = (name, val) => (o.unk === name ? "m = ?" : f.n(val) + " kg");
    const ax = (x, y, i, dy) => (o.ax === 12 || o.ax === i ? axM(f, x, y, o.ax === 12 ? "O" + (i === 1 ? "₁" : "₂") : "O", dy) : "");
    if (k === 1) { // halter: iki uç kütle
      const x0 = 50, y = 62, xm = x0 + 120;
      s.add(f.line(x0, y, x0 + 240, y, "ln thick"), dsk(f, x0, y, v.m1), dsk(f, x0 + 240, y, v.m2),
        H(f, x0, y - mR(v.m1) - 12, mt("m1", v.m1), { size: 12 }), H(f, x0 + 240, y - mR(v.m2) - 12, mt("m2", v.m2), { size: 12 }),
        ax(xm, y, 1, 22), ax(x0, y, 2, mR(v.m1) + 14), f.dimH(x0, x0 + 240, y + 70, "L = " + f.n(v.L) + " cm", true, true));
      return s;
    }
    if (k === 2) { // üç kütle, kütlesiz çubuk
      const sc = 240 / v.d3, x0 = 50, y = 56, x2 = x0 + v.d2 * sc, x3 = x0 + 240;
      s.add(f.line(x0, y, x3, y, "ln thick"), dsk(f, x0, y, v.m1), dsk(f, x2, y, v.m2), dsk(f, x3, y, v.m3),
        H(f, x0, y - mR(v.m1) - 12, f.n(v.m1) + " kg", { size: 12 }), H(f, x2, y - mR(v.m2) - 12, f.n(v.m2) + " kg", { size: 12 }), H(f, x3, y - mR(v.m3) - 12, mt("m3", v.m3), { size: 12 }),
        ax(x0, y, 1, mR(v.m1) + 14), ax(x3, y, 2, mR(v.m3) + 14), f.dimH(x0, x2, y + 66, "d₂ = " + f.n(v.d2) + " cm", true, true), f.dimH(x0, x3, y + 96, "d₃ = " + f.n(v.d3) + " cm", true, true));
      return s;
    }
    if (k === 3) { // kare çerçeve (üstten görünüş)
      const a = Math.round(v.a * 2), x0 = 170 - a / 2, y0 = 40;
      const P = [[x0, y0, v.m1, "m1"], [x0 + a, y0, v.m2, "m2"], [x0 + a, y0 + a, v.m1, "m1"], [x0, y0 + a, v.m2, "m2"]];
      s.add(f.rect(x0, y0, a, a, "ghost"));
      for (const [x, y, m, nm] of P) s.add(dsk(f, x, y, m), H(f, x + (x < 170 ? -mR(m) - 6 : mR(m) + 6), y, (nm === "m2" && o.unk ? "m₂ = ?" : f.n(nm === "m1" ? v.m1 : v.m2) + " kg"), { a: x < 170 ? "end" : "start", size: 12 }));
      s.add(ax(x0 + a / 2, y0 + a / 2, 1, 18), ax(x0, y0, 2, -mR(v.m1) - 14), f.dimH(x0, x0 + a, y0 + a + 24, "a = " + f.n(v.a) + " cm", true, true));
      return s;
    }
    if (k === 4) { // tavandan asılı dikey çubuk, üç küre
      const top = 24, sc = 120 / v.d3, xr = 170, y1 = top + v.d1 * sc, y2 = top + v.d2 * sc, y3 = top + 120;
      s.add(f.tavan(130, 210, top), f.line(xr, top, xr, y3, "ln thick"), ax(xr, top, 1, -16));
      [[y1, v.m1, f.n(v.m1) + " kg"], [y2, v.m2, f.n(v.m2) + " kg"], [y3, v.m3, mt("m3", v.m3)]].forEach(([y, m, t]) => s.add(dsk(f, xr, y, m), H(f, xr + mR(m) + 10, y, t, { a: "start", size: 12 })));
      s.add(f.dimV(xr - 40, top, y1, "d₁", false, true), f.dimV(xr - 78, top, y2, "d₂", false, true), f.dimV(xr - 116, top, y3, "d₃", false, true));
      if (o.ax === 12 || o.ax === 2) s.add(f.circle(xr, y2, mR(v.m2) + 4, "dash"), H(f, xr - mR(v.m2) - 10, y2, "O₂", { cls: "b", size: 12, a: "end" }));
      s.add(H(f, 170, 164, "d₁ = " + f.n(v.d1) + " cm, d₂ = " + f.n(v.d2) + " cm, d₃ = " + f.n(v.d3) + " cm", { size: 12, cls: "mut" }));
      return s;
    }
    const R = 66, cx = 170, cy = 66, sc = 28, x1 = cx - v.r1 * sc, x2 = cx + v.r2 * sc; // k5: atlıkarınca, üstten görünüş
    s.add(f.circle(cx, cy, R, "ghost"), f.line(x1, cy, x2, cy, "dash"), dsk(f, x1, cy, v.m1), dsk(f, x2, cy, v.m2),
      H(f, x1, cy + mR(v.m1) + 12, f.n(v.m1) + " kg", { size: 12 }), H(f, x2, cy + mR(v.m2) + 12, mt("m2", v.m2), { size: 12 }),
      ax(cx, cy, 1, -16), ax(x2, cy, 2, -mR(v.m2) - 14), f.dimH(x1, cx, cy + R + 16, "r₁", true, true), f.dimH(cx, x2, cy + R + 16, "r₂", true, true), H(f, 170, 180, "r₁ = " + f.n(v.r1) + " m, r₂ = " + f.n(v.r2) + " m", { size: 12, cls: "mut" }));
    return s;
  };
  const DB = {
    1: { v: { m1: { values: [1, 2, 3, 4] }, m2: { values: [1, 2, 3, 4] }, L: { values: [40, 60, 80, 100] } }, Ia: "(m1 + m2) * pow(L / 200, 2)", Ib: "m2 * pow(L / 100, 2)", kp: "m1 * pow(L / 200, 2)", c: "pow(L / 200, 2)", unk: "m2", ax1: ["orta noktasından geçen, çubuğa dik eksen", "the axis through its midpoint, perpendicular to the rod", "die Achse durch seine Mitte, senkrecht zum Stab"], ax2: ["m₁ kütlesinin bulunduğu uçtan geçen, çubuğa dik eksen", "the axis through the end carrying m₁, perpendicular to the rod", "die Achse durch das Ende mit m₁, senkrecht zum Stab"],
      s: ["Boyu L = {L} cm olan kütlesiz bir çubuğun uçlarına m₁ = {m1} kg ve m₂ = {m2} kg kütleli iki küçük küre bağlanmıştır (küreler noktasal alınır).", "Two small spheres of m₁ = {m1} kg and m₂ = {m2} kg (treated as point masses) are fixed to the ends of a massless rod of length L = {L} cm.", "An den Enden eines masselosen Stabs der Länge L = {L} cm sind zwei kleine Kugeln mit m₁ = {m1} kg und m₂ = {m2} kg befestigt (als Punktmassen betrachtet)."],
      sU: ["Boyu L = {L} cm olan kütlesiz bir çubuğun bir ucuna m₁ = {m1} kg kütleli, diğer ucuna kütlesi bilinmeyen m₂ olan küçük küre bağlanmıştır (küreler noktasal alınır).", "A small sphere of m₁ = {m1} kg is fixed to one end of a massless rod of length L = {L} cm and a sphere of unknown mass m₂ to the other end (point masses).", "An einem Ende eines masselosen Stabs der Länge L = {L} cm sitzt eine kleine Kugel mit m₁ = {m1} kg, am anderen eine Kugel unbekannter Masse m₂ (Punktmassen)."] },
    2: { v: { m1: { values: [1, 2] }, m2: { values: [1, 2, 3] }, m3: { values: [1, 2, 3, 4] }, d2: { values: [20, 30, 40] }, d3: { values: [60, 80, 100] } }, Ia: "(m2 * d2 * d2 + m3 * d3 * d3) / 10000", Ib: "(m1 * d3 * d3 + m2 * pow(d3 - d2, 2)) / 10000", kp: "m2 * d2 * d2 / 10000", c: "d3 * d3 / 10000", unk: "m3", ax1: ["sol uçtan (m₁ kütlesinin bulunduğu noktadan) geçen, çubuğa dik eksen", "the axis through the left end (the point of m₁), perpendicular to the rod", "die Achse durch das linke Ende (den Punkt von m₁), senkrecht zum Stab"], ax2: ["sağ uçtan (m₃ kütlesinin bulunduğu noktadan) geçen, çubuğa dik eksen", "the axis through the right end (the point of m₃), perpendicular to the rod", "die Achse durch das rechte Ende (den Punkt von m₃), senkrecht zum Stab"],
      s: ["Kütlesiz bir çubuk üzerinde sol uçtan d₂ = {d2} cm ve d₃ = {d3} cm uzaklıklarda m₂ = {m2} kg ve m₃ = {m3} kg, sol ucunda m₁ = {m1} kg kütleli noktasal kütleler vardır.", "On a massless rod there are point masses m₁ = {m1} kg at the left end, m₂ = {m2} kg at d₂ = {d2} cm and m₃ = {m3} kg at d₃ = {d3} cm from the left end.", "Auf einem masselosen Stab sitzen Punktmassen: m₁ = {m1} kg am linken Ende, m₂ = {m2} kg im Abstand d₂ = {d2} cm und m₃ = {m3} kg im Abstand d₃ = {d3} cm vom linken Ende."],
      sU: ["Kütlesiz bir çubuk üzerinde sol ucunda m₁ = {m1} kg, sol uçtan d₂ = {d2} cm uzaklıkta m₂ = {m2} kg ve sağ ucunda (d₃ = {d3} cm) kütlesi bilinmeyen m₃ olan noktasal kütleler vardır.", "On a massless rod there are point masses m₁ = {m1} kg at the left end, m₂ = {m2} kg at d₂ = {d2} cm and a mass m₃ of unknown value at the right end (d₃ = {d3} cm).", "Auf einem masselosen Stab sitzen Punktmassen: m₁ = {m1} kg am linken Ende, m₂ = {m2} kg bei d₂ = {d2} cm und am rechten Ende (d₃ = {d3} cm) eine Masse m₃ unbekannter Größe."] },
    3: { v: { m1: { values: [1, 2, 3] }, m2: { values: [1, 2, 3, 4] }, a: { values: [30, 40, 50] } }, Ia: "(m1 + m2) * a * a / 10000", Ib: "2 * (m1 + m2) * a * a / 10000", kp: "m1 * a * a / 10000", c: "a * a / 10000", unk: "m2", ax1: ["çerçevenin merkezinden geçen, düzleme dik eksen", "the axis through the centre of the frame, perpendicular to its plane", "die Achse durch die Rahmenmitte, senkrecht zur Ebene"], ax2: ["m₁ kütlesinin bulunduğu bir köşeden geçen, düzleme dik eksen", "the axis through a corner carrying m₁, perpendicular to the plane", "die Achse durch eine Ecke mit m₁, senkrecht zur Ebene"],
      s: ["Kenarı a = {a} cm olan kütlesiz kare çerçevenin karşılıklı iki köşesinde m₁ = {m1} kg, diğer iki köşesinde m₂ = {m2} kg kütleli noktasal kütleler vardır (çerçeve yatay düzlemdedir).", "At two opposite corners of a massless square frame of side a = {a} cm there are point masses m₁ = {m1} kg, at the other two corners m₂ = {m2} kg (the frame is horizontal).", "An zwei gegenüberliegenden Ecken eines masselosen quadratischen Rahmens der Seite a = {a} cm sitzen Punktmassen m₁ = {m1} kg, an den beiden anderen Ecken m₂ = {m2} kg (der Rahmen liegt waagerecht)."],
      sU: ["Kenarı a = {a} cm olan kütlesiz kare çerçevenin karşılıklı iki köşesinde m₁ = {m1} kg, diğer iki köşesinde kütlesi bilinmeyen m₂ olan noktasal kütleler vardır (çerçeve yatay düzlemdedir).", "At two opposite corners of a massless square frame of side a = {a} cm there are point masses m₁ = {m1} kg, at the other two corners masses m₂ of unknown value (the frame is horizontal).", "An zwei gegenüberliegenden Ecken eines masselosen quadratischen Rahmens der Seite a = {a} cm sitzen Punktmassen m₁ = {m1} kg, an den beiden anderen Ecken Massen m₂ unbekannter Größe (der Rahmen liegt waagerecht)."] },
    4: { v: { m1: { values: [1, 2, 3] }, m2: { values: [1, 2, 3] }, m3: { values: [1, 2, 3, 4] }, d1: { values: [20, 30] }, d2: { values: [50, 60] }, d3: { values: [80, 100] } }, Ia: "(m1 * d1 * d1 + m2 * d2 * d2 + m3 * d3 * d3) / 10000", Ib: "(m1 * pow(d2 - d1, 2) + m3 * pow(d3 - d2, 2)) / 10000", kp: "(m1 * d1 * d1 + m2 * d2 * d2) / 10000", c: "d3 * d3 / 10000", unk: "m3", ax1: ["tavandaki O₁ noktasından geçen yatay eksen", "the horizontal axis through the ceiling point O₁", "die waagerechte Achse durch den Deckenpunkt O₁"], ax2: ["ortadaki m₂ küresinden geçen yatay eksen", "the horizontal axis through the middle sphere m₂", "die waagerechte Achse durch die mittlere Kugel m₂"],
      s: ["Tavana asılı, kütlesiz bir çubuk üzerinde tavandan d₁ = {d1} cm, d₂ = {d2} cm ve d₃ = {d3} cm uzaklıklarda m₁ = {m1} kg, m₂ = {m2} kg ve m₃ = {m3} kg kütleli noktasal küreler vardır.", "On a massless rod hanging from the ceiling there are point spheres m₁ = {m1} kg, m₂ = {m2} kg and m₃ = {m3} kg at d₁ = {d1} cm, d₂ = {d2} cm and d₃ = {d3} cm below the ceiling.", "An einem von der Decke hängenden masselosen Stab sitzen Punktkugeln m₁ = {m1} kg, m₂ = {m2} kg und m₃ = {m3} kg in den Abständen d₁ = {d1} cm, d₂ = {d2} cm und d₃ = {d3} cm von der Decke."],
      sU: ["Tavana asılı, kütlesiz bir çubuk üzerinde tavandan d₁ = {d1} cm, d₂ = {d2} cm ve d₃ = {d3} cm uzaklıklarda m₁ = {m1} kg, m₂ = {m2} kg ve kütlesi bilinmeyen m₃ olan noktasal küreler vardır.", "On a massless rod hanging from the ceiling there are point spheres m₁ = {m1} kg, m₂ = {m2} kg and one of unknown mass m₃ at d₁ = {d1} cm, d₂ = {d2} cm and d₃ = {d3} cm below the ceiling.", "An einem von der Decke hängenden masselosen Stab sitzen Punktkugeln m₁ = {m1} kg, m₂ = {m2} kg und eine unbekannter Masse m₃ in den Abständen d₁ = {d1} cm, d₂ = {d2} cm und d₃ = {d3} cm von der Decke."] },
    5: { v: { m1: { values: [20, 25, 30, 40] }, m2: { values: [20, 25, 30, 40] }, r1: { values: [1, 1.5, 2] }, r2: { values: [1, 1.5, 2] } }, Ia: "m1 * r1 * r1 + m2 * r2 * r2", Ib: "m1 * pow(r1 + r2, 2)", kp: "m1 * r1 * r1", c: "r2 * r2", unk: "m2", ax1: ["merkezden geçen düşey eksen", "the vertical axis through the centre", "die senkrechte Achse durch die Mitte"], ax2: ["m₂ kütleli çocuğun bulunduğu noktadan geçen düşey eksen", "the vertical axis through the child of mass m₂", "die senkrechte Achse durch das Kind der Masse m₂"],
      s: ["Kütlesi ihmal edilen dairesel bir döner platformun merkezinden r₁ = {r1} m ve r₂ = {r2} m uzaklıkta, bir doğru üzerinde ve merkezin zıt yanlarında m₁ = {m1} kg ve m₂ = {m2} kg kütleli iki çocuk durmaktadır (çocuklar noktasal alınır).", "Two children of masses m₁ = {m1} kg and m₂ = {m2} kg (point masses) stand on a circular platform of negligible mass, r₁ = {r1} m and r₂ = {r2} m from its centre, on one line and on opposite sides of the centre.", "Auf einer kreisförmigen Drehplattform mit vernachlässigbarer Masse stehen zwei Kinder der Massen m₁ = {m1} kg und m₂ = {m2} kg (Punktmassen) im Abstand r₁ = {r1} m und r₂ = {r2} m von der Mitte, auf einer Geraden und auf entgegengesetzten Seiten der Mitte."],
      sU: ["Kütlesi ihmal edilen dairesel bir döner platformun merkezinden r₁ = {r1} m ve r₂ = {r2} m uzaklıkta, bir doğru üzerinde ve merkezin zıt yanlarında kütlesi m₁ = {m1} kg olan bir çocuk ile kütlesi bilinmeyen m₂ olan bir çocuk durmaktadır (çocuklar noktasal alınır).", "A child of mass m₁ = {m1} kg and a child of unknown mass m₂ stand on a circular platform of negligible mass, r₁ = {r1} m and r₂ = {r2} m from its centre, on one line and on opposite sides of the centre.", "Auf einer kreisförmigen Drehplattform mit vernachlässigbarer Masse stehen ein Kind der Masse m₁ = {m1} kg und ein Kind unbekannter Masse m₂ im Abstand r₁ = {r1} m und r₂ = {r2} m von der Mitte, auf einer Geraden und auf entgegengesetzten Seiten der Mitte."] },
  };
  const eyK = (k, kalip) => (DB[k] ? DB[k] : null) && kalip(DB[k], k);
  const eyDistO = ["I0 / c", "(I0 - kp) / sqrt(c)", "(I0 - kp) / (2 * c)", "2 * (I0 - kp) / c"];

  // --- kolay: verilen eksene göre I
  const eyDistK = ["Ia / 2", "Ia * 4", "Ib", "Ia + Ib"];
  QB.add({
    id: "fiz12-tork-t12b-eylemsizlik-eksen-kolay", subject: "fizik", topic: "tork", grade: 12, level: 1, aile: "t12b-eylemsizlik", outcome: "FİZ.12.1.5",
    unit: "kg·m²", decimals: 2,
    scenarios: [1, 2, 3, 4, 5].map((k) => eyK(k, (d) => ({
      vars: Object.assign({}, d.v, { Ia: d.Ia, Ib: d.Ib, y: "Ia" }), where: [isInt("Ia", 2), "Ia >= 0.05", ...dist(["y", ...eyDistK], 2)], answer: "y", distractors: eyDistK,
      figure: (vv, f) => eyFig(vv, f, { k, ax: 1 }),
      text: X((w) => w(d.s[0] + " Sistemin " + d.ax1[0] + "e göre eylemsizlik momenti kaç kg·m²'dir?", d.s[1] + " What is the moment of inertia of the system, in kg·m², about " + d.ax1[1] + "?", d.s[2] + " Wie groß ist das Trägheitsmoment des Systems in kg·m² um " + d.ax1[2] + "?")),
      steps: X((w) => [w("Noktasal kütlelerde I = Σ m·r²; r, kütlenin dönme ekseninden olan uzaklığıdır.", "For point masses I = Σ m·r², where r is the distance of each mass from the axis.", "Für Punktmassen gilt I = Σ m·r², wobei r der Abstand jeder Masse von der Achse ist."), w("Her terim hesaplanıp toplanır: I = {Ia} kg·m².", "Adding all the terms gives I = {Ia} kg·m².", "Die Summe aller Terme ergibt I = {Ia} kg·m².")]),
    }))),
  });

  // --- orta (ters soru): bilinmeyen kütle
  const unkSym = { m2: "m₂", m3: "m₃" };
  QB.add({
    id: "fiz12-tork-t12b-eylemsizlik-kutle-orta", subject: "fizik", topic: "tork", grade: 12, level: 2, aile: "t12b-eylemsizlik", outcome: "FİZ.12.1.5",
    unit: "kg", decimals: 1,
    scenarios: [1, 2, 3, 4, 5].map((k) => eyK(k, (d) => {
      const u = unkSym[d.unk];
      return {
        vars: Object.assign({}, d.v, { I0: d.Ia, kp: d.kp, c: d.c, y: d.unk }), where: [isInt("I0", 2), "I0 >= 0.05", ...dist(["y", ...eyDistO], 1)], answer: "y", distractors: eyDistO,
        figure: (vv, f) => eyFig(vv, f, { k, ax: 1, unk: d.unk }),
        text: X((w) => w(d.sU[0] + " Sistemin " + d.ax1[0] + "e göre eylemsizlik momenti I = {I0} kg·m²'dir. " + u + " kütlesi kaç kg'dır?", d.sU[1] + " The moment of inertia of the system about " + d.ax1[1] + " is I = {I0} kg·m². What is the mass " + u + ", in kg?", d.sU[2] + " Das Trägheitsmoment des Systems um " + d.ax1[2] + " beträgt I = {I0} kg·m². Wie groß ist die Masse " + u + " in kg?")),
        steps: X((w) => [w("I = Σ m·r². Bilinmeyen kütlenin payı: I − (bilinen kütlelerin payı) = {I0} − {kp} = {=I0-kp} kg·m².", "I = Σ m·r². Share of the unknown mass: I − (share of the known masses) = {I0} − {kp} = {=I0-kp} kg·m².", "I = Σ m·r². Anteil der unbekannten Masse: I − (Anteil der bekannten Massen) = {I0} − {kp} = {=I0-kp} kg·m²."),
          w("Bu pay m·r² = m·{c} olduğundan m = {=I0-kp} / {c} = {y:1} kg.", "This share equals m·r² = m·{c}, so m = {=I0-kp} / {c} = {y:1} kg.", "Dieser Anteil ist m·r² = m·{c}, also m = {=I0-kp} / {c} = {y:1} kg.")]),
      };
    })),
  });

  // --- zor: eksen kayınca I değişir; aynı açısal ivme için gereken tork
  const eyDistZ = ["tq1 * Ia / Ib", "tq1", "tq1 * sqrt(Ib / Ia)", "tq1 * (Ib + Ia) / Ia"];
  QB.add({
    id: "fiz12-tork-t12b-eylemsizlik-eksen-kayma-zor", subject: "fizik", topic: "tork", grade: 12, level: 3, aile: "t12b-eylemsizlik", outcome: "FİZ.12.1.5",
    unit: "N·m", decimals: 2,
    scenarios: [1, 2, 3, 4, 5].map((k) => eyK(k, (d) => ({
      vars: Object.assign({}, d.v, { Ia: d.Ia, Ib: d.Ib, al: { values: [2, 3, 4, 5] }, tq1: "Ia * al", y: "Ib * al" }), where: [isInt("Ia", 2), isInt("Ib", 2), "Ia >= 0.05", ...dist(["y", ...eyDistZ], 2)], answer: "y", distractors: eyDistZ,
      figure: (vv, f) => eyFig(vv, f, { k, ax: 12 }),
      text: X((w) => w(d.s[0] + " Sistem " + d.ax1[0] + " etrafında döndürülürken belirli bir açısal ivme için {tq1} N·m net tork gerekiyor. Dönme ekseni " + d.ax2[0] + "e kaydırılırsa aynı açısal ivme için gereken net tork kaç N·m olur?", d.s[1] + " To give the system a certain angular acceleration about " + d.ax1[1] + " a net torque of {tq1} N·m is needed. If the axis is moved to " + d.ax2[1] + ", what net torque, in N·m, gives the same angular acceleration?", d.s[2] + " Um dem System um " + d.ax1[2] + " eine bestimmte Winkelbeschleunigung zu geben, ist ein Nettodrehmoment von {tq1} N·m nötig. Wird die Achse auf " + d.ax2[2] + " verlegt, welches Nettodrehmoment in N·m ergibt dieselbe Winkelbeschleunigung?")),
      steps: X((w) => [w("Önce iki eksene göre I = Σ m·r² hesaplanır: I₁ = {Ia} kg·m², I₂ = {Ib} kg·m². (Eksen kayınca her kütlenin r uzaklığı değişir.)", "First compute I = Σ m·r² about both axes: I₁ = {Ia} kg·m², I₂ = {Ib} kg·m². (Moving the axis changes every distance r.)", "Zuerst I = Σ m·r² um beide Achsen: I₁ = {Ia} kg·m², I₂ = {Ib} kg·m². (Beim Verschieben der Achse ändert sich jeder Abstand r.)"),
        w("τ = I·α ve α aynı: τ₂ = τ₁·I₂/I₁ = {tq1} · {Ib} / {Ia} = {y:2} N·m.", "τ = I·α with the same α: τ₂ = τ₁·I₂/I₁ = {tq1} · {Ib} / {Ia} = {y:2} N·m.", "τ = I·α mit gleichem α: τ₂ = τ₁·I₂/I₁ = {tq1} · {Ib} / {Ia} = {y:2} N·m.")]),
    }))),
  });

  // --- açık uçlu: iki eksen için I ve açısal ivme
  {
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    QB.add({
      id: "fiz12-tork-t12b-eylemsizlik-iki-eksen-acik", subject: "fizik", topic: "tork", grade: 12, level: 3, aile: "t12b-eylemsizlik", outcome: "FİZ.12.1.5", type: "yazili",
      parts: [
        P("kg·m²", "Ia", 2, ["Birinci eksene göre sistemin eylemsizlik momentini bulunuz (kg·m²).", "Find the moment of inertia of the system about the first axis (kg·m²).", "Bestimme das Trägheitsmoment des Systems um die erste Achse (kg·m²)."],
          ["I₁ = Σ m·r² = {Ia} kg·m².", "I₁ = Σ m·r² = {Ia} kg·m².", "I₁ = Σ m·r² = {Ia} kg·m²."]),
        P("kg·m²", "Ib", 2, ["Eksen ikinci konuma kaydırıldığında eylemsizlik momenti kaç kg·m² olur?", "What is the moment of inertia, in kg·m², when the axis is moved to the second position?", "Wie groß ist das Trägheitsmoment in kg·m², wenn die Achse in die zweite Lage verschoben wird?"],
          ["Her kütlenin yeni eksene uzaklığı alınır: I₂ = Σ m·r'² = {Ib} kg·m². (Eksen kayınca I değişir.)", "Using each mass's distance from the new axis: I₂ = Σ m·r'² = {Ib} kg·m². (I changes when the axis moves.)", "Mit dem Abstand jeder Masse von der neuen Achse: I₂ = Σ m·r'² = {Ib} kg·m². (I ändert sich mit der Achse.)"]),
        P("rad/s²", "alf", 1, ["İkinci eksen etrafında sisteme {tqA} N·m'lik net tork uygulanırsa açısal ivme kaç rad/s² olur?", "If a net torque of {tqA} N·m acts on the system about the second axis, what is the angular acceleration in rad/s²?", "Wirkt um die zweite Achse ein Nettodrehmoment von {tqA} N·m, wie groß ist die Winkelbeschleunigung in rad/s²?"],
          ["α = τ / I₂ = {tqA} / {Ib} = {alf:1} rad/s².", "α = τ / I₂ = {tqA} / {Ib} = {alf:1} rad/s².", "α = τ / I₂ = {tqA} / {Ib} = {alf:1} rad/s²."]),
      ],
      scenarios: [1, 2, 3, 4, 5].map((k) => eyK(k, (d) => ({
        vars: Object.assign({}, d.v, { Ia: d.Ia, Ib: d.Ib, alf: { values: [2, 3, 4, 5] }, tqA: "Ib * alf" }), where: [isInt("Ia", 2), isInt("Ib", 2), "Ia >= 0.05", isInt("tqA", 2)],
        figure: (vv, f) => eyFig(vv, f, { k, ax: 12 }),
        text: X((w) => w(d.s[0] + " Birinci eksen: " + d.ax1[0] + ". İkinci eksen: " + d.ax2[0] + ". Aşağıdaki soruları yanıtlayınız.", d.s[1] + " First axis: " + d.ax1[1] + ". Second axis: " + d.ax2[1] + ". Answer the questions below.", d.s[2] + " Erste Achse: " + d.ax1[2] + ". Zweite Achse: " + d.ax2[2] + ". Beantworte die folgenden Fragen.")),
      }))),
    });
  }

  // =====================================================================================
  // Aile "t12b-iskele" (12 | tork): iki düşey iple asılı yatay çubuk/iskele — ip gerilmeleri (FİZ.12.1.2)
  // =====================================================================================
  // o: {k, mode: "tek" (yük x'te) | "iki" (x1'den x2'ye) | "bil" (x bilinmiyor)}
  const iskFig = (v, f, o) => {
    const k = o.k, s = f.svg(340, k === 3 ? 234 : 220), x0 = 50, sc = 240 / v.L, yb = 98, th = { 1: 8, 2: 6, 3: 12, 4: 6, 5: 8 }[k];
    const X1 = x0 + v.p1 * sc, X2 = x0 + v.p2 * sc, XC = x0 + v.L * sc / 2, nm = (a) => f.n(a), dy0 = k === 3 ? -12 : th + 14;
    const halat = (X) => { if (k !== 4) return f.line(X, 30, X, yb); let t = ""; for (let y = 34; y < yb - 2; y += 9) t += f.circle(X, y, 3, "obj"); return t; };
    s.add(f.tavan(30, 310, 30), f.rect(x0, yb, 240, th, "obj"), halat(X1), halat(X2), k === 5 ? f.line(x0 + 4, yb, x0 + 4, yb - 26) + f.line(x0 + 236, yb, x0 + 236, yb - 26) + f.line(x0 + 4, yb - 26, x0 + 4 + 18, yb - 26, "thin") + f.line(x0 + 236 - 18, yb - 26, x0 + 236, yb - 26, "thin") : "", H(f, X1, 12, "1", { cls: "b" }), H(f, X2, 12, "2", { cls: "b" }),
      f.dot(XC, yb + (k === 3 ? 0 : th / 2), 2.5), H(f, XC, yb + dy0 + (k === 3 ? 0 : 6), "M = " + nm(v.M) + " kg", { size: 11 }));
    const yuk = (x, ghost) => { // yük: k3'te kirişten asılı, diğerlerinde üstte
      const px = x0 + x * sc;
      let t = "";
      if (k === 3) t = f.line(px, yb + th, px, yb + th + 20) + f.nesne("weight", px - 15, yb + th + 20, 30, 24, "");
      else if (k === 2) t = f.rect(px - 15, yb - 20, 30, 20, "obj") + f.line(px - 15, yb - 10, px + 15, yb - 10, "thin");
      else t = f.kisi(px, yb, k === 4 ? 36 : 46, 1);
      return ghost ? `<g opacity="0.45">${t}</g>` : t;
    };
    const mlab = (x, txt) => k === 3 ? H(f, x0 + x * sc + 20, yb + th + 32, txt, { size: 12, a: "start" }) : H(f, x0 + x * sc, yb - (k === 4 ? 46 : k === 2 ? 30 : 56), txt, { size: 12 });
    const r0 = k === 3 ? 168 : 144, dimRow = (x, y, lab) => f.dimH(x0, x0 + x * sc, y, lab, true, true);
    if (o.mode === "iki") s.add(yuk(v.x1), yuk(v.x2, true), mlab(v.x1, "m = " + nm(v.m) + " kg"), dimRow(v.x1, r0, "x₁"), dimRow(v.x2, r0 + 26, "x₂"));
    else if (o.mode === "bil") { const xf = 0.64 * v.L; s.add(yuk(xf), mlab(xf, "m = " + nm(v.m) + " kg"), dimRow(xf, r0, "x = ?")); }
    else s.add(yuk(v.x), mlab(v.x, "m = " + nm(v.m) + " kg"), dimRow(v.x, r0, "x"));
    const l2 = o.mode === "iki" ? "x₁ = " + nm(v.x1) + " m, x₂ = " + nm(v.x2) + " m" : o.mode === "bil" ? "" : "x = " + nm(v.x) + " m";
    s.add(H(f, 170, k === 3 ? 226 : 212, "L = " + nm(v.L) + " m, p₁ = " + nm(v.p1) + " m, p₂ = " + nm(v.p2) + " m" + (l2 ? ", " + l2 : ""), { size: 11, cls: "mut" }));
    return s;
  };
  // p₁, p₂: iplerin sol uca uzaklıkları
  const DC = {
    1: { v: { L: { values: [3, 4, 5, 6] }, p1: { values: [0.5, 1] }, p2: "L - p1", M: { values: [30, 40, 50] }, m: { values: [70, 80, 90] }, x: { values: [1, 1.5, 2, 2.5, 3, 3.5, 4] }, x1: { values: [1, 1.5, 2] }, x2: { values: [3, 3.5, 4] } }, lim: "x > p1 && x < p2",
      lim1: "x1 > p1 && x2 < p2", a: ["Kütlesi M = {M} kg olan homojen bir boyacı iskelesi, L = {L} m boyundadır ve sol uçtan p₁ = {p1} m ile p₂ = {p2} m uzaklıktaki noktalarından iki düşey iple çatıya asılmıştır. Kütlesi m = {m} kg olan boyacı (kovasıyla birlikte)", "A uniform painter's scaffold of mass M = {M} kg and length L = {L} m hangs from the roof on two vertical ropes attached at p₁ = {p1} m and p₂ = {p2} m from its left end. A painter (with bucket) of mass m = {m} kg", "Ein homogenes Malergerüst der Masse M = {M} kg und der Länge L = {L} m hängt an zwei senkrechten Seilen, die im Abstand p₁ = {p1} m und p₂ = {p2} m vom linken Ende befestigt sind, am Dach. Ein Maler (mit Eimer) der Masse m = {m} kg"],
      sx: ["iskelede sol uçtan x = {x} m uzaklıkta durmaktadır.", "stands on the scaffold at x = {x} m from the left end.", "steht auf dem Gerüst im Abstand x = {x} m vom linken Ende."], sx2: ["önce sol uçtan x₁ = {x1} m uzaklıkta durmakta, sonra x₂ = {x2} m uzaklığa yürümektedir.", "first stands at x₁ = {x1} m from the left end and then walks to x₂ = {x2} m.", "steht zuerst im Abstand x₁ = {x1} m vom linken Ende und geht dann bis x₂ = {x2} m."], sb: ["iskelede sol uçtan x uzaklıkta (bilinmiyor) durmaktadır.", "stands on the scaffold at an unknown distance x from the left end.", "steht auf dem Gerüst in einem unbekannten Abstand x vom linken Ende."] },
    2: { v: { L: { values: [1, 1.2, 1.5, 2] }, p1: { values: [0.1, 0.2] }, p2: "L - 0.2", M: { values: [5, 8, 10] }, m: { values: [4, 6, 8, 10] }, x: { values: [0.2, 0.4, 0.5, 0.6, 0.8, 1, 1.2] }, x1: { values: [0.2, 0.4] }, x2: { values: [0.8, 1] } }, lim: "x > p1 && x < p2",
      lim1: "x1 > p1 && x2 < p2", a: ["Kütlesi M = {M} kg olan homojen, L = {L} m boyunda bir raf tahtası, sol uçtan p₁ = {p1} m ve p₂ = {p2} m uzaklıktaki noktalarından iki düşey kabloyla tavana asılmıştır. Kütlesi m = {m} kg olan bir kitap kutusu", "A uniform shelf board of mass M = {M} kg and length L = {L} m hangs from the ceiling on two vertical cables attached at p₁ = {p1} m and p₂ = {p2} m from its left end. A box of books of mass m = {m} kg", "Ein homogenes Regalbrett der Masse M = {M} kg und der Länge L = {L} m hängt an zwei senkrechten Kabeln, die im Abstand p₁ = {p1} m und p₂ = {p2} m vom linken Ende befestigt sind, an der Decke. Eine Bücherkiste der Masse m = {m} kg"],
      sx: ["rafın üzerinde, sol uçtan x = {x} m uzaklıktadır.", "rests on the shelf at x = {x} m from the left end.", "steht auf dem Brett im Abstand x = {x} m vom linken Ende."], sx2: ["önce sol uçtan x₁ = {x1} m uzaklıktadır, sonra x₂ = {x2} m uzaklığa kaydırılır.", "is first at x₁ = {x1} m from the left end and is then slid to x₂ = {x2} m.", "steht zuerst im Abstand x₁ = {x1} m vom linken Ende und wird dann auf x₂ = {x2} m geschoben."], sb: ["rafın üzerinde, sol uçtan x uzaklıktadır (x bilinmiyor).", "rests on the shelf at an unknown distance x from the left end.", "steht auf dem Brett in einem unbekannten Abstand x vom linken Ende."] },
    3: { v: { L: { values: [5, 6, 8] }, p1: { values: [0.5, 1] }, p2: "L - 1.5", M: { values: [200, 300, 400] }, m: { values: [400, 500, 600] }, x: { values: [1, 2, 3, 4] }, x1: { values: [1, 2] }, x2: { values: [3, 4] } }, lim: "x > p1 && x < p2",
      lim1: "x1 > p1 && x2 < p2", a: ["Kütlesi M = {M} kg olan homojen, L = {L} m boyunda bir tavan vinci kirişi, sol uçtan p₁ = {p1} m ve p₂ = {p2} m uzaklıktaki noktalarından iki düşey çelik halatla asılıdır. Kirişin altındaki arabadan sarkan m = {m} kg'lık yük", "A uniform overhead-crane beam of mass M = {M} kg and length L = {L} m hangs on two vertical steel cables attached at p₁ = {p1} m and p₂ = {p2} m from its left end. A load of m = {m} kg hanging from the trolley under the beam", "Ein homogener Kranträger der Masse M = {M} kg und der Länge L = {L} m hängt an zwei senkrechten Stahlseilen, die im Abstand p₁ = {p1} m und p₂ = {p2} m vom linken Ende befestigt sind. Eine Last von m = {m} kg, die an der Laufkatze unter dem Träger hängt,"],
      sx: ["sol uçtan x = {x} m uzaklıktadır.", "is at x = {x} m from the left end.", "befindet sich im Abstand x = {x} m vom linken Ende."], sx2: ["önce sol uçtan x₁ = {x1} m uzaklıktadır, araba ile x₂ = {x2} m uzaklığa getirilir.", "is first at x₁ = {x1} m from the left end and is then moved by the trolley to x₂ = {x2} m.", "befindet sich zuerst im Abstand x₁ = {x1} m vom linken Ende und wird dann mit der Laufkatze auf x₂ = {x2} m gefahren."], sb: ["sol uçtan x uzaklıktadır (x bilinmiyor).", "is at an unknown distance x from the left end.", "befindet sich in einem unbekannten Abstand x vom linken Ende."] },
    4: { v: { L: { values: [1.2, 1.5, 1.8] }, p1: { values: [0.1, 0.15] }, p2: "L - p1", M: { values: [4, 5, 6] }, m: { values: [20, 25, 30] }, x: { values: [0.3, 0.45, 0.6, 0.75, 0.9, 1.05] }, x1: { values: [0.3, 0.45] }, x2: { values: [0.9, 1.05] } }, lim: "x > p1 && x < p2",
      lim1: "x1 > p1 && x2 < p2", a: ["Kütlesi M = {M} kg olan homojen, L = {L} m boyunda bir salıncak oturağı, uçlarına yakın p₁ = {p1} m ve p₂ = {p2} m uzaklıktaki noktalarından iki düşey zincirle asılmıştır. Kütlesi m = {m} kg olan bir çocuk", "A uniform swing seat of mass M = {M} kg and length L = {L} m hangs on two vertical chains attached at p₁ = {p1} m and p₂ = {p2} m from its left end. A child of mass m = {m} kg", "Ein homogenes Schaukelbrett der Masse M = {M} kg und der Länge L = {L} m hängt an zwei senkrechten Ketten, die im Abstand p₁ = {p1} m und p₂ = {p2} m vom linken Ende befestigt sind. Ein Kind der Masse m = {m} kg"],
      sx: ["oturağın sol ucundan x = {x} m uzaklıktaki noktadadır.", "is at x = {x} m from the left end of the seat.", "befindet sich im Abstand x = {x} m vom linken Ende des Bretts."], sx2: ["önce sol uçtan x₁ = {x1} m uzaklıktadır, sonra x₂ = {x2} m uzaklığa kayar.", "is first at x₁ = {x1} m from the left end and then slides to x₂ = {x2} m.", "befindet sich zuerst im Abstand x₁ = {x1} m vom linken Ende und rutscht dann auf x₂ = {x2} m."], sb: ["oturağın sol ucundan x uzaklıktadır (x bilinmiyor).", "is at an unknown distance x from the left end of the seat.", "befindet sich in einem unbekannten Abstand x vom linken Ende des Bretts."] },
    5: { v: { L: { values: [2, 2.5, 3, 4] }, p1: { values: [0.3, 0.5] }, p2: "L - 0.5", M: { values: [40, 50, 60] }, m: { values: [70, 80, 90] }, x: { values: [0.5, 1, 1.5, 2, 2.5, 3] }, x1: { values: [0.5, 1] }, x2: { values: [2, 2.5] } }, lim: "x > p1 && x < p2",
      lim1: "x1 > p1 && x2 < p2", a: ["Kütlesi M = {M} kg olan homojen, L = {L} m boyunda bir cam temizleme platformu, sol uçtan p₁ = {p1} m ve p₂ = {p2} m uzaklıktaki noktalarından iki düşey halatla binanın çatısına asılmıştır. Kütlesi m = {m} kg olan temizlik işçisi", "A uniform window-cleaning platform of mass M = {M} kg and length L = {L} m hangs from the building's roof on two vertical ropes attached at p₁ = {p1} m and p₂ = {p2} m from its left end. A cleaner of mass m = {m} kg", "Eine homogene Fensterputz-Plattform der Masse M = {M} kg und der Länge L = {L} m hängt an zwei senkrechten Seilen, die im Abstand p₁ = {p1} m und p₂ = {p2} m vom linken Ende befestigt sind, am Dach des Gebäudes. Ein Fensterputzer der Masse m = {m} kg"],
      sx: ["platformda sol uçtan x = {x} m uzaklıkta durmaktadır.", "stands on the platform at x = {x} m from the left end.", "steht auf der Plattform im Abstand x = {x} m vom linken Ende."], sx2: ["platformda önce sol uçtan x₁ = {x1} m uzaklıkta durmakta, sonra x₂ = {x2} m uzaklığa yürümektedir.", "stands on the platform first at x₁ = {x1} m from the left end and then walks to x₂ = {x2} m.", "steht auf der Plattform zuerst im Abstand x₁ = {x1} m vom linken Ende und geht dann bis x₂ = {x2} m."], sb: ["platformda sol uçtan x uzaklıkta (bilinmiyor) durmaktadır.", "stands on the platform at an unknown distance x from the left end.", "steht auf der Plattform in einem unbekannten Abstand x vom linken Ende."] },
  };
  const iT2 = "(M * 10 * (L / 2 - p1) + m * 10 * (x - p1)) / (p2 - p1)";
  const iGv = (d, extra) => Object.assign({}, d.v, extra);
  const iNot = " (g = 10 m/s²)";
  const iDistK = ["(M + m) * 5", "T2", "m * 10 * (p2 - x) / (p2 - p1)", "M * 5 + m * 10 * (L - x) / L"];
  QB.add({
    id: "fiz12-tork-t12b-iskele-ip-gerilme-kolay", subject: "fizik", topic: "tork", grade: 12, level: 1, aile: "t12b-iskele", outcome: "FİZ.12.1.2",
    unit: "N", decimals: 1,
    scenarios: [1, 2, 3, 4, 5].map((k) => { const d = DC[k]; return {
      vars: iGv(d, { T2: iT2, T1: "(M + m) * 10 - T2", y: "T1" }), where: [d.lim, "T1 > 0", isInt("T2", 1), ...dist(["y", ...iDistK], 1)], answer: "y", distractors: iDistK,
      figure: (vv, f) => iskFig(vv, f, { k, mode: "tek" }),
      text: X((w) => w(d.a[0] + " " + d.sx[0] + " Sol ipteki (1 numaralı) gerilme kaç N'dur?" + iNot, d.a[1] + " " + d.sx[1] + " What is the tension, in N, in the left rope (number 1)?" + iNot, d.a[2] + " " + d.sx[2] + " Wie groß ist die Seilkraft in N im linken Seil (Nummer 1)?" + iNot)),
      steps: X((w) => [w("Sistem dengede: T₁ + T₂ = (M + m)·g ve sol ucu eksen alıp torkları yazarsak T₂·p₂ + T₁·p₁ = M·g·L/2 + m·g·x.", "Equilibrium: T₁ + T₂ = (M + m)·g, and taking torques about the left end T₂·p₂ + T₁·p₁ = M·g·L/2 + m·g·x.", "Gleichgewicht: T₁ + T₂ = (M + m)·g, und mit Drehmomenten um das linke Ende T₂·p₂ + T₁·p₁ = M·g·L/2 + m·g·x."),
        w("Torkları sol ipin bağlandığı noktaya göre yazmak daha kolaydır: T₂·(p₂ − p₁) = M·g·(L/2 − p₁) + m·g·(x − p₁) ⇒ T₂ = {T2:1} N.", "Taking torques about the point of the left rope is easier: T₂·(p₂ − p₁) = M·g·(L/2 − p₁) + m·g·(x − p₁) ⇒ T₂ = {T2:1} N.", "Einfacher sind Drehmomente um den Aufhängepunkt des linken Seils: T₂·(p₂ − p₁) = M·g·(L/2 − p₁) + m·g·(x − p₁) ⇒ T₂ = {T2:1} N."),
        w("T₁ = (M + m)·g − T₂ = {=(M+m)*10} − {T2:1} = {y:1} N.", "T₁ = (M + m)·g − T₂ = {=(M+m)*10} − {T2:1} = {y:1} N.", "T₁ = (M + m)·g − T₂ = {=(M+m)*10} − {T2:1} = {y:1} N.")]),
    }; }),
  });

  // --- orta (ters soru): yükün konumu
  const iDistO = ["L - x", "x - p1", "p2 - x", "x + (p2 - p1) / 2"];
  QB.add({
    id: "fiz12-tork-t12b-iskele-konum-orta", subject: "fizik", topic: "tork", grade: 12, level: 2, aile: "t12b-iskele", outcome: "FİZ.12.1.2",
    unit: "m", decimals: 2,
    scenarios: [1, 2, 3, 4, 5].map((k) => { const d = DC[k]; return {
      vars: iGv(d, { T2: iT2, T1: "(M + m) * 10 - T2", y: "x" }), where: [d.lim, "T1 > 0", isInt("T1", 1), isInt("T2", 1), ...dist(["y", ...iDistO], 2)], answer: "y", distractors: iDistO,
      figure: (vv, f) => iskFig(vv, f, { k, mode: "bil" }),
      text: X((w) => w(d.a[0] + " " + d.sb[0] + " Yapılan ölçümde sol ipin (1 numaralı) gerilmesinin {T1:1} N olduğu görülüyor. Yük sol uçtan kaç m uzaklıktadır?" + iNot, d.a[1] + " " + d.sb[1] + " A measurement shows the tension in the left rope (number 1) to be {T1:1} N. How far from the left end, in m, is the load?" + iNot, d.a[2] + " " + d.sb[2] + " Eine Messung ergibt im linken Seil (Nummer 1) eine Seilkraft von {T1:1} N. In welchem Abstand vom linken Ende in m befindet sich die Last?" + iNot)),
      steps: X((w) => [w("T₁ + T₂ = (M + m)·g olduğundan T₂ = {=(M+m)*10} − {T1:1} = {T2:1} N.", "Since T₁ + T₂ = (M + m)·g, T₂ = {=(M+m)*10} − {T1:1} = {T2:1} N.", "Wegen T₁ + T₂ = (M + m)·g ist T₂ = {=(M+m)*10} − {T1:1} = {T2:1} N."),
        w("Sol ipin noktasına göre tork dengesi: T₂·(p₂ − p₁) = M·g·(L/2 − p₁) + m·g·(x − p₁) ⇒ x = p₁ + (T₂·(p₂ − p₁) − M·g·(L/2 − p₁)) / (m·g) = {y:2} m.", "Torque balance about the left rope's point: T₂·(p₂ − p₁) = M·g·(L/2 − p₁) + m·g·(x − p₁) ⇒ x = p₁ + (T₂·(p₂ − p₁) − M·g·(L/2 − p₁)) / (m·g) = {y:2} m.", "Drehmomentgleichgewicht um den Punkt des linken Seils: T₂·(p₂ − p₁) = M·g·(L/2 − p₁) + m·g·(x − p₁) ⇒ x = p₁ + (T₂·(p₂ − p₁) − M·g·(L/2 − p₁)) / (m·g) = {y:2} m.")]),
    }; }),
  });

  // --- zor: yük yer değiştirince sol ipteki gerilme düşüşü
  const iDistZ = ["m * 10 * (x2 - x1) / L", "m * 10 * (x2 - x1)", "m * 10 * (x2 - x1) / (2 * (p2 - p1))", "m * 10 * (x2 - x1) * (p2 - p1) / L"];
  QB.add({
    id: "fiz12-tork-t12b-iskele-yuk-kaydirma-zor", subject: "fizik", topic: "tork", grade: 12, level: 3, aile: "t12b-iskele", outcome: "FİZ.12.1.2",
    unit: "N", decimals: 1,
    scenarios: [1, 2, 3, 4, 5].map((k) => { const d = DC[k]; return {
      vars: iGv(d, { T1a: "(M + m) * 10 - (M * 10 * (L / 2 - p1) + m * 10 * (x1 - p1)) / (p2 - p1)", T1b: "(M + m) * 10 - (M * 10 * (L / 2 - p1) + m * 10 * (x2 - p1)) / (p2 - p1)", y: "T1a - T1b" }),
      where: [d.lim1, "T1b > 0", isInt("T1a", 1), isInt("T1b", 1), ...dist(["y", ...iDistZ], 1)], answer: "y", distractors: iDistZ,
      figure: (vv, f) => iskFig(vv, f, { k, mode: "iki" }),
      text: X((w) => w(d.a[0] + " " + d.sx2[0] + " Bu sırada sol ipteki (1 numaralı) gerilme kaç N azalır?" + iNot, d.a[1] + " " + d.sx2[1] + " By how many newtons does the tension in the left rope (number 1) decrease meanwhile?" + iNot, d.a[2] + " " + d.sx2[2] + " Um wie viel Newton nimmt die Seilkraft im linken Seil (Nummer 1) dabei ab?" + iNot)),
      steps: X((w) => [w("İlk konumda: T₂ = [M·g·(L/2 − p₁) + m·g·(x₁ − p₁)]/(p₂ − p₁), T₁ = (M + m)·g − T₂ = {T1a:1} N.", "Initial position: T₂ = [M·g·(L/2 − p₁) + m·g·(x₁ − p₁)]/(p₂ − p₁), T₁ = (M + m)·g − T₂ = {T1a:1} N.", "Anfangslage: T₂ = [M·g·(L/2 − p₁) + m·g·(x₁ − p₁)]/(p₂ − p₁), T₁ = (M + m)·g − T₂ = {T1a:1} N."),
        w("Son konumda aynı yöntemle (x₂ ile) T₁ = {T1b:1} N bulunur; azalma {T1a:1} − {T1b:1} = {y:1} N.", "In the final position the same method (with x₂) gives T₁ = {T1b:1} N; the decrease is {T1a:1} − {T1b:1} = {y:1} N.", "In der Endlage ergibt dasselbe Verfahren (mit x₂) T₁ = {T1b:1} N; die Abnahme beträgt {T1a:1} − {T1b:1} = {y:1} N.")]),
    }; }),
  });

  // --- açık uçlu: iki ip gerilmesi ve en uzak konum
  {
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    QB.add({
      id: "fiz12-tork-t12b-iskele-sinir-konum-acik", subject: "fizik", topic: "tork", grade: 12, level: 3, aile: "t12b-iskele", outcome: "FİZ.12.1.2", type: "yazili",
      parts: [
        P("N", "T1", 1, ["Sol ipteki (1) gerilmeyi bulunuz (N).", "Find the tension in the left rope (1), in N.", "Bestimme die Seilkraft im linken Seil (1) in N."],
          ["Sağ ipin noktasına göre tork dengesi ile T₂ = [M·g·(L/2 − p₁) + m·g·(x − p₁)]/(p₂ − p₁) = {T2:1} N; T₁ = (M + m)·g − T₂ = {T1:1} N.", "Torque balance about the left rope's point gives T₂ = [M·g·(L/2 − p₁) + m·g·(x − p₁)]/(p₂ − p₁) = {T2:1} N; T₁ = (M + m)·g − T₂ = {T1:1} N.", "Das Drehmomentgleichgewicht um den Punkt des linken Seils liefert T₂ = [M·g·(L/2 − p₁) + m·g·(x − p₁)]/(p₂ − p₁) = {T2:1} N; T₁ = (M + m)·g − T₂ = {T1:1} N."]),
        P("N", "T2", 1, ["Sağ ipteki (2) gerilmeyi bulunuz (N).", "Find the tension in the right rope (2), in N.", "Bestimme die Seilkraft im rechten Seil (2) in N."],
          ["T₂ = (M + m)·g − T₁ = {=(M+m)*10} − {T1:1} = {T2:1} N. (İki ipin toplamı toplam ağırlığa eşittir.)", "T₂ = (M + m)·g − T₁ = {=(M+m)*10} − {T1:1} = {T2:1} N. (The two tensions add up to the total weight.)", "T₂ = (M + m)·g − T₁ = {=(M+m)*10} − {T1:1} = {T2:1} N. (Beide Seilkräfte ergeben zusammen die Gesamtgewichtskraft.)"]),
        P("m", "xk", 2, ["Sağ ip en çok {Tm:0} N taşıyabilmektedir. Yük sol uçtan en çok kaç m uzağa kadar götürülebilir?", "The right rope can carry at most {Tm:0} N. How far from the left end, in m, can the load be taken at most?", "Das rechte Seil trägt höchstens {Tm:0} N. Bis zu welchem Abstand vom linken Ende in m darf die Last höchstens gebracht werden?"],
          ["Sınırda T₂ = {Tm:0} N. Tork dengesi: T₂·(p₂ − p₁) = M·g·(L/2 − p₁) + m·g·(x − p₁) ⇒ x = p₁ + (T₂·(p₂ − p₁) − M·g·(L/2 − p₁)) / (m·g) = {xk:2} m.", "At the limit T₂ = {Tm:0} N. Torque balance: T₂·(p₂ − p₁) = M·g·(L/2 − p₁) + m·g·(x − p₁) ⇒ x = p₁ + (T₂·(p₂ − p₁) − M·g·(L/2 − p₁)) / (m·g) = {xk:2} m.", "An der Grenze ist T₂ = {Tm:0} N. Drehmomentgleichgewicht: T₂·(p₂ − p₁) = M·g·(L/2 − p₁) + m·g·(x − p₁) ⇒ x = p₁ + (T₂·(p₂ − p₁) − M·g·(L/2 − p₁)) / (m·g) = {xk:2} m."]),
      ],
      scenarios: [1, 2, 3, 4, 5].map((k) => { const d = DC[k]; return {
        vars: iGv(d, { T2: iT2, T1: "(M + m) * 10 - T2", xk: { values: [d.v.x.values[d.v.x.values.length - 1], d.v.x.values[d.v.x.values.length - 2]] }, Tm: "(M * 10 * (L / 2 - p1) + m * 10 * (xk - p1)) / (p2 - p1)" }),
        where: [d.lim, "xk > x", "xk < p2", "T1 > 0", isInt("T2", 1), isInt("Tm", 0)], figure: (vv, f) => iskFig(vv, f, { k, mode: "tek" }),
        text: X((w) => w(d.a[0] + " " + d.sx[0] + " Aşağıdaki soruları yanıtlayınız." + iNot, d.a[1] + " " + d.sx[1] + " Answer the questions below." + iNot, d.a[2] + " " + d.sx[2] + " Beantworte die folgenden Fragen." + iNot)),
      }; }),
    });
  }
})();
