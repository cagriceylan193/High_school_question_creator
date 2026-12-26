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
  const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
  const SORULAR = [" Aşağıdaki soruları cevaplayınız.", " Answer the questions below.", " Beantworte die folgenden Fragen."];

  // =====================================================================================
  // Aile "t12b-disli" (12 | tork): dişli çark / zincir aktarımı — tork, diş sayısı, çevresel kuvvet (FİZ.12.1.1)
  // =====================================================================================
  // Dişli çizimi: n dişli, r yarıçaplı (px) çark; (cx, cy) merkez.
  const disCark = (f, cx, cy, r, n) => {
    const nd = Math.max(6, Math.round(n / 2)), pts = [];
    for (let i = 0; i < nd; i++) for (const [da, rr] of [[0, r - 2.5], [0.25, r + 2.5], [0.55, r + 2.5], [0.8, r - 2.5]]) { const a = (i + da) / nd * 2 * Math.PI; pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]); }
    return f.poly(pts) + f.dot(cx, cy, 3);
  };
  // Şekil: geometride kısa simgeler (F, ℓ, 1, 2; istenirse R), sayılar altta iki satır.
  // o: {k (düzenek 1-5), unk (N₂ bilinmiyor: yer tutucu çark), R (çıkış elemanının yarıçapı gösterilir)}
  const disliFig = (v, f, o) => {
    const k = o.k, sc = { 1: 0.62, 2: 0.6, 3: 0.8, 4: 0.7, 5: 0.6 }[k], sc2 = { 1: 0.62, 2: 0.6, 3: 0.55, 4: 0.5, 5: 0.6 }[k];
    const r1 = Math.max(12, v.N1 * sc), r2 = o.unk ? { 1: 14, 2: 15, 3: 36, 4: 44, 5: 13 }[k] : Math.max(11, v.N2 * sc2), sol = { 1: 24, 2: 24, 3: 62, 4: 44, 5: 70 }[k], s = f.svg(340, 200), cy = 62, cm = (x) => f.n(x) + " cm";
    const alt1 = "N₁ = " + f.n(v.N1) + ", " + (o.unk ? "N₂ = ?" : "N₂ = " + f.n(v.N2));
    const alt2 = (k === 4 ? "τ₁ = " + f.n(v.T) + " N·m" : "F = " + f.n(v.F) + " N, ℓ = " + cm(v.lc)) + (o.R ? ", R = " + cm(v.Rcm) : "");
    const tag = (x, y, t) => H(f, x, y, t, { cls: "b", size: 12 });
    const crank = (c1x, len) => { // dişli 1'in soluna yatay kol; ucundan aşağı dik kuvvet
      const tx = c1x - len;
      return f.line(tx, cy, c1x, cy, "ln thick") + f.rect(tx - 4, cy - 4, 8, 8, "obj") + f.arrow(tx, cy + 8, tx, cy + 38, "acc", 8) + H(f, tx + 10, cy + 26, "F", { cls: "b", a: "start" }) + H(f, tx + 16, cy - 12, "ℓ", { cls: "b" });
    };
    const base = () => s.add(H(f, 170, 170, alt1, { size: 12 }), H(f, 170, 188, alt2, { size: 12, cls: "mut" }));
    if (k === 1) { // bisiklet
      const len = r1 + 26, c1 = [sol + len, cy], c2 = [252, cy], Rw = 54;
      s.add(f.circle(c2[0], cy, Rw, "ghost"), disCark(f, c1[0], cy, r1, v.N1), disCark(f, c2[0], cy, r2, o.unk ? 22 : v.N2),
        f.line(c1[0], cy - r1, c2[0], cy - r2), f.line(c1[0], cy + r1, c2[0], cy + r2), crank(c1[0], len),
        o.R ? f.line(c2[0], cy, c2[0] + Rw, cy, "dash") + H(f, c2[0] + Rw / 2, cy - 12, "R", { cls: "b" }) : "", tag(c1[0] + 8, cy + r1 + 14, "1"), tag(c2[0], cy + r2 + 13, "2"), H(f, c2[0], cy + Rw + 12, FC(f, "arka teker", "rear wheel", "Hinterrad"), { cls: "mut", size: 11 }));
      return base();
    }
    if (k === 2) { // el matkabı
      const len = r1 + 26, c1 = [sol + len, cy], c2 = [sol + len + r1 + r2 + 1, cy];
      s.add(disCark(f, c1[0], cy, r1, v.N1), disCark(f, c2[0], cy, r2, o.unk ? 12 : v.N2), crank(c1[0], len),
        f.line(c2[0], cy, 286, cy, "ln thick"), f.poly([[286, cy - 6], [312, cy], [286, cy + 6]]), H(f, 262, cy - 18, FC(f, "matkap ucu", "drill bit", "Bohrer"), { cls: "mut", size: 11 }),
        o.R ? f.circle(286, 116, 15, "obj") + f.line(286, 116, 301, 116) + H(f, 308, 116, "R", { cls: "b", a: "start" }) + H(f, 286, 142, FC(f, "ucun kesiti", "cross-section", "Querschnitt"), { cls: "mut", size: 11 }) : "", tag(c1[0] + 8, cy + r1 + 14, "1"), tag(c2[0] + 6, cy + r2 + 14, "2"));
      return base();
    }
    if (k === 3) { // el vinci
      const len = r1 + 26, c1 = [sol + len, cy], c2 = [sol + len + r1 + r2 + 1, cy], Rp = Math.round(r2 * 0.55), xd = c2[0] + r2 + 6;
      s.add(disCark(f, c2[0], cy, r2, o.unk ? 60 : v.N2), disCark(f, c1[0], cy, r1, v.N1), crank(c1[0], len),
        f.line(c2[0], cy, xd + 8, cy, "ln thick"), f.rect(xd, cy - Rp, 16, 2 * Rp, "obj"), f.line(xd + 16, cy + Rp, xd + 16, 124), f.nesne("weight", xd, 124, 32, 26, ""), H(f, xd + 24, cy + Rp - 2, FC(f, "tambur", "drum", "Trommel"), { cls: "mut", size: 11, a: "start" }),
        o.R ? f.line(xd + 8, cy, xd + 8, cy - Rp, "dash") + H(f, xd + 30, cy - Rp / 2, "R", { cls: "b", size: 11 }) : "", tag(c1[0] - 4, cy + r1 + 14, "1"), tag(c2[0], cy + r2 + 14, "2"));
      return base();
    }
    if (k === 4) { // motorlu kepenk
      const c1 = [sol + 74, cy], c2 = [sol + 75 + r1 + r2, cy], Rp = Math.round(r2 * 0.5), xd = c2[0] + r2 + 6;
      s.add(f.rect(sol, cy - 14, 44, 28, "obj"), H(f, sol + 22, cy, FC(f, "motor", "motor", "Motor"), { size: 11 }), f.line(sol + 44, cy, c1[0], cy, "ln thick"),
        disCark(f, c2[0], cy, r2, o.unk ? 60 : v.N2), disCark(f, c1[0], cy, r1, v.N1), f.line(c2[0], cy, xd + 8, cy, "ln thick"),
        f.rect(xd, cy - Rp, 16, 2 * Rp, "obj"), f.line(xd + 16, cy + Rp, xd + 16, 140), f.line(xd - 4, 140, xd + 36, 140, "ln thick"), H(f, xd + 24, cy + Rp - 2, FC(f, "rulo", "roll", "Rolle"), { cls: "mut", size: 11, a: "start" }),
        o.R ? f.line(xd + 8, cy, xd + 8, cy - Rp, "dash") + H(f, xd + 30, cy - Rp / 2, "R", { cls: "b", size: 11 }) : "", tag(c1[0], cy + r1 + 14, "1"), tag(c2[0], cy + r2 + 14, "2"));
      return base();
    }
    const len = r1 + 26, c1 = [sol + len, cy], c2 = [sol + len + r1 + r2 + 1, cy]; // kahve değirmeni
    s.add(disCark(f, c1[0], cy, r1, v.N1), disCark(f, c2[0], cy, r2, o.unk ? 12 : v.N2), crank(c1[0], len),
      f.line(c2[0], cy, c2[0], 112, "ln thick"), f.rect(c2[0] - 30, 112, 60, 44, "obj", 4), f.poly([[c2[0] - 18, 118], [c2[0] + 18, 118], [c2[0], 148]]), H(f, c2[0] + 38, 146, FC(f, "öğütücü", "burr", "Mahlwerk"), { cls: "mut", size: 11, a: "start" }),
      o.R ? f.line(c2[0], 124, c2[0] + 18, 124, "dash") + H(f, c2[0] + 38, 124, "R", { cls: "b", a: "start" }) : "", tag(c1[0] + 8, cy + r1 + 14, "1"), tag(c2[0] + 12, cy + r2 + 12, "2"));
    return base();
  };

  // Cihaz tablosu. v: değişkenler; g: giriş cümlesi (N₂ ile), go: ters soru girişi (N₂ bilinmiyor), rc: R cümlesi, mil/dis/kuv: çıkış mili, sürülen dişli, istenen kuvvet adları
  const DA = {
    1: { v: { F: { values: [150, 200, 250, 300] }, lc: { values: [16, 17, 18, 20] }, N1: { values: [36, 44, 48, 52] }, N2: { values: [12, 14, 16, 18, 22] }, t1: "F * lc / 100" }, R: { values: [33, 34, 35] }, eta: { values: [90, 92, 95] }, rpm: { values: [40, 50, 60, 80] },
      g: ["Bir bisiklette pedal kolunun uzunluğu {lc} cm'dir; sürücü pedala, kola dik doğrultuda {F} N kuvvet uyguluyor. Pedal koluna bağlı ön dişlide N₁ = {N1}, arka tekerin miline bağlı arka dişlide N₂ = {N2} diş vardır; ikisi zincirle bağlıdır.", "On a bicycle the pedal crank is {lc} cm long and the rider pushes the pedal with {F} N perpendicular to the crank. The front sprocket on the crank has N₁ = {N1} teeth, the rear sprocket on the axle of the rear wheel has N₂ = {N2} teeth; a chain joins them.", "An einem Fahrrad ist die Tretkurbel {lc} cm lang, und die Fahrerin tritt senkrecht zur Kurbel mit {F} N auf das Pedal. Das vordere Kettenblatt an der Kurbel hat N₁ = {N1} Zähne, das Ritzel auf der Achse des Hinterrads N₂ = {N2} Zähne; eine Kette verbindet beide."],
      go: ["Bir bisiklette pedal kolunun uzunluğu {lc} cm'dir; sürücü pedala, kola dik doğrultuda {F} N kuvvet uyguluyor. Pedal koluna bağlı ön dişlide N₁ = {N1} diş vardır; ön dişli, arka tekerin milindeki arka dişliyi zincirle döndürüyor.", "On a bicycle the pedal crank is {lc} cm long and the rider pushes the pedal with {F} N perpendicular to the crank. The front sprocket on the crank has N₁ = {N1} teeth and drives the rear sprocket on the axle of the rear wheel by a chain.", "An einem Fahrrad ist die Tretkurbel {lc} cm lang, und die Fahrerin tritt senkrecht zur Kurbel mit {F} N auf das Pedal. Das vordere Kettenblatt an der Kurbel hat N₁ = {N1} Zähne und treibt über eine Kette das Ritzel auf der Achse des Hinterrads an."],
      rc: ["Arka tekerin yarıçapı R = {Rcm} cm'dir.", "The radius of the rear wheel is R = {Rcm} cm.", "Der Radius des Hinterrads ist R = {Rcm} cm."],
      mil: ["arka tekerin milindeki", "on the axle of the rear wheel", "an der Achse des Hinterrads"], dis: ["arka dişli", "the rear sprocket", "das Ritzel"], kuv: ["arka tekerin yola uyguladığı kuvvet", "the force the rear wheel exerts on the road", "die Kraft, die das Hinterrad auf die Straße ausübt,"], gir: ["Pedal kolu", "The pedal crank", "Die Tretkurbel"] },
    2: { v: { F: { values: [20, 25, 30, 40] }, lc: { values: [8, 10, 12, 15] }, N1: { values: [40, 48, 60] }, N2: { values: [10, 12, 16, 20] }, t1: "F * lc / 100" }, R: { values: [0.3, 0.4, 0.5] }, eta: { values: [80, 85, 90] }, rpm: { values: [60, 90, 120] },
      g: ["Bir el matkabının kolu {lc} cm uzunluğundadır ve kola dik {F} N kuvvet uygulanıyor. Kolun miline bağlı büyük çarkta N₁ = {N1}, matkap ucunun miline bağlı küçük çarkta N₂ = {N2} diş vardır; çarklar doğrudan birbirine geçmiştir.", "The handle of a hand drill is {lc} cm long and is pushed with {F} N perpendicular to it. The large wheel on the handle's shaft has N₁ = {N1} teeth, the small wheel on the shaft of the drill bit has N₂ = {N2} teeth; they mesh directly.", "Die Kurbel einer Handbohrmaschine ist {lc} cm lang, und senkrecht zu ihr wirkt eine Kraft von {F} N. Das große Rad auf der Kurbelwelle hat N₁ = {N1} Zähne, das kleine Rad auf der Bohrerwelle N₂ = {N2} Zähne; beide greifen direkt ineinander."],
      go: ["Bir el matkabının kolu {lc} cm uzunluğundadır ve kola dik {F} N kuvvet uygulanıyor. Kolun miline bağlı büyük çarkta N₁ = {N1} diş vardır ve bu çark, matkap ucunun miline bağlı küçük çarkı döndürüyor.", "The handle of a hand drill is {lc} cm long and is pushed with {F} N perpendicular to it. The large wheel on the handle's shaft has N₁ = {N1} teeth and turns the small wheel on the shaft of the drill bit.", "Die Kurbel einer Handbohrmaschine ist {lc} cm lang, und senkrecht zu ihr wirkt eine Kraft von {F} N. Das große Rad auf der Kurbelwelle hat N₁ = {N1} Zähne und dreht das kleine Rad auf der Bohrerwelle."],
      rc: ["Matkap ucunun yarıçapı R = {Rcm} cm'dir.", "The radius of the drill bit is R = {Rcm} cm.", "Der Radius des Bohrers ist R = {Rcm} cm."],
      mil: ["matkap ucunun milindeki", "on the shaft of the drill bit", "an der Bohrerwelle"], dis: ["küçük çark", "the small wheel", "das kleine Rad"], kuv: ["matkap ucunun kenarında oluşan çevresel kuvvet", "the tangential force at the edge of the drill bit", "die Umfangskraft am Rand des Bohrers"], gir: ["Kol", "The handle", "Die Kurbel"] },
    3: { v: { F: { values: [80, 100, 120, 150] }, lc: { values: [30, 35, 40] }, N1: { values: [12, 15, 16, 20] }, N2: { values: [48, 60, 72, 80] }, t1: "F * lc / 100" }, R: { values: [8, 10, 12] }, eta: { values: [75, 80, 85] }, rpm: { values: [30, 40, 50] },
      g: ["Bir el vincinin kolu {lc} cm uzunluğundadır ve kola dik {F} N kuvvet uygulanıyor. Kolun milindeki küçük dişlide N₁ = {N1}, halat tamburunun milindeki büyük dişlide N₂ = {N2} diş vardır.", "The crank of a hand winch is {lc} cm long and is pushed with {F} N perpendicular to it. The small gear on the crank shaft has N₁ = {N1} teeth, the large gear on the shaft of the rope drum has N₂ = {N2} teeth.", "Die Kurbel einer Handwinde ist {lc} cm lang, und senkrecht zu ihr wirkt eine Kraft von {F} N. Das kleine Zahnrad auf der Kurbelwelle hat N₁ = {N1} Zähne, das große Zahnrad auf der Welle der Seiltrommel N₂ = {N2} Zähne."],
      go: ["Bir el vincinin kolu {lc} cm uzunluğundadır ve kola dik {F} N kuvvet uygulanıyor. Kolun milindeki küçük dişlide N₁ = {N1} diş vardır ve bu dişli, halat tamburunun milindeki büyük dişliyi döndürüyor.", "The crank of a hand winch is {lc} cm long and is pushed with {F} N perpendicular to it. The small gear on the crank shaft has N₁ = {N1} teeth and turns the large gear on the shaft of the rope drum.", "Die Kurbel einer Handwinde ist {lc} cm lang, und senkrecht zu ihr wirkt eine Kraft von {F} N. Das kleine Zahnrad auf der Kurbelwelle hat N₁ = {N1} Zähne und dreht das große Zahnrad auf der Welle der Seiltrommel."],
      rc: ["Tamburun yarıçapı R = {Rcm} cm'dir.", "The radius of the drum is R = {Rcm} cm.", "Der Radius der Trommel ist R = {Rcm} cm."],
      mil: ["halat tamburunun milindeki", "on the shaft of the rope drum", "an der Welle der Seiltrommel"], dis: ["büyük dişli", "the large gear", "das große Zahnrad"], kuv: ["tamburun halata uyguladığı çekme kuvveti", "the pulling force of the drum on the rope", "die Zugkraft der Trommel am Seil"], gir: ["Kol", "The crank", "Die Kurbel"] },
    4: { v: { T: { values: [2, 3, 4, 5] }, N1: { values: [12, 15, 16, 20] }, N2: { values: [60, 72, 80, 100] }, t1: "T" }, R: { values: [8, 9, 10] }, eta: { values: [85, 90, 95] }, rpm: { values: [60, 90, 120] },
      g: ["Bir kepenk motoru, miline τ₁ = {T} N·m tork uyguluyor. Motorun milindeki küçük dişlide N₁ = {N1}, kepengin sarıldığı rulonun milindeki büyük dişlide N₂ = {N2} diş vardır.", "The motor of a roller shutter applies a torque of τ₁ = {T} N·m to its shaft. The small gear on the motor shaft has N₁ = {N1} teeth, the large gear on the shaft of the roll that winds up the shutter has N₂ = {N2} teeth.", "Ein Rollladenmotor übt auf seine Welle ein Drehmoment von τ₁ = {T} N·m aus. Das kleine Zahnrad auf der Motorwelle hat N₁ = {N1} Zähne, das große Zahnrad auf der Welle der Rolle, die den Rollladen aufwickelt, N₂ = {N2} Zähne."],
      go: ["Bir kepenk motoru, miline τ₁ = {T} N·m tork uyguluyor. Motorun milindeki küçük dişlide N₁ = {N1} diş vardır ve bu dişli, kepengin sarıldığı rulonun milindeki büyük dişliyi döndürüyor.", "The motor of a roller shutter applies a torque of τ₁ = {T} N·m to its shaft. The small gear on the motor shaft has N₁ = {N1} teeth and turns the large gear on the shaft of the roll that winds up the shutter.", "Ein Rollladenmotor übt auf seine Welle ein Drehmoment von τ₁ = {T} N·m aus. Das kleine Zahnrad auf der Motorwelle hat N₁ = {N1} Zähne und dreht das große Zahnrad auf der Welle der Rolle, die den Rollladen aufwickelt."],
      rc: ["Rulonun yarıçapı R = {Rcm} cm'dir.", "The radius of the roll is R = {Rcm} cm.", "Der Radius der Rolle ist R = {Rcm} cm."],
      mil: ["kepenk rulosunun milindeki", "on the shaft of the roll", "an der Welle der Rolle"], dis: ["büyük dişli", "the large gear", "das große Zahnrad"], kuv: ["rulonun kepengi yukarı çektiği kuvvet", "the force with which the roll pulls the shutter up", "die Kraft, mit der die Rolle den Rollladen hochzieht,"], gir: ["Motorun mili", "The motor shaft", "Die Motorwelle"] },
    5: { v: { F: { values: [10, 12, 15, 20] }, lc: { values: [8, 10, 12] }, N1: { values: [30, 36, 40] }, N2: { values: [10, 12, 16, 18] }, t1: "F * lc / 100" }, R: { values: [1.5, 2, 2.5] }, eta: { values: [80, 85, 90] }, rpm: { values: [60, 80, 100] },
      g: ["Elle çevrilen bir kahve değirmeninin kolu {lc} cm uzunluğundadır ve kola dik {F} N kuvvet uygulanıyor. Kolun miline bağlı çarkta N₁ = {N1}, öğütücünün miline bağlı çarkta N₂ = {N2} diş vardır; çarklar birbirine geçmiştir.", "The crank of a hand coffee grinder is {lc} cm long and is pushed with {F} N perpendicular to it. The wheel on the crank shaft has N₁ = {N1} teeth, the wheel on the shaft of the burr has N₂ = {N2} teeth; they mesh.", "Die Kurbel einer Handkaffeemühle ist {lc} cm lang, und senkrecht zu ihr wirkt eine Kraft von {F} N. Das Rad auf der Kurbelwelle hat N₁ = {N1} Zähne, das Rad auf der Welle des Mahlwerks N₂ = {N2} Zähne; beide greifen ineinander."],
      go: ["Elle çevrilen bir kahve değirmeninin kolu {lc} cm uzunluğundadır ve kola dik {F} N kuvvet uygulanıyor. Kolun miline bağlı çarkta N₁ = {N1} diş vardır ve bu çark, öğütücünün miline bağlı çarkı döndürüyor.", "The crank of a hand coffee grinder is {lc} cm long and is pushed with {F} N perpendicular to it. The wheel on the crank shaft has N₁ = {N1} teeth and turns the wheel on the shaft of the burr.", "Die Kurbel einer Handkaffeemühle ist {lc} cm lang, und senkrecht zu ihr wirkt eine Kraft von {F} N. Das Rad auf der Kurbelwelle hat N₁ = {N1} Zähne und dreht das Rad auf der Welle des Mahlwerks."],
      rc: ["Öğütücünün etkin yarıçapı R = {Rcm} cm'dir.", "The effective radius of the burr is R = {Rcm} cm.", "Der wirksame Radius des Mahlwerks ist R = {Rcm} cm."],
      mil: ["öğütücünün milindeki", "on the shaft of the burr", "an der Welle des Mahlwerks"], dis: ["öğütücünün milindeki çark", "the wheel on the burr shaft", "das Rad auf der Welle des Mahlwerks"], kuv: ["öğütücünün çevresinde oluşan kuvvet", "the tangential force at the rim of the burr", "die Umfangskraft am Rand des Mahlwerks"], gir: ["Kol", "The crank", "Die Kurbel"] },
  };
  const gG = (k, w) => (k === 4 ? w("Giriş torku motorun torkudur: τ₁ = {T} N·m.", "The input torque is the motor torque: τ₁ = {T} N·m.", "Das Eingangsdrehmoment ist das Motordrehmoment: τ₁ = {T} N·m.")
    : w("Giriş torku: τ₁ = F·ℓ = {F}·{=lc/100} = {t1} N·m.", "Input torque: τ₁ = F·ℓ = {F}·{=lc/100} = {t1} N·m.", "Eingangsdrehmoment: τ₁ = F·ℓ = {F}·{=lc/100} = {t1} N·m."));
  const gOran = (k, w) => (k === 1 ? w("Zincir iki dişliyi de aynı büyüklükte kuvvetle çeker; yarıçap diş sayısıyla orantılıdır. Bu yüzden τ₂/τ₁ = N₂/N₁.", "The chain pulls on both sprockets with the same force and the radius is proportional to the number of teeth, so τ₂/τ₁ = N₂/N₁.", "Die Kette zieht an beiden Kettenrädern gleich stark, und der Radius ist proportional zur Zähnezahl; daher τ₂/τ₁ = N₂/N₁.") : w("Dişler birbirine eşit büyüklükte kuvvet uygular; yarıçap diş sayısıyla orantılıdır. Bu yüzden τ₂/τ₁ = N₂/N₁.", "The teeth push on each other with equal forces and the radius is proportional to the number of teeth, so τ₂/τ₁ = N₂/N₁.", "Die Zähne drücken gleich stark aufeinander, und der Radius ist proportional zur Zähnezahl; daher τ₂/τ₁ = N₂/N₁."));

  // --- kolay: sürülen mildeki tork
  const gDist1 = ["t1 * N1 / N2", "t1", "t1 * N2 * N2 / (N1 * N1)", "t1 * N2 / N1 / 2"];
  QB.add({
    id: "fiz12-tork-disli-cikis-kolay", subject: "fizik", topic: "tork", grade: 12, level: 1, aile: "t12b-disli", outcome: "FİZ.12.1.1",
    unit: "N·m", decimals: 2,
    scenarios: [1, 2, 3, 4, 5].map((k) => { const d = DA[k]; return {
      vars: Object.assign({}, d.v, { y: "t1 * N2 / N1" }), where: [isInt("y", 2), ...dist(["y", ...gDist1], 2)], answer: "y", distractors: gDist1,
      figure: (v, f) => disliFig(v, f, { k }),
      text: X((w) => w(d.g[0] + " Aktarımda kayıp olmadığına göre " + d.mil[0] + " tork kaç N·m'dir?", d.g[1] + " If there are no losses in the drive, what is the torque, in N·m, " + d.mil[1] + "?", d.g[2] + " Wie groß ist bei verlustfreier Übertragung das Drehmoment " + d.mil[2] + " in N·m?")),
      steps: X((w) => [gG(k, w), gOran(k, w), w("τ₂ = {t1}·{N2}/{N1} = {y} N·m.", "τ₂ = {t1}·{N2}/{N1} = {y} N·m.", "τ₂ = {t1}·{N2}/{N1} = {y} N·m.")]),
    }; }),
  });

  // --- orta (ters soru): gereken diş sayısı
  const gDistO = ["N1 * N1 / N2", "2 * N2", "N2 / 2", "N1"];
  QB.add({
    id: "fiz12-tork-disli-ters-orta", subject: "fizik", topic: "tork", grade: 12, level: 2, aile: "t12b-disli", outcome: "FİZ.12.1.1",
    unit: "", decimals: 0,
    scenarios: [1, 2, 3, 4, 5].map((k) => { const d = DA[k]; return {
      vars: Object.assign({}, d.v, { t2: "t1 * N2 / N1", y: "N2" }), where: [isInt("t2", 2), isInt("N2 / 2"), ...dist(["y", ...gDistO])], answer: "y", distractors: gDistO,
      figure: (v, f) => disliFig(v, f, { k, unk: true }),
      text: X((w) => w(d.go[0] + " Aktarımda kayıp olmadığına göre " + d.mil[0] + " torkun τ₂ = {t2} N·m olması için " + d.dis[0].replace(/dişli$/, "dişlide").replace(/çark$/, "çarkta") + " kaç diş olmalıdır?", d.go[1] + " If there are no losses in the drive, how many teeth must " + d.dis[1] + " have for the torque " + d.mil[1] + " to be τ₂ = {t2} N·m?", d.go[2] + " Wie viele Zähne muss bei verlustfreier Übertragung " + d.dis[2] + " haben, damit das Drehmoment " + d.mil[2] + " τ₂ = {t2} N·m beträgt?")),
      steps: X((w) => [gG(k, w), gOran(k, w), w("N₂ = N₁·τ₂/τ₁ = {N1}·{t2}/{t1} = {y}.", "N₂ = N₁·τ₂/τ₁ = {N1}·{t2}/{t1} = {y}.", "N₂ = N₁·τ₂/τ₁ = {N1}·{t2}/{t1} = {y}.")]),
    }; }),
  });

  // --- zor: tork aktarımı + verim + çevresel kuvvet
  const gDistZ = ["t1 * N2 / N1 * 100 / Rcm", "t1 * N1 / N2 * eta / Rcm", "t1 * eta / Rcm", "t1 * N2 / N1 * 10000 / (eta * Rcm)"];
  QB.add({
    id: "fiz12-tork-disli-kuvvet-zor", subject: "fizik", topic: "tork", grade: 12, level: 3, aile: "t12b-disli", outcome: "FİZ.12.1.1",
    unit: "N", decimals: 0,
    scenarios: [1, 2, 3, 4, 5].map((k) => { const d = DA[k]; return {
      vars: Object.assign({}, d.v, { Rcm: d.R, eta: d.eta, t2: "t1 * N2 / N1", y: "t2 * eta / Rcm" }), where: [isInt("t2", 2), "y >= 10", isInt("y", 1), ...dist(["y", ...gDistZ])], answer: "y", distractors: gDistZ,
      figure: (v, f) => disliFig(v, f, { k, R: true }),
      text: X((w) => w(d.g[0] + " " + d.rc[0] + " Aktarımda sürtünme nedeniyle torkun yalnız yüzde {eta} kadarı çıkış miline ulaştığına göre " + d.kuv[0] + " kaç N'dur?", d.g[1] + " " + d.rc[1] + " Because of friction only {eta} percent of the torque reaches the output shaft. What is " + d.kuv[1] + ", in N?", d.g[2] + " " + d.rc[2] + " Wegen der Reibung kommen nur {eta} % des Drehmoments an der Ausgangswelle an. Wie groß ist " + d.kuv[2] + " in N?")),
      steps: X((w) => [gG(k, w), w("Kayıp olmasaydı çıkış torku τ₂ = τ₁·N₂/N₁ = {t1}·{N2}/{N1} = {t2} N·m olurdu; miline ulaşan {=eta/100}·{t2} = {=t2*eta/100} N·m.", "Without losses the output torque would be τ₂ = τ₁·N₂/N₁ = {t1}·{N2}/{N1} = {t2} N·m; what reaches the shaft is {=eta/100}·{t2} = {=t2*eta/100} N·m.", "Ohne Verluste wäre das Ausgangsdrehmoment τ₂ = τ₁·N₂/N₁ = {t1}·{N2}/{N1} = {t2} N·m; an der Welle kommen {=eta/100}·{t2} = {=t2*eta/100} N·m an."),
        w("Kuvvet, eksenden R uzaklıkta etki eder: F₂ = τ/R = {=t2*eta/100}/{=Rcm/100} = {y:1} N.", "The force acts at the distance R from the axis: F₂ = τ/R = {=t2*eta/100}/{=Rcm/100} = {y:1} N.", "Die Kraft wirkt im Abstand R von der Achse: F₂ = τ/R = {=t2*eta/100}/{=Rcm/100} = {y:1} N.")]),
    }; }),
  });

  // --- açık uçlu: çıkış torku, çıkış devri, çevresel kuvvet
  const gAcik = (k) => { const d = DA[k]; return [
    P("N·m", "t2", 2, ["Kayıp olmasaydı " + d.mil[0] + " tork kaç N·m olurdu?", "What would the torque " + d.mil[1] + " be, in N·m, without losses?", "Wie groß wäre das Drehmoment " + d.mil[2] + " in N·m ohne Verluste?"],
      ["τ₁ = {t1} N·m; τ₂ = τ₁·N₂/N₁ = {t1}·{N2}/{N1} = {t2} N·m.", "τ₁ = {t1} N·m; τ₂ = τ₁·N₂/N₁ = {t1}·{N2}/{N1} = {t2} N·m.", "τ₁ = {t1} N·m; τ₂ = τ₁·N₂/N₁ = {t1}·{N2}/{N1} = {t2} N·m."]),
    P("", "nn2", 1, [d.gir[0] + " dakikada {rpm} tur atarken " + d.dis[0] + " dakikada kaç tur atar?", d.gir[1] + " makes {rpm} turns per minute. How many turns per minute does " + d.dis[1] + " make?", d.gir[2] + " macht {rpm} Umdrehungen pro Minute. Wie viele Umdrehungen pro Minute macht " + d.dis[2] + "?"],
      ["Aynı sürede iki çarktan eşit sayıda diş geçer: N₁·n₁ = N₂·n₂ ⇒ n₂ = {N1}·{rpm}/{N2} = {nn2:1} tur/dk.", "In the same time equal numbers of teeth pass on both wheels: N₁·n₁ = N₂·n₂ ⇒ n₂ = {N1}·{rpm}/{N2} = {nn2:1} turns/min.", "In derselben Zeit laufen an beiden Rädern gleich viele Zähne vorbei: N₁·n₁ = N₂·n₂ ⇒ n₂ = {N1}·{rpm}/{N2} = {nn2:1} Umdrehungen/min."]),
    P("N", "F2", 1, ["Torkun yalnız yüzde {eta} kadarı çıkış miline ulaştığına göre " + d.kuv[0] + " kaç N'dur?", "Only {eta} percent of the torque reaches the output shaft. What is " + d.kuv[1] + ", in N?", "Nur {eta} % des Drehmoments kommen an der Ausgangswelle an. Wie groß ist " + d.kuv[2] + " in N?"],
      ["F₂ = {=eta/100}·τ₂/R = {=eta/100}·{t2}/{=Rcm/100} = {F2:1} N.", "F₂ = {=eta/100}·τ₂/R = {=eta/100}·{t2}/{=Rcm/100} = {F2:1} N.", "F₂ = {=eta/100}·τ₂/R = {=eta/100}·{t2}/{=Rcm/100} = {F2:1} N."]),
  ]; };
  QB.add({
    id: "fiz12-tork-disli-acik", subject: "fizik", topic: "tork", grade: 12, level: 2, aile: "t12b-disli", outcome: "FİZ.12.1.1", type: "yazili",
    parts: gAcik(1),
    scenarios: [1, 2, 3, 4, 5].map((k) => { const d = DA[k]; return {
      vars: Object.assign({}, d.v, { Rcm: d.R, eta: d.eta, rpm: d.rpm, t2: "t1 * N2 / N1", nn2: "rpm * N1 / N2", F2: "t2 * eta / Rcm" }), where: [isInt("t2", 2), isInt("nn2", 1), isInt("F2", 1)],
      figure: (v, f) => disliFig(v, f, { k, R: true }), parts: gAcik(k),
      text: X((w) => w(d.g[0] + " " + d.rc[0] + SORULAR[0], d.g[1] + " " + d.rc[1] + SORULAR[1], d.g[2] + " " + d.rc[2] + SORULAR[2])),
    }; }),
  });

  // =====================================================================================
  // Aile "t12b-eylemsizlik" (12 | tork): noktasal kütlelerin eylemsizlik momenti, dönme ekseninin değişmesi (FİZ.12.1.5)
  // =====================================================================================
  // Şekil. o: {k (düzenek 1-5), ax (1 | 2 | 12: çizilecek eksenler), unk (kütlesi sorulan cismin değişken adı)}
  const eyR = (m) => 7 + 1.6 * Math.sqrt(m);
  const eyTop = (f, x, y, m) => f.circle(x, y, eyR(m), "obj");
  const eyEks = (f, x, y, ad, dx, dy) => f.circle(x, y, 5, "obj") + f.dot(x, y, 2.2) + H(f, x + dx, y + dy, ad, { cls: "b" });
  const eyDon = (f, x, y) => f.path(`M ${x - 15} ${y + 3} A 16 7 0 1 0 ${x + 15} ${y + 3}`) + f.arrow(x + 13, y + 6, x + 16, y + 1, "ln", 7); // eksen çevresinde dönme oku
  const eyFig = (v, f, o) => {
    const k = o.k, s = f.svg(340, { 1: 150, 2: 176, 3: 222, 4: 204, 5: 206 }[k]), cm = (x) => f.n(x) + " cm";
    const ad = (i) => (o.ax === 12 ? (i === 1 ? "O₁" : "O₂") : "O"), var1 = o.ax !== 2, var2 = o.ax !== 1;
    const kg = (nm, h) => (o.unk === nm ? h + " = ?" : h + " = " + f.n(v[nm]) + " kg");
    if (k === 1) { // halter
      const x1 = 66, x2 = 274, y = 62;
      s.add(f.line(x1, y, x2, y, "ln thick"), eyTop(f, x1, y, v.m1), eyTop(f, x2, y, o.unk ? 3 : v.m2), H(f, x1, y - 28, kg("m1", "m₁")), H(f, x2, y - 28, kg("m2", "m₂")),
        var1 ? eyEks(f, 170, y, ad(1), 0, -18) : "", var2 ? eyEks(f, x1, y, ad(2), 0, 26) : "", f.dimH(x1, x2, 116, "L = " + cm(v.L), true));
      return s;
    }
    if (k === 2) { // üç küreli çubuk
      const x1 = 58, x3 = 282, x2 = x1 + 224 * v.d / v.L, y = 62;
      s.add(f.line(x1, y, x3, y, "ln thick"), eyTop(f, x1, y, v.m1), eyTop(f, x2, y, v.m2), eyTop(f, x3, y, o.unk ? 3 : v.m3), H(f, x1, y - 28, kg("m1", "m₁")), H(f, x2, y + 26, kg("m2", "m₂")), H(f, x3, y - 28, kg("m3", "m₃")),
        var1 ? eyEks(f, x1, y, ad(1), 0, 26) : "", var2 ? eyEks(f, x3, y, ad(2), 0, 26) : "", f.dimH(x1, x2, 110, "d = " + cm(v.d), true), f.dimH(x1, x3, 142, "L = " + cm(v.L), true));
      return s;
    }
    if (k === 3) { // döner kapı modeli: AB kenarı solda, düşey
      const w = 130, h = 104, x1 = 105, x2 = x1 + w, y1 = 56, y2 = y1 + h, xm = x1 + w / 2;
      s.add(f.rect(x1, y1, w, h, "obj"), var1 ? f.line(xm, y1 - 38, xm, y2 + 12, "dash") + eyDon(f, xm, y1 - 30) + H(f, xm + 28, y1 - 32, ad(1), { cls: "b" }) : "",
        var2 ? f.line(x1, y1 - 38, x1, y2 + 12, "dash") + eyDon(f, x1, y1 - 30) + H(f, x1 - 28, y1 - 32, ad(2), { cls: "b" }) : "");
      for (const [x, y, nm, h2, ks, a] of [[x1, y1, "m1", "m₁", "A", "end"], [x1, y2, "m1", "m₁", "B", "end"], [x2, y2, "m2", "m₂", "C", "start"], [x2, y1, "m2", "m₂", "D", "start"]]) {
        const u = a === "end" ? -1 : 1;
        s.add(eyTop(f, x, y, o.unk && nm === "m2" ? 2 : v[nm]), H(f, x + u * 16, y, a === "end" ? kg(nm, h2) : kg(nm, h2), { a }), H(f, x - u * 18, y + (y === y1 ? 16 : -16), ks, { cls: "mut" }));
      }
      s.add(f.dimH(x1, x2, y2 + 34, "b = " + cm(v.b), true), f.dimV(x2 + 26, y1 + 14, y2 - 14, "a = " + cm(v.a)));
      return s;
    }
    if (k === 4) { // L biçimli çubuk (üstten)
      const X = 96, Y = 146, sc = 2.6, xa = X + v.a * sc, yb = Y - v.b * sc;
      s.add(f.line(X, Y, xa, Y, "ln thick"), f.line(X, Y, X, yb, "ln thick"), f.polyline([[X, Y - 13], [X + 13, Y - 13], [X + 13, Y]], "thin"),
        eyTop(f, xa, Y, v.m1), eyTop(f, X, Y, v.m2), eyTop(f, X, yb, o.unk ? 3 : v.m3), H(f, xa + 18, Y, kg("m1", "m₁"), { a: "start" }), H(f, X - 16, Y - 12, kg("m2", "m₂"), { a: "end" }), H(f, X + 18, yb, kg("m3", "m₃"), { a: "start" }),
        var1 ? eyEks(f, X, Y, ad(1), -22, 12) : "", var2 ? eyEks(f, xa, Y, ad(2), 8, -20) : "", f.dimH(X, xa, Y + 34, "a = " + cm(v.a), true), H(f, X + 10, (yb + Y) / 2, "b = " + cm(v.b), { cls: "mut", a: "start" }));
      return s;
    }
    const cx = 170, cy = 114, R = 76, P3 = [-90, 30, 150].map((d) => [cx + R * Math.cos(d * Math.PI / 180), cy + R * Math.sin(d * Math.PI / 180)]); // dev stres çarkı
    s.add(...P3.map(([x, y]) => f.line(cx, cy, x, y, "ln thick")), ...P3.map(([x, y], i) => eyTop(f, x, y, o.unk && i === 2 ? 3 : v["m" + (i + 1)])),
      H(f, P3[0][0] + 20, P3[0][1], kg("m1", "m₁"), { a: "start" }), H(f, P3[1][0] + 18, P3[1][1], kg("m2", "m₂"), { a: "start" }), H(f, P3[2][0] - 18, P3[2][1], kg("m3", "m₃"), { a: "end" }),
      H(f, cx + 40, cy + 2, "r", { cls: "mut" }), H(f, cx - 22, cy - 18, "120°", { cls: "mut" }), H(f, cx, 194, "r = " + cm(v.r), { cls: "mut" }),
      var1 ? eyEks(f, cx, cy, ad(1), 0, 20) : "", var2 ? eyEks(f, P3[0][0], P3[0][1], ad(2), -24, 0) : "");
    return s;
  };
  const YM = { values: [1, 1.5, 2, 2.5, 3, 4] };
  // g: giriş (tüm kütleler bilinir), gb: kütlelerden biri bilinmez; ad: cismin adı (tamlayan); e1/e2: eksen tümcecikleri; r1/r2: uzaklık açıklaması; n1/n2: sayısal toplam
  const DB = {
    1: { v: { m1: YM, m2: YM, L: { values: [40, 60, 80, 100] } }, Ia: "(m1 + m2) * L * L / 40000", Ib: "m2 * L * L / 10000", unk: "m2", bil: "m1 * L * L / 40000", kat: "L * L / 40000",
      dk: ["(m1 + m2) * L * L / 10000", "m2 * L * L / 10000", "(m1 + m2) * L / 200", "(m1 + m2) * L * L / 80000"],
      g: ["Boyu L = {L} cm olan hafif bir halter çubuğunun uçlarında m₁ = {m1} kg ve m₂ = {m2} kg kütleli iki ağırlık vardır. (Çubuğun kütlesi ihmal ediliyor, ağırlıklar noktasal alınıyor.)", "A light dumbbell bar of length L = {L} cm carries weights of mass m₁ = {m1} kg and m₂ = {m2} kg at its ends. (The mass of the bar is negligible; the weights are treated as point masses.)", "An den Enden einer leichten Hantelstange der Länge L = {L} cm sitzen Gewichte der Masse m₁ = {m1} kg und m₂ = {m2} kg. (Die Masse der Stange wird vernachlässigt; die Gewichte gelten als Punktmassen.)"],
      gb: ["Boyu L = {L} cm olan hafif bir halter çubuğunun bir ucunda m₁ = {m1} kg kütleli bir ağırlık, öbür ucunda kütlesi bilinmeyen bir ağırlık (m₂) vardır. (Çubuğun kütlesi ihmal ediliyor, ağırlıklar noktasal alınıyor.)", "A light dumbbell bar of length L = {L} cm carries a weight of mass m₁ = {m1} kg at one end and a weight of unknown mass m₂ at the other. (The mass of the bar is negligible; the weights are treated as point masses.)", "An einem Ende einer leichten Hantelstange der Länge L = {L} cm sitzt ein Gewicht der Masse m₁ = {m1} kg, am anderen ein Gewicht unbekannter Masse m₂. (Die Masse der Stange wird vernachlässigt; die Gewichte gelten als Punktmassen.)"],
      ad: ["Halterin", "the dumbbell", "der Hantel"], sis: ["Halter", "The dumbbell", "Die Hantel"],
      e1: (n) => ["çubuğun orta noktasından geçen, çubuğa dik " + n + " eksenine göre", "about the axis " + n + " through the midpoint of the bar and perpendicular to it", "um die Achse " + n + " durch die Stangenmitte, senkrecht zur Stange,"],
      e2: (n) => ["m₁ ağırlığının bulunduğu uçtan geçen, çubuğa dik " + n + " eksenine göre", "about the axis " + n + " through the end with the weight m₁ and perpendicular to the bar", "um die Achse " + n + " durch das Ende mit dem Gewicht m₁, senkrecht zur Stange,"],
      r1: ["İki ağırlık da eksene L/2 = {=L/200} m uzaktadır.", "Both weights are L/2 = {=L/200} m from the axis.", "Beide Gewichte sind L/2 = {=L/200} m von der Achse entfernt."], n1: "{m1}·{=L/200}² + {m2}·{=L/200}²",
      r2: ["m₁ eksenin üzerindedir (r = 0); m₂ eksene L = {=L/100} m uzaktadır.", "m₁ lies on the axis (r = 0); m₂ is L = {=L/100} m from it.", "m₁ liegt auf der Achse (r = 0); m₂ ist L = {=L/100} m entfernt."], n2: "{m1}·0² + {m2}·{=L/100}²", nb: "{m1}·{=L/200}² + m₂·{=L/200}²" },
    2: { v: { m1: YM, m2: YM, m3: YM, d: { values: [20, 30, 40, 50] }, L: { values: [60, 80, 100] } }, lim: "d < L - 10", Ia: "(m2 * d * d + m3 * L * L) / 10000", Ib: "(m1 * L * L + m2 * (L - d) * (L - d)) / 10000", unk: "m3", bil: "m2 * d * d / 10000", kat: "L * L / 10000",
      dk: ["(m1 * L * L + m2 * (L - d) * (L - d)) / 10000", "(m2 * d + m3 * L) / 100", "(m1 + m2 + m3) * L * L / 10000", "(m2 * d * d + m3 * (L - d) * (L - d)) / 10000"],
      g: ["Uzunluğu L = {L} cm olan hafif bir çubuğun sol ucuna m₁ = {m1} kg, sol uçtan d = {d} cm uzağına m₂ = {m2} kg, sağ ucuna m₃ = {m3} kg kütleli küçük küreler takılmıştır. (Çubuğun kütlesi ihmal ediliyor.)", "On a light rod of length L = {L} cm there are small spheres of mass m₁ = {m1} kg at the left end, m₂ = {m2} kg at d = {d} cm from the left end and m₃ = {m3} kg at the right end. (The mass of the rod is negligible.)", "Auf einem leichten Stab der Länge L = {L} cm sitzen kleine Kugeln: m₁ = {m1} kg am linken Ende, m₂ = {m2} kg im Abstand d = {d} cm vom linken Ende und m₃ = {m3} kg am rechten Ende. (Die Masse des Stabs wird vernachlässigt.)"],
      gb: ["Uzunluğu L = {L} cm olan hafif bir çubuğun sol ucuna m₁ = {m1} kg, sol uçtan d = {d} cm uzağına m₂ = {m2} kg, sağ ucuna da kütlesi bilinmeyen (m₃) küçük küreler takılmıştır. (Çubuğun kütlesi ihmal ediliyor.)", "On a light rod of length L = {L} cm there are small spheres of mass m₁ = {m1} kg at the left end, m₂ = {m2} kg at d = {d} cm from the left end and one of unknown mass m₃ at the right end. (The mass of the rod is negligible.)", "Auf einem leichten Stab der Länge L = {L} cm sitzen kleine Kugeln: m₁ = {m1} kg am linken Ende, m₂ = {m2} kg im Abstand d = {d} cm vom linken Ende und eine unbekannter Masse m₃ am rechten Ende. (Die Masse des Stabs wird vernachlässigt.)"],
      ad: ["Sistemin", "the system", "des Systems"], sis: ["Sistem", "The system", "Das System"],
      e1: (n) => ["çubuğun sol ucundan geçen, çubuğa dik " + n + " eksenine göre", "about the axis " + n + " through the left end and perpendicular to the rod", "um die Achse " + n + " durch das linke Ende, senkrecht zum Stab,"],
      e2: (n) => ["çubuğun sağ ucundan geçen, çubuğa dik " + n + " eksenine göre", "about the axis " + n + " through the right end and perpendicular to the rod", "um die Achse " + n + " durch das rechte Ende, senkrecht zum Stab,"],
      r1: ["Eksene uzaklıklar: m₁ için 0, m₂ için {=d/100} m, m₃ için {=L/100} m.", "Distances from the axis: 0 for m₁, {=d/100} m for m₂, {=L/100} m for m₃.", "Abstände von der Achse: 0 für m₁, {=d/100} m für m₂, {=L/100} m für m₃."], n1: "{m2}·{=d/100}² + {m3}·{=L/100}²",
      r2: ["Bu eksene uzaklıklar: m₁ için {=L/100} m, m₂ için {=(L-d)/100} m, m₃ için 0.", "Distances from this axis: {=L/100} m for m₁, {=(L-d)/100} m for m₂, 0 for m₃.", "Abstände von dieser Achse: {=L/100} m für m₁, {=(L-d)/100} m für m₂, 0 für m₃."], n2: "{m1}·{=L/100}² + {m2}·{=(L-d)/100}²", nb: "{m2}·{=d/100}² + m₃·{=L/100}²" },
    3: { v: { m1: { values: [0.5, 1, 1.5, 2] }, m2: { values: [0.5, 1, 1.5, 2, 2.5] }, b: { values: [40, 60, 80] }, a: { values: [50, 70, 90] } }, lim: "m1 != m2", Ia: "(m1 + m2) * b * b / 20000", Ib: "2 * m2 * b * b / 10000", unk: "m2", bil: "m1 * b * b / 20000", kat: "b * b / 20000",
      dk: ["(m1 + m2) * b * b / 5000", "(m1 + m2) * (a * a + b * b) / 20000", "(m1 + m2) * b * b / 40000", "(m1 + m2) * b / 100"],
      g: ["Bir döner kapı modeli, genişliği b = {b} cm ve yüksekliği a = {a} cm olan hafif bir ABCD çerçevesidir. AB kenarı düşeydir; A ve B köşelerinin her birinde m₁ = {m1} kg, C ve D köşelerinin her birinde m₂ = {m2} kg kütleli küçük bir küre vardır. (Çerçevenin kütlesi ihmal ediliyor.)", "A model of a revolving door is a light frame ABCD of width b = {b} cm and height a = {a} cm. Side AB is vertical; there is a small sphere of mass m₁ = {m1} kg at each of the corners A and B and one of mass m₂ = {m2} kg at each of the corners C and D. (The mass of the frame is negligible.)", "Das Modell einer Drehtür ist ein leichter Rahmen ABCD der Breite b = {b} cm und der Höhe a = {a} cm. Die Seite AB ist senkrecht; in den Ecken A und B sitzt je eine kleine Kugel der Masse m₁ = {m1} kg, in den Ecken C und D je eine der Masse m₂ = {m2} kg. (Die Masse des Rahmens wird vernachlässigt.)"],
      gb: ["Bir döner kapı modeli, genişliği b = {b} cm ve yüksekliği a = {a} cm olan hafif bir ABCD çerçevesidir. AB kenarı düşeydir; A ve B köşelerinin her birinde m₁ = {m1} kg, C ve D köşelerinin her birinde kütlesi bilinmeyen (m₂) küçük bir küre vardır. (Çerçevenin kütlesi ihmal ediliyor.)", "A model of a revolving door is a light frame ABCD of width b = {b} cm and height a = {a} cm. Side AB is vertical; there is a small sphere of mass m₁ = {m1} kg at each of the corners A and B and one of unknown mass m₂ at each of the corners C and D. (The mass of the frame is negligible.)", "Das Modell einer Drehtür ist ein leichter Rahmen ABCD der Breite b = {b} cm und der Höhe a = {a} cm. Die Seite AB ist senkrecht; in den Ecken A und B sitzt je eine kleine Kugel der Masse m₁ = {m1} kg, in den Ecken C und D je eine unbekannter Masse m₂. (Die Masse des Rahmens wird vernachlässigt.)"],
      ad: ["Modelin", "the model", "des Modells"], sis: ["Model", "The model", "Das Modell"],
      e1: (n) => ["çerçevenin tam ortasından geçen düşey " + n + " eksenine göre", "about the vertical axis " + n + " through the middle of the frame", "um die senkrechte Achse " + n + " durch die Rahmenmitte"],
      e2: (n) => ["AB kenarı boyunca uzanan düşey " + n + " eksenine göre", "about the vertical axis " + n + " along side AB", "um die senkrechte Achse " + n + " entlang der Seite AB"],
      r1: ["Dört küre de düşey eksene b/2 = {=b/200} m uzaktadır; yükseklik a bu uzaklığı etkilemez.", "All four spheres are b/2 = {=b/200} m from the vertical axis; the height a does not affect this distance.", "Alle vier Kugeln sind b/2 = {=b/200} m von der senkrechten Achse entfernt; die Höhe a spielt dafür keine Rolle."], n1: "2·{m1}·{=b/200}² + 2·{m2}·{=b/200}²",
      r2: ["A ve B küreleri eksenin üzerindedir (r = 0); C ve D küreleri eksene b = {=b/100} m uzaktadır.", "The spheres at A and B lie on the axis (r = 0); those at C and D are b = {=b/100} m from it.", "Die Kugeln in A und B liegen auf der Achse (r = 0); die in C und D sind b = {=b/100} m entfernt."], n2: "2·{m2}·{=b/100}²", nb: "2·{m1}·{=b/200}² + 2·m₂·{=b/200}²" },
    4: { v: { m1: YM, m2: YM, m3: YM, a: { values: [30, 40, 50] }, b: { values: [20, 30, 40] } }, lim: "a != b", Ia: "(m1 * a * a + m3 * b * b) / 10000", Ib: "(m2 * a * a + m3 * (a * a + b * b)) / 10000", unk: "m3", bil: "m1 * a * a / 10000", kat: "b * b / 10000",
      dk: ["(m2 * a * a + m3 * (a * a + b * b)) / 10000", "(m1 * b * b + m3 * a * a) / 10000", "(m1 * a + m3 * b) / 100", "(m1 + m2 + m3) * (a * a + b * b) / 10000"],
      g: ["L biçimindeki hafif bir çubuk sürtünmesiz yatay masada duruyor. Birbirine dik kollarının uzunlukları a = {a} cm ve b = {b} cm'dir. a kolunun ucunda m₁ = {m1} kg, köşede m₂ = {m2} kg, b kolunun ucunda m₃ = {m3} kg kütleli küçük küreler vardır. (Çubuğun kütlesi ihmal ediliyor.)", "A light L-shaped rod lies on a frictionless horizontal table. Its perpendicular arms are a = {a} cm and b = {b} cm long. There are small spheres of mass m₁ = {m1} kg at the end of arm a, m₂ = {m2} kg at the corner and m₃ = {m3} kg at the end of arm b. (The mass of the rod is negligible.)", "Ein leichter L-förmiger Stab liegt auf einem reibungsfreien waagerechten Tisch. Seine zueinander senkrechten Arme sind a = {a} cm und b = {b} cm lang. Kleine Kugeln sitzen am Ende von Arm a (m₁ = {m1} kg), in der Ecke (m₂ = {m2} kg) und am Ende von Arm b (m₃ = {m3} kg). (Die Masse des Stabs wird vernachlässigt.)"],
      gb: ["L biçimindeki hafif bir çubuk sürtünmesiz yatay masada duruyor. Birbirine dik kollarının uzunlukları a = {a} cm ve b = {b} cm'dir. a kolunun ucunda m₁ = {m1} kg, köşede m₂ = {m2} kg kütleli, b kolunun ucunda ise kütlesi bilinmeyen (m₃) küçük küreler vardır. (Çubuğun kütlesi ihmal ediliyor.)", "A light L-shaped rod lies on a frictionless horizontal table. Its perpendicular arms are a = {a} cm and b = {b} cm long. There are small spheres of mass m₁ = {m1} kg at the end of arm a, m₂ = {m2} kg at the corner and one of unknown mass m₃ at the end of arm b. (The mass of the rod is negligible.)", "Ein leichter L-förmiger Stab liegt auf einem reibungsfreien waagerechten Tisch. Seine zueinander senkrechten Arme sind a = {a} cm und b = {b} cm lang. Kleine Kugeln sitzen am Ende von Arm a (m₁ = {m1} kg), in der Ecke (m₂ = {m2} kg) und am Ende von Arm b (unbekannte Masse m₃). (Die Masse des Stabs wird vernachlässigt.)"],
      ad: ["Sistemin", "the system", "des Systems"], sis: ["Sistem", "The system", "Das System"],
      e1: (n) => ["köşeden geçen düşey " + n + " eksenine göre", "about the vertical axis " + n + " through the corner", "um die senkrechte Achse " + n + " durch die Ecke"],
      e2: (n) => ["m₁ küresinden geçen düşey " + n + " eksenine göre", "about the vertical axis " + n + " through the sphere m₁", "um die senkrechte Achse " + n + " durch die Kugel m₁"],
      r1: ["m₂ eksenin üzerindedir (r = 0); m₁ eksene {=a/100} m, m₃ ise {=b/100} m uzaktadır.", "m₂ lies on the axis (r = 0); m₁ is {=a/100} m and m₃ is {=b/100} m from it.", "m₂ liegt auf der Achse (r = 0); m₁ ist {=a/100} m, m₃ ist {=b/100} m entfernt."], n1: "{m1}·{=a/100}² + {m3}·{=b/100}²",
      r2: ["m₁ eksenin üzerindedir; m₂ eksene a = {=a/100} m uzaktadır. m₃ için dik üçgenden r² = a² + b² = {=(a*a+b*b)/10000} m².", "m₁ lies on the axis; m₂ is a = {=a/100} m from it. For m₃ the right triangle gives r² = a² + b² = {=(a*a+b*b)/10000} m².", "m₁ liegt auf der Achse; m₂ ist a = {=a/100} m entfernt. Für m₃ liefert das rechtwinklige Dreieck r² = a² + b² = {=(a*a+b*b)/10000} m²."], n2: "{m2}·{=a/100}² + {m3}·{=(a*a+b*b)/10000}", nb: "{m1}·{=a/100}² + m₃·{=b/100}²" },
    5: { v: { m1: YM, m2: YM, m3: YM, r: { values: [20, 30, 40, 50] } }, Ia: "(m1 + m2 + m3) * r * r / 10000", Ib: "3 * (m2 + m3) * r * r / 10000", unk: "m3", bil: "(m1 + m2) * r * r / 10000", kat: "r * r / 10000",
      dk: ["(m1 + m2 + m3) * r / 100", "3 * (m2 + m3) * r * r / 10000", "(m1 + m2 + m3) * r * r / 20000", "(m1 + m2 + m3) * r * r / 2500"],
      g: ["Bir bilim merkezindeki dev stres çarkının, aralarında 120° bulunan üç hafif kolu vardır. Kolların uçlarına m₁ = {m1} kg, m₂ = {m2} kg ve m₃ = {m3} kg kütleli ağırlıklar takılıdır; her ağırlık çarkın merkezine r = {r} cm uzaktadır. (Kolların kütlesi ihmal ediliyor.)", "A giant fidget spinner in a science centre has three light arms at 120° to each other. Weights of mass m₁ = {m1} kg, m₂ = {m2} kg and m₃ = {m3} kg are fixed to the ends of the arms, each r = {r} cm from the centre. (The mass of the arms is negligible.)", "Ein riesiger Fidget-Spinner in einem Wissenschaftszentrum hat drei leichte Arme, die jeweils einen Winkel von 120° bilden. An den Armenden sitzen Gewichte der Masse m₁ = {m1} kg, m₂ = {m2} kg und m₃ = {m3} kg, jedes r = {r} cm vom Mittelpunkt entfernt. (Die Masse der Arme wird vernachlässigt.)"],
      gb: ["Bir bilim merkezindeki dev stres çarkının, aralarında 120° bulunan üç hafif kolu vardır. Kolların uçlarına m₁ = {m1} kg, m₂ = {m2} kg ve kütlesi bilinmeyen (m₃) ağırlıklar takılıdır; her ağırlık çarkın merkezine r = {r} cm uzaktadır. (Kolların kütlesi ihmal ediliyor.)", "A giant fidget spinner in a science centre has three light arms at 120° to each other. Weights of mass m₁ = {m1} kg, m₂ = {m2} kg and one of unknown mass m₃ are fixed to the ends of the arms, each r = {r} cm from the centre. (The mass of the arms is negligible.)", "Ein riesiger Fidget-Spinner in einem Wissenschaftszentrum hat drei leichte Arme, die jeweils einen Winkel von 120° bilden. An den Armenden sitzen Gewichte der Masse m₁ = {m1} kg, m₂ = {m2} kg und eines unbekannter Masse m₃, jedes r = {r} cm vom Mittelpunkt entfernt. (Die Masse der Arme wird vernachlässigt.)"],
      ad: ["Çarkın", "the spinner", "des Spinners"], sis: ["Çark", "The spinner", "Der Spinner"],
      e1: (n) => ["merkezinden geçen, çarkın düzlemine dik " + n + " eksenine göre", "about the axis " + n + " through its centre and perpendicular to its plane", "um die Achse " + n + " durch den Mittelpunkt, senkrecht zur Spinnerebene,"],
      e2: (n) => ["m₁ ağırlığından geçen, çarkın düzlemine dik " + n + " eksenine göre", "about the axis " + n + " through the weight m₁ and perpendicular to its plane", "um die Achse " + n + " durch das Gewicht m₁, senkrecht zur Spinnerebene,"],
      r1: ["Üç ağırlık da eksene r = {=r/100} m uzaktadır.", "All three weights are r = {=r/100} m from the axis.", "Alle drei Gewichte sind r = {=r/100} m von der Achse entfernt."], n1: "({m1} + {m2} + {m3})·{=r/100}²",
      r2: ["m₁ eksenin üzerindedir. Kollar arası açı 120° olduğundan öbür iki ağırlığın m₁'e uzaklığı √3·r'dir; r² yerine 3·{=r/100}² = {=3*r*r/10000} m² yazılır.", "m₁ lies on the axis. Because the arms are 120° apart, the other two weights are √3·r from m₁, so the squared distance is 3·{=r/100}² = {=3*r*r/10000} m².", "m₁ liegt auf der Achse. Wegen der 120° zwischen den Armen sind die beiden anderen Gewichte √3·r von m₁ entfernt; das Abstandsquadrat ist 3·{=r/100}² = {=3*r*r/10000} m²."], n2: "({m2} + {m3})·{=3*r*r/10000}", nb: "({m1} + {m2} + m₃)·{=r/100}²" },
  };
  const eyI = (w) => w("Noktasal kütleler için I = Σm·r²'dir; r, kütlenin dönme eksenine dik uzaklığıdır.", "For point masses I = Σm·r², where r is the perpendicular distance of the mass from the axis.", "Für Punktmassen gilt I = Σm·r²; r ist der senkrechte Abstand der Masse von der Achse.");
  const eyKos = (d) => (d.lim ? [d.lim] : []);

  // --- kolay: verilen eksene göre I
  QB.add({
    id: "fiz12-tork-eylemsizlik-eksen-kolay", subject: "fizik", topic: "tork", grade: 12, level: 1, aile: "t12b-eylemsizlik", outcome: "FİZ.12.1.5",
    unit: "kg·m²", decimals: 2,
    scenarios: [1, 2, 3, 4, 5].map((k) => { const d = DB[k], e = d.e1("O"); return {
      vars: Object.assign({}, d.v, { y: d.Ia }), where: [...eyKos(d), "y >= 0.1", isInt("y", 2), ...dist(["y", ...d.dk], 2)], answer: "y", distractors: d.dk,
      figure: (v, f) => eyFig(v, f, { k, ax: 1 }),
      text: X((w) => w(d.g[0] + " " + d.ad[0] + " " + e[0] + " eylemsizlik momenti kaç kg·m²'dir?", d.g[1] + " What is the moment of inertia of " + d.ad[1] + ", in kg·m², " + e[1] + "?", d.g[2] + " Wie groß ist das Trägheitsmoment " + d.ad[2] + " " + e[2] + " in kg·m²?")),
      steps: X((w) => [eyI(w), w(...d.r1), "I = " + d.n1 + " = {y} kg·m²."]),
    }; }),
  });

  // --- orta (ters soru): I verilir, bilinmeyen kütle istenir
  const eyDO = ["I0 / c", "(I0 + bl) / c", "(I0 - bl) / sqrt(c)", "(I0 - bl) / (2 * c)"];
  QB.add({
    id: "fiz12-tork-eylemsizlik-ters-orta", subject: "fizik", topic: "tork", grade: 12, level: 2, aile: "t12b-eylemsizlik", outcome: "FİZ.12.1.5",
    unit: "kg", decimals: 2,
    scenarios: [1, 2, 3, 4, 5].map((k) => { const d = DB[k], e = d.e1("O"), hm = d.unk === "m2" ? "m₂" : "m₃"; return {
      vars: Object.assign({}, d.v, { I0: d.Ia, bl: d.bil, c: d.kat, y: d.unk }), where: [...eyKos(d), "I0 >= 0.1", isInt("I0", 2), isInt("bl", 3), ...dist(["y", ...eyDO], 2)], answer: "y", distractors: eyDO,
      figure: (v, f) => eyFig(v, f, { k, ax: 1, unk: d.unk }),
      text: X((w) => w(d.gb[0] + " " + d.ad[0] + " " + e[0] + " eylemsizlik momenti I = {I0} kg·m² olduğuna göre " + hm + " kaç kg'dır?", d.gb[1] + " The moment of inertia of " + d.ad[1] + " " + e[1] + " is I = {I0} kg·m². What is " + hm + ", in kg?", d.gb[2] + " Das Trägheitsmoment " + d.ad[2] + " " + e[2] + " beträgt I = {I0} kg·m². Wie groß ist " + hm + " in kg?")),
      steps: X((w) => [eyI(w), w(...d.r1), w("{I0} = " + d.nb + " ⇒ " + hm + " = {y} kg.", "{I0} = " + d.nb + " ⇒ " + hm + " = {y} kg.", "{I0} = " + d.nb + " ⇒ " + hm + " = {y} kg.")]),
    }; }),
  });

  // --- zor: eksen değişince aynı açısal ivme için gereken tork
  const eyDZ = ["tq1 * Ia / Ib", "tq1", "Ib * tq1", "(Ia + Ib) * al"];
  const kok3 = (k) => (k === 5 ? [" (İki ağırlık arasındaki uzaklık √3·r'dir.)", " (The distance between two weights is √3·r.)", " (Der Abstand zweier Gewichte beträgt √3·r.)"] : ["", "", ""]);
  QB.add({
    id: "fiz12-tork-eylemsizlik-eksen-kayma-zor", subject: "fizik", topic: "tork", grade: 12, level: 3, aile: "t12b-eylemsizlik", outcome: "FİZ.12.1.5",
    unit: "N·m", decimals: 2,
    scenarios: [1, 2, 3, 4, 5].map((k) => { const d = DB[k], a = d.e1("O₁"), b = d.e2("O₂"); return {
      vars: Object.assign({}, d.v, { al: { values: [2, 3, 4, 5, 6, 8] }, Ia: d.Ia, Ib: d.Ib, tq1: "Ia * al", y: "Ib * al" }), where: [...eyKos(d), "Ia >= 0.05", isInt("Ia", 3), isInt("Ib", 3), isInt("tq1", 2), isInt("y", 2), ...dist(["y", ...eyDZ], 2)], answer: "y", distractors: eyDZ,
      figure: (v, f) => eyFig(v, f, { k, ax: 12 }),
      text: X((w) => w(d.g[0] + kok3(k)[0] + " " + d.sis[0] + ", önce " + a[0].replace(" eksenine göre", " ekseni") + " çevresinde τ₁ = {tq1} N·m'lik net torkla döndürülüyor. Sonra eksen değiştirilip " + b[0].replace(" eksenine göre", " ekseni") + " kullanılıyor. Açısal ivmenin aynı kalması için bu kez kaç N·m net tork gerekir?",
        d.g[1] + kok3(k)[1] + " " + d.sis[1] + " is first turned " + a[1] + " with a net torque of τ₁ = {tq1} N·m. Then it is turned " + b[1] + " instead. What net torque, in N·m, is now needed for the same angular acceleration?",
        d.g[2] + kok3(k)[2] + " " + d.sis[2] + " wird zuerst " + a[2] + " mit einem resultierenden Drehmoment von τ₁ = {tq1} N·m gedreht. Danach wird stattdessen " + b[2] + " gedreht. Welches resultierende Drehmoment in N·m ist nun für dieselbe Winkelbeschleunigung nötig?")),
      steps: X((w) => [w(d.r1[0] + " I₁ = " + d.n1 + " = {Ia} kg·m².", d.r1[1] + " I₁ = " + d.n1 + " = {Ia} kg·m².", d.r1[2] + " I₁ = " + d.n1 + " = {Ia} kg·m²."),
        w("τ = I·α ⇒ α = {tq1}/{Ia} = {al} rad/s².", "τ = I·α ⇒ α = {tq1}/{Ia} = {al} rad/s².", "τ = I·α ⇒ α = {tq1}/{Ia} = {al} rad/s²."),
        w(d.r2[0] + " I₂ = " + d.n2 + " = {Ib} kg·m².", d.r2[1] + " I₂ = " + d.n2 + " = {Ib} kg·m².", d.r2[2] + " I₂ = " + d.n2 + " = {Ib} kg·m²."),
        "τ₂ = I₂·α = {Ib}·{al} = {y} N·m."]),
    }; }),
  });

  // --- açık uçlu: iki eksene göre I, sonra açısal ivme
  const eyAcik = (k) => { const d = DB[k], a = d.e1("O₁"), b = d.e2("O₂"); return [
    P("kg·m²", "Ia", 3, [d.ad[0] + " " + a[0] + " eylemsizlik momenti I₁ kaç kg·m²'dir?", "What is the moment of inertia I₁ of " + d.ad[1] + ", in kg·m², " + a[1] + "?", "Wie groß ist das Trägheitsmoment I₁ " + d.ad[2] + " " + a[2] + " in kg·m²?"], d.r1.map((r) => r + " I₁ = " + d.n1 + " = {Ia} kg·m².")),
    P("kg·m²", "Ib", 3, [d.ad[0] + " " + b[0] + " eylemsizlik momenti I₂ kaç kg·m²'dir?", "What is the moment of inertia I₂ of " + d.ad[1] + ", in kg·m², " + b[1] + "?", "Wie groß ist das Trägheitsmoment I₂ " + d.ad[2] + " " + b[2] + " in kg·m²?"], d.r2.map((r) => r + " I₂ = " + d.n2 + " = {Ib} kg·m².")),
    P("rad/s²", "al", 2, ["O₂ ekseni çevresinde {tq} N·m'lik net tork uygulanırsa açısal ivme kaç rad/s² olur?", "What is the angular acceleration, in rad/s², if a net torque of {tq} N·m acts about the axis O₂?", "Wie groß ist die Winkelbeschleunigung in rad/s², wenn um die Achse O₂ ein resultierendes Drehmoment von {tq} N·m wirkt?"],
      ["α = τ/I₂ = {tq}/{Ib} = {al} rad/s².", "α = τ/I₂ = {tq}/{Ib} = {al} rad/s².", "α = τ/I₂ = {tq}/{Ib} = {al} rad/s²."]),
  ]; };
  QB.add({
    id: "fiz12-tork-eylemsizlik-acik", subject: "fizik", topic: "tork", grade: 12, level: 2, aile: "t12b-eylemsizlik", outcome: "FİZ.12.1.5", type: "yazili",
    parts: eyAcik(1),
    scenarios: [1, 2, 3, 4, 5].map((k) => { const d = DB[k]; return {
      vars: Object.assign({}, d.v, { al: { values: [2, 2.5, 4, 5, 6, 8] }, Ia: d.Ia, Ib: d.Ib, tq: "Ib * al" }), where: [...eyKos(d), "Ia >= 0.05", "abs(Ia - Ib) > 0.001", isInt("Ia", 3), isInt("Ib", 3), isInt("tq", 2)],
      figure: (v, f) => eyFig(v, f, { k, ax: 12 }), parts: eyAcik(k),
      text: X((w) => w(d.g[0] + kok3(k)[0] + SORULAR[0], d.g[1] + kok3(k)[1] + SORULAR[1], d.g[2] + kok3(k)[2] + SORULAR[2])),
    }; }),
  });

  // =====================================================================================
  // Aile "t12b-iki-mesnet" (12 | tork): iki yerden desteklenen cismin dengesi — destek kuvvetleri ve yükün konumu (FİZ.12.1.2)
  // =====================================================================================
  // Şekil. o: {k (düzenek 1-5), mod: "tek" (x verilir) | "bil" (x sorulur, sol kuvvet verilir) | "oran" (x sorulur, kuvvet oranı verilir), sor (sol kuvvet sorulur)}
  const yatan = (f, xa, xb, y) => f.circle(xb - 7, y - 8, 7) + f.line(xb - 14, y - 7, xa + 6, y - 5, "ln thick") + f.line(xa + 6, y - 5, xa, y - 14) + f.line(xb - 24, y - 8, xb - 52, y - 3); // sırtüstü uzanan kişi: ayak xa, baş xb
  const kutleM = (f, x, y) => f.circle(x, y, 4.5, "obj") + f.line(x - 4.5, y, x + 4.5, y, "thin") + f.line(x, y - 4.5, x, y + 4.5, "thin"); // kütle merkezi işareti
  const KMad = (f) => FC(f, "KM", "CM", "SP");
  const mesFig = (v, f, o) => {
    const k = o.k, gx = o.mod === "tek", m = (x) => f.n(x) + " m", kg = (h, x) => h + " = " + f.n(x) + " kg", hf = k === 4 ? "F" : "N";
    const f1 = hf + "₁" + (o.mod === "bil" ? " = " + f.n(v.F1) + " N" : o.sor ? " = ?" : ""), f2 = hf + "₂", xt = gx ? "x = " + m(v.x) : "x = ?";
    if (k === 1) { // kamyon: ön aks solda
      const s = f.svg(340, 236), zy = 116, X1 = 106, sc = 172 / v.L, X2 = X1 + 172, xm = X1 + (gx ? v.x : 0.7 * v.L) * sc, xc = X1 + v.c * sc;
      s.add(f.zemin("plain", 14, 330, zy), f.poly([[70, 98], [70, 70], [84, 46], [132, 46], [132, 98]], "obj"), f.poly([[82, 68], [92, 52], [116, 52], [116, 68]], "ghost"), f.rect(70, 92, 252, 8, "obj"),
        f.circle(X1, 102, 14, "obj"), f.dot(X1, 102, 2.5), f.circle(X2, 102, 14, "obj"), f.dot(X2, 102, 2.5), f.rect(xm - 20, 62, 40, 30, "obj"), kutleM(f, xm, 77), H(f, xm, 48, kg("m", v.m)), kutleM(f, xc, 96),
        f.arrow(X1, zy + 40, X1, zy + 12, "acc", 8), f.arrow(X2, zy + 40, X2, zy + 12, "acc", 8), H(f, X1 - 8, zy + 34, f1, { cls: "b", a: "end" }), H(f, X2 + 8, zy + 34, f2, { cls: "b", a: "start" }),
        f.dimH(X1, X2, zy + 26, "L = " + m(v.L), true), f.dimH(X1, xc, zy + 62, m(v.c), true), f.dimH(X1, xm, zy + 94, xt, true), H(f, xc + 12, zy + 66, kg("M", v.M), { a: "start", cls: "mut" }));
      return s;
    }
    if (k === 2) { // duvar rafı
      const s = f.svg(340, 210), x0 = 44, W = 252, sc = W / v.L, yb = 88, X1 = x0 + v.p1 * sc, X2 = x0 + W - v.p1 * sc, xm = x0 + (gx ? v.x : 0.62 * v.L) * sc, solda = xm < x0 + W / 2;
      s.add(f.rect(x0, yb, W, 8, "obj"), ...[X1, X2].map((X) => f.rect(X - 4, yb + 8, 8, 24, "obj")), f.vessel(xm - 25, yb - 34, 50, 34, 24), H(f, xm, yb - 64, kg("m", v.m)),
        f.arrow(X1, yb, X1, yb - 30, "acc", 8), f.arrow(X2, yb, X2, yb - 30, "acc", 8), H(f, X1 - (o.mod === "bil" ? 30 : 0), yb - 42, f1, { cls: "b" }), H(f, X2, yb - 42, f2, { cls: "b" }),
        H(f, x0 + W / 2, yb + 22, kg("M", v.M), { cls: "mut" }), f.dimH(x0, X1, yb + 46, m(v.p1), true), f.dimH(X2, x0 + W, yb + 46, m(v.p1), true), f.dimH(x0, xm, yb + 74, xt, true), f.dimH(x0, x0 + W, yb + 104, "L = " + m(v.L), true));
      return s;
    }
    if (k === 3) { // köprü vinç
      const s = f.svg(340, 226), x0 = 62, W = 222, sc = W / v.L, yb = 110, xm = x0 + (gx ? v.x : 0.62 * v.L) * sc, solda = xm < x0 + W / 2;
      s.add(f.dimH(x0, x0 + W, 22, "L = " + m(v.L)), f.dimH(x0, xm, 50, xt), f.rect(x0 - 6, yb, W + 12, 12, "obj"), ...[x0, x0 + W].map((X) => f.rect(X - 5, yb + 12, 10, 8, "obj") + f.rect(X - 12, yb + 20, 24, 76, "obj")),
        f.arrow(x0, yb, x0, yb - 32, "acc", 8), f.arrow(x0 + W, yb, x0 + W, yb - 32, "acc", 8), H(f, x0 + (o.mod === "bil" ? -52 : -10), yb - 20 - (o.mod === "bil" ? 24 : 0), f1, { cls: "b", a: o.mod === "bil" ? "start" : "end" }), H(f, x0 + W + 8, yb - 20, f2, { cls: "b", a: "start" }),
        f.rect(xm - 14, yb + 12, 28, 9, "obj"), f.line(xm, yb + 21, xm, yb + 48), f.nesne("weight", xm - 19, yb + 48, 38, 30, ""), H(f, solda ? xm + 26 : xm - 26, yb + 64, kg("m", v.m), { a: solda ? "start" : "end" }),
        H(f, solda ? x0 + 0.76 * W : x0 + 0.24 * W, yb - 14, kg("M", v.M), { cls: "mut" }), f.ground(14, 326, yb + 96));
      return s;
    }
    if (k === 4) { // sedye
      const s = f.svg(350, 232), x0 = 62, W = 222, sc = W / v.L, zy = 156, yb = zy - 0.68 * 96, xm = x0 + (gx ? v.x : 0.56 * v.L) * sc;
      s.add(f.ground(8, 340, zy), f.kisi(x0 - 0.35 * 96, zy, 96, 1), f.kisi(x0 + W + 0.35 * 96, zy, 96, -1), f.rect(x0, yb, W, 6, "obj"), yatan(f, x0 + 18, x0 + W - 18, yb), kutleM(f, xm, yb - 6),
        f.line(xm, yb + 8, xm, zy + 16, "ghost"), f.arrow(x0, yb, x0, yb - 34, "acc", 8), f.arrow(x0 + W, yb, x0 + W, yb - 34, "acc", 8), H(f, x0 + (o.mod === "bil" ? -20 : 0), yb - 46, f1, { cls: "b", a: o.mod === "bil" ? "start" : "middle" }), H(f, x0 + W, yb - 46, f2, { cls: "b" }),
        H(f, xm, yb - 24, KMad(f), { cls: "mut" }), H(f, 175, yb - 62 + 8, kg("m", v.m)), H(f, xm > x0 + W / 2 ? x0 + 52 : x0 + W - 52, yb + 26, kg("M", v.M), { cls: "mut" }), f.dimH(x0, xm, zy + 22, xt, true), f.dimH(x0, x0 + W, zy + 52, "L = " + m(v.L), true));
      return s;
    }
    const s = f.svg(340, 206), x0 = 52, W = 236, sc = W / v.L, zy = 132, yb = 104, xm = x0 + (gx ? v.x : 0.54 * v.L) * sc; // iki terazi
    s.add(f.ground(10, 330, zy), ...[x0, x0 + W].map((X) => f.rect(X - 22, zy - 15, 44, 15, "obj", 3) + f.poly([[X - 7, zy - 15], [X + 7, zy - 15], [X, yb + 6]], "obj")), f.rect(x0 - 8, yb, W + 16, 6, "obj"), yatan(f, x0 + 20, x0 + W - 14, yb), kutleM(f, xm, yb - 6),
      f.line(xm, yb + 8, xm, zy + 16, "ghost"), f.arrow(x0, yb, x0, yb - 34, "acc", 8), f.arrow(x0 + W, yb, x0 + W, yb - 34, "acc", 8), H(f, x0 + (o.mod === "bil" ? -40 : 0), yb - 46, f1, { cls: "b", a: o.mod === "bil" ? "start" : "middle" }), H(f, x0 + W, yb - 46, f2, { cls: "b" }),
      H(f, xm, yb - 24, KMad(f), { cls: "mut" }), H(f, 170, yb - 54, kg("m", v.m)), H(f, xm > x0 + W / 2 ? x0 + 62 : x0 + W - 62, zy - 11, kg("M", v.M), { cls: "mut" }), f.dimH(x0, xm, zy + 22, xt, true), f.dimH(x0, x0 + W, zy + 52, "L = " + m(v.L), true));
    return s;
  };
  // p1, p2: desteklerin, c: cismin kendi kütle merkezinin sol uca (kamyonda ön aksa) uzaklığı. sag/sol: tork ekseni, y1: sol kuvvetin adı, ks: konum sorusu, or: kuvvet oranı cümlesi (ters: N₂ = n·N₁)
  const DM = {
    1: { v: { L: { values: [4, 5] }, c: { values: [1, 1.5, 2] }, M: { values: [4000, 5000, 6000] }, m: { values: [1000, 1500, 2000, 2500, 3000, 4000] }, x: { values: [2, 2.5, 3, 3.5, 4] } }, p1: "0", p2: "L", c: "c", ters: true, h: "N",
      g: ["Boş kütlesi M = {M} kg olan bir kamyonun ön ve arka aksları arasındaki uzaklık L = {L} m'dir; boş kamyonun kütle merkezi ön aksın {c} m gerisindedir.", "A truck of empty mass M = {M} kg has a distance L = {L} m between its front and rear axles; the centre of mass of the empty truck is {c} m behind the front axle.", "Ein Lkw der Leermasse M = {M} kg hat zwischen Vorder- und Hinterachse den Abstand L = {L} m; der Schwerpunkt des leeren Lkw liegt {c} m hinter der Vorderachse."],
      x: [" Kasasına, kütle merkezi ön aksın x = {x} m gerisinde kalacak biçimde m = {m} kg kütleli bir makine yükleniyor.", " A machine of mass m = {m} kg is loaded so that its centre of mass is x = {x} m behind the front axle.", " Eine Maschine der Masse m = {m} kg wird so geladen, dass ihr Schwerpunkt x = {x} m hinter der Vorderachse liegt."],
      b: [" Kasasına m = {m} kg kütleli bir makine yükleniyor.", " A machine of mass m = {m} kg is loaded onto it.", " Eine Maschine der Masse m = {m} kg wird aufgeladen."],
      y1: ["yolun ön tekerleklere uyguladığı toplam kuvvet N₁", "the total force N₁ of the road on the front wheels", "die Gesamtkraft N₁ der Straße auf die Vorderräder"], y2: ["yolun arka tekerleklere uyguladığı toplam kuvvet N₂", "the total force N₂ of the road on the rear wheels", "die Gesamtkraft N₂ der Straße auf die Hinterräder"],
      ks: ["makinenin kütle merkezi ön aksın kaç m gerisindedir", "how far behind the front axle, in m, is the centre of mass of the machine", "wie viele m hinter der Vorderachse liegt der Schwerpunkt der Maschine"],
      sag: ["arka aksa göre", "about the rear axle", "um die Hinterachse"], sol: ["ön aksa göre", "about the front axle", "um die Vorderachse"],
      son: ["Arka tekerleklere etki eden toplam kuvvet en çok {Tm} N olabilir. Makinenin kütle merkezi ön aksın en çok kaç m gerisine getirilebilir?", "The total force on the rear wheels may be at most {Tm} N. At most how far behind the front axle, in m, may the centre of mass of the machine be placed?", "Die Gesamtkraft auf die Hinterräder darf höchstens {Tm} N betragen. Höchstens wie viele m hinter der Vorderachse darf der Schwerpunkt der Maschine liegen?"] },
    2: { v: { L: { values: [1.2, 1.5, 1.6, 2] }, p1: { values: [0.2, 0.25, 0.3] }, M: { values: [4, 5, 6, 8] }, m: { values: [15, 20, 25, 30, 40] }, x: { values: [0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.8, 0.9, 1] } }, p1: "p1", p2: "(L - p1)", c: "(L / 2)", lim: ["x >= p1 + 0.15", "x <= L - p1 - 0.15", "abs(x - L / 2) > 0.04"], h: "N",
      g: ["Uzunluğu L = {L} m, kütlesi M = {M} kg olan homojen bir duvar rafı, uçlarından {p1} m içerideki iki konsolun üzerinde yatay duruyor.", "A uniform wall shelf of length L = {L} m and mass M = {M} kg rests horizontally on two brackets, each {p1} m in from an end.", "Ein homogenes Wandregal der Länge L = {L} m und der Masse M = {M} kg liegt waagerecht auf zwei Konsolen, die jeweils {p1} m vom Ende entfernt sind."],
      x: [" Rafın üstünde, merkezi sol uçtan x = {x} m uzakta olan m = {m} kg kütleli bir akvaryum vardır.", " On it stands an aquarium of mass m = {m} kg whose centre is x = {x} m from the left end.", " Darauf steht ein Aquarium der Masse m = {m} kg, dessen Mitte x = {x} m vom linken Ende entfernt ist."],
      b: [" Rafın üstünde m = {m} kg kütleli bir akvaryum vardır.", " On it stands an aquarium of mass m = {m} kg.", " Darauf steht ein Aquarium der Masse m = {m} kg."],
      y1: ["sol konsolun rafa uyguladığı kuvvet N₁", "the force N₁ of the left bracket on the shelf", "die Kraft N₁ der linken Konsole auf das Regal"], y2: ["sağ konsolun rafa uyguladığı kuvvet N₂", "the force N₂ of the right bracket on the shelf", "die Kraft N₂ der rechten Konsole auf das Regal"],
      ks: ["akvaryumun merkezi sol uçtan kaç m uzaktadır", "how far from the left end, in m, is the centre of the aquarium", "wie viele m ist die Mitte des Aquariums vom linken Ende entfernt"],
      sag: ["sağ konsola göre", "about the right bracket", "um die rechte Konsole"], sol: ["sol konsola göre", "about the left bracket", "um die linke Konsole"],
      son: ["Bir konsol en çok {Tm} N kuvvete dayanıyor. Akvaryum sağa kaydırılırsa merkezi sol uçtan en çok kaç m uzağa getirilebilir?", "Each bracket can withstand at most {Tm} N. If the aquarium is moved to the right, how far from the left end, in m, may its centre be at most?", "Jede Konsole hält höchstens {Tm} N aus. Das Aquarium wird nach rechts verschoben. Wie viele m darf seine Mitte höchstens vom linken Ende entfernt sein?"] },
    3: { v: { L: { values: [8, 10, 12] }, M: { values: [600, 800, 1000] }, m: { values: [1000, 1500, 2000, 3000] }, x: { values: [1.5, 2, 2.5, 3, 4, 5, 6, 7, 7.5, 8, 9] } }, p1: "0", p2: "L", c: "(L / 2)", lim: ["x <= L - 1.5", "x != L / 2"], h: "N",
      g: ["Bir atölyedeki köprü vincin L = {L} m uzunluğundaki homojen kirişinin kütlesi M = {M} kg'dır; kiriş iki ucundan raylara oturuyor.", "The uniform beam of an overhead crane in a workshop is L = {L} m long, has a mass of M = {M} kg and rests on rails at its two ends.", "Der homogene Träger eines Brückenkrans in einer Werkstatt ist L = {L} m lang, hat die Masse M = {M} kg und liegt an beiden Enden auf Schienen."],
      x: [" Kirişteki hafif arabaya asılı m = {m} kg kütleli yük sol raydan x = {x} m uzakta duruyor.", " A load of mass m = {m} kg hangs at rest from the light trolley, x = {x} m from the left rail.", " An der leichten Laufkatze hängt ruhend eine Last der Masse m = {m} kg im Abstand x = {x} m von der linken Schiene."],
      b: [" Kirişteki hafif arabada m = {m} kg kütleli bir yük asılı duruyor.", " A load of mass m = {m} kg hangs at rest from the light trolley on the beam.", " An der leichten Laufkatze hängt ruhend eine Last der Masse m = {m} kg."],
      y1: ["sol rayın kirişe uyguladığı kuvvet N₁", "the force N₁ of the left rail on the beam", "die Kraft N₁ der linken Schiene auf den Träger"], y2: ["sağ rayın kirişe uyguladığı kuvvet N₂", "the force N₂ of the right rail on the beam", "die Kraft N₂ der rechten Schiene auf den Träger"],
      ks: ["yük sol raydan kaç m uzaktadır", "how far from the left rail, in m, is the load", "wie viele m ist die Last von der linken Schiene entfernt"],
      sag: ["sağ raya göre", "about the right rail", "um die rechte Schiene"], sol: ["sol raya göre", "about the left rail", "um die linke Schiene"],
      son: ["Sağ rayın taşıyabileceği en büyük kuvvet {Tm} N'dur. Yük sol raydan en çok kaç m uzağa götürülebilir?", "The right rail can carry at most {Tm} N. How far from the left rail, in m, may the load be taken at most?", "Die rechte Schiene trägt höchstens {Tm} N. Wie viele m darf die Last höchstens von der linken Schiene entfernt sein?"] },
    4: { v: { L: { values: [2, 2.2, 2.4, 2.5] }, M: { values: [8, 10, 12] }, m: { values: [50, 60, 70, 75, 80, 90] }, x: { values: [0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5] } }, p1: "0", p2: "L", c: "(L / 2)", lim: ["abs(x - L / 2) >= 0.05", "abs(x - L / 2) <= 0.32"], h: "F", ters: true,
      g: ["İki görevli, kütlesi M = {M} kg olan homojen bir sedyeyi iki ucundan tutup yatay ve hareketsiz tutuyor; elleri arasındaki uzaklık L = {L} m'dir.", "Two rescuers hold a uniform stretcher of mass M = {M} kg level and at rest by its two ends; their hands are L = {L} m apart.", "Zwei Rettungskräfte halten eine homogene Trage der Masse M = {M} kg an beiden Enden waagerecht und in Ruhe; ihre Hände sind L = {L} m voneinander entfernt."],
      x: [" Sedyedeki m = {m} kg kütleli hastanın kütle merkezi (KM) sol uçtan x = {x} m uzaktadır.", " The centre of mass (CM) of the patient of mass m = {m} kg is x = {x} m from the left end.", " Der Schwerpunkt (SP) der Person der Masse m = {m} kg auf der Trage ist x = {x} m vom linken Ende entfernt."],
      b: [" Sedyede m = {m} kg kütleli bir hasta yatıyor; şekilde KM, hastanın kütle merkezidir.", " A patient of mass m = {m} kg lies on it; CM marks the patient's centre of mass.", " Darauf liegt eine Person der Masse m = {m} kg; SP ist ihr Schwerpunkt."],
      y1: ["soldaki görevlinin sedyeye uyguladığı kuvvet F₁", "the force F₁ of the left rescuer on the stretcher", "die Kraft F₁ der linken Rettungskraft auf die Trage"], y2: ["sağdaki görevlinin sedyeye uyguladığı kuvvet F₂", "the force F₂ of the right rescuer on the stretcher", "die Kraft F₂ der rechten Rettungskraft auf die Trage"],
      ks: ["hastanın kütle merkezi sol uçtan kaç m uzaktadır", "how far from the left end, in m, is the patient's centre of mass", "wie viele m ist der Schwerpunkt der Person vom linken Ende entfernt"],
      sag: ["sağ uca göre", "about the right end", "um das rechte Ende"], sol: ["sol uca göre", "about the left end", "um das linke Ende"],
      son: ["Sağdaki görevli en çok {Tm} N kuvvet uygulayabiliyor. Hastanın kütle merkezi sol uçtan en çok kaç m uzakta olabilir?", "The right rescuer can exert at most {Tm} N. How far from the left end, in m, may the patient's centre of mass be at most?", "Die rechte Rettungskraft kann höchstens {Tm} N aufbringen. Wie viele m darf der Schwerpunkt der Person höchstens vom linken Ende entfernt sein?"] },
    5: { v: { L: { values: [2, 2.2, 2.4, 2.5] }, M: { values: [5, 6, 8, 10] }, m: { values: [45, 50, 55, 60, 65, 70] }, x: { values: [0.9, 1, 1.05, 1.1, 1.15, 1.2, 1.3, 1.35, 1.4] } }, p1: "0", p2: "L", c: "(L / 2)", lim: ["x > L / 2 + 0.03", "x <= L / 2 + 0.25"], h: "N", ters: true,
      g: ["Bir öğrencinin kütle merkezini bulmak için L = {L} m uzunluğunda ve M = {M} kg kütleli homojen bir tahta, iki ucundan birer terazinin üzerine yatay konuyor.", "To find a student's centre of mass, a uniform board of length L = {L} m and mass M = {M} kg is laid horizontally with each end on a scale.", "Um den Schwerpunkt einer Schülerin oder eines Schülers zu finden, wird ein homogenes Brett der Länge L = {L} m und der Masse M = {M} kg waagerecht mit beiden Enden auf je eine Waage gelegt."],
      x: [" Kütlesi m = {m} kg olan öğrenci, ayakları solda olacak biçimde tahtaya sırtüstü uzanıyor; kütle merkezi (KM) sol uçtan x = {x} m uzaktadır.", " The student of mass m = {m} kg lies on the board with the feet on the left; the centre of mass (CM) is x = {x} m from the left end.", " Die Versuchsperson der Masse m = {m} kg legt sich mit den Füßen nach links auf das Brett; ihr Schwerpunkt (SP) ist x = {x} m vom linken Ende entfernt."],
      b: [" Kütlesi m = {m} kg olan öğrenci, ayakları solda olacak biçimde tahtaya sırtüstü uzanıyor; şekilde KM, öğrencinin kütle merkezidir.", " The student of mass m = {m} kg lies on the board with the feet on the left; CM marks the student's centre of mass.", " Die Versuchsperson der Masse m = {m} kg legt sich mit den Füßen nach links auf das Brett; SP ist ihr Schwerpunkt."],
      y1: ["sol terazinin tahtaya uyguladığı kuvvet N₁", "the force N₁ of the left scale on the board", "die Kraft N₁ der linken Waage auf das Brett"], y2: ["sağ terazinin tahtaya uyguladığı kuvvet N₂", "the force N₂ of the right scale on the board", "die Kraft N₂ der rechten Waage auf das Brett"],
      ks: ["öğrencinin kütle merkezi sol uçtan kaç m uzaktadır", "how far from the left end, in m, is the student's centre of mass", "wie viele m ist der Schwerpunkt der Versuchsperson vom linken Ende entfernt"],
      sag: ["sağ teraziye göre", "about the right scale", "um die rechte Waage"], sol: ["sol teraziye göre", "about the left scale", "um die linke Waage"] },
  };
  const F2e = (d, x = "x") => `(M * 10 * (${d.c} - ${d.p1}) + m * 10 * (${x} - ${d.p1})) / (${d.p2} - ${d.p1})`;
  const mesV = (d) => Object.assign({}, d.v, { W: "(M + m) * 10", F2: F2e(d), F1: "W - F2" });
  const bas = (t) => t.charAt(0).toLocaleUpperCase("tr") + t.slice(1), basE = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const gNot = [" (g = 10 m/s²)", " (g = 10 m/s²)", " (g = 10 m/s²)"];
  // tork dengesi satırı (sol desteğe göre): N₂·d = M·g·… + m·g·…; son: x bulunur
  const solTork = (d) => (d.p1 === "0" ? "{F2}·{L} = {M}·10·{=" + d.c + "} + {m}·10·x ⇒ x = {y} m" : "{F2}·{=" + d.p2 + "-p1} = {M}·10·{=" + d.c + "-p1} + {m}·10·(x − {p1}) ⇒ x − {p1} = {=y-p1}, x = {y} m");

  // --- kolay: sol destek kuvveti
  const mDK = (d) => ["W / 2", "F2", `m * 10 * (${d.p2} - x) / (${d.p2} - ${d.p1})`, `M * 10 + m * 10 * (${d.p2} - x) / (${d.p2} - ${d.p1})`];
  QB.add({
    id: "fiz12-tork-iki-mesnet-kuvvet-kolay", subject: "fizik", topic: "tork", grade: 12, level: 1, aile: "t12b-iki-mesnet", outcome: "FİZ.12.1.2",
    unit: "N", decimals: 0,
    scenarios: [1, 2, 3, 4, 5].map((k) => { const d = DM[k]; return {
      vars: Object.assign(mesV(d), { y: "F1" }), where: [...(d.lim || []), "F1 >= 20", isInt("F1"), ...dist(["y", ...mDK(d)])], answer: "y", distractors: mDK(d),
      figure: (v, f) => mesFig(v, f, { k, mod: "tek", sor: true }),
      text: X((w) => w(d.g[0] + d.x[0] + " Buna göre " + d.y1[0] + " kaç N'dur?" + gNot[0], d.g[1] + d.x[1] + " What is " + d.y1[1] + ", in N?" + gNot[1], d.g[2] + d.x[2] + " Wie groß ist " + d.y1[2] + " in N?" + gNot[2])),
      steps: X((w) => [w("Torklar " + d.sag[0] + " yazılırsa " + d.h + "₂ kuvvetinin torku sıfır olur.", "Taking torques " + d.sag[1] + ", the torque of " + d.h + "₂ is zero.", "Drehmomente " + d.sag[2] + ": Das Drehmoment von " + d.h + "₂ ist null."),
        d.h + "₁·{=" + d.p2 + "-" + d.p1 + "} = {M}·10·{=" + d.p2 + "-" + d.c + "} + {m}·10·{=" + d.p2 + "-x}", d.h + "₁ = {y} N"]),
    }; }),
  });

  // --- orta (ters soru): sol destek kuvveti verilir, yükün yeri istenir
  const mDO = (d, k) => (k >= 4 ? ["L - x", "(F2 * L - M * 10 * L) / (m * 10)", "F2 * L / (m * 10)", "(F2 * L + M * 5 * L) / (m * 10)"] : d.p1 === "0" ? ["L - x", "F2 * L / W", "F2 * L / (m * 10)", "F1 * L / W"] : ["L - x", "x - p1", `p1 + F2 * (${d.p2} - p1) / W`, `p1 + F2 * (${d.p2} - p1) / (m * 10)`]);
  QB.add({
    id: "fiz12-tork-iki-mesnet-ters-orta", subject: "fizik", topic: "tork", grade: 12, level: 2, aile: "t12b-iki-mesnet", outcome: "FİZ.12.1.2",
    unit: "m", decimals: 2,
    scenarios: [1, 2, 3, 4, 5].map((k) => { const d = DM[k], D = mDO(d, k); return {
      vars: Object.assign(mesV(d), { y: "x" }), where: [...(d.lim || []), "F1 >= 20", isInt("F1"), "(" + D[2] + ") <= 1.3 * L", "(" + D[3] + ") <= 1.3 * L", ...D.map((e) => "abs((" + e + ") - x) >= 0.04 * x"), ...dist(["y", ...D], 2)], answer: "y", distractors: D,
      figure: (v, f) => mesFig(v, f, { k, mod: "bil" }),
      text: X((w) => w(d.g[0] + d.b[0] + " " + bas(d.y1[0]) + " {F1} N olarak ölçülüyor. Buna göre " + d.ks[0] + "?" + gNot[0], d.g[1] + d.b[1] + " " + basE(d.y1[1]) + " is measured to be {F1} N. " + basE(d.ks[1]) + "?" + gNot[1], d.g[2] + d.b[2] + " " + basE(d.y1[2]) + " wird zu {F1} N gemessen. " + basE(d.ks[2]) + "?" + gNot[2])),
      steps: X((w) => [w("Düşeyde denge: " + d.h + "₂ = (M + m)·g − " + d.h + "₁ = {W} − {F1} = {F2} N.", "Vertical balance: " + d.h + "₂ = (M + m)·g − " + d.h + "₁ = {W} − {F1} = {F2} N.", "Kräftegleichgewicht: " + d.h + "₂ = (M + m)·g − " + d.h + "₁ = {W} − {F1} = {F2} N."),
        w("Torklar " + d.sol[0] + " yazılır: " + solTork(d) + ".", "Torques " + d.sol[1] + ": " + solTork(d) + ".", "Drehmomente " + d.sol[2] + ": " + solTork(d) + ".")]),
    }; }),
  });

  // --- zor: kuvvetlerin oranı verilir, yükün yeri istenir (kuvvet dengesi + tork dengesi)
  const mP = (d) => (d.ters ? "n / (n + 1)" : "1 / (n + 1)"); // sağ kuvvetin toplamdaki payı
  const mX = (d, pay, is = "-") => `${d.p1} + (W * ${pay} * (${d.p2} - ${d.p1}) ${is} M * 10 * (${d.c} - ${d.p1})) / (m * 10)`;
  const mDZ = (d, k) => [k >= 4 ? "(F2 * L - M * 10 * L) / (m * 10)" : `${d.p1} + ${mP(d)} * (${d.p2} - ${d.p1})`, "L - x", k === 1 ? mX(d, "1 / (n + 1)") : mX(d, mP(d), "+"), mX(d, "1 / n")];
  const mN = { 1: [0.6, 0.75, 0.8, 0.9, 1.1, 1.2, 1.25, 1.4, 1.5], 2: [1.4, 1.5, 2, 2.5, 3, 4], 3: [1.5, 2, 2.5, 3, 4], 4: [1.1, 1.2, 1.25, 1.3, 1.4, 1.5], 5: [1.1, 1.2, 1.25, 1.3, 1.4, 1.5] };
  const mesZ = (d, k) => { const v = Object.assign({}, d.v, { n: { values: mN[k] }, W: "(M + m) * 10", F2: "W * " + mP(d), F1: "W - F2" }); delete v.x; return Object.assign(v, { x: mX(d, mP(d)) }); };
  QB.add({
    id: "fiz12-tork-iki-mesnet-oran-zor", subject: "fizik", topic: "tork", grade: 12, level: 3, aile: "t12b-iki-mesnet", outcome: "FİZ.12.1.2",
    unit: "m", decimals: 2,
    scenarios: [1, 2, 3, 4, 5].map((k) => { const d = DM[k], D = mDZ(d, k), a = d.ters ? [d.y2, d.y1] : [d.y1, d.y2]; return {
      vars: Object.assign(mesZ(d, k), { y: "x" }), where: [...(d.lim || []), "x >= " + (k === 1 ? "2" : "0.3"), "x <= " + d.p2, isInt("x", 2), isInt("F2"), ...D.map((e) => "(" + e + ") > 0.05"), ...D.map((e) => "(" + e + ") <= 1.5 * L"), ...D.map((e) => "abs((" + e + ") - x) >= 0.04 * x"), ...dist(["y", ...D], 2)], answer: "y", distractors: D,
      figure: (v, f) => mesFig(v, f, { k, mod: "oran" }),
      text: X((w) => w(d.g[0] + d.b[0] + " " + bas(a[0][0]) + ", " + a[1][0].replace(/ kuvvet (\S+)$/, " $1 kuvvetinin") + " {n} katıdır. Buna göre " + d.ks[0] + "?" + gNot[0], d.g[1] + d.b[1] + " " + basE(a[0][1]) + " is {n} times " + a[1][1] + ". " + basE(d.ks[1]) + "?" + gNot[1], d.g[2] + d.b[2] + " " + basE(a[0][2]) + " ist {n}-mal so groß wie " + a[1][2] + ". " + basE(d.ks[2]) + "?" + gNot[2])),
      steps: X((w) => [d.ters ? d.h + "₂ = {n}·" + d.h + "₁, " + d.h + "₁ + " + d.h + "₂ = (M + m)·g ⇒ " + d.h + "₁ = {W}/{=n+1} = {F1} N, " + d.h + "₂ = {F2} N" : d.h + "₁ = {n}·" + d.h + "₂, " + d.h + "₁ + " + d.h + "₂ = (M + m)·g ⇒ " + d.h + "₂ = {W}/{=n+1} = {F2} N",
        w("Torklar " + d.sol[0] + " yazılır: " + solTork(d) + ".", "Torques " + d.sol[1] + ": " + solTork(d) + ".", "Drehmomente " + d.sol[2] + ": " + solTork(d) + ".")]),
    }; }),
  });

  // --- açık uçlu: iki destek kuvveti ve sınır konumu (5. kurguda kütle merkezinin kayması)
  const mAcik = (k) => { const d = DM[k], xk = d.p1 === "0" ? "{Tm}·{L} = {M}·10·{=" + d.c + "} + {m}·10·x ⇒ x = {xk} m" : "{Tm}·{=" + d.p2 + "-p1} = {M}·10·{=" + d.c + "-p1} + {m}·10·(x − {p1}) ⇒ x − {p1} = {=xk-p1}, x = {xk} m"; return [
    P("N", "F1", 0, [bas(d.y1[0]) + " kaç N'dur?", "What is " + d.y1[1] + ", in N?", "Wie groß ist " + d.y1[2] + " in N?"],
      [0, 1, 2].map((i) => ["Torklar ", "Torques ", "Drehmomente "][i] + d.sag[i] + [" yazılır: ", ": ", ": "][i] + d.h + "₁·{=" + d.p2 + "-" + d.p1 + "} = {M}·10·{=" + d.p2 + "-" + d.c + "} + {m}·10·{=" + d.p2 + "-x} ⇒ " + d.h + "₁ = {F1} N.")),
    P("N", "F2", 0, [bas(d.y2[0]) + " kaç N'dur?", "What is " + d.y2[1] + ", in N?", "Wie groß ist " + d.y2[2] + " in N?"],
      [0, 1, 2].map((i) => ["Düşeyde denge: ", "Vertical balance: ", "Kräftegleichgewicht: "][i] + d.h + "₂ = (M + m)·g − " + d.h + "₁ = {W} − {F1} = {F2} N.")),
    k === 5 ? P("cm", "dx", 1, ["Öğrenci kollarını başının üstüne uzatınca sağ terazinin tahtaya uyguladığı kuvvet {dN} N artıyor. Öğrencinin kütle merkezi kaç cm kaymıştır?", "When the student stretches both arms above the head, the force of the right scale on the board increases by {dN} N. By how many cm has the student's centre of mass moved?", "Streckt die Versuchsperson beide Arme über den Kopf, nimmt die Kraft der rechten Waage auf das Brett um {dN} N zu. Um wie viele cm hat sich ihr Schwerpunkt verschoben?"],
      ["Sol teraziye göre yalnız öğrencinin ağırlığının torku değişir: ΔN₂·L = m·g·Δx ⇒ Δx = {dN}·{L}/({m}·10) = {=dx/100} m = {dx} cm.", "About the left scale only the torque of the student's weight changes: ΔN₂·L = m·g·Δx ⇒ Δx = {dN}·{L}/({m}·10) = {=dx/100} m = {dx} cm.", "Um die linke Waage ändert sich nur das Drehmoment der Gewichtskraft der Person: ΔN₂·L = m·g·Δx ⇒ Δx = {dN}·{L}/({m}·10) = {=dx/100} m = {dx} cm."])
      : P("m", "xk", 2, d.son, [0, 1, 2].map((i) => ["Sınırda ", "At the limit ", "An der Grenze gilt "][i] + d.h + "₂ = {Tm} N. " + ["Torklar ", "Torques ", "Drehmomente "][i] + d.sol[i] + [" yazılır: ", ": ", ": "][i] + xk + ".")),
  ]; };
  QB.add({
    id: "fiz12-tork-iki-mesnet-acik", subject: "fizik", topic: "tork", grade: 12, level: 2, aile: "t12b-iki-mesnet", outcome: "FİZ.12.1.2", type: "yazili",
    parts: mAcik(1),
    scenarios: [1, 2, 3, 4, 5].map((k) => { const d = DM[k]; return {
      vars: Object.assign(mesV(d), k === 5 ? { dN: { values: [5, 8, 10, 12, 15, 20] }, dx: "dN * L * 100 / (m * 10)" } : { xk: { values: d.v.x.values.concat(k === 1 ? [4.5] : k === 2 ? [1.1, 1.2, 1.3, 1.4] : []) }, Tm: F2e(d, "xk") }),
      where: [...(d.lim || []), "F1 >= 20", isInt("F2"), ...(k === 5 ? [isInt("dx", 1), "dx >= 2", "dx <= 6"] : ["xk > x + 0.04", "xk <= " + d.p2 + (k === 1 ? "" : k === 2 ? "" : k === 4 ? " / 2 + 0.4" : " - 0.5"), isInt("Tm", 0)])],
      figure: (v, f) => mesFig(v, f, { k, mod: "tek" }), parts: mAcik(k),
      text: X((w) => w(d.g[0] + d.x[0] + SORULAR[0] + gNot[0], d.g[1] + d.x[1] + SORULAR[1] + gNot[1], d.g[2] + d.x[2] + SORULAR[2] + gNot[2])),
    }; }),
  });
})();
