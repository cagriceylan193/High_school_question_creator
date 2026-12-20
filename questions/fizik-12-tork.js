// FİZİK · 12. sınıf tork — yeni kalıplar (#225, dal gelistirme/225-12-fizik-2).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. g = 10 m/s² alınır.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-fizik-12-tork.js) yeniden hesaplar.
// Şekil yardımcıları bu dosyanın içindedir (figures.js'e dokunulmaz).
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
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
})();
