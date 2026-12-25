// FİZİK · 12. sınıf enerji — yeni kalıplar (#225, dal gelistirme/225-12-fizik-2).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. g = 10 m/s² alınır.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-fizik-12-enerji.js) yeniden hesaplar.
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
  // Aile "e12b-cukur" (12 | enerji | kolay, orta, zor, açık): sürtünmesiz eğri yamaçlar arasında pürüzlü taban —
  // her geçişte mekanik enerjiden sürtünmenin işi kadar ısıya dönüşür (FİZ.12.2.4, FİZ.12.2.5)
  // =====================================================================================
  // Çukur yol şekli (ölçekli: yükseklikler ile pürüzlü bölge aynı px/m). o: {h (m, başlangıç yüksekliği), d (m), Hm (m, yamaç yüksekliği; yoksa h·1,2),
  //   nes (simge adı), k (simge ölçeği), etH (sol yükseklik etiketi), etD (pürüzlü bölge ölçü etiketi), purEt (pürüz yazısı), v0 (başlangıç hız etiketi; ok aşağı-sağa),
  //   sag: {h (m), et} (sağ yamaçta kesikli seviye + ölçü), zem ("buz" | "kar" | yoksa düz), alt (alt yazı)}
  const cukur = (f, o) => {
    const S = f.svg(340, 244), yb = 150, Hm = Math.max(o.Hm || 0, o.h * 1.35, o.sag ? o.sag.h * 1.35 : 0);
    const s = Math.min(140 / o.d, 84 / Hm), bw = o.d * s, mg = Math.max(12, (150 - bw) / 2), xa = 170 - bw / 2 - mg, xb = 170 + bw / 2 + mg;
    const cw = Math.min(88, xa - 6), xL = xa - cw, xR = xb + cw, yT = yb - Hm * s;
    const qx = (t, x0, x2) => (1 - t) * (1 - t) * x0 + 2 * t * (1 - t) * (x0 + (x2 - x0) * 0.55) + t * t * x2;
    const qy = (t) => yb - (1 - t) * (1 - t) * (yb - yT);
    const pts = [];
    for (let i = 0; i <= 24; i++) pts.push([qx(i / 24, xL, xa), qy(i / 24)]);
    for (let i = 24; i >= 0; i--) pts.push([qx(i / 24, xR, xb), qy(i / 24)]);
    const fillCls = o.zem === "buz" || o.zem === "kar" ? "liq" : "thead";
    S.add(f.poly([...pts, [xR, yb + 8], [xL, yb + 8]], fillCls), f.polyline(pts, "track"), f.ground(xL - 4, xR + 4, yb + 8));
    const xp1 = 170 - bw / 2, xp2 = 170 + bw / 2;
    let hat = "";
    for (let x = xp1 + 3; x < xp2; x += 6) hat += f.line(x, yb, x - 4, yb + 5, "ln");
    S.add(hat, f.line(xp1, yb + 1, xp2, yb + 1, "ln thick"), f.line(xp1, yb - 5, xp1, yb + 5, "thin"), f.line(xp2, yb - 5, xp2, yb + 5, "thin"));
    if (o.purEt) S.add(H(f, 170, yb + 22, o.purEt, { cls: "mut" }));
    S.add(f.line(xp1, yb + 32, xp1, yb + 46, "dash"), f.line(xp2, yb + 32, xp2, yb + 46, "dash"), f.dimH(xp1, xp2, yb + 42, o.etD, true, true));
    // cisim: sol yamaçta h yüksekliğinde (yamaca dik doğrultuda yüzeye oturur)
    const t = 1 - Math.sqrt(o.h / Hm), px = qx(t, xL, xa), py = qy(t);
    const dx = qx(t + 0.01, xL, xa) - px, dy = qy(t + 0.01) - py, a = Math.atan2(dy, dx), k = o.k || 1;
    const nx = Math.sin(a), ny = -Math.cos(a), cx = px + nx * 12 * k, cy = py + ny * 12 * k;
    S.add(f.simgeBuyuk(o.nes, cx, cy, k, (a * 180) / Math.PI));
    if (o.v0) { const ux = Math.cos(a), uy = Math.sin(a), bx = cx + nx * 20 * k, by = cy + ny * 20 * k; S.add(f.arrow(bx, by, bx + ux * 30, by + uy * 30, "ln", 7), H(f, bx + ux * 30 + 8, by + uy * 30 - 24, o.v0, { cls: "b", a: "start" })); }
    S.add(f.line(px + 6, py, xa - 2, py, "dash"), f.dimV(xa - 4, py, yb, o.etH, false, true));
    if (o.sag) { const yy = yb - o.sag.h * s; S.add(f.line(xb + 2, yy, qx(1 - Math.sqrt(o.sag.h / Hm), xR, xb) - 4, yy, "dash"), yb - yy > 30 ? f.dimV(xb + 4, yy, yb, o.sag.et, true, true) : f.dimV(xb + 4, yy, yb, "", true, true) + H(f, xb, yy - 12, o.sag.et, { a: "end" })); }
    if (o.alt) S.add(H(f, 170, 234, o.alt, { cls: "mut" }));
    return S;
  };
  const MU = (f, v) => "μ = " + f.n(v);
  const ETD = (f, v) => "d = " + f.n(v) + " m";
  const ETH = (f, v, ad) => (ad || "h") + " = " + f.n(v) + " m";

  QB.add({
    id: "fiz12-enerji-cukur-yukselme-kolay", subject: "fizik", topic: "enerji", grade: 12, level: 1,
    aile: "e12b-cukur", outcome: "FİZ.12.2.4",
    unit: "m", decimals: 1,
    scenarios: [
      { // k1 kaykaycı U-rampada; tabanda kum serpilmiş şerit (μ)
        vars: { h: { values: [2, 2.5, 3, 3.5] }, mu: { values: [0.1, 0.15, 0.2] }, d: { values: [2, 3, 4] }, y: "h - mu * d" },
        where: ["y >= 1", "h - 2 * mu * d > 0", isInt("y", 1), ...dist(["y", "h - 2 * mu * d", "h", "mu * d", "h - mu * d / 2"], 1)],
        answer: "y", distractors: ["h - 2 * mu * d", "h", "mu * d", "h - mu * d / 2"],
        figure: (v, f) => cukur(f, { h: v.h, d: v.d, nes: "skate", k: 1.1, etH: ETH(f, v.h), etD: ETD(f, v.d), purEt: MU(f, v.mu), sag: { h: 0.8 * v.h, et: "h' = ?" } }),
        text: X((w) => w("Bir kaykaycı, yamaçları sürtünmesiz kabul edilen bir U-rampada, düz tabandan {h} m yükseklikteki noktadan ilk hızsız harekete başlıyor. Rampanın düz tabanında {d} m uzunluğunda, kum serpilmiş bir şerit vardır; bu şerit ile kaykay arasındaki kinetik sürtünme katsayısı {mu}, tabanın geri kalanı sürtünmesizdir. Kaykaycı şeridi bir kez geçtikten sonra karşı yamaçta tabandan en çok kaç m yükseğe çıkar?",
          "A skateboarder starts from rest at a point {h} m above the flat bottom of a U-ramp whose curved sides are frictionless. On the flat bottom there is a sand-covered strip {d} m long; the coefficient of kinetic friction between the strip and the board is {mu}, and the rest of the bottom is frictionless. After crossing the strip once, to what maximum height, in m, above the bottom does the skateboarder rise on the opposite side?",
          "Eine Skaterin startet aus der Ruhe in einem Punkt {h} m über dem ebenen Boden einer U-Rampe, deren gekrümmte Seiten reibungsfrei sind. Auf dem ebenen Boden liegt ein {d} m langer, mit Sand bestreuter Streifen; die Gleitreibungszahl zwischen Streifen und Brett beträgt {mu}, der übrige Boden ist reibungsfrei. Bis zu welcher größten Höhe in m über dem Boden steigt sie auf der gegenüberliegenden Seite, nachdem sie den Streifen einmal überquert hat?")),
        steps: X((w) => [
          w("Şeritte sürtünmenin işi ısıya dönüşür: W_s = μ·m·g·d. Enerji: m·g·h − μ·m·g·d = m·g·h' (kütle sadeleşir).", "On the strip the work of friction becomes heat: W_f = μ·m·g·d. Energy: m·g·h − μ·m·g·d = m·g·h' (the mass cancels).", "Auf dem Streifen wird die Reibungsarbeit zu Wärme: W_R = μ·m·g·d. Energie: m·g·h − μ·m·g·d = m·g·h' (die Masse kürzt sich)."),
          w("h' = h − μ·d = {h} − {mu}·{d} = {y} m.", "h' = h − μ·d = {h} − {mu}·{d} = {y} m.", "h' = h − μ·d = {h} − {mu}·{d} = {y} m.")]),
      },
      { // k2 vitesi boşta otomobil çukur yolda; düz kısımda fren (sabit fren kuvveti f)
        vars: { m: { values: [1000, 1200, 1500] }, h: { values: [8, 10, 12, 15] }, fs: { values: [1500, 2000, 3000] }, d: { values: [10, 15, 20] }, y: "h - fs * d / (m * 10)" },
        where: ["y >= 2", "h - 2 * fs * d / (m * 10) > 0", isInt("y", 1), ...dist(["y", "h - 2 * fs * d / (m * 10)", "h", "fs * d / (m * 10)", "h + fs * d / (m * 10)"], 1)],
        answer: "y", distractors: ["h - 2 * fs * d / (m * 10)", "h", "fs * d / (m * 10)", "h + fs * d / (m * 10)"],
        figure: (v, f) => cukur(f, { h: v.h, d: v.d, nes: "car", k: 1.1, etH: ETH(f, v.h), etD: ETD(f, v.d), purEt: FC(f, "fren: " + f.n(v.fs) + " N", "brakes: " + f.n(v.fs) + " N", "Bremse: " + f.n(v.fs) + " N"), sag: { h: 0.8 * v.h, et: "h' = ?" }, alt: FC(f, "otomobil: " + f.n(v.m) + " kg", "car: " + f.n(v.m) + " kg", "Auto: " + f.n(v.m) + " kg") }),
        text: X((w) => w("Kütlesi {m} kg olan bir otomobil, vitesi boştayken çukur bir yolun bir yamacında, çukurun düz tabanından {h} m yüksekteki noktadan durgun hâlden harekete geçiyor. Sürücü, düz tabandaki {d} m'lik bölümde frene basıyor ve otomobile bu bölümde {fs} N büyüklüğünde sabit fren kuvveti etki ediyor. Yolun geri kalanında sürtünme ve hava direnci ihmal edilirse otomobil karşı yamaçta tabandan en çok kaç m yükseğe çıkar? (g = 10 m/s²)",
          "A car of mass {m} kg, in neutral, starts from rest on one side of a dip in the road, at a point {h} m above the flat bottom of the dip. The driver brakes along a {d} m section of the flat bottom, where a constant braking force of {fs} N acts on the car. Ignoring friction and air resistance elsewhere, to what maximum height, in m, above the bottom does the car rise on the opposite side? (g = 10 m/s²)",
          "Ein Auto der Masse {m} kg rollt im Leerlauf aus der Ruhe von einem Punkt {h} m über dem ebenen Grund einer Senke los. Auf einem {d} m langen Abschnitt des ebenen Grundes bremst die Fahrerin; dort wirkt eine konstante Bremskraft von {fs} N. Wie hoch in m über dem Grund kommt das Auto auf der Gegenseite höchstens, wenn Reibung und Luftwiderstand sonst vernachlässigt werden? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Frenin yaptığı iş: W = f·d = {fs}·{d} = {=fs*d} J; bu kadar mekanik enerji ısıya dönüşür.", "Work done by the brakes: W = f·d = {fs}·{d} = {=fs*d} J; this much mechanical energy becomes heat.", "Arbeit der Bremse: W = F·d = {fs}·{d} = {=fs*d} J; so viel mechanische Energie wird zu Wärme."),
          w("m·g·h' = m·g·h − f·d ⇒ h' = {h} − {=fs*d}/({m}·10) = {y} m.", "m·g·h' = m·g·h − f·d ⇒ h' = {h} − {=fs*d}/({m}·10) = {y} m.", "m·g·h' = m·g·h − F·d ⇒ h' = {h} − {=fs*d}/({m}·10) = {y} m.")]),
      },
      { // k3 laboratuvar: sürtünmesiz eğri ray, ortasında zımpara şerit; ısıya dönüşen enerji (J)
        vars: { m: { values: [0.2, 0.25, 0.4, 0.5] }, h: { values: [0.6, 0.8, 1] }, h1: { values: [0.2, 0.3, 0.4, 0.5] }, y: "m * 10 * (h - h1)" },
        where: ["h1 < h", isInt("y", 1), ...dist(["y", "m * 10 * h", "m * 10 * h1", "m * (h - h1)", "m * 10 * (h + h1)"], 1)],
        answer: "y", unit: "J", distractors: ["m * 10 * h", "m * 10 * h1", "m * (h - h1)", "m * 10 * (h + h1)"],
        figure: (v, f) => cukur(f, { h: v.h, d: 0.4, Hm: v.h * 1.2, nes: "crate", k: 0.9, etH: ETH(f, v.h), etD: FC(f, "zımpara şerit", "sandpaper strip", "Schleifpapier"), sag: { h: v.h1, et: ETH(f, v.h1, "h'") }, alt: FC(f, "blok: " + f.n(v.m) + " kg", "block: " + f.n(v.m) + " kg", "Klotz: " + f.n(v.m) + " kg") }),
        text: X((w) => w("Laboratuvarda sürtünmesiz eğri bir rayın düz tabanına kısa bir zımpara şerit yapıştırılmıştır. Kütlesi {m} kg olan küçük bir blok, tabandan {h} m yükseklikten serbest bırakılıyor; şeridi bir kez geçtikten sonra karşı tarafta tabandan en çok {h1} m yükseğe çıkıyor. Blok şeridi geçerken mekanik enerjisinin kaç J'ü ısıya dönüşmüştür? (g = 10 m/s²)",
          "In the lab a short sandpaper strip is stuck to the flat bottom of a frictionless curved track. A small block of mass {m} kg is released from {h} m above the bottom; after crossing the strip once it rises to at most {h1} m above the bottom on the other side. How much of its mechanical energy, in J, became heat while it crossed the strip? (g = 10 m/s²)",
          "Im Labor ist auf den ebenen Boden einer reibungsfreien gekrümmten Bahn ein kurzer Streifen Schleifpapier geklebt. Ein kleiner Klotz der Masse {m} kg wird {h} m über dem Boden losgelassen; nachdem er den Streifen einmal überquert hat, steigt er auf der anderen Seite höchstens {h1} m über den Boden. Wie viel seiner mechanischen Energie in J wurde beim Überqueren des Streifens zu Wärme? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Rayın geri kalanı sürtünmesiz; enerji kaybı yalnız şeritte olur. Kayıp = başlangıç ve son potansiyel enerjilerin farkı.", "The rest of the track is frictionless, so energy is lost only on the strip. Loss = difference of the initial and final potential energies.", "Die übrige Bahn ist reibungsfrei; Energie geht nur auf dem Streifen verloren. Verlust = Differenz der Anfangs- und Endlageenergie."),
          w("Q = m·g·(h − h') = {m}·10·({h} − {h1}) = {y} J.", "Q = m·g·(h − h') = {m}·10·({h} − {h1}) = {y} J.", "Q = m·g·(h − h') = {m}·10·({h} − {h1}) = {y} J.")]),
      },
      { // k4 buz kanalında kızak, ilk itişle v0; tabanda kumlu şerit (μ)
        vars: { h: { values: [3, 4, 5] }, v0: { values: [2, 4, 6] }, mu: { values: [0.2, 0.25, 0.3] }, d: { values: [4, 6, 8] }, y: "h + v0 * v0 / 20 - mu * d" },
        where: ["y >= 1", "h - mu * d > 0", isInt("y", 1), ...dist(["y", "h - mu * d", "h + v0 * v0 / 20", "h + v0 * v0 / 10 - mu * d", "h + v0 / 20 - mu * d"], 1)],
        answer: "y", distractors: ["h - mu * d", "h + v0 * v0 / 20", "h + v0 * v0 / 10 - mu * d", "h + v0 / 20 - mu * d"],
        figure: (v, f) => cukur(f, { h: v.h, d: v.d, nes: "sled", k: 1.1, zem: "buz", v0: "v₀ = " + f.n(v.v0) + " m/s", etH: ETH(f, v.h), etD: ETD(f, v.d), purEt: MU(f, v.mu), sag: { h: v.h, et: "h' = ?" } }),
        text: X((w) => w("Sürtünmesiz kabul edilen buz kaplı bir kanalın bir yamacında, tabandan {h} m yükseklikteki kızak {v0} m/s hızla aşağı doğru itiliyor. Kanalın düz tabanında buzun eridiği {d} m'lik bir bölüme kum dökülmüştür; burada kızakla zemin arasındaki kinetik sürtünme katsayısı {mu} değerindedir. Kızak kumlu bölümü bir kez geçtikten sonra karşı yamaçta tabandan en çok kaç m yükseğe çıkar? (g = 10 m/s²)",
          "On one side of an ice-covered channel, taken as frictionless, a sled {h} m above the bottom is pushed downhill at {v0} m/s. On the flat bottom, sand has been spread on a {d} m section where the ice has melted; there the coefficient of kinetic friction between sled and ground is {mu}. After crossing the sandy section once, to what maximum height, in m, above the bottom does the sled rise on the opposite side? (g = 10 m/s²)",
          "An einer Seite einer vereisten, als reibungsfrei angenommenen Rinne wird ein Schlitten {h} m über dem Boden mit {v0} m/s abwärts angeschoben. Auf dem ebenen Boden ist auf einem {d} m langen Abschnitt, wo das Eis geschmolzen ist, Sand gestreut; dort beträgt die Gleitreibungszahl zwischen Schlitten und Boden {mu}. Bis zu welcher größten Höhe in m über dem Boden steigt der Schlitten auf der Gegenseite, nachdem er den Sandabschnitt einmal überquert hat? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Başlangıç enerjisi kinetik + potansiyel: m·g·h + ½·m·v₀². Kumlu bölümde μ·m·g·d kadar enerji ısıya dönüşür.", "Initial energy is kinetic + potential: m·g·h + ½·m·v₀². On the sandy section μ·m·g·d becomes heat.", "Anfangsenergie: m·g·h + ½·m·v₀². Auf dem Sandabschnitt wird μ·m·g·d zu Wärme."),
          w("m·g·h' = m·g·h + ½·m·v₀² − μ·m·g·d ⇒ h' = {h} + {v0}²/20 − {mu}·{d} = {y} m.", "m·g·h' = m·g·h + ½·m·v₀² − μ·m·g·d ⇒ h' = {h} + {v0}²/20 − {mu}·{d} = {y} m.", "m·g·h' = m·g·h + ½·m·v₀² − μ·m·g·d ⇒ h' = {h} + {v0}²/20 − {mu}·{d} = {y} m.")]),
      },
      { // k5 hız treni vagonu; vadi tabanında manyetik fren bölgesi (F)
        vars: { M: { values: [1000, 1200, 1500] }, h: { values: [20, 25, 30] }, F: { values: [2000, 3000, 4000] }, d: { values: [10, 15, 20] }, y: "h - F * d / (M * 10)" },
        where: ["y >= 5", "h - 2 * F * d / (M * 10) > 0", isInt("y", 1), ...dist(["y", "h - 2 * F * d / (M * 10)", "h", "F * d / (M * 10)", "h + F * d / (M * 10)"], 1)],
        answer: "y", distractors: ["h - 2 * F * d / (M * 10)", "h", "F * d / (M * 10)", "h + F * d / (M * 10)"],
        figure: (v, f) => cukur(f, { h: v.h, d: v.d, nes: "wagon", k: 1.1, etH: ETH(f, v.h), etD: ETD(f, v.d), purEt: FC(f, "fren: " + f.n(v.F) + " N", "brake: " + f.n(v.F) + " N", "Bremse: " + f.n(v.F) + " N"), sag: { h: 0.8 * v.h, et: "h' = ?" }, alt: FC(f, "vagon + yolcular: " + f.n(v.M) + " kg", "car + riders: " + f.n(v.M) + " kg", "Wagen + Fahrgäste: " + f.n(v.M) + " kg") }),
        text: X((w) => w("Yolcularıyla birlikte kütlesi {M} kg olan bir hız treni vagonu, vadinin düz tabanından {h} m yüksekteki tepe noktasından ihmal edilebilir hızla iniyor. Vadi tabanındaki {d} m'lik manyetik fren bölgesinde vagona harekete zıt yönde {F} N büyüklüğünde sabit kuvvet etki ediyor; rayın geri kalanında sürtünme ihmal ediliyor. Vagon fren bölgesini geçtikten sonra karşı yokuşta tabandan en çok kaç m yükseğe çıkabilir? (g = 10 m/s²)",
          "A roller-coaster car with its riders has a mass of {M} kg and leaves a crest {h} m above the flat floor of a valley with negligible speed. In a {d} m magnetic braking zone on the valley floor, a constant force of {F} N acts on the car opposite to its motion; friction elsewhere on the track is ignored. After passing the braking zone, to what maximum height, in m, above the floor can the car climb on the next slope? (g = 10 m/s²)",
          "Ein Achterbahnwagen hat mit den Fahrgästen die Masse {M} kg und verlässt eine Kuppe {h} m über dem ebenen Talboden mit vernachlässigbarer Geschwindigkeit. In einer {d} m langen Magnetbremszone auf dem Talboden wirkt eine konstante Kraft von {F} N entgegen der Bewegung; Reibung auf der übrigen Strecke wird vernachlässigt. Bis zu welcher größten Höhe in m über dem Talboden kann der Wagen nach der Bremszone am nächsten Hang steigen? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Fren kuvvetinin işi: F·d = {F}·{d} = {=F*d} J mekanik enerjiden düşer.", "Work of the braking force: F·d = {F}·{d} = {=F*d} J is removed from the mechanical energy.", "Arbeit der Bremskraft: F·d = {F}·{d} = {=F*d} J wird der mechanischen Energie entzogen."),
          w("M·g·h' = M·g·h − F·d ⇒ h' = {h} − {=F*d}/({M}·10) = {y} m.", "M·g·h' = M·g·h − F·d ⇒ h' = {h} − {=F*d}/({M}·10) = {y} m.", "M·g·h' = M·g·h − F·d ⇒ h' = {h} − {=F*d}/({M}·10) = {y} m.")]),
      },
    ],
  });

  QB.add({
    id: "fiz12-enerji-cukur-ters-orta", subject: "fizik", topic: "enerji", grade: 12, level: 2,
    aile: "e12b-cukur", outcome: "FİZ.12.2.4",
    unit: "", decimals: 2,
    scenarios: [
      { // k1 kaykay: ölçülen yükseklikten sürtünme katsayısı
        vars: { h: { values: [2, 2.5, 3, 3.5] }, h1: { values: [1, 1.5, 2] }, d: { values: [2, 4, 5] }, y: "(h - h1) / d" },
        where: ["h1 < h", "y >= 0.05", "y <= 0.4", isInt("y", 2), ...dist(["y", "(h - h1) / (2 * d)", "h / d", "h1 / d", "2 * (h - h1) / d"], 2), "h / d < 1.5"],
        answer: "y", distractors: ["(h - h1) / (2 * d)", "h / d", "h1 / d", "2 * (h - h1) / d"],
        figure: (v, f) => cukur(f, { h: v.h, d: v.d, nes: "skate", k: 1.1, etH: ETH(f, v.h), etD: ETD(f, v.d), purEt: "μ = ?", sag: { h: v.h1, et: ETH(f, v.h1, "h'") } }),
        text: X((w) => w("Yamaçları sürtünmesiz kabul edilen bir U-rampada bir kaykaycı, düz tabandan {h} m yükseklikten ilk hızsız harekete başlıyor. Düz tabandaki {d} m uzunluğunda, kum serpilmiş şeridi bir kez geçtikten sonra karşı yamaçta tabandan en çok {h1} m yükseğe çıkıyor. Şerit ile kaykay arasındaki kinetik sürtünme katsayısı kaçtır?",
          "In a U-ramp whose curved sides are frictionless, a skateboarder starts from rest {h} m above the flat bottom. After crossing a sand-covered strip {d} m long on the bottom once, the skateboarder rises to at most {h1} m above the bottom on the other side. What is the coefficient of kinetic friction between the strip and the board?",
          "In einer U-Rampe mit reibungsfreien gekrümmten Seiten startet eine Skaterin aus der Ruhe {h} m über dem ebenen Boden. Nachdem sie einen {d} m langen, mit Sand bestreuten Streifen auf dem Boden einmal überquert hat, steigt sie auf der anderen Seite höchstens {h1} m über den Boden. Wie groß ist die Gleitreibungszahl zwischen Streifen und Brett?")),
        steps: X((w) => [
          w("Kaybolan mekanik enerji sürtünmenin işine eşit: m·g·(h − h') = μ·m·g·d.", "The mechanical energy lost equals the work of friction: m·g·(h − h') = μ·m·g·d.", "Die verlorene mechanische Energie ist gleich der Reibungsarbeit: m·g·(h − h') = μ·m·g·d."),
          w("μ = (h − h')/d = ({h} − {h1})/{d} = {y}.", "μ = (h − h')/d = ({h} − {h1})/{d} = {y}.", "μ = (h − h')/d = ({h} − {h1})/{d} = {y}.")]),
      },
      { // k2 otomobil fren bölümünün tam sonunda duruyor: gereken fren kuvveti
        vars: { m: { values: [1000, 1200, 1500] }, h: { values: [5, 6, 8, 10] }, d: { values: [20, 25, 30, 40] }, y: "m * 10 * h / d" },
        where: [isInt("y"), ...dist(["y", "m * h / d", "m * 10 * h / (2 * d)", "2 * m * 10 * h / d", "m * 10 * d / h"])],
        answer: "y", unit: "N", decimals: 0, distractors: ["m * h / d", "m * 10 * h / (2 * d)", "2 * m * 10 * h / d", "m * 10 * d / h"],
        figure: (v, f) => cukur(f, { h: v.h, d: v.d, nes: "car", k: 1.1, etH: ETH(f, v.h), etD: ETD(f, v.d), purEt: FC(f, "fren: F = ?", "brakes: F = ?", "Bremse: F = ?"), alt: FC(f, "otomobil: " + f.n(v.m) + " kg", "car: " + f.n(v.m) + " kg", "Auto: " + f.n(v.m) + " kg") }),
        text: X((w) => w("Kütlesi {m} kg olan bir otomobil, vitesi boştayken çukur bir yolun yamacında, çukurun düz tabanından {h} m yüksekteki noktadan durgun hâlden harekete geçiyor. Sürücü düz tabandaki {d} m'lik bölüme girer girmez frene basıyor ve otomobil tam bu bölümün sonunda duruyor. Fren kuvveti sabit, yolun geri kalanında sürtünme ve hava direnci ihmal edilebilir olduğuna göre fren kuvvetinin büyüklüğü kaç N'dur? (g = 10 m/s²)",
          "A car of mass {m} kg, in neutral, starts from rest on the side of a dip in the road, {h} m above the flat bottom of the dip. As soon as it enters a {d} m section of the flat bottom, the driver brakes, and the car stops exactly at the end of this section. If the braking force is constant and friction and air resistance elsewhere are negligible, what is the magnitude of the braking force in N? (g = 10 m/s²)",
          "Ein Auto der Masse {m} kg rollt im Leerlauf aus der Ruhe von einem Punkt {h} m über dem ebenen Grund einer Senke los. Sobald es einen {d} m langen Abschnitt des Grundes erreicht, bremst die Fahrerin, und das Auto hält genau am Ende dieses Abschnitts. Wie groß ist die Bremskraft in N, wenn sie konstant ist und Reibung sowie Luftwiderstand sonst vernachlässigbar sind? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Otomobilin başlangıçtaki potansiyel enerjisinin tamamı fren bölümünde ısıya dönüşür: m·g·h = F·d.", "All of the car's initial potential energy becomes heat in the braking section: m·g·h = F·d.", "Die gesamte anfängliche Lageenergie wird im Bremsabschnitt zu Wärme: m·g·h = F·d."),
          w("F = m·g·h/d = {m}·10·{h}/{d} = {y} N.", "F = m·g·h/d = {m}·10·{h}/{d} = {y} N.", "F = m·g·h/d = {m}·10·{h}/{d} = {y} N.")]),
      },
      { // k3 laboratuvar: istenen yükselme için zımpara şeridinin uzunluğu
        vars: { h: { values: [0.6, 0.8, 1] }, h1: { values: [0.2, 0.3, 0.4] }, mu: { values: [0.2, 0.25, 0.4, 0.5] }, y: "(h - h1) / mu" },
        where: ["h1 < h", isInt("y", 2), ...dist(["y", "(h - h1) * mu", "h / mu", "(h - h1) / (2 * mu)", "h1 / mu"], 2)],
        answer: "y", unit: "m", distractors: ["(h - h1) * mu", "h / mu", "(h - h1) / (2 * mu)", "h1 / mu"],
        figure: (v, f) => cukur(f, { h: v.h, d: v.h, nes: "crate", k: 0.9, etH: ETH(f, v.h), etD: "d = ?", purEt: MU(f, v.mu), sag: { h: v.h1, et: ETH(f, v.h1, "h'") } }),
        text: X((w) => w("Laboratuvarda sürtünmesiz eğri bir rayın düz tabanına zımpara şerit yapıştırılacaktır. Küçük bir blok tabandan {h} m yükseklikten serbest bırakıldığında, şeridi bir kez geçtikten sonra karşı tarafta en çok {h1} m yükseğe çıkması isteniyor. Blok ile zımpara arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre şerit kaç m uzunluğunda olmalıdır?",
          "In the lab a sandpaper strip is to be stuck to the flat bottom of a frictionless curved track. A small block released {h} m above the bottom should, after crossing the strip once, rise to at most {h1} m on the other side. If the coefficient of kinetic friction between block and sandpaper is {mu}, how long, in m, must the strip be?",
          "Im Labor soll auf den ebenen Boden einer reibungsfreien gekrümmten Bahn ein Streifen Schleifpapier geklebt werden. Ein kleiner Klotz, der {h} m über dem Boden losgelassen wird, soll nach einmaligem Überqueren des Streifens auf der anderen Seite höchstens {h1} m hoch steigen. Wie lang in m muss der Streifen sein, wenn die Gleitreibungszahl zwischen Klotz und Schleifpapier {mu} beträgt?")),
        steps: X((w) => [
          w("Şeritte ısıya dönüşen enerji, iki yükseklik arasındaki potansiyel enerji farkına eşit olmalı: μ·m·g·d = m·g·(h − h').", "The energy turned into heat on the strip must equal the potential energy difference: μ·m·g·d = m·g·(h − h').", "Die auf dem Streifen in Wärme umgewandelte Energie muss der Lageenergiedifferenz entsprechen: μ·m·g·d = m·g·(h − h')."),
          w("d = (h − h')/μ = ({h} − {h1})/{mu} = {y} m.", "d = (h − h')/μ = ({h} − {h1})/{mu} = {y} m.", "d = (h − h')/μ = ({h} − {h1})/{mu} = {y} m.")]),
      },
      { // k4 kızak: karşı kenara (H) ancak ulaşması için gereken ilk hız
        vars: { h: { values: [3, 4, 5] }, Hk: { values: [4, 5, 6] }, mu: { values: [0.2, 0.25, 0.3] }, d: { values: [4, 6, 8] }, y: "sqrt(20 * (Hk - h + mu * d))" },
        where: ["Hk > h", isInt("y", 1), ...dist(["y", "sqrt(20 * (Hk - h))", "sqrt(20 * (Hk - h + 2 * mu * d))", "sqrt(10 * (Hk - h + mu * d))", "sqrt(20 * (Hk + mu * d))"], 1)],
        answer: "y", unit: "m/s", decimals: 1, distractors: ["sqrt(20 * (Hk - h))", "sqrt(20 * (Hk - h + 2 * mu * d))", "sqrt(10 * (Hk - h + mu * d))", "sqrt(20 * (Hk + mu * d))"],
        figure: (v, f) => cukur(f, { h: v.h, d: v.d, Hm: v.Hk, nes: "sled", k: 1.1, zem: "buz", v0: "v₀ = ?", etH: ETH(f, v.h), etD: ETD(f, v.d), purEt: MU(f, v.mu), sag: { h: v.Hk, et: "H = " + f.n(v.Hk) + " m" } }),
        text: X((w) => w("Sürtünmesiz kabul edilen buz kaplı bir kanalın karşı kenarı tabandan {Hk} m yüksektedir. Kanalın bir yamacında, tabandan {h} m yükseklikteki kızak aşağı doğru itilecektir. Düz tabandaki {d} m'lik kumlu bölümde kızakla zemin arasındaki kinetik sürtünme katsayısı {mu} değerindedir. Kızağın kumlu bölümü bir kez geçip karşı kenara ancak ulaşabilmesi için itildiği andaki hızı en az kaç m/s olmalıdır? (g = 10 m/s²)",
          "The far rim of an ice-covered channel, taken as frictionless, is {Hk} m above the bottom. A sled {h} m above the bottom on one side is to be pushed downhill. On a {d} m sandy section of the flat bottom the coefficient of kinetic friction between sled and ground is {mu}. What is the minimum speed, in m/s, the sled must be given so that, after crossing the sandy section once, it just reaches the far rim? (g = 10 m/s²)",
          "Der gegenüberliegende Rand einer vereisten, als reibungsfrei angenommenen Rinne liegt {Hk} m über dem Boden. Ein Schlitten {h} m über dem Boden soll auf einer Seite abwärts angeschoben werden. Auf einem {d} m langen Sandabschnitt des ebenen Bodens beträgt die Gleitreibungszahl {mu}. Mit welcher Mindestgeschwindigkeit in m/s muss er angeschoben werden, damit er nach einmaligem Überqueren des Sandabschnitts den gegenüberliegenden Rand gerade erreicht? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Karşı kenarda hız sıfır: ½·m·v₀² + m·g·h − μ·m·g·d = m·g·H.", "At the far rim the speed is zero: ½·m·v₀² + m·g·h − μ·m·g·d = m·g·H.", "Am Rand ist die Geschwindigkeit null: ½·m·v₀² + m·g·h − μ·m·g·d = m·g·H."),
          w("v₀ = √(2·g·(H − h + μ·d)) = √(20·({Hk} − {h} + {mu}·{d})) = {y} m/s.", "v₀ = √(2·g·(H − h + μ·d)) = √(20·({Hk} − {h} + {mu}·{d})) = {y} m/s.", "v₀ = √(2·g·(H − h + μ·d)) = √(20·({Hk} − {h} + {mu}·{d})) = {y} m/s.")]),
      },
      { // k5 hız treni: vagonun en çok h1'e çıkması için gereken fren kuvveti
        vars: { M: { values: [1000, 1200, 1500] }, h: { values: [20, 25, 30] }, h1: { values: [15, 18, 20] }, d: { values: [10, 15, 20] }, y: "M * 10 * (h - h1) / d" },
        where: ["h1 < h", isInt("y"), ...dist(["y", "M * (h - h1) / d", "M * 10 * h / d", "M * 10 * (h - h1) / (2 * d)", "M * 10 * h1 / d"])],
        answer: "y", unit: "N", decimals: 0, distractors: ["M * (h - h1) / d", "M * 10 * h / d", "M * 10 * (h - h1) / (2 * d)", "M * 10 * h1 / d"],
        figure: (v, f) => cukur(f, { h: v.h, d: v.d, nes: "wagon", k: 1.1, etH: ETH(f, v.h), etD: ETD(f, v.d), purEt: FC(f, "fren: F = ?", "brake: F = ?", "Bremse: F = ?"), sag: { h: v.h1, et: ETH(f, v.h1, "h'") }, alt: FC(f, "vagon + yolcular: " + f.n(v.M) + " kg", "car + riders: " + f.n(v.M) + " kg", "Wagen + Fahrgäste: " + f.n(v.M) + " kg") }),
        text: X((w) => w("Yolcularıyla birlikte kütlesi {M} kg olan bir hız treni vagonu, vadinin düz tabanından {h} m yüksekteki tepeden ihmal edilebilir hızla iniyor. Güvenlik için vagonun bir sonraki yokuşta tabandan en çok {h1} m yükseğe çıkması isteniyor. Vadi tabanındaki {d} m'lik manyetik fren bölgesinde vagona etki eden sabit fren kuvveti kaç N olmalıdır? (Rayın geri kalanında sürtünme ihmal ediliyor; g = 10 m/s²)",
          "A roller-coaster car with riders has a mass of {M} kg and leaves a crest {h} m above the flat valley floor with negligible speed. For safety, the car should rise to at most {h1} m above the floor on the next slope. What constant braking force, in N, must act on the car in the {d} m magnetic braking zone on the valley floor? (Friction elsewhere is ignored; g = 10 m/s²)",
          "Ein Achterbahnwagen mit Fahrgästen hat die Masse {M} kg und verlässt eine Kuppe {h} m über dem ebenen Talboden mit vernachlässigbarer Geschwindigkeit. Aus Sicherheitsgründen soll er am nächsten Hang höchstens {h1} m über den Boden steigen. Welche konstante Bremskraft in N muss in der {d} m langen Magnetbremszone auf dem Talboden auf ihn wirken? (Reibung sonst vernachlässigt; g = 10 m/s²)")),
        steps: X((w) => [
          w("Fren bölgesinde ısıya dönüşmesi gereken enerji: M·g·(h − h') = {M}·10·({h} − {h1}) = {=M*10*(h-h1)} J.", "Energy that must become heat in the braking zone: M·g·(h − h') = {M}·10·({h} − {h1}) = {=M*10*(h-h1)} J.", "Energie, die in der Bremszone zu Wärme werden muss: M·g·(h − h') = {M}·10·({h} − {h1}) = {=M*10*(h-h1)} J."),
          w("F·d = {=M*10*(h-h1)} J ⇒ F = {=M*10*(h-h1)}/{d} = {y} N.", "F·d = {=M*10*(h-h1)} J ⇒ F = {=M*10*(h-h1)}/{d} = {y} N.", "F·d = {=M*10*(h-h1)} J ⇒ F = {=M*10*(h-h1)}/{d} = {y} N.")]),
      },
    ],
  });

  // durma noktası: s = toplam pürüzlü yol, n = tam geçiş sayısı, r = son geçişte alınan yol; n çiftse sol uçtan r, tekse d − r
  const DUR = { n: "floor(s / d)", r: "s - floor(s / d) * d", x: "if(floor(s / d) % 2 == 0, s - floor(s / d) * d, d - (s - floor(s / d) * d))" };
  QB.add({
    id: "fiz12-enerji-cukur-durma-zor", subject: "fizik", topic: "enerji", grade: 12, level: 3,
    aile: "e12b-cukur", outcome: "FİZ.12.2.4",
    unit: "m", decimals: 1,
    scenarios: [
      { // k1 kaykay: durduğu noktanın şeridin sol ucuna uzaklığı
        vars: { h: { values: [1.5, 2, 2.5, 3] }, mu: { values: [0.1, 0.15, 0.2, 0.25] }, d: { values: [2, 3, 4, 5] }, s: "h / mu", n: DUR.n, r: DUR.r, y: DUR.x },
        where: ["n >= 2", "n <= 6", "r > 0.05", "d - r > 0.05", isInt("s", 1), ...dist(["y", "d - y", "s", "r + d", "d / 2"], 1)],
        answer: "y", distractors: ["d - y", "s", "r + d", "d / 2"],
        figure: (v, f) => cukur(f, { h: v.h, d: v.d, nes: "skate", k: 1.1, etH: ETH(f, v.h), etD: ETD(f, v.d), purEt: MU(f, v.mu) }),
        text: X((w) => w("Yamaçları sürtünmesiz kabul edilen bir U-rampada bir kaykaycı, düz tabandan {h} m yükseklikteki sol yamaçtan ilk hızsız harekete başlıyor. Düz tabandaki {d} m uzunluğunda, kum serpilmiş şeritte kinetik sürtünme katsayısı {mu}, tabanın geri kalanı sürtünmesizdir. Kaykaycı rampada gidip gelerek sonunda şeridin üzerinde duruyor. Durduğu nokta şeridin sol ucundan kaç m uzaktadır?",
          "In a U-ramp with frictionless curved sides, a skateboarder starts from rest on the left side, {h} m above the flat bottom. On a sand-covered strip {d} m long on the bottom the coefficient of kinetic friction is {mu}; the rest of the bottom is frictionless. The skateboarder rolls back and forth and finally stops on the strip. How far, in m, from the left end of the strip does the skateboarder stop?",
          "In einer U-Rampe mit reibungsfreien gekrümmten Seiten startet eine Skaterin aus der Ruhe auf der linken Seite, {h} m über dem ebenen Boden. Auf einem {d} m langen, mit Sand bestreuten Streifen beträgt die Gleitreibungszahl {mu}; der übrige Boden ist reibungsfrei. Sie fährt hin und her und bleibt schließlich auf dem Streifen stehen. Wie weit in m vom linken Ende des Streifens entfernt bleibt sie stehen?")),
        steps: X((w) => [
          w("Mekanik enerjinin tamamı şeritte ısıya dönüşür: m·g·h = μ·m·g·s ⇒ şeritte alınan toplam yol s = h/μ = {h}/{mu} = {s} m.", "All the mechanical energy becomes heat on the strip: m·g·h = μ·m·g·s ⇒ total path on the strip s = h/μ = {h}/{mu} = {s} m.", "Die gesamte mechanische Energie wird auf dem Streifen zu Wärme: m·g·h = μ·m·g·s ⇒ Gesamtweg auf dem Streifen s = h/μ = {h}/{mu} = {s} m."),
          w("s = {n}·{d} + {r}: şerit {n} kez tam geçilir, son geçişte {r} m gidilir. {if:n % 2 == 0|Tam geçiş sayısı çift: son geçiş soldan sağa, durma noktası sol uçtan {y} m.|Tam geçiş sayısı tek: son geçiş sağdan sola, durma noktası sol uçtan {d} − {r} = {y} m.}", "s = {n}·{d} + {r}: the strip is crossed fully {n} times, then {r} m more. {if:n % 2 == 0|An even number of full crossings: the last pass is left to right, so it stops {y} m from the left end.|An odd number of full crossings: the last pass is right to left, so it stops {d} − {r} = {y} m from the left end.}", "s = {n}·{d} + {r}: Der Streifen wird {n}-mal ganz überquert, danach noch {r} m. {if:n % 2 == 0|Gerade Anzahl: die letzte Fahrt geht von links nach rechts, Halt {y} m vom linken Ende.|Ungerade Anzahl: die letzte Fahrt geht von rechts nach links, Halt {d} − {r} = {y} m vom linken Ende.}")]),
      },
      { // k2 otomobil başlangıçta v0 ile iniyor, fren bölümünün sonunda durması için fren kuvveti (iki enerji terimi)
        vars: { m: { values: [1000, 1200, 1500] }, h: { values: [4, 5, 6] }, v0: { values: [10, 12, 15] }, d: { values: [25, 30, 40, 50] }, y: "(m * 10 * h + m * v0 * v0 / 2) / d" },
        where: [isInt("y"), ...dist(["y", "m * 10 * h / d", "m * v0 * v0 / (2 * d)", "(m * 10 * h + m * v0 * v0) / d", "(m * 10 * h + m * v0 / 2) / d"])],
        answer: "y", unit: "N", decimals: 0, distractors: ["m * 10 * h / d", "m * v0 * v0 / (2 * d)", "(m * 10 * h + m * v0 * v0) / d", "(m * 10 * h + m * v0 / 2) / d"],
        figure: (v, f) => cukur(f, { h: v.h, d: v.d, nes: "car", k: 1.1, v0: "v₀ = " + f.n(v.v0) + " m/s", etH: ETH(f, v.h), etD: ETD(f, v.d), purEt: FC(f, "fren: F = ?", "brakes: F = ?", "Bremse: F = ?"), alt: FC(f, "otomobil: " + f.n(v.m) + " kg", "car: " + f.n(v.m) + " kg", "Auto: " + f.n(v.m) + " kg") }),
        text: X((w) => w("Kütlesi {m} kg olan bir otomobil, vitesi boşta, çukur bir yolun yamacında tabandan {h} m yükseklikteki noktadan {v0} m/s süratle inişe geçiyor. Sürücü, düz tabandaki {d} m'lik bölüme girer girmez frene basıyor ve otomobil tam bu bölümün sonunda duruyor. Fren kuvveti sabit, yolun geri kalanında sürtünme ve hava direnci ihmal edilebilir olduğuna göre fren kuvveti kaç N'dur? (g = 10 m/s²)",
          "A car of mass {m} kg, in neutral, starts down the side of a dip in the road at {v0} m/s from a point {h} m above the flat bottom. As soon as it enters a {d} m section of the flat bottom the driver brakes, and the car stops exactly at the end of this section. If the braking force is constant and friction and air resistance elsewhere are negligible, what is the braking force in N? (g = 10 m/s²)",
          "Ein Auto der Masse {m} kg fährt im Leerlauf mit {v0} m/s von einem Punkt {h} m über dem ebenen Grund einer Senke bergab. Sobald es einen {d} m langen Abschnitt des Grundes erreicht, bremst die Fahrerin, und es hält genau am Ende dieses Abschnitts. Wie groß ist die Bremskraft in N, wenn sie konstant ist und Reibung sowie Luftwiderstand sonst vernachlässigbar sind? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Fren bölümüne giriş enerjisi: E = m·g·h + ½·m·v₀² = {=m*10*h} + {=m*v0*v0/2} = {=m*10*h+m*v0*v0/2} J.", "Energy on entering the braking section: E = m·g·h + ½·m·v₀² = {=m*10*h} + {=m*v0*v0/2} = {=m*10*h+m*v0*v0/2} J.", "Energie beim Erreichen des Bremsabschnitts: E = m·g·h + ½·m·v₀² = {=m*10*h} + {=m*v0*v0/2} = {=m*10*h+m*v0*v0/2} J."),
          w("Bu enerjinin tamamı fren işiyle ısıya dönüşür: F·d = E ⇒ F = {=m*10*h+m*v0*v0/2}/{d} = {y} N.", "All of it becomes heat through the work of the brakes: F·d = E ⇒ F = {=m*10*h+m*v0*v0/2}/{d} = {y} N.", "Sie wird vollständig durch die Bremsarbeit zu Wärme: F·d = E ⇒ F = {=m*10*h+m*v0*v0/2}/{d} = {y} N.")]),
      },
      { // k3 laboratuvar: zımpara şeridi kaç kez tam geçilir
        vars: { h: { values: [0.6, 0.8, 1, 1.2] }, mu: { values: [0.2, 0.25, 0.4] }, d: { values: [0.3, 0.4, 0.5] }, s: "h / mu", y: "floor(h / mu / d)", r: "s - floor(s / d) * d" },
        where: ["y >= 3", "y <= 9", "abs(s / d - round(s / d)) > 0.05", ...dist(["y", "y + 1", "y - 1", "2 * y", "s"])],
        answer: "y", unit: "", decimals: 0, distractors: ["y + 1", "y - 1", "2 * y", "s"],
        figure: (v, f) => cukur(f, { h: v.h, d: v.d, nes: "crate", k: 0.9, etH: ETH(f, v.h), etD: ETD(f, v.d), purEt: MU(f, v.mu) }),
        text: X((w) => w("Laboratuvarda sürtünmesiz eğri bir rayın düz tabanına {d} m uzunluğunda zımpara şerit yapıştırılmıştır. Küçük bir blok tabandan {h} m yükseklikten serbest bırakılıyor; blok ile zımpara arasındaki kinetik sürtünme katsayısı {mu} değerindedir. Blok duruncaya kadar şeridi baştan sona kaç kez tam olarak geçer?",
          "In the lab a sandpaper strip {d} m long is stuck to the flat bottom of a frictionless curved track. A small block is released {h} m above the bottom; the coefficient of kinetic friction between block and sandpaper is {mu}. How many times does the block cross the whole strip from end to end before it stops?",
          "Im Labor ist auf den ebenen Boden einer reibungsfreien gekrümmten Bahn ein {d} m langer Streifen Schleifpapier geklebt. Ein kleiner Klotz wird {h} m über dem Boden losgelassen; die Gleitreibungszahl zwischen Klotz und Schleifpapier beträgt {mu}. Wie oft überquert der Klotz den Streifen vollständig von einem Ende zum anderen, bevor er stehen bleibt?")),
        steps: X((w) => [
          w("Durana kadar şeritte alınan toplam yol: m·g·h = μ·m·g·s ⇒ s = h/μ = {h}/{mu} = {s:2} m.", "Total path on the strip until it stops: m·g·h = μ·m·g·s ⇒ s = h/μ = {h}/{mu} = {s:2} m.", "Gesamtweg auf dem Streifen bis zum Halt: m·g·h = μ·m·g·s ⇒ s = h/μ = {h}/{mu} = {s:2} m."),
          w("Her tam geçiş {d} m: s/d = {=s/d:2} ⇒ şerit {y} kez tam geçilir, son geçiş yarıda kalır.", "Each full crossing is {d} m: s/d = {=s/d:2} ⇒ the strip is crossed fully {y} times; the last pass ends part-way.", "Jede volle Überquerung ist {d} m: s/d = {=s/d:2} ⇒ der Streifen wird {y}-mal ganz überquert; die letzte Fahrt endet unterwegs.")]),
      },
      { // k4 kızak v0 ile: durduğu noktanın kumlu bölümün sol ucuna uzaklığı
        vars: { h: { values: [2, 3, 4] }, v0: { values: [2, 4, 6] }, mu: { values: [0.2, 0.25, 0.4, 0.5] }, d: { values: [3, 4, 5, 6] }, s: "(h + v0 * v0 / 20) / mu", n: DUR.n, r: DUR.r, y: DUR.x },
        where: ["n >= 2", "n <= 6", "r > 0.05", "d - r > 0.05", isInt("s", 1), ...dist(["y", "d - y", "h / mu - floor(h / mu / d) * d", "r + d", "d / 2"], 1)],
        answer: "y", distractors: ["d - y", "h / mu - floor(h / mu / d) * d", "r + d", "d / 2"],
        figure: (v, f) => cukur(f, { h: v.h, d: v.d, nes: "sled", k: 1.1, zem: "buz", v0: "v₀ = " + f.n(v.v0) + " m/s", etH: ETH(f, v.h), etD: ETD(f, v.d), purEt: MU(f, v.mu) }),
        text: X((w) => w("Sürtünmesiz kabul edilen buz kaplı bir kanalın sol yamacında, tabandan {h} m yükseklikteki kızak {v0} m/s hızla aşağı doğru itiliyor. Kanalın düz tabanındaki {d} m'lik kumlu bölümde kinetik sürtünme katsayısı {mu} değerindedir. Kızak kanalda gidip gelerek sonunda kumlu bölümde duruyor. Durduğu nokta kumlu bölümün sol ucundan kaç m uzaktadır? (g = 10 m/s²)",
          "On the left side of an ice-covered channel, taken as frictionless, a sled {h} m above the bottom is pushed downhill at {v0} m/s. On a {d} m sandy section of the flat bottom the coefficient of kinetic friction is {mu}. The sled slides back and forth and finally stops on the sandy section. How far, in m, from the left end of the sandy section does it stop? (g = 10 m/s²)",
          "Auf der linken Seite einer vereisten, als reibungsfrei angenommenen Rinne wird ein Schlitten {h} m über dem Boden mit {v0} m/s abwärts angeschoben. Auf einem {d} m langen Sandabschnitt des ebenen Bodens beträgt die Gleitreibungszahl {mu}. Der Schlitten gleitet hin und her und bleibt schließlich auf dem Sandabschnitt stehen. Wie weit in m vom linken Ende des Sandabschnitts entfernt bleibt er stehen? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Başlangıç enerjisinin tamamı ısıya dönüşür: m·g·h + ½·m·v₀² = μ·m·g·s ⇒ s = (h + v₀²/2g)/μ = ({h} + {=v0*v0/20})/{mu} = {s} m.", "All the initial energy becomes heat: m·g·h + ½·m·v₀² = μ·m·g·s ⇒ s = (h + v₀²/2g)/μ = ({h} + {=v0*v0/20})/{mu} = {s} m.", "Die gesamte Anfangsenergie wird zu Wärme: m·g·h + ½·m·v₀² = μ·m·g·s ⇒ s = (h + v₀²/2g)/μ = ({h} + {=v0*v0/20})/{mu} = {s} m."),
          w("s = {n}·{d} + {r}. {if:n % 2 == 0|Tam geçiş sayısı çift: son geçiş soldan sağa, durma noktası sol uçtan {y} m.|Tam geçiş sayısı tek: son geçiş sağdan sola, durma noktası sol uçtan {d} − {r} = {y} m.}", "s = {n}·{d} + {r}. {if:n % 2 == 0|An even number of full crossings: the last pass is left to right, so it stops {y} m from the left end.|An odd number of full crossings: the last pass is right to left, so it stops {d} − {r} = {y} m from the left end.}", "s = {n}·{d} + {r}. {if:n % 2 == 0|Gerade Anzahl voller Überquerungen: die letzte Fahrt geht von links nach rechts, Halt {y} m vom linken Ende.|Ungerade Anzahl: die letzte Fahrt geht von rechts nach links, Halt {d} − {r} = {y} m vom linken Ende.}")]),
      },
      { // k5 hız treni: fren bölgesinden çıkış hızı
        vars: { M: { values: [1000, 1200, 1500] }, h: { values: [20, 25, 30, 40] }, F: { values: [3000, 4000, 6000] }, d: { values: [10, 15, 20, 25] }, y: "sqrt(2 * 10 * h - 2 * F * d / M)" },
        where: ["2 * F * d / M < 20 * h", isInt("y", 1), ...dist(["y", "sqrt(20 * h)", "sqrt(20 * h - F * d / M)", "sqrt(10 * h - F * d / M)", "sqrt(20 * h + 2 * F * d / M)"], 1), "10 * h - F * d / M > 0"],
        answer: "y", unit: "m/s", distractors: ["sqrt(20 * h)", "sqrt(20 * h - F * d / M)", "sqrt(10 * h - F * d / M)", "sqrt(20 * h + 2 * F * d / M)"],
        figure: (v, f) => cukur(f, { h: v.h, d: v.d, nes: "wagon", k: 1.1, etH: ETH(f, v.h), etD: ETD(f, v.d), purEt: FC(f, "fren: " + f.n(v.F) + " N", "brake: " + f.n(v.F) + " N", "Bremse: " + f.n(v.F) + " N"), alt: FC(f, "vagon + yolcular: " + f.n(v.M) + " kg", "car + riders: " + f.n(v.M) + " kg", "Wagen + Fahrgäste: " + f.n(v.M) + " kg") }),
        text: X((w) => w("Yolcularıyla birlikte kütlesi {M} kg olan bir hız treni vagonu, vadinin düz tabanından {h} m yüksekteki tepeden ihmal edilebilir hızla iniyor. Vadi tabanındaki {d} m'lik manyetik fren bölgesinde vagona harekete zıt yönde {F} N büyüklüğünde sabit kuvvet etki ediyor; rayın geri kalanında sürtünme ihmal ediliyor. Vagon fren bölgesinden çıkarken sürati kaç m/s olur? (g = 10 m/s²)",
          "A roller-coaster car with riders has a mass of {M} kg and leaves a crest {h} m above the flat valley floor with negligible speed. In a {d} m magnetic braking zone on the floor a constant force of {F} N acts on the car opposite to its motion; friction elsewhere on the track is ignored. What is the car's speed, in m/s, as it leaves the braking zone? (g = 10 m/s²)",
          "Ein Achterbahnwagen mit Fahrgästen hat die Masse {M} kg und verlässt eine Kuppe {h} m über dem ebenen Talboden mit vernachlässigbarer Geschwindigkeit. In einer {d} m langen Magnetbremszone auf dem Talboden wirkt eine konstante Kraft von {F} N entgegen der Bewegung; Reibung sonst vernachlässigt. Wie schnell in m/s ist der Wagen beim Verlassen der Bremszone? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Fren bölgesine giriş: ½·M·v₁² = M·g·h ⇒ v₁² = 2·10·{h} = {=20*h} m²/s².", "Entering the braking zone: ½·M·v₁² = M·g·h ⇒ v₁² = 2·10·{h} = {=20*h} m²/s².", "Beim Eintritt in die Bremszone: ½·M·v₁² = M·g·h ⇒ v₁² = 2·10·{h} = {=20*h} m²/s²."),
          w("İş–enerji: ½·M·v² = ½·M·v₁² − F·d ⇒ v² = {=20*h} − 2·{F}·{d}/{M} = {=y*y:1} ⇒ v = {y} m/s.", "Work–energy: ½·M·v² = ½·M·v₁² − F·d ⇒ v² = {=20*h} − 2·{F}·{d}/{M} = {=y*y:1} ⇒ v = {y} m/s.", "Arbeitssatz: ½·M·v² = ½·M·v₁² − F·d ⇒ v² = {=20*h} − 2·{F}·{d}/{M} = {=y*y:1} ⇒ v = {y} m/s.")]),
      },
    ],
  });

  { // fiz12-enerji-cukur-acik: ilk giriş sürati, ilk geçişten sonra yükselme, durma noktası
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const V = (o) => Object.assign({}, o, { E: "h + v0 * v0 / 20", v1: "sqrt(20 * (h + v0 * v0 / 20))", h1: "h + v0 * v0 / 20 - mu * d", s: "(h + v0 * v0 / 20) / mu", n: DUR.n, r: DUR.r, x: DUR.x });
    const W = ["n >= 1", "n <= 6", "h1 > 0.1", "r > 0.05", "d - r > 0.05", isInt("s", 1)];
    const metin = (tr, en, de) => X((w) => w(tr + " (g = 10 m/s²) Aşağıdaki soruları cevaplayınız.", en + " (g = 10 m/s²) Answer the questions below.", de + " (g = 10 m/s²) Beantworte die folgenden Fragen."));
    QB.add({
      id: "fiz12-enerji-cukur-acik", subject: "fizik", topic: "enerji", grade: 12, level: 3,
      aile: "e12b-cukur", outcome: "FİZ.12.2.4",
      type: "yazili",
      parts: [
        P("m/s", "v1", 1, ["Pürüzlü bölgeye ilk girişte sürat kaç m/s'dir?", "What is the speed, in m/s, on first entering the rough section?", "Wie groß ist die Geschwindigkeit in m/s beim ersten Erreichen des rauen Abschnitts?"],
          ["Yamaç sürtünmesiz: ½·m·v₁² = m·g·h + ½·m·v₀² ⇒ v₁ = √(2·10·{h} + {v0}²) = {v1:1} m/s.", "The slope is frictionless: ½·m·v₁² = m·g·h + ½·m·v₀² ⇒ v₁ = √(2·10·{h} + {v0}²) = {v1:1} m/s.", "Der Hang ist reibungsfrei: ½·m·v₁² = m·g·h + ½·m·v₀² ⇒ v₁ = √(2·10·{h} + {v0}²) = {v1:1} m/s."]),
        P("m", "h1", 2, ["Pürüzlü bölgeyi ilk kez geçtikten sonra karşı yamaçta tabandan en çok kaç m yükseğe çıkar?", "After crossing the rough section once, to what maximum height, in m, above the bottom does it rise on the opposite side?", "Bis zu welcher größten Höhe in m über dem Boden steigt es nach dem ersten Überqueren des rauen Abschnitts auf der Gegenseite?"],
          ["Pürüzlü bölgede μ·m·g·d kadar enerji ısıya dönüşür: m·g·h' = m·g·h + ½·m·v₀² − μ·m·g·d ⇒ h' = {E:2} − {mu}·{d} = {h1:2} m.", "On the rough section μ·m·g·d becomes heat: m·g·h' = m·g·h + ½·m·v₀² − μ·m·g·d ⇒ h' = {E:2} − {mu}·{d} = {h1:2} m.", "Auf dem rauen Abschnitt wird μ·m·g·d zu Wärme: m·g·h' = m·g·h + ½·m·v₀² − μ·m·g·d ⇒ h' = {E:2} − {mu}·{d} = {h1:2} m."]),
        P("m", "x", 1, ["Sonunda durduğu nokta pürüzlü bölgenin sol ucundan kaç m uzaktadır?", "How far, in m, from the left end of the rough section does it finally stop?", "Wie weit in m vom linken Ende des rauen Abschnitts bleibt es schließlich stehen?"],
          ["Enerjinin tamamı ısıya dönüşür: pürüzlü bölgede toplam yol s = (h + v₀²/2g)/μ = {s:1} m = {n}·{d} + {r:1}. {if:n % 2 == 0|Tam geçiş sayısı çift, son geçiş soldan sağa: sol uçtan {x:1} m.|Tam geçiş sayısı tek, son geçiş sağdan sola: sol uçtan {d} − {r:1} = {x:1} m.}", "All the energy becomes heat: total path on the rough section s = (h + v₀²/2g)/μ = {s:1} m = {n}·{d} + {r:1}. {if:n % 2 == 0|Even number of full crossings, last pass left to right: {x:1} m from the left end.|Odd number of full crossings, last pass right to left: {d} − {r:1} = {x:1} m from the left end.}", "Die gesamte Energie wird zu Wärme: Gesamtweg auf dem rauen Abschnitt s = (h + v₀²/2g)/μ = {s:1} m = {n}·{d} + {r:1}. {if:n % 2 == 0|Gerade Anzahl voller Überquerungen, letzte Fahrt von links nach rechts: {x:1} m vom linken Ende.|Ungerade Anzahl, letzte Fahrt von rechts nach links: {d} − {r:1} = {x:1} m vom linken Ende.}"]),
      ],
      scenarios: [
        { // k1 kaykay U-rampa, kumlu şerit
          vars: V({ h: { values: [2, 2.5, 3] }, v0: { values: [0] }, mu: { values: [0.1, 0.15, 0.2, 0.25] }, d: { values: [3, 4, 5] } }), where: W,
          figure: (v, f) => cukur(f, { h: v.h, d: v.d, nes: "skate", k: 1.1, etH: ETH(f, v.h), etD: ETD(f, v.d), purEt: MU(f, v.mu) }),
          text: metin("Yamaçları sürtünmesiz kabul edilen bir U-rampada bir kaykaycı, düz tabandan h = {h} m yükseklikteki sol yamaçtan ilk hızsız (v₀ = 0) harekete başlıyor. Düz tabandaki d = {d} m uzunluğunda, kum serpilmiş şeritte kinetik sürtünme katsayısı μ = {mu}, tabanın geri kalanı sürtünmesizdir.",
            "In a U-ramp with frictionless curved sides, a skateboarder starts from rest (v₀ = 0) on the left side, h = {h} m above the flat bottom. On a sand-covered strip d = {d} m long on the bottom the coefficient of kinetic friction is μ = {mu}; the rest of the bottom is frictionless.",
            "In einer U-Rampe mit reibungsfreien gekrümmten Seiten startet eine Skaterin aus der Ruhe (v₀ = 0) auf der linken Seite, h = {h} m über dem ebenen Boden. Auf einem d = {d} m langen, mit Sand bestreuten Streifen beträgt die Gleitreibungszahl μ = {mu}; der übrige Boden ist reibungsfrei."),
        },
        { // k2 depo: iki eğri kayma oluğu arasında lastik paspas, koli
          vars: V({ h: { values: [1.5, 2, 2.5] }, v0: { values: [0] }, mu: { values: [0.3, 0.4, 0.5] }, d: { values: [0.8, 1, 1.2] } }), where: W,
          figure: (v, f) => cukur(f, { h: v.h, d: v.d, nes: "crate", k: 0.9, etH: ETH(f, v.h), etD: ETD(f, v.d), purEt: FC(f, "paspas: μ = " + f.n(v.mu), "mat: μ = " + f.n(v.mu), "Matte: μ = " + f.n(v.mu)) }),
          text: metin("Bir kargo deposunda, sürtünmesiz kabul edilen iki eğri kayma oluğu düz bir taban parçasıyla birleştirilmiş ve tabana d = {d} m uzunluğunda lastik paspas serilmiştir. Bir koli, tabandan h = {h} m yükseklikte sol oluğa ilk hızsız bırakılıyor; koli ile paspas arasındaki kinetik sürtünme katsayısı μ = {mu} değerindedir.",
            "In a parcel warehouse, two curved chutes taken as frictionless are joined by a flat section, on which a rubber mat d = {d} m long lies. A parcel is released from rest in the left chute, h = {h} m above the flat section; the coefficient of kinetic friction between parcel and mat is μ = {mu}.",
            "In einem Paketlager sind zwei als reibungsfrei angenommene gekrümmte Rutschen durch ein ebenes Stück verbunden, auf dem eine d = {d} m lange Gummimatte liegt. Ein Paket wird in der linken Rutsche h = {h} m über dem ebenen Stück aus der Ruhe losgelassen; die Gleitreibungszahl zwischen Paket und Matte beträgt μ = {mu}."),
        },
        { // k3 buz kanalında kızak, ilk hızla itiliyor
          vars: V({ h: { values: [2, 3, 4] }, v0: { values: [2, 4, 6] }, mu: { values: [0.2, 0.25, 0.4, 0.5] }, d: { values: [3, 4, 5, 6] } }), where: W,
          figure: (v, f) => cukur(f, { h: v.h, d: v.d, nes: "sled", k: 1.1, zem: "buz", v0: "v₀ = " + f.n(v.v0) + " m/s", etH: ETH(f, v.h), etD: ETD(f, v.d), purEt: MU(f, v.mu) }),
          text: metin("Sürtünmesiz kabul edilen buz kaplı bir kanalın sol yamacında, tabandan h = {h} m yükseklikteki kızak v₀ = {v0} m/s hızla aşağı doğru itiliyor. Kanalın düz tabanında buzun eridiği d = {d} m'lik bölüme kum dökülmüştür; burada kinetik sürtünme katsayısı μ = {mu} değerindedir.",
            "On the left side of an ice-covered channel, taken as frictionless, a sled h = {h} m above the bottom is pushed downhill at v₀ = {v0} m/s. On the flat bottom, sand has been spread on a d = {d} m section where the ice has melted; there the coefficient of kinetic friction is μ = {mu}.",
            "Auf der linken Seite einer vereisten, als reibungsfrei angenommenen Rinne wird ein Schlitten h = {h} m über dem Boden mit v₀ = {v0} m/s abwärts angeschoben. Auf dem ebenen Boden ist auf einem d = {d} m langen Abschnitt, wo das Eis geschmolzen ist, Sand gestreut; dort beträgt die Gleitreibungszahl μ = {mu}."),
        },
        { // k4 buz pistinde hokey pakı, beton şerit
          vars: V({ h: { values: [0.5, 0.6, 0.8] }, v0: { values: [1, 2, 3] }, mu: { values: [0.3, 0.4, 0.5] }, d: { values: [0.5, 0.6, 0.8] } }), where: W,
          figure: (v, f) => cukur(f, { h: v.h, d: v.d, nes: "puck", k: 1, zem: "buz", v0: "v₀ = " + f.n(v.v0) + " m/s", etH: ETH(f, v.h), etD: ETD(f, v.d), purEt: FC(f, "beton: μ = " + f.n(v.mu), "concrete: μ = " + f.n(v.mu), "Beton: μ = " + f.n(v.mu)) }),
          text: metin("Bir buz pistinin kenarındaki oyun alanında, sürtünmesiz kabul edilen buzdan iki eğri yamaç d = {d} m'lik bir beton şeritle birleşiyor. Sol yamaçta, şeridin bulunduğu tabandan h = {h} m yükseklikteki hokey pakına aşağı doğru v₀ = {v0} m/s hız veriliyor; pak ile beton arasındaki kinetik sürtünme katsayısı μ = {mu} değerindedir.",
            "In a play area at the edge of an ice rink, two curved ice slopes, taken as frictionless, are joined by a concrete strip d = {d} m long. A hockey puck on the left slope, h = {h} m above the bottom with the strip, is given a downhill speed of v₀ = {v0} m/s; the coefficient of kinetic friction between puck and concrete is μ = {mu}.",
            "Im Spielbereich am Rand einer Eisbahn verbindet ein d = {d} m langer Betonstreifen zwei gekrümmte, als reibungsfrei angenommene Eishänge. Ein Puck am linken Hang, h = {h} m über dem Boden mit dem Streifen, erhält eine Geschwindigkeit von v₀ = {v0} m/s hangabwärts; die Gleitreibungszahl zwischen Puck und Beton beträgt μ = {mu}."),
        },
        { // k5 kayakçı: iki karlı yamaç, tabanda karı kalkmış toprak (sürtünme kuvveti → μ hesaplanır)
          vars: V({ m: { values: [40, 50, 60] }, h: { values: [5, 6, 8] }, v0: { values: [0] }, fs: { values: [80, 100, 120, 150] }, mu: "fs / (m * 10)", d: { values: [6, 8, 10, 12] } }), where: [...W, isInt("mu", 2)],
          figure: (v, f) => cukur(f, { h: v.h, d: v.d, nes: "sled", k: 1.1, zem: "kar", etH: ETH(f, v.h), etD: ETD(f, v.d), purEt: FC(f, "toprak: " + f.n(v.fs) + " N", "bare soil: " + f.n(v.fs) + " N", "Erde: " + f.n(v.fs) + " N"), alt: FC(f, "kızak + çocuk: " + f.n(v.m) + " kg", "sled + child: " + f.n(v.m) + " kg", "Schlitten + Kind: " + f.n(v.m) + " kg") }),
          text: metin("Karla kaplı bir vadide iki yamaç sürtünmesiz kabul ediliyor; vadinin düz tabanında karı kalkmış d = {d} m'lik bir toprak bölüm vardır. Kızağıyla birlikte kütlesi {m} kg olan bir çocuk, tabandan h = {h} m yükseklikteki sol yamaçtan ilk hızsız (v₀ = 0) kayıyor. Toprak bölümde kızağa {fs} N büyüklüğünde sabit sürtünme kuvveti etki ediyor (μ = f/(m·g)).",
            "In a snowy valley the two slopes are taken as frictionless; on the flat valley floor there is a bare patch of soil d = {d} m long. A child, whose mass together with the sled is {m} kg, slides from rest (v₀ = 0) down the left slope from h = {h} m above the floor. On the bare soil a constant friction force of {fs} N acts on the sled (μ = f/(m·g)).",
            "In einem verschneiten Tal gelten die beiden Hänge als reibungsfrei; auf dem ebenen Talboden liegt ein d = {d} m langes schneefreies Erdstück. Ein Kind, das zusammen mit dem Schlitten {m} kg wiegt, rutscht aus der Ruhe (v₀ = 0) vom linken Hang aus h = {h} m Höhe. Auf dem Erdstück wirkt eine konstante Reibungskraft von {fs} N auf den Schlitten (μ = F_R/(m·g))."),
        },
      ],
    });
  }

  // =====================================================================================
  // Aile "e12b-yay-baglama" (12 | enerji | kolay, orta, zor, açık): paralel ve seri bağlı yaylar, kesilen yay —
  // eşdeğer yay sabiti ve esneklik potansiyel enerjisi (FİZ.12.2.2, FİZ.12.2.3)
  // =====================================================================================
  // Şekil yardımcıları. Yay boyları kuvvet/uzama ile orantılı çizilmez (uzama metinde); etiketler halo'lu.
  const YB = {
    // otomobil gövdesi ön ve arka aks üzerindeki yaylarda (yandan; her aksta iki tekerlek). o: {k, M, x (sıkışma etiketi), alt}
    amortisor(f, o) {
      const s = f.svg(340, 206), yz = 172, ya = 142, yg = 98;
      s.add(f.zemin("beton", 20, 320, yz), f.circle(90, yz - 17, 17), f.circle(250, yz - 17, 17), f.dot(90, yz - 17, 3), f.dot(250, yz - 17, 3));
      s.add(f.line(90, yz - 17, 90, ya), f.line(250, yz - 17, 250, ya), f.line(76, ya, 104, ya, "ln thick"), f.line(236, ya, 264, ya, "ln thick"));
      s.add(f.yayCiz(90, ya, 90, yg, 7, 9), f.yayCiz(250, ya, 250, yg, 7, 9));
      s.add(f.poly([[46, yg], [294, yg], [294, 72], [232, 66], [206, 38], [122, 38], [98, 66], [46, 72]]), f.line(164, 40, 164, 66, "thin"));
      s.add(H(f, 112, (ya + yg) / 2, o.k, { a: "start" }), H(f, 272, (ya + yg) / 2, o.k, { a: "start" }), H(f, 170, 84, o.M));
      if (o.x) s.add(f.dimV(30, yg, yg + 16, "", true, false), H(f, 26, yg - 10, o.x, { a: "start" }));
      if (o.alt) s.add(H(f, 170, 198, o.alt, { cls: "mut" }));
      return s;
    },
    // tavandan uç uca (seri) iki yay ve asılı kütle. o: {k1, k2, m, alt}
    seri(f, o) {
      const s = f.svg(340, 206), cx = 170;
      s.add(f.tavan(120, 220, 18), f.yayCiz(cx, 18, cx, 78, 8, 8), f.line(cx - 12, 78, cx + 12, 78, "ln thick"), f.yayCiz(cx, 78, cx, 140, 8, 8), f.nesne("weight", cx - 20, 140, 40, 38, ""));
      s.add(H(f, cx + 18, 48, o.k1, { a: "start" }), H(f, cx + 18, 110, o.k2, { a: "start" }), H(f, cx + 28, 166, o.m, { a: "start" }));
      if (o.alt) s.add(H(f, 170, 198, o.alt, { cls: "mut" }));
      return s;
    },
    // yatak/platform kesiti: altta çerçeve, üstte yüzey, aralarında n yay; üstte yatan kişi ya da düşen sandık. o: {et (yay yazısı), kisi, yuk: {et, h (yükseklik etiketi)}, alt}
    yatak(f, o) {
      const s = f.svg(340, 232), yb = 182, yt = 132, x1 = 40, x2 = 300, n = o.n || 9;
      s.add(f.ground(x1 - 10, x2 + 10, yb + 6), f.rect(x1, yb - 6, x2 - x1, 12), f.rect(x1, yt - 6, x2 - x1, 8, "liq2"));
      for (let i = 0; i < n; i++) { const x = x1 + 14 + (i * (x2 - x1 - 28)) / (n - 1); s.add(f.yayCiz(x, yb - 6, x, yt + 2, 6, 6)); }
      s.add(H(f, 170, yb + 20, o.et, { cls: "mut" }));
      if (o.kisi) s.add(f.rect(92, yt - 20, 150, 14, "obj", 6), f.circle(254, yt - 14, 9), H(f, 160, yt - 34, o.kisi));
      if (o.yuk) { const yy = 26; s.add(f.nesne("crate", 150, yy, 40, 34, ""), H(f, 206, yy + 16, o.yuk.et, { a: "start" }), f.dimV(128, yy + 34, yt - 6, o.yuk.h, true, true), f.line(118, yy + 34, 150, yy + 34, "dash")); }
      if (o.alt) s.add(H(f, 170, 224, o.alt, { cls: "mut" }));
      return s;
    },
    // kesilen yay: solda bütün yay (kesim noktaları kesikli), sağda bir parçaya asılı kütle. o: {k, n (parça sayısı), m, x0 (bütün yaydaki uzama etiketi; isteğe bağlı), alt}
    kesme(f, o) {
      const s = f.svg(340, 210), L = 120, n = o.n || 2;
      s.add(f.tavan(40, 120, 20), f.yayCiz(80, 20, 80, 20 + L, 12, 8), H(f, 96, 20 + L / (2 * n), o.k, { a: "start" }));
      for (let i = 1; i < n; i++) { const y = 20 + (L * i) / n; s.add(f.line(56, y, 104, y, "dash"), H(f, 52, y, "✂", { a: "end", cls: "mut" })); }
      if (o.m0) s.add(f.nesne("weight", 62, 20 + L, 36, 34, ""), H(f, 80, 20 + L + 50, o.m0));
      s.add(f.arrow(140, 90, 196, 90, "ln", 8));
      const Lp = L / n + 10;
      s.add(f.tavan(220, 300, 20), f.yayCiz(260, 20, 260, 20 + Lp, Math.max(4, Math.round(12 / n)), 8), f.nesne("weight", 242, 20 + Lp, 36, 34, ""), H(f, 260, 20 + Lp + 50, o.m));
      if (o.alt) s.add(H(f, 170, 202, o.alt, { cls: "mut" }));
      return s;
    },
    // iki duvar arasında iki yaya bağlı blok (yatay, sürtünmesiz). o: {k1, k2, m, dx (yer değiştirme etiketi), v (hız etiketi), alt}
    ikiYan(f, o) {
      const s = f.svg(340, 170), yz = 120, bh = 34, xb = o.dx ? 160 : 145, bw = 50, ym = yz - bh / 2;
      s.add(f.zemin("plain", 24, 316, yz), f.duvar(24, yz - 70, yz, -1), f.duvar(316, yz - 70, yz, 1));
      s.add(f.yayCiz(24, ym, xb, ym, 9, 8), f.yayCiz(xb + bw, ym, 316, ym, 9, 8), f.nesne("crate", xb, yz - bh, bw, bh, ""));
      s.add(H(f, (24 + xb) / 2, ym - 22, o.k1), H(f, (xb + bw + 316) / 2, ym - 22, o.k2), H(f, xb + bw / 2, yz + 22, o.m));
      if (o.dx) s.add(f.rect(145, yz - bh, bw, bh, "ghost", 2), f.line(170, yz - bh - 30, 170, yz, "dash"), f.dimH(170, 185, yz - bh - 14, "", false, false), H(f, 192, yz - bh - 24, o.dx, { a: "start" }));
      if (o.v) s.add(f.arrow(xb + 8, yz - bh - 12, xb + bw + 8, yz - bh - 12, "ln", 8), H(f, xb + bw / 2 + 8, yz - bh - 26, o.v, { cls: "b" }));
      if (o.F) s.add(f.line(xb + bw / 2, yz - bh, xb + bw / 2, yz - bh - 50, "thin"), f.arrow(xb + bw / 2, yz - bh - 50, xb + bw / 2 + 44, yz - bh - 50, "acc", 8), H(f, xb + bw / 2 + 50, yz - bh - 50, o.F, { cls: "b", a: "start" }));
      if (o.alt) s.add(H(f, 170, 162, o.alt, { cls: "mut" }));
      return s;
    },
    // tampon: raylı vagon, ön yüzünde iki paralel tampon yayı, karşıda beton duvar. o: {k, m, v, alt}
    tampon(f, o) {
      const s = f.svg(340, 176), yz = 132;
      s.add(f.zemin("ray", 16, 324, yz), f.duvar(318, yz - 90, yz, 1), f.nesne("wagon", 40, yz - 62, 150, 62, ""));
      for (const y of [yz - 50, yz - 26]) s.add(f.yayCiz(190, y, 240, y, 6, 6), f.line(240, y - 8, 240, y + 8, "ln thick"));
      s.add(H(f, 215, yz - 70, o.k), H(f, 115, yz - 36, o.m), f.arrow(80, yz - 82, 150, yz - 82, "ln", 9), H(f, 115, yz - 96, o.v, { cls: "b" }));
      if (o.alt) s.add(H(f, 170, 166, o.alt, { cls: "mut" }));
      return s;
    },
    // yaylı fırlatıcı: üstte bütün yay, altta yarısı; ikisi de x kadar sıkıştırılmış, önlerinde bilye. o: {k, k2, x, m, v1, v2}
    atici(f, o) {
      const s = f.svg(340, 210);
      const panel = (y0, L, et, kEt, vEt) => {
        const yz = y0 + 60, xb = 24 + L;
        return f.ground(20, 320, yz) + f.duvar(24, yz - 40, yz, -1) + f.yayCiz(24, yz - 14, xb, yz - 14, Math.max(4, Math.round(L / 12)), 7) + f.rect(xb, yz - 24, 6, 20, "obj") +
          f.circle(xb + 18, yz - 12, 11) + H(f, 24 + L / 2, yz - 36, kEt) + H(f, xb + 36, yz - 12, o.m, { a: "start" }) + H(f, 230, yz - 34, vEt, { cls: "b", a: "start" }) + H(f, 300, y0 + 4, et, { cls: "mut", a: "end" });
      };
      s.add(panel(10, 110, FC(f, "bütün yay", "whole spring", "ganze Feder"), o.k, o.v1), panel(110, 56, FC(f, "yarısı", "one half", "eine Hälfte"), o.k2, o.v2));
      s.add(H(f, 170, 200, o.x, { cls: "mut" }));
      return s;
    },
  };
  const NM = (f, ad, v) => ad + " = " + f.n(v) + " N/m";
  const KG = (f, ad, v) => ad + " = " + f.n(v) + " kg";

  QB.add({
    id: "fiz12-enerji-yay-baglama-uzama-kolay", subject: "fizik", topic: "enerji", grade: 12, level: 1,
    aile: "e12b-yay-baglama", outcome: "FİZ.12.2.2",
    unit: "cm", decimals: 1,
    scenarios: [
      { // k1 otomobil süspansiyonu: dört tekerlekte dört özdeş yay (paralel)
        vars: { M: { values: [1000, 1200, 1400, 1600] }, k: { values: [20000, 25000, 40000] }, y: "M * 10 / (4 * k) * 100" },
        where: [isInt("y", 1), ...dist(["y", "4 * y", "2 * y", "y / 10", "y / 4"], 1)],
        answer: "y", distractors: ["4 * y", "2 * y", "y / 10", "y / 4"],
        figure: (v, f) => YB.amortisor(f, { k: "k", M: "M = " + f.n(v.M) + " kg", alt: FC(f, "her tekerlekte bir yay: k = " + f.n(v.k) + " N/m", "one spring per wheel: k = " + f.n(v.k) + " N/m", "eine Feder je Rad: k = " + f.n(v.k) + " N/m") }),
        text: X((w) => w("Bir otomobilin yaylar üzerinde duran gövdesinin kütlesi {M} kg'dır. Gövde, her tekerleğin üzerinde bulunan ve yay sabiti {k} N/m olan dört özdeş yay tarafından taşınıyor; ağırlık dört yaya eşit dağılıyor. Gövde yaylar üzerinde dengedeyken yaylar doğal boylarına göre kaç cm sıkışmıştır? (g = 10 m/s²)",
          "The body of a car, resting on its springs, has a mass of {M} kg. It is carried by four identical springs, one above each wheel, each with spring constant {k} N/m, and the weight is shared equally. By how many cm are the springs compressed from their natural length when the body is in equilibrium? (g = 10 m/s²)",
          "Die auf den Federn ruhende Karosserie eines Autos hat die Masse {M} kg. Sie wird von vier gleichen Federn mit der Federkonstante {k} N/m getragen, je eine über jedem Rad; das Gewicht verteilt sich gleichmäßig. Um wie viele cm sind die Federn im Gleichgewicht gegenüber ihrer natürlichen Länge zusammengedrückt? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Dört yay yan yana (paralel) çalışır: k_eş = 4·k = {=4*k} N/m; hepsi aynı x kadar sıkışır.", "The four springs act side by side (in parallel): k_eq = 4·k = {=4*k} N/m; all compress by the same x.", "Die vier Federn wirken nebeneinander (parallel): k_ers = 4·k = {=4*k} N/m; alle werden um dasselbe x gestaucht."),
          w("k_eş·x = M·g ⇒ x = {=M*10}/{=4*k} = {=y/100:3} m = {y} cm.", "k_eq·x = M·g ⇒ x = {=M*10}/{=4*k} = {=y/100:3} m = {y} cm.", "k_ers·x = M·g ⇒ x = {=M*10}/{=4*k} = {=y/100:3} m = {y} cm.")]),
      },
      { // k2 tavandan seri bağlı iki farklı yay, asılı kütle
        vars: { m: { values: [1, 1.5, 2, 3] }, k1: { values: [100, 150, 200, 300] }, k2: { values: [100, 200, 300, 600] }, y: "m * 10 * (1 / k1 + 1 / k2) * 100" },
        where: ["k1 != k2", isInt("y", 1), "y <= 40", ...dist(["y", "m * 10 / (k1 + k2) * 100", "m * 10 / k1 * 100", "m * 10 / k2 * 100", "y / 2"], 1)],
        answer: "y", distractors: ["m * 10 / (k1 + k2) * 100", "m * 10 / k1 * 100", "m * 10 / k2 * 100", "y / 2"],
        figure: (v, f) => YB.seri(f, { k1: NM(f, "k₁", v.k1), k2: NM(f, "k₂", v.k2), m: KG(f, "m", v.m) }),
        text: X((w) => w("Yay sabitleri {k1} N/m ve {k2} N/m olan, kütleleri önemsiz iki yay uç uca eklenerek tavana asılıyor ve alttaki yayın ucuna {m} kg kütleli bir cisim takılıyor. Cisim dengedeyken yay sisteminin toplam uzaması kaç cm'dir? (g = 10 m/s²)",
          "Two light springs with spring constants {k1} N/m and {k2} N/m are joined end to end and hung from the ceiling, and a {m} kg mass is attached to the end of the lower spring. What is the total extension of the spring system, in cm, when the mass is in equilibrium? (g = 10 m/s²)",
          "Zwei leichte Federn mit den Federkonstanten {k1} N/m und {k2} N/m werden hintereinander an die Decke gehängt, und an das Ende der unteren Feder wird eine Masse von {m} kg gehängt. Wie groß ist die Gesamtverlängerung des Federsystems in cm im Gleichgewicht? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Seri bağlı yayların her birinde aynı kuvvet vardır: F = m·g = {=m*10} N. Uzamalar: x₁ = F/k₁, x₂ = F/k₂.", "Springs in series carry the same force: F = m·g = {=m*10} N. Extensions: x₁ = F/k₁, x₂ = F/k₂.", "In Reihe geschaltete Federn tragen dieselbe Kraft: F = m·g = {=m*10} N. Verlängerungen: x₁ = F/k₁, x₂ = F/k₂."),
          w("x = {=m*10}/{k1} + {=m*10}/{k2} = {=y/100:3} m = {y} cm. (Eşdeğer: 1/k_eş = 1/k₁ + 1/k₂)", "x = {=m*10}/{k1} + {=m*10}/{k2} = {=y/100:3} m = {y} cm. (Equivalent: 1/k_eq = 1/k₁ + 1/k₂)", "x = {=m*10}/{k1} + {=m*10}/{k2} = {=y/100:3} m = {y} cm. (Ersatz: 1/k_ers = 1/k₁ + 1/k₂)")]),
      },
      { // k3 yaylı yatak: kişinin ağırlığı n yaya eşit dağılıyor
        vars: { m: { values: [50, 60, 70, 80] }, n: { values: [40, 50, 70, 100] }, k: { values: [200, 250, 400] }, y: "m * 10 / (n * k) * 100" },
        where: [isInt("y", 1), "y >= 1", ...dist(["y", "m * 10 / k * 100", "m / (n * k) * 100", "y * 2", "y / 2"], 1)],
        answer: "y", distractors: ["m * 10 / k * 100", "m / (n * k) * 100", "y * 2", "y / 2"],
        figure: (v, f) => YB.yatak(f, { kisi: KG(f, "m", v.m), et: FC(f, v.n + " yay taşıyor, her biri k = " + f.n(v.k) + " N/m", v.n + " springs carry the load, each k = " + f.n(v.k) + " N/m", v.n + " Federn tragen, je k = " + f.n(v.k) + " N/m") }),
        text: X((w) => w("Kütlesi {m} kg olan bir kişi yaylı bir yatağa uzanıyor. Kişinin ağırlığı, her birinin yay sabiti {k} N/m olan {n} özdeş yaya eşit olarak dağılıyor. Yaylar kaç cm sıkışır? (g = 10 m/s²)",
          "A person of mass {m} kg lies down on a spring mattress. The person's weight is shared equally by {n} identical springs, each with spring constant {k} N/m. By how many cm are the springs compressed? (g = 10 m/s²)",
          "Eine Person der Masse {m} kg legt sich auf eine Federkernmatratze. Ihr Gewicht verteilt sich gleichmäßig auf {n} gleiche Federn mit je der Federkonstante {k} N/m. Um wie viele cm werden die Federn zusammengedrückt? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Yaylar yan yana (paralel): k_eş = n·k = {n}·{k} = {=n*k} N/m.", "The springs are side by side (parallel): k_eq = n·k = {n}·{k} = {=n*k} N/m.", "Die Federn sind parallel: k_ers = n·k = {n}·{k} = {=n*k} N/m."),
          w("x = m·g/k_eş = {=m*10}/{=n*k} = {=y/100:3} m = {y} cm.", "x = m·g/k_eq = {=m*10}/{=n*k} = {=y/100:3} m = {y} cm.", "x = m·g/k_ers = {=m*10}/{=n*k} = {=y/100:3} m = {y} cm.")]),
      },
      { // k4 yay iki eşit parçaya kesiliyor; bir parçaya kütle asılıyor
        vars: { k: { values: [200, 300, 400, 600] }, m: { values: [0.6, 1, 1.2, 2, 3] }, y: "m * 10 / (2 * k) * 100" },
        where: [isInt("y", 1), "y >= 1", ...dist(["y", "m * 10 / k * 100", "2 * m * 10 / k * 100", "m * 10 / (4 * k) * 100", "m / (2 * k) * 100"], 1)],
        answer: "y", distractors: ["m * 10 / k * 100", "2 * m * 10 / k * 100", "m * 10 / (4 * k) * 100", "m / (2 * k) * 100"],
        figure: (v, f) => YB.kesme(f, { k: NM(f, "k", v.k), n: 2, m: KG(f, "m", v.m) }),
        text: X((w) => w("Yay sabiti {k} N/m olan bir yay tam ortasından kesilerek iki eşit parçaya ayrılıyor. Parçalardan biri tavana asılıp ucuna {m} kg kütleli bir cisim takılıyor. Cisim dengedeyken bu yay parçası kaç cm uzamıştır? (g = 10 m/s²)",
          "A spring with spring constant {k} N/m is cut exactly in the middle into two equal pieces. One piece is hung from the ceiling and a {m} kg mass is attached to its end. By how many cm has this piece stretched when the mass is in equilibrium? (g = 10 m/s²)",
          "Eine Feder mit der Federkonstante {k} N/m wird genau in der Mitte in zwei gleiche Stücke geschnitten. Ein Stück wird an die Decke gehängt, und an sein Ende wird eine Masse von {m} kg gehängt. Um wie viele cm hat sich dieses Stück im Gleichgewicht verlängert? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Bütün yay, uç uca eklenmiş iki yarım yay gibidir: 1/k = 1/k' + 1/k' ⇒ yarım yayın sabiti k' = 2·k = {=2*k} N/m (kısa yay daha serttir).", "The whole spring is like two half springs in series: 1/k = 1/k' + 1/k' ⇒ a half spring has k' = 2·k = {=2*k} N/m (a shorter spring is stiffer).", "Die ganze Feder entspricht zwei halben Federn in Reihe: 1/k = 1/k' + 1/k' ⇒ eine halbe Feder hat k' = 2·k = {=2*k} N/m (kürzere Feder ist härter)."),
          w("x = m·g/k' = {=m*10}/{=2*k} = {=y/100:3} m = {y} cm.", "x = m·g/k' = {=m*10}/{=2*k} = {=y/100:3} m = {y} cm.", "x = m·g/k' = {=m*10}/{=2*k} = {=y/100:3} m = {y} cm.")]),
      },
      { // k5 iki duvar arasında iki yaya bağlı blok; x kadar kaydırılınca geri getirici kuvvet (model değişir: kuvvet sorulur)
        vars: { k1: { values: [100, 200, 300] }, k2: { values: [150, 250, 400] }, xc: { values: [4, 5, 8, 10] }, y: "(k1 + k2) * xc / 100" },
        where: [isInt("y", 1), ...dist(["y", "abs(k1 - k2) * xc / 100", "k1 * xc / 100", "k1 * k2 / (k1 + k2) * xc / 100", "(k1 + k2) * xc"], 1)],
        answer: "y", unit: "N", distractors: ["abs(k1 - k2) * xc / 100", "k1 * xc / 100", "k1 * k2 / (k1 + k2) * xc / 100", "(k1 + k2) * xc"],
        figure: (v, f) => YB.ikiYan(f, { k1: NM(f, "k₁", v.k1), k2: NM(f, "k₂", v.k2), m: FC(f, "blok", "block", "Klotz"), dx: "x = " + f.n(v.xc) + " cm" }),
        text: X((w) => w("Sürtünmesiz yatay bir rayda bir blok, iki yanındaki duvarlara yay sabitleri {k1} N/m ve {k2} N/m olan iki yayla bağlıdır; blok denge konumundayken iki yay da doğal boyundadır. Blok sağa doğru {xc} cm çekilip tutuluyor. Bırakıldığı anda yayların bloğa uyguladığı toplam kuvvet kaç N'dur?",
          "On a frictionless horizontal track, a block is connected to the walls on either side by two springs with spring constants {k1} N/m and {k2} N/m; at the equilibrium position both springs have their natural length. The block is pulled {xc} cm to the right and held. At the instant it is released, what is the total force, in N, exerted on the block by the springs?",
          "Auf einer reibungsfreien waagerechten Schiene ist ein Klotz mit zwei Federn der Federkonstanten {k1} N/m und {k2} N/m an den Wänden zu beiden Seiten befestigt; in der Gleichgewichtslage haben beide Federn ihre natürliche Länge. Der Klotz wird um {xc} cm nach rechts gezogen und festgehalten. Welche Gesamtkraft in N üben die Federn im Moment des Loslassens auf den Klotz aus?")),
        steps: X((w) => [
          w("Sol yay {xc} cm uzar ve bloğu sola çeker; sağ yay {xc} cm sıkışır ve bloğu yine sola iter. Kuvvetler aynı yönde toplanır (paralel bağlama gibi): k_eş = k₁ + k₂ = {=k1+k2} N/m.", "The left spring stretches by {xc} cm and pulls the block left; the right spring is compressed by {xc} cm and also pushes it left. The forces add (like a parallel connection): k_eq = k₁ + k₂ = {=k1+k2} N/m.", "Die linke Feder wird um {xc} cm gedehnt und zieht den Klotz nach links; die rechte wird um {xc} cm gestaucht und drückt ihn ebenfalls nach links. Die Kräfte addieren sich (wie parallel): k_ers = k₁ + k₂ = {=k1+k2} N/m."),
          w("F = k_eş·x = {=k1+k2}·{=xc/100} = {y} N (denge konumuna doğru).", "F = k_eq·x = {=k1+k2}·{=xc/100} = {y} N (towards the equilibrium position).", "F = k_ers·x = {=k1+k2}·{=xc/100} = {y} N (zur Gleichgewichtslage hin).")]),
      },
    ],
  });

  QB.add({
    id: "fiz12-enerji-yay-baglama-sabit-orta", subject: "fizik", topic: "enerji", grade: 12, level: 2,
    aile: "e12b-yay-baglama", outcome: "FİZ.12.2.2",
    unit: "N/m", decimals: 0,
    scenarios: [
      { // k1 süspansiyon: istenen sıkışma için tek yayın sabiti
        vars: { M: { values: [1000, 1200, 1500, 1600] }, xc: { values: [8, 10, 12, 15, 16, 20] }, y: "M * 10 / (4 * xc / 100)" },
        where: [isInt("y"), ...dist(["y", "4 * y", "2 * y", "y / 10", "y * 100"])],
        answer: "y", distractors: ["4 * y", "2 * y", "y / 10", "y * 100"],
        figure: (v, f) => YB.amortisor(f, { k: "k = ?", M: "M = " + f.n(v.M) + " kg", alt: FC(f, "sıkışma: " + f.n(v.xc) + " cm", "compression: " + f.n(v.xc) + " cm", "Stauchung: " + f.n(v.xc) + " cm") }),
        text: X((w) => w("Kütlesi {M} kg olan bir otomobil gövdesi, her tekerleğin üzerinde bir tane olmak üzere dört özdeş yay üzerinde duracaktır; ağırlık dört yaya eşit dağılır. Gövde dengedeyken yayların doğal boylarına göre {xc} cm sıkışması isteniyor. Her bir yayın yay sabiti kaç N/m olmalıdır? (g = 10 m/s²)",
          "A car body of mass {M} kg is to rest on four identical springs, one above each wheel; the weight is shared equally. When the body is in equilibrium the springs should be compressed by {xc} cm from their natural length. What must the spring constant of each spring be, in N/m? (g = 10 m/s²)",
          "Eine Karosserie der Masse {M} kg soll auf vier gleichen Federn ruhen, je eine über jedem Rad; das Gewicht verteilt sich gleichmäßig. Im Gleichgewicht sollen die Federn um {xc} cm gegenüber ihrer natürlichen Länge gestaucht sein. Wie groß muss die Federkonstante jeder Feder in N/m sein? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Her yay ağırlığın dörtte birini taşır: F = M·g/4 = {=M*10/4} N; sıkışma x = {xc} cm = {=xc/100} m.", "Each spring carries a quarter of the weight: F = M·g/4 = {=M*10/4} N; compression x = {xc} cm = {=xc/100} m.", "Jede Feder trägt ein Viertel des Gewichts: F = M·g/4 = {=M*10/4} N; Stauchung x = {xc} cm = {=xc/100} m."),
          w("k = F/x = {=M*10/4}/{=xc/100} = {y} N/m.", "k = F/x = {=M*10/4}/{=xc/100} = {y} N/m.", "k = F/x = {=M*10/4}/{=xc/100} = {y} N/m.")]),
      },
      { // k2 seri iki yay: toplam uzamadan ikinci yayın sabiti
        vars: { m: { values: [1, 2, 3] }, k1: { values: [100, 200, 300, 600] }, k2: { values: [100, 150, 200, 300, 600] }, xc: "m * 10 * (1 / k1 + 1 / k2) * 100", y: "k2" },
        where: ["k1 != k2", isInt("xc"), "xc <= 40", ...dist(["y", "k1 + k2", "m * 10 / (xc / 100)", "k1", "2 * m * 10 / (xc / 100)"])],
        answer: "y", distractors: ["k1 + k2", "m * 10 / (xc / 100)", "k1", "2 * m * 10 / (xc / 100)"],
        figure: (v, f) => YB.seri(f, { k1: NM(f, "k₁", v.k1), k2: "k₂ = ?", m: KG(f, "m", v.m), alt: FC(f, "toplam uzama: " + f.n(v.xc) + " cm", "total extension: " + f.n(v.xc) + " cm", "Gesamtverlängerung: " + f.n(v.xc) + " cm") }),
        text: X((w) => w("Kütlesi önemsiz iki yay uç uca eklenip tavana asılıyor; üstteki yayın yay sabiti {k1} N/m'dir. Alttaki yayın ucuna {m} kg kütleli bir cisim takıldığında yay sisteminin toplam uzaması {xc} cm oluyor. Alttaki yayın yay sabiti kaç N/m'dir? (g = 10 m/s²)",
          "Two light springs are joined end to end and hung from the ceiling; the upper spring has a spring constant of {k1} N/m. When a {m} kg mass is attached to the lower spring, the total extension of the system is {xc} cm. What is the spring constant of the lower spring, in N/m? (g = 10 m/s²)",
          "Zwei leichte Federn werden hintereinander an die Decke gehängt; die obere hat die Federkonstante {k1} N/m. Hängt man an die untere Feder eine Masse von {m} kg, verlängert sich das System insgesamt um {xc} cm. Wie groß ist die Federkonstante der unteren Feder in N/m? (g = 10 m/s²)")),
        steps: X((w) => [
          w("İki yayda da kuvvet F = m·g = {=m*10} N. Üst yayın uzaması x₁ = {=m*10}/{k1} = {=m*10/k1*100:1} cm.", "Both springs carry F = m·g = {=m*10} N. Upper spring: x₁ = {=m*10}/{k1} = {=m*10/k1*100:1} cm.", "Beide Federn tragen F = m·g = {=m*10} N. Obere Feder: x₁ = {=m*10}/{k1} = {=m*10/k1*100:1} cm."),
          w("Alt yay: x₂ = {xc} − {=m*10/k1*100:1} = {=xc-m*10/k1*100:1} cm ⇒ k₂ = F/x₂ = {=m*10}/{=(xc-m*10/k1*100)/100:3} = {y} N/m.", "Lower spring: x₂ = {xc} − {=m*10/k1*100:1} = {=xc-m*10/k1*100:1} cm ⇒ k₂ = F/x₂ = {=m*10}/{=(xc-m*10/k1*100)/100:3} = {y} N/m.", "Untere Feder: x₂ = {xc} − {=m*10/k1*100:1} = {=xc-m*10/k1*100:1} cm ⇒ k₂ = F/x₂ = {=m*10}/{=(xc-m*10/k1*100)/100:3} = {y} N/m.")]),
      },
      { // k3 yatak: kaç yayın yükü taşıdığı (sayı)
        vars: { m: { values: [50, 60, 70, 80] }, k: { values: [200, 250, 400, 500] }, xc: { values: [2, 4, 5, 8] }, y: "m * 10 / (k * xc / 100)" },
        where: [isInt("y"), "y >= 20", "y <= 200", "y % 4 == 0", ...dist(["y", "2 * y", "y / 2", "4 * y", "y / 4"])],
        answer: "y", unit: "", distractors: ["2 * y", "y / 2", "4 * y", "y / 4"],
        figure: (v, f) => YB.yatak(f, { kisi: KG(f, "m", v.m), et: FC(f, "n = ? yay, her biri k = " + f.n(v.k) + " N/m", "n = ? springs, each k = " + f.n(v.k) + " N/m", "n = ? Federn, je k = " + f.n(v.k) + " N/m"), alt: FC(f, "sıkışma: " + f.n(v.xc) + " cm", "compression: " + f.n(v.xc) + " cm", "Stauchung: " + f.n(v.xc) + " cm") }),
        text: X((w) => w("Kütlesi {m} kg olan bir kişi, yay sabiti {k} N/m olan özdeş yaylardan yapılmış bir yatağa uzanınca yaylar {xc} cm sıkışıyor. Kişinin ağırlığının, sıkışan yaylara eşit dağıldığı kabul edilirse ağırlığı kaç yay taşımaktadır? (g = 10 m/s²)",
          "When a person of mass {m} kg lies on a mattress made of identical springs with spring constant {k} N/m, the springs are compressed by {xc} cm. If the weight is shared equally by the compressed springs, how many springs carry it? (g = 10 m/s²)",
          "Legt sich eine Person der Masse {m} kg auf eine Matratze aus gleichen Federn mit der Federkonstante {k} N/m, werden die Federn um {xc} cm gestaucht. Wie viele Federn tragen das Gewicht, wenn es sich gleichmäßig auf die gestauchten Federn verteilt? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Bir yayın taşıdığı kuvvet: F₁ = k·x = {k}·{=xc/100} = {=k*xc/100} N.", "Force carried by one spring: F₁ = k·x = {k}·{=xc/100} = {=k*xc/100} N.", "Kraft, die eine Feder trägt: F₁ = k·x = {k}·{=xc/100} = {=k*xc/100} N."),
          w("n·F₁ = m·g ⇒ n = {=m*10}/{=k*xc/100} = {y}.", "n·F₁ = m·g ⇒ n = {=m*10}/{=k*xc/100} = {y}.", "n·F₁ = m·g ⇒ n = {=m*10}/{=k*xc/100} = {y}.")]),
      },
      { // k4 yay n eşit parçaya kesiliyor; bütün yayın uzamasından parçanın sabiti
        vars: { m: { values: [0.5, 1, 2] }, xc: { values: [10, 12, 15, 20, 24] }, n: { values: [2, 3, 4] }, y: "n * m * 10 / (xc / 100)" },
        where: [isInt("y"), ...dist(["y", "m * 10 / (xc / 100)", "m * 10 / (xc / 100) / n", "n * n * m * 10 / (xc / 100)", "m / (xc / 100) * n"])],
        answer: "y", distractors: ["m * 10 / (xc / 100)", "m * 10 / (xc / 100) / n", "n * n * m * 10 / (xc / 100)", "m / (xc / 100) * n"],
        figure: (v, f) => YB.kesme(f, { k: "x₀ = " + f.n(v.xc) + " cm", n: v.n, m0: KG(f, "m", v.m), m: "k' = ?" }),
        text: X((w) => w("Tavana asılı bir yaya {m} kg kütleli bir cisim takılınca yay {xc} cm uzuyor. Yay sonra {n} eşit parçaya kesiliyor. Parçalardan birinin yay sabiti kaç N/m'dir? (g = 10 m/s²)",
          "When a {m} kg mass is hung from a spring attached to the ceiling, the spring stretches by {xc} cm. The spring is then cut into {n} equal pieces. What is the spring constant of one piece, in N/m? (g = 10 m/s²)",
          "Hängt man an eine Feder an der Decke eine Masse von {m} kg, verlängert sie sich um {xc} cm. Danach wird die Feder in {n} gleiche Stücke geschnitten. Wie groß ist die Federkonstante eines Stücks in N/m? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Bütün yayın sabiti: k = m·g/x₀ = {=m*10}/{=xc/100} = {=m*10/(xc/100)} N/m.", "Whole spring: k = m·g/x₀ = {=m*10}/{=xc/100} = {=m*10/(xc/100)} N/m.", "Ganze Feder: k = m·g/x₀ = {=m*10}/{=xc/100} = {=m*10/(xc/100)} N/m."),
          w("Bütün yay {n} parçanın seri bağlanmışı gibidir; aynı kuvvetle her parça x₀/{n} uzar ⇒ k' = {n}·k = {y} N/m.", "The whole spring is like {n} pieces in series; under the same force each piece stretches x₀/{n} ⇒ k' = {n}·k = {y} N/m.", "Die ganze Feder entspricht {n} Stücken in Reihe; bei gleicher Kraft dehnt sich jedes um x₀/{n} ⇒ k' = {n}·k = {y} N/m.")]),
      },
      { // k5 iki yan yay: ölçülen kuvvet ve yer değiştirmeden ikinci yayın sabiti
        vars: { k1: { values: [100, 200, 300] }, k2: { values: [150, 250, 400, 500] }, xc: { values: [4, 5, 8, 10] }, F: "(k1 + k2) * xc / 100", y: "k2" },
        where: ["k1 != k2", isInt("F", 1), ...dist(["y", "F / (xc / 100)", "F / (xc / 100) + k1", "k1", "F / (2 * xc / 100)"]), "F / (2 * xc / 100) != k1"],
        answer: "y", distractors: ["F / (xc / 100)", "F / (xc / 100) + k1", "k1", "F / (2 * xc / 100)"],
        figure: (v, f) => YB.ikiYan(f, { k1: NM(f, "k₁", v.k1), k2: "k₂ = ?", m: FC(f, "blok", "block", "Klotz"), dx: "x = " + f.n(v.xc) + " cm", F: "F = " + f.n(v.F) + " N" }),
        text: X((w) => w("Sürtünmesiz yatay bir rayda bir blok, iki yanındaki duvarlara iki yayla bağlıdır; denge konumunda iki yay da doğal boyundadır. Sol yayın yay sabiti {k1} N/m'dir. Bloğu sağa {xc} cm çekilmiş hâlde tutmak için {F} N'luk yatay kuvvet gerekiyor. Sağdaki yayın yay sabiti kaç N/m'dir?",
          "On a frictionless horizontal track, a block is connected to the walls on either side by two springs; at equilibrium both have their natural length. The left spring has a spring constant of {k1} N/m. A horizontal force of {F} N is needed to hold the block {xc} cm to the right of equilibrium. What is the spring constant of the right spring, in N/m?",
          "Auf einer reibungsfreien waagerechten Schiene ist ein Klotz mit zwei Federn an den Wänden zu beiden Seiten befestigt; im Gleichgewicht haben beide ihre natürliche Länge. Die linke Feder hat die Federkonstante {k1} N/m. Um den Klotz {xc} cm rechts der Gleichgewichtslage festzuhalten, ist eine waagerechte Kraft von {F} N nötig. Wie groß ist die Federkonstante der rechten Feder in N/m?")),
        steps: X((w) => [
          w("Sol yay uzar, sağ yay sıkışır; ikisi de bloğu sola iter: F = (k₁ + k₂)·x.", "The left spring stretches, the right one is compressed; both push the block left: F = (k₁ + k₂)·x.", "Die linke Feder wird gedehnt, die rechte gestaucht; beide drücken den Klotz nach links: F = (k₁ + k₂)·x."),
          w("k₁ + k₂ = {F}/{=xc/100} = {=F/(xc/100)} N/m ⇒ k₂ = {=F/(xc/100)} − {k1} = {y} N/m.", "k₁ + k₂ = {F}/{=xc/100} = {=F/(xc/100)} N/m ⇒ k₂ = {=F/(xc/100)} − {k1} = {y} N/m.", "k₁ + k₂ = {F}/{=xc/100} = {=F/(xc/100)} N/m ⇒ k₂ = {=F/(xc/100)} − {k1} = {y} N/m.")]),
      },
    ],
  });

  QB.add({
    id: "fiz12-enerji-yay-baglama-enerji-zor", subject: "fizik", topic: "enerji", grade: 12, level: 3,
    aile: "e12b-yay-baglama", outcome: "FİZ.12.2.3",
    unit: "J", decimals: 0,
    scenarios: [
      { // k1 süspansiyon: dört yayda depolanan toplam enerji
        vars: { M: { values: [1000, 1200, 1600] }, k: { values: [20000, 25000, 40000] }, x: "M * 10 / (4 * k)", y: "4 * k * x * x / 2" },
        where: [isInt("y"), ...dist(["y", "2 * y", "y / 2", "y / 4", "4 * y"])],
        answer: "y", distractors: ["2 * y", "y / 2", "y / 4", "4 * y"],
        figure: (v, f) => YB.amortisor(f, { k: "k", M: "M = " + f.n(v.M) + " kg", alt: FC(f, "her tekerlekte bir yay: k = " + f.n(v.k) + " N/m", "one spring per wheel: k = " + f.n(v.k) + " N/m", "eine Feder je Rad: k = " + f.n(v.k) + " N/m") }),
        text: X((w) => w("Kütlesi {M} kg olan bir otomobil gövdesi, her tekerleğin üzerindeki, yay sabiti {k} N/m olan dört özdeş yay üzerinde dengededir; ağırlık dört yaya eşit dağılır. Dört yayda depolanan toplam esneklik potansiyel enerjisi kaç J'dür? (g = 10 m/s²)",
          "A car body of mass {M} kg is in equilibrium on four identical springs, one above each wheel, each with spring constant {k} N/m; the weight is shared equally. What is the total elastic potential energy, in J, stored in the four springs? (g = 10 m/s²)",
          "Eine Karosserie der Masse {M} kg ist auf vier gleichen Federn mit je {k} N/m, eine über jedem Rad, im Gleichgewicht; das Gewicht verteilt sich gleichmäßig. Wie groß ist die in den vier Federn gespeicherte Spannenergie insgesamt in J? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Sıkışma: 4·k·x = M·g ⇒ x = {=M*10}/{=4*k} = {x:3} m.", "Compression: 4·k·x = M·g ⇒ x = {=M*10}/{=4*k} = {x:3} m.", "Stauchung: 4·k·x = M·g ⇒ x = {=M*10}/{=4*k} = {x:3} m."),
          w("E = 4·(½·k·x²) = 2·{k}·{x:3}² = {y} J.", "E = 4·(½·k·x²) = 2·{k}·{x:3}² = {y} J.", "E = 4·(½·k·x²) = 2·{k}·{x:3}² = {y} J.")]),
      },
      { // k2 seri iki yay: üstteki yayda depolanan enerji
        vars: { m: { values: [2, 3, 4, 6] }, k1: { values: [100, 200, 300, 600] }, k2: { values: [100, 200, 300, 600] }, y: "pow(m * 10, 2) / (2 * k1)" },
        where: ["k1 != k2", isInt("y", 1), ...dist(["y", "pow(m * 10, 2) / 2 * (1 / k1 + 1 / k2)", "pow(m * 10, 2) / (2 * k2)", "pow(m * 10, 2) / (2 * (k1 + k2))", "pow(m * 10, 2) / k1"], 1)],
        answer: "y", decimals: 1, distractors: ["pow(m * 10, 2) / 2 * (1 / k1 + 1 / k2)", "pow(m * 10, 2) / (2 * k2)", "pow(m * 10, 2) / (2 * (k1 + k2))", "pow(m * 10, 2) / k1"],
        figure: (v, f) => YB.seri(f, { k1: NM(f, "k₁", v.k1), k2: NM(f, "k₂", v.k2), m: KG(f, "m", v.m) }),
        text: X((w) => w("Yay sabitleri {k1} N/m (üstte) ve {k2} N/m (altta) olan, kütleleri önemsiz iki yay uç uca eklenerek tavana asılıyor ve alttaki yaya {m} kg kütleli bir cisim takılıyor. Cisim dengedeyken üstteki yayda depolanan esneklik potansiyel enerjisi kaç J'dür? (g = 10 m/s²)",
          "Two light springs with spring constants {k1} N/m (upper) and {k2} N/m (lower) are joined end to end and hung from the ceiling, and a {m} kg mass is attached to the lower spring. In equilibrium, how much elastic potential energy, in J, is stored in the upper spring? (g = 10 m/s²)",
          "Zwei leichte Federn mit {k1} N/m (oben) und {k2} N/m (unten) werden hintereinander an die Decke gehängt, und an die untere wird eine Masse von {m} kg gehängt. Wie viel Spannenergie in J ist im Gleichgewicht in der oberen Feder gespeichert? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Seri yaylarda her yay aynı kuvveti taşır: F = m·g = {=m*10} N; üst yayın uzaması x₁ = F/k₁ = {=m*10/k1:3} m.", "In series each spring carries the same force: F = m·g = {=m*10} N; the upper spring stretches x₁ = F/k₁ = {=m*10/k1:3} m.", "In Reihe trägt jede Feder dieselbe Kraft: F = m·g = {=m*10} N; die obere dehnt sich um x₁ = F/k₁ = {=m*10/k1:3} m."),
          w("E₁ = ½·k₁·x₁² = F²/(2·k₁) = {=m*m*100}/{=2*k1} = {y} J.", "E₁ = ½·k₁·x₁² = F²/(2·k₁) = {=m*m*100}/{=2*k1} = {y} J.", "E₁ = ½·k₁·x₁² = F²/(2·k₁) = {=m*m*100}/{=2*k1} = {y} J.")]),
      },
      { // k3 yaylı platforma düşen sandık: en büyük sıkışmada depolanan enerji (model değişir: düşme + sıkışma)
        vars: { m: { values: [10, 20, 25, 40] }, h: { values: [0.2, 0.3, 0.5, 0.75] }, n: { values: [4] }, k: { values: [5000, 7500, 10000, 15000] },
          K: "n * k", x: "(m * 10 + sqrt(pow(m * 10, 2) + 2 * K * m * 10 * h)) / K", y: "K * x * x / 2" },
        where: [isInt("x", 2), ...dist(["y", "m * 10 * h", "m * 10 * x", "y / 4", "K * x * x"])],
        answer: "y", distractors: ["m * 10 * h", "m * 10 * x", "y / 4", "K * x * x"],
        figure: (v, f) => YB.yatak(f, { n: 4, et: FC(f, "platform 4 yay üzerinde, her biri k = " + f.n(v.k) + " N/m", "platform on 4 springs, each k = " + f.n(v.k) + " N/m", "Plattform auf 4 Federn, je k = " + f.n(v.k) + " N/m"), yuk: { et: KG(f, "m", v.m), h: "h = " + f.n(v.h) + " m" } }),
        text: X((w) => w("Bir depoda, kütlesi önemsiz bir yük platformu yay sabiti {k} N/m olan dört özdeş yay üzerine oturtulmuştur. Kütlesi {m} kg olan bir sandık, platformun {h} m yukarısından serbest bırakılıyor ve platforma çarpıp onunla birlikte aşağı iniyor. Yaylar en çok sıkıştığı anda dört yayda depolanan toplam esneklik potansiyel enerjisi kaç J'dür? (Hava direnci ve çarpışmadaki kayıplar ihmal ediliyor; g = 10 m/s²)",
          "In a warehouse a light loading platform rests on four identical springs, each with spring constant {k} N/m. A crate of mass {m} kg is released {h} m above the platform, lands on it and moves down with it. At the moment of maximum compression, what is the total elastic potential energy, in J, stored in the four springs? (Ignore air resistance and losses in the impact; g = 10 m/s²)",
          "In einem Lager ruht eine leichte Ladeplattform auf vier gleichen Federn mit je {k} N/m. Eine Kiste der Masse {m} kg wird {h} m über der Plattform losgelassen, landet darauf und bewegt sich mit ihr nach unten. Wie groß ist im Moment der größten Stauchung die in den vier Federn gespeicherte Spannenergie insgesamt in J? (Luftwiderstand und Stoßverluste vernachlässigt; g = 10 m/s²)")),
        steps: X((w) => [
          w("Dört paralel yay: k_eş = 4·{k} = {K} N/m. En büyük sıkışmada sandık anlık durur; sandık h + x kadar alçalmıştır: m·g·(h + x) = ½·k_eş·x².", "Four springs in parallel: k_eq = 4·{k} = {K} N/m. At maximum compression the crate is momentarily at rest, having dropped h + x: m·g·(h + x) = ½·k_eq·x².", "Vier parallele Federn: k_ers = 4·{k} = {K} N/m. Bei größter Stauchung ruht die Kiste kurz und ist um h + x gesunken: m·g·(h + x) = ½·k_ers·x²."),
          w("½·{K}·x² − {=m*10}·x − {=m*10*h} = 0 ⇒ x = {x} m. E = ½·k_eş·x² = m·g·(h + x) = {y} J.", "½·{K}·x² − {=m*10}·x − {=m*10*h} = 0 ⇒ x = {x} m. E = ½·k_eq·x² = m·g·(h + x) = {y} J.", "½·{K}·x² − {=m*10}·x − {=m*10*h} = 0 ⇒ x = {x} m. E = ½·k_ers·x² = m·g·(h + x) = {y} J.")]),
      },
      { // k4 yarım yaylı fırlatıcı: aynı sıkışmada bilyenin kinetik enerjisi
        vars: { k: { values: [200, 400, 500, 800] }, xc: { values: [4, 5, 10] }, m: { values: [0.02, 0.05] }, y: "2 * k * pow(xc / 100, 2) / 2" },
        where: [isInt("y", 2), ...dist(["y", "y / 2", "y / 4", "2 * y", "4 * y"], 2)],
        answer: "y", decimals: 2, distractors: ["y / 2", "y / 4", "2 * y", "4 * y"],
        figure: (v, f) => YB.atici(f, { k: NM(f, "k", v.k), k2: "k' = ?", m: KG(f, "m", v.m), v1: "", v2: "E_k = ?", x: FC(f, "ikisi de x = " + f.n(v.xc) + " cm sıkıştırılıyor", "both compressed by x = " + f.n(v.xc) + " cm", "beide um x = " + f.n(v.xc) + " cm gestaucht") }),
        text: X((w) => w("Bir oyuncak tabancanın fırlatma yayının yay sabiti {k} N/m'dir. Yay ikiye kesilip yarısı tabancaya yeniden takılıyor; bu yarım yay {xc} cm sıkıştırılıp önüne konan {m} kg kütleli bilye ile serbest bırakılıyor. Sürtünme ihmal edilirse bilye yaydan ayrılırken kinetik enerjisi kaç J'dür?",
          "The launching spring of a toy gun has a spring constant of {k} N/m. The spring is cut in half and one half is put back into the gun; this half spring is compressed by {xc} cm and released with a {m} kg ball in front of it. Ignoring friction, what is the ball's kinetic energy, in J, as it leaves the spring?",
          "Die Abschussfeder einer Spielzeugpistole hat die Federkonstante {k} N/m. Die Feder wird halbiert und eine Hälfte wieder eingebaut; diese halbe Feder wird um {xc} cm gestaucht und mit einer Kugel der Masse {m} kg davor losgelassen. Wie groß ist die kinetische Energie der Kugel in J beim Verlassen der Feder, wenn Reibung vernachlässigt wird?")),
        steps: X((w) => [
          w("Yarım yayın sabiti: bütün yay iki yarının seri bağlanmışıdır ⇒ k' = 2·k = {=2*k} N/m.", "Half spring: the whole spring is two halves in series ⇒ k' = 2·k = {=2*k} N/m.", "Halbe Feder: die ganze Feder besteht aus zwei Hälften in Reihe ⇒ k' = 2·k = {=2*k} N/m."),
          w("Yayın enerjisi bilyenin kinetik enerjisine dönüşür: E_k = ½·k'·x² = ½·{=2*k}·{=xc/100}² = {y} J.", "The spring's energy becomes the ball's kinetic energy: E_k = ½·k'·x² = ½·{=2*k}·{=xc/100}² = {y} J.", "Die Federenergie wird zur kinetischen Energie der Kugel: E_kin = ½·k'·x² = ½·{=2*k}·{=xc/100}² = {y} J.")]),
      },
      { // k5 iki yan yay: blok denge konumundan v ile geçiyor; en büyük yer değiştirmede bir yayın enerjisi
        vars: { m: { values: [0.5, 1, 2] }, v: { values: [1, 2, 3] }, k1: { values: [100, 200, 300] }, k2: { values: [100, 200, 300] },
          A: "v * sqrt(m / (k1 + k2))", y: "k1 * A * A / 2" },
        where: ["k1 != k2", isInt("y", 2), ...dist(["y", "m * v * v / 2", "k2 * A * A / 2", "m * v * v / 4", "k1 * A * A"], 2)],
        answer: "y", decimals: 2, distractors: ["m * v * v / 2", "k2 * A * A / 2", "m * v * v / 4", "k1 * A * A"],
        figure: (v, f) => YB.ikiYan(f, { k1: NM(f, "k₁", v.k1), k2: NM(f, "k₂", v.k2), m: KG(f, "m", v.m), v: "v = " + f.n(v.v) + " m/s" }),
        text: X((w) => w("Sürtünmesiz yatay bir rayda {m} kg kütleli bir blok, iki yanındaki duvarlara yay sabitleri {k1} N/m (sol) ve {k2} N/m (sağ) olan iki yayla bağlıdır; denge konumunda iki yay da doğal boyundadır. Blok denge konumundan {v} m/s süratle geçiyor. Blok anlık durduğunda sol yayda depolanan esneklik potansiyel enerjisi kaç J'dür?",
          "On a frictionless horizontal track a {m} kg block is connected to the walls on either side by two springs with spring constants {k1} N/m (left) and {k2} N/m (right); at equilibrium both have their natural length. The block passes the equilibrium position at {v} m/s. When the block momentarily stops, how much elastic potential energy, in J, is stored in the left spring?",
          "Auf einer reibungsfreien waagerechten Schiene ist ein Klotz der Masse {m} kg mit zwei Federn ({k1} N/m links, {k2} N/m rechts) an den Wänden befestigt; im Gleichgewicht haben beide ihre natürliche Länge. Der Klotz durchläuft die Gleichgewichtslage mit {v} m/s. Wie viel Spannenergie in J ist in der linken Feder gespeichert, wenn der Klotz kurz zur Ruhe kommt?")),
        steps: X((w) => [
          w("İki yay da aynı A kadar şekil değiştirir: ½·m·v² = ½·(k₁ + k₂)·A² ⇒ A² = {m}·{v}²/{=k1+k2} = {=A*A:4} m².", "Both springs deform by the same A: ½·m·v² = ½·(k₁ + k₂)·A² ⇒ A² = {m}·{v}²/{=k1+k2} = {=A*A:4} m².", "Beide Federn verformen sich um dasselbe A: ½·m·v² = ½·(k₁ + k₂)·A² ⇒ A² = {m}·{v}²/{=k1+k2} = {=A*A:4} m²."),
          w("Sol yay: E₁ = ½·k₁·A² = ½·{k1}·{=A*A:4} = {y} J (kinetik enerji yaylara k₁ : k₂ oranında paylaşılır).", "Left spring: E₁ = ½·k₁·A² = ½·{k1}·{=A*A:4} = {y} J (the kinetic energy is shared in the ratio k₁ : k₂).", "Linke Feder: E₁ = ½·k₁·A² = ½·{k1}·{=A*A:4} = {y} J (die kinetische Energie teilt sich im Verhältnis k₁ : k₂ auf).")]),
      },
    ],
  });

  { // fiz12-enerji-yay-baglama-acik: eşdeğer yay sabiti, uzama/sıkışma, depolanan enerji — beş farklı düzenek
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const QK = ["Yay sisteminin eşdeğer yay sabiti kaç N/m'dir?", "What is the equivalent spring constant of the spring system, in N/m?", "Wie groß ist die Ersatzfederkonstante des Federsystems in N/m?"];
    const QE = ["Bu durumda yaylarda depolanan toplam esneklik potansiyel enerjisi kaç J'dür?", "How much elastic potential energy, in J, is stored in the springs altogether in this state?", "Wie viel Spannenergie in J ist in diesem Zustand insgesamt in den Federn gespeichert?"];
    const metin = (tr, en, de) => X((w) => w(tr + " Aşağıdaki soruları cevaplayınız.", en + " Answer the questions below.", de + " Beantworte die folgenden Fragen."));
    const EE = (d) => P("J", "E", d, QE, ["E = ½·k_eş·x² = ½·{K}·{=x/100:3}² = {E:" + d + "} J.", "E = ½·k_eq·x² = ½·{K}·{=x/100:3}² = {E:" + d + "} J.", "E = ½·k_ers·x² = ½·{K}·{=x/100:3}² = {E:" + d + "} J."]);
    QB.add({
      id: "fiz12-enerji-yay-baglama-acik", subject: "fizik", topic: "enerji", grade: 12, level: 2,
      aile: "e12b-yay-baglama", outcome: "FİZ.12.2.3",
      type: "yazili",
      parts: [
        P("N/m", "K", 0, QK, ["Dört yay paralel: k_eş = 4·k = 4·{k} = {K} N/m.", "Four springs in parallel: k_eq = 4·k = 4·{k} = {K} N/m.", "Vier Federn parallel: k_ers = 4·k = 4·{k} = {K} N/m."]),
        P("cm", "x", 1, ["Gövde dengedeyken yaylar kaç cm sıkışmıştır?", "By how many cm are the springs compressed when the body is in equilibrium?", "Um wie viele cm sind die Federn im Gleichgewicht gestaucht?"],
          ["k_eş·x = M·g ⇒ x = {=M*10}/{K} = {=x/100:3} m = {x:1} cm.", "k_eq·x = M·g ⇒ x = {=M*10}/{K} = {=x/100:3} m = {x:1} cm.", "k_ers·x = M·g ⇒ x = {=M*10}/{K} = {=x/100:3} m = {x:1} cm."]),
        EE(0),
      ],
      scenarios: [
        { // k1 süspansiyon (4 paralel)
          vars: { M: { values: [1000, 1200, 1600] }, k: { values: [20000, 25000, 40000] }, K: "4 * k", x: "M * 10 / K * 100", E: "K * pow(x / 100, 2) / 2" },
          where: [isInt("x", 1)],
          figure: (v, f) => YB.amortisor(f, { k: "k", M: "M = " + f.n(v.M) + " kg", alt: FC(f, "her tekerlekte bir yay: k = " + f.n(v.k) + " N/m", "one spring per wheel: k = " + f.n(v.k) + " N/m", "eine Feder je Rad: k = " + f.n(v.k) + " N/m") }),
          text: metin("Kütlesi M = {M} kg olan bir otomobil gövdesi, her tekerleğin üzerinde bir tane bulunan ve her birinin yay sabiti k = {k} N/m olan dört özdeş yay üzerinde dengededir; ağırlık dört yaya eşit dağılır. (g = 10 m/s²)",
            "A car body of mass M = {M} kg is in equilibrium on four identical springs, one above each wheel, each with spring constant k = {k} N/m; the weight is shared equally. (g = 10 m/s²)",
            "Eine Karosserie der Masse M = {M} kg ist auf vier gleichen Federn mit je k = {k} N/m, eine über jedem Rad, im Gleichgewicht; das Gewicht verteilt sich gleichmäßig. (g = 10 m/s²)"),
        },
        { // k2 seri iki yay, asılı kütle
          vars: { m: { values: [1, 2, 3] }, k1: { values: [100, 150, 200, 300] }, k2: { values: [100, 300, 600] }, K: "k1 * k2 / (k1 + k2)", x: "m * 10 / K * 100", E: "K * pow(x / 100, 2) / 2" },
          where: ["k1 != k2", isInt("K"), isInt("x", 1), "x <= 40"],
          figure: (v, f) => YB.seri(f, { k1: NM(f, "k₁", v.k1), k2: NM(f, "k₂", v.k2), m: KG(f, "m", v.m) }),
          text: metin("Yay sabitleri k₁ = {k1} N/m ve k₂ = {k2} N/m olan, kütleleri önemsiz iki yay uç uca eklenip tavana asılıyor ve alttaki yaya m = {m} kg kütleli bir cisim takılıyor. (g = 10 m/s²)",
            "Two light springs with k₁ = {k1} N/m and k₂ = {k2} N/m are joined end to end and hung from the ceiling, and a mass m = {m} kg is attached to the lower one. (g = 10 m/s²)",
            "Zwei leichte Federn mit k₁ = {k1} N/m und k₂ = {k2} N/m werden hintereinander an die Decke gehängt, und an die untere wird eine Masse m = {m} kg gehängt. (g = 10 m/s²)"),
          parts: [
            P("N/m", "K", 0, QK, ["Seri: 1/k_eş = 1/k₁ + 1/k₂ ⇒ k_eş = k₁·k₂/(k₁ + k₂) = {k1}·{k2}/{=k1+k2} = {K} N/m.", "Series: 1/k_eq = 1/k₁ + 1/k₂ ⇒ k_eq = k₁·k₂/(k₁ + k₂) = {k1}·{k2}/{=k1+k2} = {K} N/m.", "Reihe: 1/k_ers = 1/k₁ + 1/k₂ ⇒ k_ers = k₁·k₂/(k₁ + k₂) = {k1}·{k2}/{=k1+k2} = {K} N/m."]),
            P("cm", "x", 1, ["Cisim dengedeyken yay sisteminin toplam uzaması kaç cm'dir?", "What is the total extension of the system, in cm, when the mass is in equilibrium?", "Wie groß ist die Gesamtverlängerung des Systems in cm im Gleichgewicht?"],
              ["x = m·g/k_eş = {=m*10}/{K} = {=x/100:3} m = {x:1} cm (= {=m*10/k1*100:1} cm + {=m*10/k2*100:1} cm).", "x = m·g/k_eq = {=m*10}/{K} = {=x/100:3} m = {x:1} cm (= {=m*10/k1*100:1} cm + {=m*10/k2*100:1} cm).", "x = m·g/k_ers = {=m*10}/{K} = {=x/100:3} m = {x:1} cm (= {=m*10/k1*100:1} cm + {=m*10/k2*100:1} cm)."]),
            EE(2),
          ],
        },
        { // k3 kesilen yayın iki yarısı yan yana (paralel) bağlanıyor
          vars: { k: { values: [100, 150, 200, 250] }, m: { values: [1, 2, 3, 4] }, K: "4 * k", x: "m * 10 / K * 100", E: "K * pow(x / 100, 2) / 2" },
          where: [isInt("x", 1)],
          figure: (v, f) => YB.kesme(f, { k: NM(f, "k", v.k), n: 2, m: FC(f, "iki yarı yan yana: m = " + f.n(v.m) + " kg", "two halves side by side: m = " + f.n(v.m) + " kg", "zwei Hälften nebeneinander: m = " + f.n(v.m) + " kg") }),
          text: metin("Yay sabiti k = {k} N/m olan bir yay tam ortasından kesilerek iki eşit parçaya ayrılıyor. İki parça tavana yan yana asılıyor ve alt uçları hafif bir çubukla birleştirilerek çubuğun ortasına m = {m} kg kütleli bir cisim takılıyor; iki parça eşit uzuyor. (g = 10 m/s²)",
            "A spring with k = {k} N/m is cut exactly in the middle into two equal pieces. The two pieces are hung side by side from the ceiling, their lower ends are joined by a light bar, and a mass m = {m} kg is hung from the middle of the bar; both pieces stretch equally. (g = 10 m/s²)",
            "Eine Feder mit k = {k} N/m wird genau in der Mitte in zwei gleiche Stücke geschnitten. Beide Stücke werden nebeneinander an die Decke gehängt, ihre unteren Enden mit einem leichten Stab verbunden, und in die Mitte des Stabs wird eine Masse m = {m} kg gehängt; beide Stücke dehnen sich gleich. (g = 10 m/s²)"),
          parts: [
            P("N/m", "K", 0, QK, ["Her yarım yayın sabiti 2·k = {=2*k} N/m (bütün yay iki yarının serisidir). Yan yana iki yarım: k_eş = 2·k + 2·k = 4·k = {K} N/m.", "Each half has constant 2·k = {=2*k} N/m (the whole spring is the two halves in series). Two halves side by side: k_eq = 2·k + 2·k = 4·k = {K} N/m.", "Jede Hälfte hat 2·k = {=2*k} N/m (die ganze Feder sind beide Hälften in Reihe). Nebeneinander: k_ers = 2·k + 2·k = 4·k = {K} N/m."]),
            P("cm", "x", 1, ["Cisim dengedeyken yay parçaları kaç cm uzamıştır?", "By how many cm have the pieces stretched when the mass is in equilibrium?", "Um wie viele cm haben sich die Stücke im Gleichgewicht verlängert?"],
              ["x = m·g/k_eş = {=m*10}/{K} = {=x/100:3} m = {x:1} cm.", "x = m·g/k_eq = {=m*10}/{K} = {=x/100:3} m = {x:1} cm.", "x = m·g/k_ers = {=m*10}/{K} = {=x/100:3} m = {x:1} cm."]),
            EE(2),
          ],
        },
        { // k4 vagon tamponu: iki paralel yay, vagon duvara çarpıyor (en büyük sıkışma)
          vars: { m: { values: [2000, 4000, 5000, 8000] }, v: { values: [0.5, 1, 1.5, 2] }, k: { values: [250000, 400000, 500000, 1000000] }, K: "2 * k", x: "v * sqrt(m / K) * 100", E: "m * v * v / 2" },
          where: [isInt("x", 1), "x >= 2", "x <= 30"],
          figure: (v, f) => YB.tampon(f, { k: "k", m: "m = " + f.n(v.m) + " kg", v: "v = " + f.n(v.v) + " m/s", alt: FC(f, "iki tampon yayı, her biri k = " + f.n(v.k) + " N/m", "two buffer springs, each k = " + f.n(v.k) + " N/m", "zwei Pufferfedern, je k = " + f.n(v.k) + " N/m") }),
          text: metin("Kütlesi m = {m} kg olan bir yük vagonu, v = {v} m/s süratle rayın sonundaki beton duvara doğru ilerliyor. Vagonun ön yüzünde, her birinin yay sabiti k = {k} N/m olan iki özdeş tampon yayı yan yana durmaktadır; iki yay birlikte ve eşit sıkışır. Sürtünme ihmal ediliyor.",
            "A goods wagon of mass m = {m} kg moves at v = {v} m/s towards the concrete wall at the end of the track. On its front there are two identical buffer springs side by side, each with k = {k} N/m; both compress together and equally. Friction is ignored.",
            "Ein Güterwagen der Masse m = {m} kg fährt mit v = {v} m/s auf die Betonwand am Gleisende zu. An seiner Front sitzen nebeneinander zwei gleiche Pufferfedern mit je k = {k} N/m; beide werden gemeinsam und gleich gestaucht. Reibung wird vernachlässigt."),
          parts: [
            P("N/m", "K", 0, QK, ["İki tampon yayı paralel: k_eş = 2·k = {K} N/m.", "Two buffer springs in parallel: k_eq = 2·k = {K} N/m.", "Zwei Pufferfedern parallel: k_ers = 2·k = {K} N/m."]),
            P("cm", "x", 1, ["Tampon yayları en çok kaç cm sıkışır?", "What is the maximum compression of the buffer springs, in cm?", "Um wie viele cm werden die Pufferfedern höchstens gestaucht?"],
              ["Vagon durduğunda kinetik enerjinin tamamı yaylardadır: ½·m·v² = ½·k_eş·x² ⇒ x = v·√(m/k_eş) = {v}·√({m}/{K}) = {=x/100:3} m = {x:1} cm.", "When the wagon stops all its kinetic energy is in the springs: ½·m·v² = ½·k_eq·x² ⇒ x = v·√(m/k_eq) = {v}·√({m}/{K}) = {=x/100:3} m = {x:1} cm.", "Wenn der Wagen hält, steckt die ganze kinetische Energie in den Federn: ½·m·v² = ½·k_ers·x² ⇒ x = v·√(m/k_ers) = {v}·√({m}/{K}) = {=x/100:3} m = {x:1} cm."]),
            P("J", "E", 0, ["En büyük sıkışma anında iki yayda depolanan toplam esneklik potansiyel enerjisi kaç J'dür?", "At maximum compression, how much elastic potential energy, in J, is stored in the two springs altogether?", "Wie viel Spannenergie in J ist bei größter Stauchung insgesamt in beiden Federn gespeichert?"],
              ["E = ½·m·v² = ½·{m}·{v}² = {E:0} J (= ½·k_eş·x²).", "E = ½·m·v² = ½·{m}·{v}² = {E:0} J (= ½·k_eq·x²).", "E = ½·m·v² = ½·{m}·{v}² = {E:0} J (= ½·k_ers·x²)."]),
          ],
        },
        { // k5 yaylı yatak: n paralel yay
          vars: { m: { values: [50, 60, 70, 80] }, n: { values: [40, 50, 70, 100] }, k: { values: [200, 250, 400] }, K: "n * k", x: "m * 10 / K * 100", E: "K * pow(x / 100, 2) / 2" },
          where: [isInt("x", 1), "x >= 1"],
          figure: (v, f) => YB.yatak(f, { kisi: KG(f, "m", v.m), et: FC(f, v.n + " yay taşıyor, her biri k = " + f.n(v.k) + " N/m", v.n + " springs carry the load, each k = " + f.n(v.k) + " N/m", v.n + " Federn tragen, je k = " + f.n(v.k) + " N/m") }),
          text: metin("Kütlesi m = {m} kg olan bir kişi yaylı bir yatağa uzanıyor. Kişinin ağırlığı, her birinin yay sabiti k = {k} N/m olan n = {n} özdeş yaya eşit olarak dağılıyor. (g = 10 m/s²)",
            "A person of mass m = {m} kg lies on a spring mattress. The weight is shared equally by n = {n} identical springs, each with k = {k} N/m. (g = 10 m/s²)",
            "Eine Person der Masse m = {m} kg legt sich auf eine Federkernmatratze. Das Gewicht verteilt sich gleichmäßig auf n = {n} gleiche Federn mit je k = {k} N/m. (g = 10 m/s²)"),
          parts: [
            P("N/m", "K", 0, QK, ["n yay paralel: k_eş = n·k = {n}·{k} = {K} N/m.", "n springs in parallel: k_eq = n·k = {n}·{k} = {K} N/m.", "n Federn parallel: k_ers = n·k = {n}·{k} = {K} N/m."]),
            P("cm", "x", 1, ["Yaylar kaç cm sıkışır?", "By how many cm are the springs compressed?", "Um wie viele cm werden die Federn gestaucht?"],
              ["x = m·g/k_eş = {=m*10}/{K} = {=x/100:3} m = {x:1} cm.", "x = m·g/k_eq = {=m*10}/{K} = {=x/100:3} m = {x:1} cm.", "x = m·g/k_ers = {=m*10}/{K} = {=x/100:3} m = {x:1} cm."]),
            EE(1),
          ],
        },
      ],
    });
  }

  // =====================================================================================
  // Aile "e12b-isi-donusum" (12 | enerji | kolay, orta, zor, açık): mekanik enerjinin iç enerjiye dönüşmesi —
  // sürtünme/çarpışmada kaybolan mekanik enerji cismi ısıtır: Q = m·c·ΔT (FİZ.12.2.5; öz ısılar metinde verilir)
  // =====================================================================================
  const ID = {
    // fren: yolda otomobil + büyütülmüş fren diski. o: {v (hız etiketi), m (otomobil etiketi), disk (disk yazısı), egim: {h} (yokuş; varsa otomobil yokuş başında)}
    fren(f, o) {
      const s = f.svg(340, 196), yz = 150;
      if (o.egim) s.add(f.poly([[16, 70], [16, yz], [170, yz]], "thead"), f.line(16, 70, 170, yz, "track"), f.ground(10, 330, yz), f.line(170, yz, 330, yz, "track"), f.dimV(10, 70, yz, o.egim.h, true, true), f.simgeBuyuk("car", 58, 80, 1.6, 27.5));
      else s.add(f.zemin("beton", 16, 330, yz), f.simgeBuyuk("car", 92, yz - 21, 1.8));
      if (o.v) { const x0 = o.egim ? 62 : 60, y0 = o.egim ? 48 : yz - 64; s.add(f.arrow(x0, y0, x0 + 50, y0 + (o.egim ? 26 : 0), "ln", 8), H(f, x0 + 30, y0 - 14, o.v, { cls: "b" })); }
      if (o.m) s.add(H(f, o.egim ? 250 : 92, o.egim ? yz - 15 : yz + 26, o.m, { cls: "mut" }));
      const cx = 266, cy = 62;
      s.add(f.circle(cx, cy, 34), f.circle(cx, cy, 12, "thin"), f.dot(cx, cy, 3));
      for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; s.add(f.circle(cx + 22 * Math.cos(a), cy + 22 * Math.sin(a), 3, "thin")); }
      s.add(f.rect(cx + 22, cy - 16, 14, 32, "obj", 3), H(f, cx, cy + 50, o.disk, { cls: "mut" }));
      return s;
    },
    // şelale: solda yar, üstten akan su, altta havuz. o: {h (yükseklik etiketi), v (üstteki akış hızı etiketi; isteğe bağlı), alt}
    selale(f, o) {
      const s = f.svg(340, 206), yt = 34, yb = 168;
      s.add(f.poly([[16, yt], [120, yt], [128, yb], [16, yb]], "thead"), f.line(16, yt, 120, yt), f.line(120, yt, 128, yb));
      s.add(f.rect(16, yt - 10, 104, 10, "liq"));
      for (const dx of [0, 10, 20]) s.add(f.path(`M120 ${yt - 6 + dx * 0.2} Q${150 + dx} ${yt} ${156 + dx} ${yb - 10}`, "ln"));
      s.add(f.rect(128, yb - 12, 196, 16, "liq"), f.ground(10, 330, yb + 4), f.dimV(300, yt - 4, yb - 12, o.h, true, true), f.line(130, yt - 4, 304, yt - 4, "dash"));
      if (o.v) s.add(f.arrow(60, yt - 22, 110, yt - 22, "ln", 8), H(f, 70, yt - 34 < 8 ? 10 : yt - 34 + 8, o.v, { cls: "b", a: "end" }));
      if (o.alt) s.add(H(f, 170, 196, o.alt, { cls: "mut" }));
      return s;
    },
    // kurşun bilyeli tüp: düşey kapalı tüp, dipte bilyeler, ters çevirme oku. o: {L (boy etiketi), m (bilye etiketi), N (çevirme yazısı)}
    tup(f, o) {
      const s = f.svg(340, 206), x = 130, y1 = 24, y2 = 176, w = 30;
      s.add(f.rect(x, y1, w, y2 - y1, "obj", 6), f.rect(x + 3, y1 + 3, w - 6, y2 - y1 - 6, "thin", 4));
      for (let i = 0; i < 12; i++) s.add(f.circle(x + 8 + (i % 4) * 5, y2 - 8 - Math.floor(i / 4) * 5, 2.4, "dot"));
      s.add(f.dimV(x - 14, y1, y2, o.L, true, true), H(f, x + w + 14, y2 - 14, o.m, { a: "start" }));
      s.add(f.path(`M${x + w + 30} ${y1 + 40} A 40 40 0 0 1 ${x + w + 30} ${y1 + 110}`, "ln"), f.arrow(x + w + 31, y1 + 106, x + w + 26, y1 + 112, "ln", 8), H(f, 236, y1 + 18, o.N));
      return s;
    },
    // çekiç / şahmerdan: zeminde demir blok (ya da kazık), üstte çekiç başı ve aşağı hız oku. o: {mc (çekiç etiketi), v (hız etiketi), h (düşme yüksekliği; şahmerdan), blok (blok etiketi), N}
    cekic(f, o) {
      const s = f.svg(340, 206), yz = 176;
      s.add(f.ground(20, 320, yz), f.rect(120, yz - 34, 100, 34), H(f, 170, yz - 17, o.blok));
      if (o.h) { s.add(f.rect(146, 30, 48, 30), H(f, 170, 45, o.mc), f.line(140, 30, 140, yz - 34, "thin"), f.line(200, 30, 200, yz - 34, "thin"), f.dimV(230, 60, yz - 34, o.h, false, true)); }
      else s.add(f.rect(144, 58, 52, 26, "obj", 3), f.line(196, 71, 290, 40, "ln thick"), H(f, 170, 44, o.mc), f.arrow(170, 92, 170, 126, "ln", 8), H(f, o.kap ? 160 : 180, 110, o.v, { a: o.kap ? "end" : "start", cls: "b" }));
      if (o.N) s.add(H(f, 60, o.kap ? 76 : 100, o.N, { cls: "mut" }));
      if (o.kap) s.add(f.vessel(256, 118, 60, yz - 118, 40), H(f, 286, 104, o.kap));
      return s;
    },
    // mermi: soldan gelen mermi, sağda hedef (çelik levha ya da tahta blok). o: {m, v, hedef ("levha" | "blok"), M (blok etiketi), alt}
    mermi(f, o) {
      const s = f.svg(340, 170), yz = 130, y = 88;
      s.add(f.rect(60, y - 4, 18, 8, "obj", 3), f.arrow(84, y, 140, y, "ln", 8), H(f, 110, y - 16, o.v, { cls: "b" }), H(f, 69, y + 22, o.m));
      if (o.hedef === "blok") s.add(f.zemin(o.zem || "parke", 16, 330, yz), f.nesne("wood", 220, yz - 56, 70, 56, ""), H(f, 255, yz - 72, o.M));
      else s.add(f.ground(16, 330, yz), f.rect(236, 30, 14, yz - 30), f.line(243, 30, 243, 20, "thin"), H(f, 243, 14, o.M));
      if (o.alt) s.add(H(f, 170, 160, o.alt, { cls: "mut" }));
      return s;
    },
    // baraj: solda baraj gölü ve gövdesi, cebri boru, altta türbin + jeneratör. o: {h (düşü etiketi), P (elektrik gücü etiketi), q (debi yazısı)}
    baraj(f, o) {
      const s = f.svg(340, 206), y0 = 36, yt = 152, tx = 214;
      s.add(f.rect(10, y0, 88, 122, "liq"), f.poly([[98, 28], [114, 28], [136, 158], [98, 158]], "thead"), f.ground(10, 330, 172));
      s.add(f.line(100, 112, tx - 14, yt - 10), f.line(100, 124, tx - 16, yt + 2), f.circle(tx, yt, 18), f.dot(tx, yt, 3));
      for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3 + 0.3; s.add(f.line(tx + 4 * Math.cos(a), yt + 4 * Math.sin(a), tx + 16 * Math.cos(a), yt + 16 * Math.sin(a), "thin")); }
      s.add(f.line(tx, yt - 18, tx, 122), f.rect(tx - 20, 98, 40, 24, "obj", 3), H(f, tx, 110, "G", { cls: "b" }), H(f, tx, 84, o.P));
      s.add(f.rect(tx + 18, yt + 4, 98, 14, "liq"), f.line(114, y0, 322, y0, "dash"), f.dimV(318, y0, yt, o.h, true, true), H(f, 170, 194, o.q, { cls: "mut" }));
      return s;
    },
    // Joule düzeneği: ısı yalıtımlı kapta su ve pervane; iki yandaki ağırlıklar inerken pervaneyi döndürür. o: {M (ağırlık yazısı), h, su (su etiketi), N}
    joule(f, o) {
      const s = f.svg(340, 206), yz = 190;
      s.add(f.ground(14, 326, yz), f.vessel(128, 112, 84, 72, 54), f.line(170, 74, 170, 176), f.rect(160, 50, 20, 24), f.line(120, 184, 220, 184, "thin"));
      for (const y of [142, 156, 170]) s.add(f.line(146, y, 194, y, "ln thick"));
      for (const [px, wx, d] of [[70, 62, 1], [270, 278, -1]]) s.add(f.circle(px, 64, 8), f.dot(px, 64, 2), f.line(170 - d * 10, 56, px, 56), f.line(wx, 64, wx, 98), f.nesne("weight", wx - 22, 98, 44, 30, o.M));
      s.add(f.dimV(20, 128, yz, o.h, false, true), H(f, 222, 150, o.su, { a: "start" }), H(f, 170, 28, o.N, { cls: "mut" }));
      return s;
    },
    // itfaiye direği: üst kattan zemine inen düz direk, direğe tutunan kişi (hız sabit). o: {h (iniş yüksekliği), m (kütle etiketi), v (hız yazısı), eld (eldiven yazısı)}
    direk(f, o) {
      const s = f.svg(340, 206), yz = 186, yb = 96;
      s.add(f.ground(14, 326, yz), f.line(174, 8, 174, yz, "ln thick"), f.rect(14, yb, 116, 10, "thead"), f.line(14, yb, 130, yb), f.kisi(157, yb, 54, 1));
      s.add(f.line(190, yb, 236, yb, "dash"), f.dimV(230, yb, yz, o.h, false, true), f.arrow(146, yb + 18, 146, yb + 52, "ln", 8), H(f, 138, yb + 40, o.v, { a: "end" }), H(f, 122, 60, o.m, { a: "end" }), H(f, 188, 58, o.eld, { a: "start" }));
      return s;
    },
    // sütunlu matkap: tabla üstünde metal parça, dönen uç. o: {P (güç), t (süre), parca (parçanın kütlesi), ad (parçanın adı)}
    matkap(f, o) {
      const s = f.svg(340, 200);
      s.add(f.ground(60, 290, 184), f.rect(110, 172, 132, 12), f.rect(222, 22, 12, 150), f.rect(134, 22, 88, 36, "obj", 4), H(f, 178, 40, o.P), f.rect(160, 58, 20, 16), f.line(170, 74, 170, 124, "ln thick"));
      s.add(f.rect(128, 128, 84, 44), f.rect(166, 128, 8, 14, "ghost"), H(f, 170, 157, o.parca), H(f, 118, 150, o.ad, { a: "end" }), f.path("M150 92 A 20 6 0 0 0 190 92", "ln"), f.arrow(188, 94, 192, 88, "ln", 7), H(f, 246, 98, o.t, { a: "start" }));
      return s;
    },
    // yokuş aşağı fren yapan bisiklet + büyütülmüş jant. o: {h, v (alttaki hız), m, jant}
    bisiklet(f, o) {
      const s = f.svg(340, 200), yz = 150;
      s.add(f.poly([[24, 66], [24, yz], [176, yz]], "thead"), f.line(24, 66, 176, yz, "track"), f.line(176, yz, 330, yz, "track"), f.ground(20, 330, yz), f.dimV(16, 66, yz, o.h, false, true));
      s.add(f.simgeBuyuk("bike", 62, 66, 1.1, 29), f.simgeBuyuk("bike", 204, yz - 13, 1.1), f.arrow(228, yz - 14, 258, yz - 14, "ln", 8), H(f, 266, yz - 14, o.v, { a: "start", cls: "b" }), H(f, 116, 34, o.m));
      s.add(f.circle(270, 56, 34), f.circle(270, 56, 28, "thin"), f.dot(270, 56, 3));
      for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; s.add(f.line(270 + 3 * Math.cos(a), 56 + 3 * Math.sin(a), 270 + 28 * Math.cos(a), 56 + 28 * Math.sin(a), "thin")); }
      s.add(H(f, 270, 104, o.jant, { cls: "mut" }));
      return s;
    },
  };

  const CD = (f, ad, c) => FC(f, ad + ": c = " + f.n(c) + " J/(kg·°C)", ad + ": c = " + f.n(c) + " J/(kg·°C)", ad + ": c = " + f.n(c) + " J/(kg·°C)");
  QB.add({
    id: "fiz12-enerji-isi-donusum-kolay", subject: "fizik", topic: "enerji", grade: 12, level: 1,
    aile: "e12b-isi-donusum", outcome: "FİZ.12.2.5",
    unit: "°C", decimals: 1,
    scenarios: [
      { // k1 otomobil fren yaparak duruyor; enerjinin bir kısmı fren disklerini ısıtıyor
        vars: { m: { values: [900, 1200, 1500, 1800] }, v: { values: [15, 20, 25, 30] }, eta: { values: [75, 80, 90] }, md: { values: [16, 18, 20, 24, 27, 30] }, y: "eta / 100 * m * v * v / 2 / (md * 450)" },
        where: ["y >= 5", "y <= 60", isInt("y", 1), ...dist(["y", "2 * y", "y * 100 / eta", "4 * y", "y / 2"], 1)],
        answer: "y", distractors: ["2 * y", "y * 100 / eta", "4 * y", "y / 2"],
        figure: (v, f) => ID.fren(f, { v: "v = " + f.n(v.v) + " m/s", m: "m = " + f.n(v.m) + " kg", disk: FC(f, "4 disk: toplam " + f.n(v.md) + " kg", "4 discs: " + f.n(v.md) + " kg in total", "4 Scheiben: zusammen " + f.n(v.md) + " kg") }),
        text: X((w) => w("Kütlesi {m} kg olan bir otomobil düz yolda {v} m/s süratle giderken fren yaparak duruyor. Dört demir fren diskinin toplam kütlesi {md} kg'dır. Frenleme sırasında kinetik enerjinin yüzde {eta} kadarı bu disklerde iç enerjiye dönüşürse disklerin sıcaklığı kaç °C artar? (Demirin öz ısısı c = 450 J/(kg·°C); ısı kaybı ihmal ediliyor.)",
          "A car of mass {m} kg travelling at {v} m/s on a level road brakes to a stop. The four iron brake discs have a total mass of {md} kg. If {eta} percent of the kinetic energy becomes internal energy of these discs during braking, by how many °C does their temperature rise? (Specific heat of iron c = 450 J/(kg·°C); heat losses are ignored.)",
          "Ein Auto der Masse {m} kg fährt mit {v} m/s auf ebener Straße und bremst bis zum Stillstand. {eta} % seiner kinetischen Energie werden zu innerer Energie der vier eisernen Bremsscheiben mit zusammen {md} kg. Um wie viele °C steigt deren Temperatur? (Spezifische Wärmekapazität von Eisen c = 450 J/(kg·°C); Wärmeverluste vernachlässigt.)")),
        steps: X((w) => [
          w("Kinetik enerji: ½·m·v² = ½·{m}·{v}² = {=m*v*v/2} J. Disklere geçen: Q = %{eta} · {=m*v*v/2} = {=eta/100*m*v*v/2} J.", "Kinetic energy: ½·m·v² = ½·{m}·{v}² = {=m*v*v/2} J. To the discs: Q = {eta}% · {=m*v*v/2} = {=eta/100*m*v*v/2} J.", "Kinetische Energie: ½·m·v² = ½·{m}·{v}² = {=m*v*v/2} J. An die Scheiben: Q = {eta} % · {=m*v*v/2} = {=eta/100*m*v*v/2} J."),
          w("Q = m_d·c·ΔT ⇒ ΔT = {=eta/100*m*v*v/2}/({md}·450) = {y} °C.", "Q = m_d·c·ΔT ⇒ ΔT = {=eta/100*m*v*v/2}/({md}·450) = {y} °C.", "Q = m_S·c·ΔT ⇒ ΔT = {=eta/100*m*v*v/2}/({md}·450) = {y} °C.")]),
      },
      { // k2 şelale: düşen suyun potansiyel enerjisi suyu ısıtır
        vars: { h: { values: [42, 84, 105, 126, 168, 210] }, y: "10 * h / 4200" },
        where: [isInt("y", 2), ...dist(["y", "h / 4200", "2 * y", "y / 2", "10 * y"], 2)],
        answer: "y", decimals: 2, distractors: ["h / 4200", "2 * y", "y / 2", "10 * y"],
        figure: (v, f) => ID.selale(f, { h: "h = " + f.n(v.h) + " m", alt: CD(f, FC(f, "su", "water", "Wasser"), 4200) }),
        text: X((w) => w("Bir şelalede su, havuzun {h} m yukarısından düşüyor. Suyun yukarıdaki hızı ihmal edilebilir ve düşmede kaybolan mekanik enerjinin tamamının suyun kendisinde iç enerjiye dönüştüğü kabul ediliyor. Havuza ulaşan suyun sıcaklığı kaç °C artar? (c_su = 4200 J/(kg·°C), g = 10 m/s²)",
          "At a waterfall, water drops {h} m into a pool. Its speed at the top is negligible, and all the mechanical energy lost is assumed to become internal energy of the water itself. By how many °C does the temperature of the water reaching the pool rise? (c_water = 4200 J/(kg·°C), g = 10 m/s²)",
          "An einem Wasserfall stürzt Wasser {h} m in ein Becken. Seine Geschwindigkeit oben ist vernachlässigbar, und die gesamte verlorene mechanische Energie soll zu innerer Energie des Wassers selbst werden. Um wie viele °C erwärmt sich das Wasser im Becken? (c_Wasser = 4200 J/(kg·°C), g = 10 m/s²)")),
        steps: X((w) => [
          w("Her m kg su için potansiyel enerji m·g·h, iç enerjiye dönüşüyor: m·g·h = m·c·ΔT (kütle sadeleşir).", "For each m kg of water, m·g·h becomes internal energy: m·g·h = m·c·ΔT (the mass cancels).", "Für je m kg Wasser wird m·g·h zu innerer Energie: m·g·h = m·c·ΔT (die Masse kürzt sich)."),
          w("ΔT = g·h/c = 10·{h}/4200 = {y} °C.", "ΔT = g·h/c = 10·{h}/4200 = {y} °C.", "ΔT = g·h/c = 10·{h}/4200 = {y} °C.")]),
      },
      { // k3 kurşun bilyeli tüp N kez ters çevriliyor
        vars: { L: { values: [0.65, 1.3] }, N: { values: [50, 100, 150, 200] }, y: "N * 10 * L / 130" },
        where: [isInt("y", 1), ...dist(["y", "y / 10", "2 * y", "y / 2", "y / N"], 1)],
        answer: "y", distractors: ["y / 10", "2 * y", "y / 2", "y / N"],
        figure: (v, f) => ID.tup(f, { L: "L = " + f.n(v.L) + " m", m: FC(f, "kurşun bilyeler", "lead shot", "Bleischrot"), N: FC(f, v.N + " kez ters çevrilir", "turned over " + v.N + " times", v.N + "-mal umgedreht") }),
        text: X((w) => w("Boyu {L} m olan, iki ucu kapalı, ısı yalıtımlı bir karton tüpün içinde bir avuç kurşun bilye vardır. Tüp düşey tutulup hızla {N} kez ters çevriliyor; her çevirmede bilyeler tüpün bir ucundan öbür ucuna düşüyor ve dipte duruyor. Düşmede kaybolan enerjinin tamamı bilyelerde iç enerjiye dönüşürse bilyelerin sıcaklığı kaç °C artar? (Kurşunun öz ısısı c = 130 J/(kg·°C), g = 10 m/s²)",
          "A handful of lead shot is inside an insulated cardboard tube {L} m long, closed at both ends. The tube is held vertically and quickly turned over {N} times; each time the shot falls from one end to the other and comes to rest. If all the energy lost in the falls becomes internal energy of the shot, by how many °C does its temperature rise? (Specific heat of lead c = 130 J/(kg·°C), g = 10 m/s²)",
          "In einem wärmeisolierten, beidseitig verschlossenen Papprohr der Länge {L} m liegt eine Handvoll Bleischrot. Das Rohr wird senkrecht gehalten und {N}-mal schnell umgedreht; jedes Mal fällt der Schrot von einem Ende zum anderen und kommt zur Ruhe. Um wie viele °C steigt seine Temperatur, wenn die gesamte beim Fallen verlorene Energie zu innerer Energie des Schrots wird? (Spezifische Wärmekapazität von Blei c = 130 J/(kg·°C), g = 10 m/s²)")),
        steps: X((w) => [
          w("Her çevirmede bilyeler L kadar düşer; {N} çevirmede iç enerjiye dönüşen: N·m·g·L.", "In each turn the shot falls L; over {N} turns the energy turned into internal energy is N·m·g·L.", "Bei jeder Drehung fällt der Schrot um L; bei {N} Drehungen werden N·m·g·L zu innerer Energie."),
          w("N·m·g·L = m·c·ΔT ⇒ ΔT = {N}·10·{L}/130 = {y} °C (bilye kütlesi sadeleşir).", "N·m·g·L = m·c·ΔT ⇒ ΔT = {N}·10·{L}/130 = {y} °C (the mass of the shot cancels).", "N·m·g·L = m·c·ΔT ⇒ ΔT = {N}·10·{L}/130 = {y} °C (die Masse kürzt sich).")]),
      },
      { // k4 çekiçle demir blok dövülüyor
        vars: { mc: { values: [1, 1.5, 2] }, v: { values: [6, 8, 10, 12] }, N: { values: [20, 25, 30, 45, 50, 60] }, mb: { values: [0.5, 1, 1.5, 2] }, y: "0.5 * N * mc * v * v / 2 / (mb * 450)" },
        where: ["y >= 1", "y <= 40", isInt("y", 1), ...dist(["y", "2 * y", "y / N", "4 * y", "y / 2"], 1)],
        answer: "y", distractors: ["2 * y", "y / N", "4 * y", "y / 2"],
        figure: (v, f) => ID.cekic(f, { mc: KG(f, FC(f, "m_ç", "m_h", "m_H"), v.mc), v: "v = " + f.n(v.v) + " m/s", blok: FC(f, "demir: " + f.n(v.mb) + " kg", "iron: " + f.n(v.mb) + " kg", "Eisen: " + f.n(v.mb) + " kg"), N: FC(f, v.N + " vuruş", v.N + " blows", v.N + " Schläge") }),
        text: X((w) => w("Bir demirci, kütlesi {mb} kg olan bir demir bloğa {mc} kg kütleli çekiçle {N} kez vuruyor. Çekiç her vuruşta bloğa {v} m/s süratle çarpıp duruyor ve kinetik enerjisinin yarısı blokta iç enerjiye dönüşüyor. Bloğun sıcaklığı kaç °C artar? (Demirin öz ısısı c = 450 J/(kg·°C); ısı kaybı ihmal ediliyor.)",
          "A blacksmith strikes an iron block of mass {mb} kg {N} times with a {mc} kg hammer. Each time the hammer hits the block at {v} m/s and stops, and half of its kinetic energy becomes internal energy of the block. By how many °C does the block's temperature rise? (Specific heat of iron c = 450 J/(kg·°C); heat losses ignored.)",
          "Ein Schmied schlägt {N}-mal mit einem {mc}-kg-Hammer auf einen Eisenblock der Masse {mb} kg. Der Hammer trifft jedes Mal mit {v} m/s auf und kommt zur Ruhe; die Hälfte seiner kinetischen Energie wird zu innerer Energie des Blocks. Um wie viele °C steigt dessen Temperatur? (Spezifische Wärmekapazität von Eisen c = 450 J/(kg·°C); Wärmeverluste vernachlässigt.)")),
        steps: X((w) => [
          w("Bir vuruşta çekicin kinetik enerjisi ½·{mc}·{v}² = {=mc*v*v/2} J; bloğa geçen yarısı. {N} vuruşta Q = {N}·{=mc*v*v/4} = {=N*mc*v*v/4} J.", "Per blow the hammer has ½·{mc}·{v}² = {=mc*v*v/2} J; half goes to the block. Over {N} blows Q = {N}·{=mc*v*v/4} = {=N*mc*v*v/4} J.", "Pro Schlag hat der Hammer ½·{mc}·{v}² = {=mc*v*v/2} J; die Hälfte geht an den Block. Bei {N} Schlägen Q = {N}·{=mc*v*v/4} = {=N*mc*v*v/4} J."),
          w("ΔT = Q/(m·c) = {=N*mc*v*v/4}/({mb}·450) = {y} °C.", "ΔT = Q/(m·c) = {=N*mc*v*v/4}/({mb}·450) = {y} °C.", "ΔT = Q/(m·c) = {=N*mc*v*v/4}/({mb}·450) = {y} °C.")]),
      },
      { // k5 kurşun mermi çelik levhaya çarpıp duruyor
        vars: { v: { values: [208, 260, 312, 364] }, y: "0.5 * v * v / 2 / 130" },
        where: ["y < 320", isInt("y", 1), ...dist(["y", "2 * y", "y / 2", "4 * y", "v / 130"], 1)],
        answer: "y", distractors: ["2 * y", "y / 2", "4 * y", "v / 130"],
        figure: (v, f) => ID.mermi(f, { m: FC(f, "kurşun mermi", "lead bullet", "Bleigeschoss"), v: "v = " + f.n(v.v) + " m/s", hedef: "levha", M: FC(f, "çelik levha", "steel plate", "Stahlplatte") }),
        text: X((w) => w("Kurşundan yapılmış bir mermi {v} m/s süratle kalın bir çelik levhaya çarpıp duruyor. Merminin kinetik enerjisinin yarısının mermide iç enerjiye dönüştüğü kabul edilirse merminin sıcaklığı kaç °C artar? (Kurşunun öz ısısı c = 130 J/(kg·°C))",
          "A lead bullet hits a thick steel plate at {v} m/s and stops. If half of its kinetic energy is assumed to become internal energy of the bullet, by how many °C does the bullet's temperature rise? (Specific heat of lead c = 130 J/(kg·°C))",
          "Ein Bleigeschoss trifft mit {v} m/s auf eine dicke Stahlplatte und kommt zur Ruhe. Wenn die Hälfte seiner kinetischen Energie zu innerer Energie des Geschosses wird, um wie viele °C steigt seine Temperatur? (Spezifische Wärmekapazität von Blei c = 130 J/(kg·°C))")),
        steps: X((w) => [
          w("Mermide iç enerjiye dönüşen: Q = ½·(½·m·v²) = m·v²/4.", "Energy turned into the bullet's internal energy: Q = ½·(½·m·v²) = m·v²/4.", "Zu innerer Energie des Geschosses: Q = ½·(½·m·v²) = m·v²/4."),
          w("m·v²/4 = m·c·ΔT ⇒ ΔT = {v}²/(4·130) = {y} °C (kütle sadeleşir).", "m·v²/4 = m·c·ΔT ⇒ ΔT = {v}²/(4·130) = {y} °C (the mass cancels).", "m·v²/4 = m·c·ΔT ⇒ ΔT = {v}²/(4·130) = {y} °C (die Masse kürzt sich).")]),
      },
    ],
  });

  // --- orta (ters soru): ısınmadan başlangıç büyüklüğüne
  QB.add({
    id: "fiz12-enerji-isi-donusum-ters-orta", subject: "fizik", topic: "enerji", grade: 12, level: 2,
    aile: "e12b-isi-donusum", outcome: "FİZ.12.2.5",
    unit: "m/s", decimals: 0,
    scenarios: [
      { // k1 disklerin ısınmasından otomobilin frenlemeden önceki sürati
        vars: { m: { values: [900, 1200, 1500, 1800] }, v: { values: [15, 20, 25, 30] }, eta: { values: [75, 80, 90] }, md: { values: [16, 18, 20, 24, 27, 30] }, dt: "eta / 100 * m * v * v / 2 / (md * 450)", y: "v" },
        where: ["dt >= 5", "dt <= 60", isInt("dt", 1), ...dist(["y", "v / sqrt(2)", "v * eta / 100", "v * sqrt(2)", "v * sqrt(eta / 100)"])],
        answer: "y", distractors: ["v / sqrt(2)", "v * eta / 100", "v * sqrt(2)", "v * sqrt(eta / 100)"],
        figure: (v, f) => ID.fren(f, { v: "v = ?", m: "m = " + f.n(v.m) + " kg", disk: FC(f, "4 disk: " + f.n(v.md) + " kg, ΔT = " + f.n(v.dt) + " °C", "4 discs: " + f.n(v.md) + " kg, ΔT = " + f.n(v.dt) + " °C", "4 Scheiben: " + f.n(v.md) + " kg, ΔT = " + f.n(v.dt) + " °C") }),
        text: X((w) => w("Kütlesi {m} kg olan bir otomobil düz yolda fren yaparak duruyor. Toplam kütlesi {md} kg olan dört demir fren diskinin sıcaklığının frenleme sırasında {dt} °C arttığı ölçülüyor. Otomobilin kinetik enerjisinin yüzde {eta} kadarı disklerde iç enerjiye dönüştüğüne göre otomobilin frenlemeden önceki sürati kaç m/s'dir? (Demirin öz ısısı c = 450 J/(kg·°C))",
          "A car of mass {m} kg brakes to a stop on a level road. The four iron brake discs, {md} kg in total, are found to warm by {dt} °C during braking. If {eta} percent of the car's kinetic energy became internal energy of the discs, what was the car's speed, in m/s, before braking? (Specific heat of iron c = 450 J/(kg·°C))",
          "Ein Auto der Masse {m} kg bremst auf ebener Straße bis zum Stillstand. Die vier eisernen Bremsscheiben, zusammen {md} kg, erwärmen sich dabei um {dt} °C. Wie groß war die Geschwindigkeit des Autos in m/s vor dem Bremsen, wenn {eta} % seiner kinetischen Energie zu innerer Energie der Scheiben wurden? (Spezifische Wärmekapazität von Eisen c = 450 J/(kg·°C))")),
        steps: X((w) => [
          w("Disklerin aldığı enerji: Q = m_d·c·ΔT = {md}·450·{dt} = {=md*450*dt} J.", "Energy received by the discs: Q = m_d·c·ΔT = {md}·450·{dt} = {=md*450*dt} J.", "Von den Scheiben aufgenommene Energie: Q = m_S·c·ΔT = {md}·450·{dt} = {=md*450*dt} J."),
          w("Bu, kinetik enerjinin yüzde {eta} kadarıdır: E_k = {=md*450*dt}/{=eta/100} = {=m*v*v/2} J.", "This is {eta} percent of the kinetic energy: E_k = {=md*450*dt}/{=eta/100} = {=m*v*v/2} J.", "Das sind {eta} % der kinetischen Energie: E_k = {=md*450*dt}/{=eta/100} = {=m*v*v/2} J."),
          w("½·m·v² = E_k ⇒ v = √(2·{=m*v*v/2}/{m}) = {y} m/s.", "½·m·v² = E_k ⇒ v = √(2·{=m*v*v/2}/{m}) = {y} m/s.", "½·m·v² = E_k ⇒ v = √(2·{=m*v*v/2}/{m}) = {y} m/s.")]),
      },
      { // k2 suyun ısınmasından şelalenin yüksekliği
        vars: { h: { values: [56, 60, 70, 105, 112, 120, 140, 168, 180, 210] }, eta: { values: [60, 70, 75, 80] }, dt: "eta / 100 * 10 * h / 4200", y: "h" },
        where: ["dt >= 0.1", isInt("dt", 2), ...dist(["y", "h * eta / 100", "h * eta * eta / 10000", "2 * h", "10 * h"])],
        answer: "y", unit: "m", distractors: ["h * eta / 100", "h * eta * eta / 10000", "2 * h", "10 * h"],
        figure: (v, f) => ID.selale(f, { h: "h = ?", alt: FC(f, "sıcaklık artışı ΔT = " + f.n(v.dt) + " °C", "temperature rise ΔT = " + f.n(v.dt) + " °C", "Temperaturanstieg ΔT = " + f.n(v.dt) + " °C") }),
        text: X((w) => w("Bir araştırmacı, şelalenin üst kısmındaki su ile havuza yeni düşen suyun sıcaklıklarını ölçüyor ve havuzdaki suyun {dt} °C daha sıcak olduğunu buluyor. Düşen suyun potansiyel enerjisinin yüzde {eta} kadarı suda iç enerjiye dönüştüğüne ve suyun yukarıdaki hızı ihmal edildiğine göre şelalenin yüksekliği kaç m'dir? (c_su = 4200 J/(kg·°C), g = 10 m/s²)",
          "A researcher measures the temperature of the water at the top of a waterfall and of the water that has just fallen into the pool, and finds the pool water {dt} °C warmer. If {eta} percent of the potential energy of the falling water becomes internal energy of the water, and its speed at the top is negligible, how high, in m, is the waterfall? (c_water = 4200 J/(kg·°C), g = 10 m/s²)",
          "Eine Forscherin misst die Temperatur des Wassers oben an einem Wasserfall und die des gerade ins Becken gefallenen Wassers; das Wasser im Becken ist {dt} °C wärmer. Wie hoch in m ist der Wasserfall, wenn {eta} % der Lageenergie des fallenden Wassers zu innerer Energie des Wassers werden und seine Geschwindigkeit oben vernachlässigbar ist? (c_Wasser = 4200 J/(kg·°C), g = 10 m/s²)")),
        steps: X((w) => [
          w("Her m kg su için: {=eta/100}·m·g·h = m·c·ΔT (kütle sadeleşir).", "For each m kg of water: {=eta/100}·m·g·h = m·c·ΔT (the mass cancels).", "Für je m kg Wasser: {=eta/100}·m·g·h = m·c·ΔT (die Masse kürzt sich)."),
          w("h = c·ΔT/({=eta/100}·g) = 4200·{dt}/({=eta/100}·10) = {y} m.", "h = c·ΔT/({=eta/100}·g) = 4200·{dt}/({=eta/100}·10) = {y} m.", "h = c·ΔT/({=eta/100}·g) = 4200·{dt}/({=eta/100}·10) = {y} m.")]),
      },
      { // k3 istenen ısınma için tüp kaç kez çevrilmeli
        vars: { L: { values: [0.65, 1.3] }, N: { values: [40, 50, 60, 75, 80, 100, 120, 150, 200] }, eta: { values: [75, 80, 90] }, dt: "eta / 100 * N * 10 * L / 130", y: "N" },
        where: ["dt >= 1", isInt("dt", 1), ...dist(["y", "N * eta / 100", "10 * N", "2 * N", "N / 2"])],
        answer: "y", unit: "", distractors: ["N * eta / 100", "10 * N", "2 * N", "N / 2"],
        figure: (v, f) => ID.tup(f, { L: "L = " + f.n(v.L) + " m", m: FC(f, "kurşun bilyeler", "lead shot", "Bleischrot"), N: FC(f, "kaç kez çevrilmeli?", "how many turns?", "wie oft umdrehen?") }),
        text: X((w) => w("Boyu {L} m olan, iki ucu kapalı bir karton tüpün içinde kurşun bilyeler vardır. Düşey tutulan tüp her ters çevrildiğinde bilyeler bir uçtan öbür uca düşüp duruyor; kaybolan mekanik enerjinin yüzde {eta} kadarı bilyelerde iç enerjiye dönüşüyor, kalanı tüpe ve havaya geçiyor. Bilyelerin sıcaklığının {dt} °C artması için tüp kaç kez ters çevrilmelidir? (Kurşunun öz ısısı c = 130 J/(kg·°C), g = 10 m/s²)",
          "Lead shot lies in a cardboard tube {L} m long, closed at both ends. Each time the vertical tube is turned over, the shot falls from one end to the other and stops; {eta} percent of the mechanical energy lost becomes internal energy of the shot, the rest goes to the tube and the air. How many times must the tube be turned over for the shot to warm by {dt} °C? (Specific heat of lead c = 130 J/(kg·°C), g = 10 m/s²)",
          "In einem {L} m langen, beidseitig verschlossenen Papprohr liegt Bleischrot. Bei jedem Umdrehen des senkrechten Rohrs fällt der Schrot von einem Ende zum anderen und kommt zur Ruhe; {eta} % der verlorenen mechanischen Energie werden zu innerer Energie des Schrots, der Rest geht an Rohr und Luft. Wie oft muss das Rohr umgedreht werden, damit sich der Schrot um {dt} °C erwärmt? (Spezifische Wärmekapazität von Blei c = 130 J/(kg·°C), g = 10 m/s²)")),
        steps: X((w) => [
          w("Bir çevirmede bilyelere geçen enerji: {=eta/100}·m·g·L = {=eta/100}·m·10·{L} = {=eta/100*10*L}·m.", "Energy to the shot in one turn: {=eta/100}·m·g·L = {=eta/100}·m·10·{L} = {=eta/100*10*L}·m.", "Energie an den Schrot pro Drehung: {=eta/100}·m·g·L = {=eta/100}·m·10·{L} = {=eta/100*10*L}·m."),
          w("Gereken enerji: m·c·ΔT = m·130·{dt} = {=130*dt}·m. N = {=130*dt}/{=eta/100*10*L} = {y}.", "Energy needed: m·c·ΔT = m·130·{dt} = {=130*dt}·m. N = {=130*dt}/{=eta/100*10*L} = {y}.", "Benötigte Energie: m·c·ΔT = m·130·{dt} = {=130*dt}·m. N = {=130*dt}/{=eta/100*10*L} = {y}.")]),
      },
      { // k4 çekiç: enerjinin yüzde kaçı bloğa geçti
        vars: { mc: { values: [1, 1.5, 2] }, v: { values: [6, 8, 10, 12] }, N: { values: [25, 40, 50, 60, 75, 100] }, mb: { values: [0.5, 0.8, 1, 1.5, 2] }, eta: { values: [24, 30, 36, 40, 44, 48] }, dt: "eta / 100 * N * mc * v * v / 2 / (mb * 450)", y: "eta" },
        where: ["dt >= 1", "dt <= 30", isInt("dt", 1), ...dist(["y", "100 - eta", "eta / 2", "2 * eta", "100 - 2 * eta"])],
        answer: "y", unit: "%", distractors: ["100 - eta", "eta / 2", "2 * eta", "100 - 2 * eta"],
        figure: (v, f) => ID.cekic(f, { mc: KG(f, FC(f, "m_ç", "m_h", "m_H"), v.mc), v: "v = " + f.n(v.v) + " m/s", blok: FC(f, "demir: " + f.n(v.mb) + " kg", "iron: " + f.n(v.mb) + " kg", "Eisen: " + f.n(v.mb) + " kg"), N: FC(f, v.N + " vuruş", v.N + " blows", v.N + " Schläge") }),
        text: X((w) => w("Kütlesi {mb} kg olan bir demir bloğa {mc} kg kütleli çekiçle {N} kez vuruluyor. Çekiç her vuruşta bloğa {v} m/s süratle çarpıp duruyor. Vuruşların sonunda bloğun sıcaklığının {dt} °C arttığı ölçülüyor. Çekicin kinetik enerjisinin yüzde kaçı bloğun iç enerjisine dönüşmüştür? (Demirin öz ısısı c = 450 J/(kg·°C); ortama ısı kaybı ihmal ediliyor.)",
          "An iron block of mass {mb} kg is struck {N} times with a {mc} kg hammer. Each time the hammer hits the block at {v} m/s and stops. After the blows the block is found to be {dt} °C warmer. What percentage of the hammer's kinetic energy became internal energy of the block? (Specific heat of iron c = 450 J/(kg·°C); heat losses to the surroundings ignored.)",
          "Auf einen Eisenblock der Masse {mb} kg wird {N}-mal mit einem {mc}-kg-Hammer geschlagen. Der Hammer trifft jedes Mal mit {v} m/s auf und kommt zur Ruhe. Nach den Schlägen ist der Block {dt} °C wärmer. Wie viel Prozent der kinetischen Energie des Hammers wurden zu innerer Energie des Blocks? (Spezifische Wärmekapazität von Eisen c = 450 J/(kg·°C); Wärmeabgabe an die Umgebung vernachlässigt.)")),
        steps: X((w) => [
          w("Çekicin verdiği toplam enerji: N·½·m·v² = {N}·½·{mc}·{v}² = {=N*mc*v*v/2} J.", "Total energy delivered by the hammer: N·½·m·v² = {N}·½·{mc}·{v}² = {=N*mc*v*v/2} J.", "Vom Hammer insgesamt abgegebene Energie: N·½·m·v² = {N}·½·{mc}·{v}² = {=N*mc*v*v/2} J."),
          w("Bloğun aldığı enerji: Q = m·c·ΔT = {mb}·450·{dt} = {=mb*450*dt} J.", "Energy received by the block: Q = m·c·ΔT = {mb}·450·{dt} = {=mb*450*dt} J.", "Vom Block aufgenommene Energie: Q = m·c·ΔT = {mb}·450·{dt} = {=mb*450*dt} J."),
          w("Oran: {=mb*450*dt}/{=N*mc*v*v/2} = {=eta/100}, yani yüzde {y}.", "Ratio: {=mb*450*dt}/{=N*mc*v*v/2} = {=eta/100}, i.e. {y} percent.", "Verhältnis: {=mb*450*dt}/{=N*mc*v*v/2} = {=eta/100}, also {y} %.")]),
      },
      { // k5 kurşun merminin erime sıcaklığına ulaşması için en küçük sürat
        vars: { T0: { values: [17, 27, 37, 47, 57, 67] }, eta: { values: [60, 70, 75, 80] }, dt: "327 - T0", y: "sqrt(2 * 130 * dt / (eta / 100))" },
        where: [...dist(["y", "sqrt(2 * 130 * dt)", "sqrt(130 * dt / (eta / 100))", "sqrt(2 * 130 * dt * eta / 100)", "sqrt(4 * 130 * dt / (eta / 100))"])],
        answer: "y", distractors: ["sqrt(2 * 130 * dt)", "sqrt(130 * dt / (eta / 100))", "sqrt(2 * 130 * dt * eta / 100)", "sqrt(4 * 130 * dt / (eta / 100))"],
        figure: (v, f) => ID.mermi(f, { m: f.n(v.T0) + " °C", v: "v = ?", hedef: "levha", M: FC(f, "çelik levha", "steel plate", "Stahlplatte"), alt: FC(f, "kurşunun erime sıcaklığı: 327 °C", "melting point of lead: 327 °C", "Schmelztemperatur von Blei: 327 °C") }),
        text: X((w) => w("Sıcaklığı {T0} °C olan kurşun bir mermi kalın bir çelik levhaya çarpıp duruyor. Merminin kinetik enerjisinin yüzde {eta} kadarı merminin kendisinde iç enerjiye dönüşüyor. Merminin sıcaklığının kurşunun erime sıcaklığı olan 327 °C değerine ulaşması için levhaya en az kaç m/s süratle çarpması gerekir? (Kurşunun öz ısısı c = 130 J/(kg·°C))",
          "A lead bullet at {T0} °C hits a thick steel plate and stops. {eta} percent of its kinetic energy becomes internal energy of the bullet itself. With what minimum speed, in m/s, must it hit the plate for its temperature to reach 327 °C, the melting point of lead? (Specific heat of lead c = 130 J/(kg·°C))",
          "Ein Bleigeschoss mit der Temperatur {T0} °C trifft auf eine dicke Stahlplatte und kommt zur Ruhe. {eta} % seiner kinetischen Energie werden zu innerer Energie des Geschosses selbst. Mit welcher Mindestgeschwindigkeit in m/s muss es auftreffen, damit seine Temperatur die Schmelztemperatur von Blei, 327 °C, erreicht? (Spezifische Wärmekapazität von Blei c = 130 J/(kg·°C))")),
        steps: X((w) => [
          w("Gereken sıcaklık artışı: ΔT = 327 − {T0} = {dt} °C.", "Required temperature rise: ΔT = 327 − {T0} = {dt} °C.", "Nötiger Temperaturanstieg: ΔT = 327 − {T0} = {dt} °C."),
          w("{=eta/100}·½·m·v² = m·c·ΔT (kütle sadeleşir) ⇒ v² = 2·130·{dt}/{=eta/100} = {=260*dt/(eta/100):0}.", "{=eta/100}·½·m·v² = m·c·ΔT (the mass cancels) ⇒ v² = 2·130·{dt}/{=eta/100} = {=260*dt/(eta/100):0}.", "{=eta/100}·½·m·v² = m·c·ΔT (die Masse kürzt sich) ⇒ v² = 2·130·{dt}/{=eta/100} = {=260*dt/(eta/100):0}."),
          w("v ≈ {y:0} m/s.", "v ≈ {y:0} m/s.", "v ≈ {y:0} m/s.")]),
      },
    ],
  });

  // --- zor: iki adım (kaybolan enerji ayrı ayrı bulunur, sonra ısınan kütle(ler)e paylaştırılır)
  QB.add({
    id: "fiz12-enerji-isi-donusum-iki-adim-zor", subject: "fizik", topic: "enerji", grade: 12, level: 3,
    aile: "e12b-isi-donusum", outcome: "FİZ.12.2.5",
    unit: "°C", decimals: 1,
    scenarios: [
      { // k1 yokuş aşağı sabit süratle inip sonra düzde duran otomobil (potansiyel + kinetik)
        vars: { m: { values: [1200, 1500, 1800, 2000] }, h: { values: [10, 15, 20, 30, 40] }, v: { values: [10, 15, 20] }, eta: { values: [75, 80, 90] }, md: { values: [20, 24, 25, 30, 36, 40] }, Ep: "m * 10 * h", Ek: "m * v * v / 2", y: "eta / 100 * (Ep + Ek) / (md * 450)" },
        where: ["y >= 10", "y <= 90", isInt("y", 1), ...dist(["y", "eta / 100 * Ep / (md * 450)", "eta / 100 * Ek / (md * 450)", "(Ep + Ek) / (md * 450)", "eta / 100 * (Ep + 2 * Ek) / (md * 450)"], 1)],
        answer: "y", distractors: ["eta / 100 * Ep / (md * 450)", "eta / 100 * Ek / (md * 450)", "(Ep + Ek) / (md * 450)", "eta / 100 * (Ep + 2 * Ek) / (md * 450)"],
        figure: (v, f) => ID.fren(f, { egim: { h: "h = " + f.n(v.h) + " m" }, v: "v = " + f.n(v.v) + " m/s", m: "m = " + f.n(v.m) + " kg", disk: FC(f, "4 disk: " + f.n(v.md) + " kg", "4 discs: " + f.n(v.md) + " kg", "4 Scheiben: " + f.n(v.md) + " kg") }),
        text: X((w) => w("Kütlesi {m} kg olan bir otomobil, {h} m yüksekliğindeki bir yokuşu frenleyerek {v} m/s sabit süratle iniyor; yokuşun sonundaki düz yolda da fren yapmayı sürdürüp duruyor. Yokuşun başından durana kadar kaybolan mekanik enerjinin yüzde {eta} kadarı, toplam kütlesi {md} kg olan dört demir fren diskinde iç enerjiye dönüşüyor. Disklerin sıcaklığı toplam kaç °C artar? (Demirin öz ısısı c = 450 J/(kg·°C), g = 10 m/s²; ısı kaybı ihmal ediliyor.)",
          "A car of mass {m} kg descends a hill {h} m high at a constant {v} m/s by braking, and keeps braking on the level road at the bottom until it stops. From the top of the hill until it stops, {eta} percent of the mechanical energy lost becomes internal energy of its four iron brake discs, which have a total mass of {md} kg. By how many °C does the temperature of the discs rise in total? (Specific heat of iron c = 450 J/(kg·°C), g = 10 m/s²; heat losses ignored.)",
          "Ein Auto der Masse {m} kg fährt gebremst mit konstant {v} m/s einen {h} m hohen Hang hinab und bremst auf der ebenen Straße unten weiter, bis er steht. Vom oberen Ende des Hangs bis zum Stillstand werden {eta} % der verlorenen mechanischen Energie zu innerer Energie der vier eisernen Bremsscheiben mit zusammen {md} kg. Um wie viele °C steigt deren Temperatur insgesamt? (Spezifische Wärmekapazität von Eisen c = 450 J/(kg·°C), g = 10 m/s²; Wärmeverluste vernachlässigt.)")),
        steps: X((w) => [
          w("Yokuşta sürat sabit: kinetik enerji değişmez, yalnız potansiyel enerji azalır. m·g·h = {m}·10·{h} = {Ep} J.", "On the hill the speed is constant: only potential energy is lost. m·g·h = {m}·10·{h} = {Ep} J.", "Am Hang ist die Geschwindigkeit konstant: Nur Lageenergie geht verloren. m·g·h = {m}·10·{h} = {Ep} J."),
          w("Düz yolda durana kadar kinetik enerji de kaybolur: ½·m·v² = ½·{m}·{v}² = {Ek} J. Toplam: {=Ep+Ek} J.", "On the level road the kinetic energy is lost too: ½·m·v² = ½·{m}·{v}² = {Ek} J. Total: {=Ep+Ek} J.", "Auf ebener Straße geht auch die kinetische Energie verloren: ½·m·v² = ½·{m}·{v}² = {Ek} J. Summe: {=Ep+Ek} J."),
          w("Disklere geçen: Q = {=eta/100}·{=Ep+Ek} = {=eta/100*(Ep+Ek)} J; ΔT = Q/(m_d·c) = {=eta/100*(Ep+Ek)}/({md}·450) = {y} °C.", "To the discs: Q = {=eta/100}·{=Ep+Ek} = {=eta/100*(Ep+Ek)} J; ΔT = Q/(m_d·c) = {=eta/100*(Ep+Ek)}/({md}·450) = {y} °C.", "An die Scheiben: Q = {=eta/100}·{=Ep+Ek} = {=eta/100*(Ep+Ek)} J; ΔT = Q/(m_S·c) = {=eta/100*(Ep+Ek)}/({md}·450) = {y} °C.")]),
      },
      { // k2 hidroelektrik santral: elektriğe dönüşmeyen güç suyu ısıtıyor
        vars: { q: { values: [200, 250, 400, 500, 600, 800, 1000] }, h: { values: [42, 63, 84, 105, 126] }, eta: { values: [60, 70, 75, 80, 85, 90] }, Pt: "q * 10 * h / 1000", P: "Pt * eta / 100", y: "(Pt - P) * 1000 / (q * 4200)" },
        where: [isInt("P"), isInt("y", 2), "y >= 0.02", ...dist(["y", "Pt * 1000 / (q * 4200)", "P * 1000 / (q * 4200)", "10 * y", "y / 2"], 2)],
        answer: "y", decimals: 2, distractors: ["Pt * 1000 / (q * 4200)", "P * 1000 / (q * 4200)", "10 * y", "y / 2"],
        figure: (v, f) => ID.baraj(f, { h: "h = " + f.n(v.h) + " m", P: "P = " + f.n(v.P) + " kW", q: FC(f, "debi: her saniye " + f.n(v.q) + " kg su", "flow: " + f.n(v.q) + " kg of water per second", "Durchfluss: " + f.n(v.q) + " kg Wasser pro Sekunde") }),
        text: X((w) => w("Bir hidroelektrik santralde her saniye {q} kg su, {h} m yükseklikten türbine iniyor ve santral {P} kW elektrik gücü üretiyor. Suyun kaybettiği potansiyel enerjinin elektriğe dönüşmeyen bölümünün tamamı suyun iç enerjisini artırıyorsa suyun sıcaklığı kaç °C artar? (Suyun giriş ve çıkış hızları ihmal ediliyor; c_su = 4200 J/(kg·°C), g = 10 m/s²)",
          "In a hydroelectric plant {q} kg of water per second descends {h} m to the turbine, and the plant generates {P} kW of electric power. If all of the lost potential energy that is not converted to electricity increases the internal energy of the water, by how many °C does the water warm up? (The speeds of the water at inlet and outlet are negligible; c_water = 4200 J/(kg·°C), g = 10 m/s²)",
          "In einem Wasserkraftwerk strömen pro Sekunde {q} kg Wasser aus {h} m Höhe zur Turbine, und das Kraftwerk liefert {P} kW elektrische Leistung. Um wie viele °C erwärmt sich das Wasser, wenn der gesamte nicht in Strom umgewandelte Teil der verlorenen Lageenergie die innere Energie des Wassers erhöht? (Geschwindigkeiten am Ein- und Auslauf vernachlässigbar; c_Wasser = 4200 J/(kg·°C), g = 10 m/s²)")),
        steps: X((w) => [
          w("Suyun bir saniyede kaybettiği potansiyel enerji: q·g·h = {q}·10·{h} = {=q*10*h} J, yani {Pt} kW.", "Potential energy lost by the water per second: q·g·h = {q}·10·{h} = {=q*10*h} J, i.e. {Pt} kW.", "Pro Sekunde verlorene Lageenergie des Wassers: q·g·h = {q}·10·{h} = {=q*10*h} J, also {Pt} kW."),
          w("Elektriğe dönüşmeyen: {Pt} − {P} = {=Pt-P} kW; bu, her saniye {=(Pt-P)*1000} J ısı demektir.", "Not converted to electricity: {Pt} − {P} = {=Pt-P} kW, i.e. {=(Pt-P)*1000} J of heat every second.", "Nicht in Strom umgewandelt: {Pt} − {P} = {=Pt-P} kW, also {=(Pt-P)*1000} J Wärme pro Sekunde."),
          w("Bir saniyede geçen {q} kg su için ΔT = {=(Pt-P)*1000}/({q}·4200) = {y} °C.", "For the {q} kg passing each second ΔT = {=(Pt-P)*1000}/({q}·4200) = {y} °C.", "Für die {q} kg pro Sekunde gilt ΔT = {=(Pt-P)*1000}/({q}·4200) = {y} °C.")]),
      },
      { // k3 alüminyum tüp: ısı bilyelerle tüp arasında paylaşılıyor
        vars: { ms: { values: [0.5, 1, 2] }, mt: { values: [0.05, 0.1, 0.2] }, L: { values: [0.55, 0.7, 1.1, 1.4] }, N: { values: [40, 50, 60, 80, 100, 120] }, Q: "N * ms * 10 * L", y: "Q / (ms * 130 + mt * 900)" },
        where: ["y >= 1", isInt("y", 1), ...dist(["y", "Q / (ms * 130)", "Q / (mt * 900)", "y / 10", "Q / ((ms + mt) * 130)"], 1)],
        answer: "y", distractors: ["Q / (ms * 130)", "Q / (mt * 900)", "y / 10", "Q / ((ms + mt) * 130)"],
        figure: (v, f) => ID.tup(f, { L: "L = " + f.n(v.L) + " m", m: FC(f, "kurşun: " + f.n(v.ms) + " kg", "lead: " + f.n(v.ms) + " kg", "Blei: " + f.n(v.ms) + " kg"), N: FC(f, "alüminyum tüp: " + f.n(v.mt) + " kg", "aluminium tube: " + f.n(v.mt) + " kg", "Aluminiumrohr: " + f.n(v.mt) + " kg") }),
        text: X((w) => w("Kütlesi {mt} kg olan, iki ucu kapalı alüminyum bir tüpün içinde {ms} kg kurşun bilye vardır. Tüpün iç boyu {L} m'dir ve dışı ısı yalıtımlıdır. Düşey tutulan tüp hızla {N} kez ters çevriliyor; her çevirmede bilyeler tüpün bir ucundan öbür ucuna düşüp duruyor. Isıl denge kurulduğunda bilyelerin ve tüpün sıcaklığı kaç °C artmış olur? (Kurşun: c = 130 J/(kg·°C), alüminyum: c = 900 J/(kg·°C), g = 10 m/s²)",
          "An aluminium tube of mass {mt} kg, closed at both ends, contains {ms} kg of lead shot. The tube is {L} m long inside and insulated on the outside. Held vertically, it is quickly turned over {N} times; each time the shot falls from one end to the other and stops. By how many °C has the temperature of the shot and the tube risen once thermal equilibrium is reached? (Lead: c = 130 J/(kg·°C), aluminium: c = 900 J/(kg·°C), g = 10 m/s²)",
          "Ein beidseitig verschlossenes Aluminiumrohr der Masse {mt} kg enthält {ms} kg Bleischrot. Es ist innen {L} m lang und außen wärmeisoliert. Senkrecht gehalten wird es {N}-mal schnell umgedreht; jedes Mal fällt der Schrot von einem Ende zum anderen und kommt zur Ruhe. Um wie viele °C ist die Temperatur von Schrot und Rohr gestiegen, wenn sich thermisches Gleichgewicht eingestellt hat? (Blei: c = 130 J/(kg·°C), Aluminium: c = 900 J/(kg·°C), g = 10 m/s²)")),
        steps: X((w) => [
          w("Kaybolan mekanik enerji: N·m·g·L = {N}·{ms}·10·{L} = {Q} J.", "Mechanical energy lost: N·m·g·L = {N}·{ms}·10·{L} = {Q} J.", "Verlorene mechanische Energie: N·m·g·L = {N}·{ms}·10·{L} = {Q} J."),
          w("Bu enerji hem bilyeleri hem tüpü aynı ΔT kadar ısıtır. 1 °C için gereken: {ms}·130 + {mt}·900 = {=ms*130+mt*900} J.", "It warms both the shot and the tube by the same ΔT. Per 1 °C: {ms}·130 + {mt}·900 = {=ms*130+mt*900} J.", "Sie erwärmt Schrot und Rohr um dasselbe ΔT. Pro 1 °C: {ms}·130 + {mt}·900 = {=ms*130+mt*900} J."),
          w("ΔT = {Q}/{=ms*130+mt*900} = {y} °C.", "ΔT = {Q}/{=ms*130+mt*900} = {y} °C.", "ΔT = {Q}/{=ms*130+mt*900} = {y} °C.")]),
      },
      { // k4 dövülen demir blok sonra suya atılıyor
        vars: { mc: { values: [1.5, 2, 2.5, 3] }, v: { values: [8, 10, 12] }, N: { values: [40, 50, 60, 80, 90, 100, 120] }, mb: { values: [1, 2, 3] }, mw: { values: [0.25, 0.5] }, Q: "N * mc * v * v / 4", y: "Q / (mb * 450 + mw * 4200)" },
        where: ["y >= 0.5", isInt("y", 1), ...dist(["y", "Q / (mw * 4200)", "2 * y", "Q / (mb * 450)", "4 * y"], 1)],
        answer: "y", distractors: ["Q / (mw * 4200)", "2 * y", "Q / (mb * 450)", "4 * y"],
        figure: (v, f) => ID.cekic(f, { mc: KG(f, FC(f, "m_ç", "m_h", "m_H"), v.mc), v: "v = " + f.n(v.v) + " m/s", blok: FC(f, "demir: " + f.n(v.mb) + " kg", "iron: " + f.n(v.mb) + " kg", "Eisen: " + f.n(v.mb) + " kg"), N: FC(f, v.N + " vuruş", v.N + " blows", v.N + " Schläge"), kap: FC(f, "su: " + f.n(v.mw) + " kg", "water: " + f.n(v.mw) + " kg", "Wasser: " + f.n(v.mw) + " kg") }),
        text: X((w) => w("Bir demirci, {mb} kg kütleli demir bloğa {mc} kg kütleli çekiçle {N} kez vuruyor. Çekiç her vuruşta bloğa {v} m/s süratle çarpıp duruyor ve kinetik enerjisinin yarısı blokta iç enerjiye dönüşüyor. Vuruşlardan hemen sonra blok, sıcaklığı bloğun ilk sıcaklığıyla aynı olan {mw} kg suya bırakılıyor. Isıl denge kurulduğunda suyun sıcaklığı kaç °C artmış olur? (Demir: c = 450 J/(kg·°C), su: c = 4200 J/(kg·°C); kabın ısınması ve ısı kaybı ihmal ediliyor.)",
          "A blacksmith strikes an iron block of mass {mb} kg {N} times with a {mc} kg hammer. Each time the hammer hits the block at {v} m/s and stops, and half of its kinetic energy becomes internal energy of the block. Right after the blows the block is dropped into {mw} kg of water whose temperature equals the block's initial temperature. By how many °C has the water warmed when thermal equilibrium is reached? (Iron: c = 450 J/(kg·°C), water: c = 4200 J/(kg·°C); warming of the container and heat losses ignored.)",
          "Eine Schmiedin schlägt {N}-mal mit einem {mc}-kg-Hammer auf einen Eisenblock der Masse {mb} kg. Der Hammer trifft jedes Mal mit {v} m/s auf und kommt zur Ruhe; die Hälfte seiner kinetischen Energie wird zu innerer Energie des Blocks. Direkt danach wird der Block in {mw} kg Wasser gegeben, dessen Temperatur gleich der Anfangstemperatur des Blocks ist. Um wie viele °C hat sich das Wasser erwärmt, wenn sich thermisches Gleichgewicht eingestellt hat? (Eisen: c = 450 J/(kg·°C), Wasser: c = 4200 J/(kg·°C); Erwärmung des Gefäßes und Wärmeverluste vernachlässigt.)")),
        steps: X((w) => [
          w("Bloğun aldığı enerji: Q = N·½·(½·m·v²) = {N}·½·{=mc*v*v/2} = {Q} J.", "Energy received by the block: Q = N·½·(½·m·v²) = {N}·½·{=mc*v*v/2} = {Q} J.", "Vom Block aufgenommene Energie: Q = N·½·(½·m·v²) = {N}·½·{=mc*v*v/2} = {Q} J."),
          w("Suda bu enerji blok ile su arasında paylaşılır; ikisi de aynı ΔT kadar ısınmış olur: Q = (m_b·c_demir + m_su·c_su)·ΔT.", "In the water this energy is shared between block and water, which both end up ΔT warmer: Q = (m_b·c_iron + m_w·c_water)·ΔT.", "Im Wasser verteilt sich diese Energie auf Block und Wasser, beide sind am Ende um ΔT wärmer: Q = (m_B·c_Eisen + m_W·c_Wasser)·ΔT."),
          w("ΔT = {Q}/({mb}·450 + {mw}·4200) = {Q}/{=mb*450+mw*4200} = {y} °C.", "ΔT = {Q}/({mb}·450 + {mw}·4200) = {Q}/{=mb*450+mw*4200} = {y} °C.", "ΔT = {Q}/({mb}·450 + {mw}·4200) = {Q}/{=mb*450+mw*4200} = {y} °C.")]),
      },
      { // k5 mermi buz üstündeki tahta bloğa saplanıyor: momentum korunur, kinetik enerji kaybının bir kısmı mermiyi ısıtıyor
        vars: { mg: { values: [20] }, Mg: { values: [60, 80, 180] }, v: { values: [130, 156, 208, 260, 312] }, eta: { values: [40, 50, 60, 75] }, V: "mg * v / (mg + Mg)", fr: "Mg / (mg + Mg)", K1: "mg / 1000 * v * v / 2", K2: "(mg + Mg) / 1000 * V * V / 2", y: "eta / 100 * (K1 - K2) / (mg / 1000 * 130)" },
        where: ["y >= 15", "y <= 250", isInt("y", 1), isInt("V", 1), ...dist(["y", "eta / 100 * K1 / (mg / 1000 * 130)", "(K1 - K2) / (mg / 1000 * 130)", "2 * y", "eta / 100 * K2 / (mg / 1000 * 130)"], 1)],
        answer: "y", distractors: ["eta / 100 * K1 / (mg / 1000 * 130)", "(K1 - K2) / (mg / 1000 * 130)", "2 * y", "eta / 100 * K2 / (mg / 1000 * 130)"],
        figure: (v, f) => ID.mermi(f, { m: FC(f, "kurşun: " + v.mg + " g", "lead: " + v.mg + " g", "Blei: " + v.mg + " g"), v: "v = " + f.n(v.v) + " m/s", hedef: "blok", zem: "buz", M: "M = " + v.Mg + " g", alt: FC(f, "sürtünmesiz buz", "frictionless ice", "reibungsfreies Eis") }),
        text: X((w) => w("Kütlesi {mg} g olan kurşun bir mermi, sürtünmesiz buz üzerinde duran {Mg} g kütleli tahta bloğa {v} m/s yatay süratle çarpıp içinde kalıyor; blok ile mermi birlikte kaymaya başlıyor. Çarpışmada kaybolan kinetik enerjinin yüzde {eta} kadarı merminin iç enerjisine dönüştüğüne göre merminin sıcaklığı kaç °C artar? (Kurşunun öz ısısı c = 130 J/(kg·°C))",
          "A lead bullet of mass {mg} g hits a {Mg} g wooden block at rest on frictionless ice at a horizontal speed of {v} m/s and stays inside it; block and bullet slide off together. If {eta} percent of the kinetic energy lost in the collision becomes internal energy of the bullet, by how many °C does the bullet's temperature rise? (Specific heat of lead c = 130 J/(kg·°C))",
          "Ein Bleigeschoss der Masse {mg} g trifft mit der waagerechten Geschwindigkeit {v} m/s auf einen {Mg} g schweren Holzblock, der auf reibungsfreiem Eis ruht, und bleibt darin stecken; Block und Geschoss gleiten gemeinsam weiter. {eta} % der beim Stoß verlorenen kinetischen Energie werden zu innerer Energie des Geschosses. Um wie viele °C steigt dessen Temperatur? (Spezifische Wärmekapazität von Blei c = 130 J/(kg·°C))")),
        steps: X((w) => [
          w("Momentum korunur: {mg}·{v} = ({mg} + {Mg})·V ⇒ V = {V} m/s.", "Momentum is conserved: {mg}·{v} = ({mg} + {Mg})·V ⇒ V = {V} m/s.", "Der Impuls bleibt erhalten: {mg}·{v} = ({mg} + {Mg})·V ⇒ V = {V} m/s."),
          w("Kinetik enerji: önce ½·{=mg/1000}·{v}² = {K1:2} J, sonra ½·{=(mg+Mg)/1000}·{V}² = {K2:2} J; kayıp {=K1-K2:2} J.", "Kinetic energy: before ½·{=mg/1000}·{v}² = {K1:2} J, after ½·{=(mg+Mg)/1000}·{V}² = {K2:2} J; loss {=K1-K2:2} J.", "Kinetische Energie: vorher ½·{=mg/1000}·{v}² = {K1:2} J, nachher ½·{=(mg+Mg)/1000}·{V}² = {K2:2} J; Verlust {=K1-K2:2} J."),
          w("Mermiye geçen: Q = {=eta/100}·{=K1-K2:2} = {=eta/100*(K1-K2):2} J; ΔT = Q/(m·c) = {=eta/100*(K1-K2):2}/({=mg/1000}·130) = {y} °C.", "To the bullet: Q = {=eta/100}·{=K1-K2:2} = {=eta/100*(K1-K2):2} J; ΔT = Q/(m·c) = {=eta/100*(K1-K2):2}/({=mg/1000}·130) = {y} °C.", "An das Geschoss: Q = {=eta/100}·{=K1-K2:2} = {=eta/100*(K1-K2):2} J; ΔT = Q/(m·c) = {=eta/100*(K1-K2):2}/({=mg/1000}·130) = {y} °C.")]),
      },
    ],
  });

  // --- açık uçlu: kaybolan mekanik enerji → ısınan cisme geçen pay → sıcaklık artışı
  {
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const metin = (tr, en, de) => X((w) => w(tr + " Aşağıdaki soruları cevaplayınız.", en + " Answer the questions below.", de + " Beantworte die folgenden Fragen."));
    const pQ = (tr, en, de) => P("J", "Q", 0, ["Bu enerjinin kaç J'ü " + tr + " geçmiştir?", "How much of this energy, in J, went to " + en + "?", "Wie viel davon in J ging an " + de + "?"],
      ["Q = {=eta/100}·{E} = {Q} J.", "Q = {=eta/100}·{E} = {Q} J.", "Q = {=eta/100}·{E} = {Q} J."]);
    const pT = (kutle, c, tr, en, de) => P("°C", "y", 1, [tr + " sıcaklığı kaç °C artar?", "By how many °C does the temperature of " + en + " rise?", "Um wie viele °C steigt die Temperatur " + de + "?"],
      [0, 1, 2].map(() => "ΔT = Q/(m·c) = {Q}/({" + kutle + "}·" + c + ") = {y:1} °C."));
    QB.add({
      id: "fiz12-enerji-isi-donusum-acik", subject: "fizik", topic: "enerji", grade: 12, level: 2,
      aile: "e12b-isi-donusum", outcome: "FİZ.12.2.5",
      type: "yazili",
      parts: [
        P("J", "E", 0, ["Ağırlıkların inişler boyunca kaybettiği toplam potansiyel enerji kaç J'dür?", "How much potential energy, in J, do the weights lose in all the descents together?", "Wie viel Lageenergie in J verlieren die Gewichte bei allen Abstiegen zusammen?"],
          ["E = N·2·M·g·h = {N}·2·{M}·10·{h} = {E} J.", "E = N·2·M·g·h = {N}·2·{M}·10·{h} = {E} J.", "E = N·2·M·g·h = {N}·2·{M}·10·{h} = {E} J."]),
        pQ("suya", "the water", "das Wasser"),
        pT("mw", 4200, "Suyun", "the water", "des Wassers"),
      ],
      scenarios: [
        { // k1 Joule'ün pervaneli kalorimetresi
          vars: { M: { values: [3, 4, 5] }, h: { values: [1, 1.5, 2] }, N: { values: [10, 14, 15, 20, 21, 25, 28, 30, 35, 40] }, mw: { values: [0.25, 0.5] }, eta: { values: [70, 75, 80, 84, 90] }, E: "N * 2 * M * 10 * h", Q: "eta / 100 * E", y: "Q / (mw * 4200)" },
          where: ["y >= 0.4", isInt("Q"), isInt("y", 1)],
          figure: (v, f) => ID.joule(f, { M: f.n(v.M) + " kg", h: "h = " + f.n(v.h) + " m", su: FC(f, "su: " + f.n(v.mw) + " kg", "water: " + f.n(v.mw) + " kg", "Wasser: " + f.n(v.mw) + " kg"), N: FC(f, v.N + " kez indirilir", "lowered " + v.N + " times", v.N + "-mal abgesenkt") }),
          text: metin("Joule'ün deneyine benzer bir düzenekte, ısı yalıtımlı bir kaptaki {mw} kg suyun içine bir pervane yerleştirilmiştir. İplerle pervanenin miline bağlı, her birinin kütlesi M = {M} kg olan iki ağırlık h = {h} m yüksekten yavaşça inerken pervaneyi döndürüyor; ağırlıklar yukarı sarılıp bu işlem {N} kez tekrarlanıyor. Ağırlıkların kaybettiği potansiyel enerjinin yüzde {eta} kadarı suda iç enerjiye dönüşüyor. (c_su = 4200 J/(kg·°C), g = 10 m/s²)",
            "In a setup like Joule's experiment, a paddle wheel sits in {mw} kg of water in an insulated vessel. Two weights, each of mass M = {M} kg, tied by strings to the axle of the paddle wheel, turn it as they slowly descend h = {h} m; the weights are wound up again and this is repeated {N} times. {eta} percent of the potential energy lost by the weights becomes internal energy of the water. (c_water = 4200 J/(kg·°C), g = 10 m/s²)",
            "In einem Aufbau wie beim Joule-Versuch steckt ein Schaufelrad in {mw} kg Wasser in einem wärmeisolierten Gefäß. Zwei Gewichte mit je M = {M} kg, über Schnüre mit der Achse des Schaufelrads verbunden, drehen es, während sie langsam um h = {h} m absinken; die Gewichte werden wieder hochgezogen, und das Ganze wird {N}-mal wiederholt. {eta} % der verlorenen Lageenergie der Gewichte werden zu innerer Energie des Wassers. (c_Wasser = 4200 J/(kg·°C), g = 10 m/s²)"),
        },
        { // k2 itfaiyeci direkten sabit süratle iniyor; eldivenler ısınıyor
          vars: { m: { values: [60, 70, 75, 80, 90] }, h: { values: [4, 5, 6] }, eta: { values: [40, 45, 50, 60] }, me: { values: [0.3, 0.4, 0.5] }, E: "m * 10 * h", Q: "eta / 100 * E", y: "Q / (me * 1500)" },
          where: [isInt("Q"), isInt("y", 1)],
          figure: (v, f) => ID.direk(f, { h: "h = " + f.n(v.h) + " m", m: "m = " + f.n(v.m) + " kg", v: FC(f, "sabit sürat", "constant speed", "konstante Geschw."), eld: FC(f, "deri eldiven", "leather gloves", "Lederhandschuhe") }),
          text: metin("Kütlesi m = {m} kg olan bir itfaiyeci, üst kattan zemine inen düşey bir direğe tutunarak h = {h} m aşağı sabit süratle kayıyor. Kaybolan mekanik enerjinin yüzde {eta} kadarı, toplam kütlesi {me} kg olan deri eldivenlerinde iç enerjiye dönüşüyor; kalanı direğe geçiyor. (Derinin öz ısısı c = 1500 J/(kg·°C), g = 10 m/s²)",
            "A firefighter of mass m = {m} kg slides h = {h} m down a vertical pole at constant speed, from the upper floor to the ground. {eta} percent of the mechanical energy lost becomes internal energy of the leather gloves, which have a total mass of {me} kg; the rest goes to the pole. (Specific heat of leather c = 1500 J/(kg·°C), g = 10 m/s²)",
            "Eine Feuerwehrfrau der Masse m = {m} kg rutscht mit konstanter Geschwindigkeit an einer senkrechten Stange h = {h} m vom Obergeschoss zum Boden hinab. {eta} % der verlorenen mechanischen Energie werden zu innerer Energie ihrer Lederhandschuhe mit zusammen {me} kg; der Rest geht an die Stange. (Spezifische Wärmekapazität von Leder c = 1500 J/(kg·°C), g = 10 m/s²)"),
          parts: [
            P("J", "E", 0, ["İtfaiyecinin inişi sırasında kaç J mekanik enerji kaybolur?", "How much mechanical energy, in J, is lost during the slide?", "Wie viel mechanische Energie in J geht beim Hinabrutschen verloren?"],
              ["Sürat sabit olduğundan kinetik enerji değişmez; kaybolan enerji potansiyel enerjidir: E = m·g·h = {m}·10·{h} = {E} J.", "The speed is constant, so the kinetic energy does not change; the energy lost is potential energy: E = m·g·h = {m}·10·{h} = {E} J.", "Die Geschwindigkeit ist konstant, die kinetische Energie ändert sich nicht; verloren geht Lageenergie: E = m·g·h = {m}·10·{h} = {E} J."]),
            pQ("eldivenlere", "the gloves", "die Handschuhe"),
            pT("me", 1500, "Eldivenlerin", "the gloves", "der Handschuhe"),
          ],
        },
        { // k3 sütunlu matkapla alüminyum parça deliniyor (E = P·t)
          vars: { P: { values: [250, 400, 500, 600, 750] }, t: { values: [30, 40, 60, 90, 120] }, eta: { values: [40, 50, 60, 75] }, mp: { values: [0.5, 0.8, 1, 1.5, 2] }, E: "P * t", Q: "eta / 100 * E", y: "Q / (mp * 900)" },
          where: ["y >= 5", "y <= 60", isInt("Q"), isInt("y", 1)],
          figure: (v, f) => ID.matkap(f, { P: "P = " + f.n(v.P) + " W", t: "t = " + f.n(v.t) + " s", parca: f.n(v.mp) + " kg", ad: FC(f, "alüminyum", "aluminium", "Aluminium") }),
          text: metin("Bir atölyede kütlesi {mp} kg olan alüminyum parça sütunlu matkapla {t} s boyunca deliniyor. Matkabın dönen ucu bu sürede sürtünmeye karşı {P} W sabit güçle iş yapıyor. Bu enerjinin yüzde {eta} kadarı parçada iç enerjiye dönüşüyor; kalanı matkap ucuna, talaşa ve havaya geçiyor. (Alüminyumun öz ısısı c = 900 J/(kg·°C))",
            "In a workshop an aluminium part of mass {mp} kg is drilled with a pillar drill for {t} s. During this time the turning bit does work against friction at a constant power of {P} W. {eta} percent of this energy becomes internal energy of the part; the rest goes to the bit, the chips and the air. (Specific heat of aluminium c = 900 J/(kg·°C))",
            "In einer Werkstatt wird ein Aluminiumteil der Masse {mp} kg mit einer Ständerbohrmaschine {t} s lang gebohrt. Der rotierende Bohrer verrichtet dabei mit konstant {P} W Arbeit gegen die Reibung. {eta} % dieser Energie werden zu innerer Energie des Teils; der Rest geht an Bohrer, Späne und Luft. (Spezifische Wärmekapazität von Aluminium c = 900 J/(kg·°C))"),
          parts: [
            P("J", "E", 0, ["Matkap ucu bu sürede sürtünmeye karşı kaç J iş yapmıştır?", "How much work, in J, does the bit do against friction in this time?", "Wie viel Arbeit in J verrichtet der Bohrer in dieser Zeit gegen die Reibung?"],
              ["E = P·t = {P}·{t} = {E} J.", "E = P·t = {P}·{t} = {E} J.", "E = P·t = {P}·{t} = {E} J."]),
            pQ("parçaya", "the part", "das Aluminiumteil"),
            pT("mp", 900, "Parçanın", "the part", "des Teils"),
          ],
        },
        { // k4 bisikletli yokuşu frenleyerek iniyor: E = m·g·h − ½·m·v²
          vars: { m: { values: [70, 80, 90, 100] }, h: { values: [20, 30, 40, 45] }, v: { values: [4, 6, 8, 10] }, eta: { values: [75, 80, 90] }, mj: { values: [0.8, 1, 1.2, 1.5] }, E: "m * 10 * h - m * v * v / 2", Q: "eta / 100 * E", y: "Q / (mj * 900)" },
          where: ["y <= 60", isInt("Q"), isInt("y", 1)],
          figure: (v, f) => ID.bisiklet(f, { h: "h = " + f.n(v.h) + " m", v: "v = " + f.n(v.v) + " m/s", m: "m = " + f.n(v.m) + " kg", jant: FC(f, "2 jant: " + f.n(v.mj) + " kg alüminyum", "2 rims: " + f.n(v.mj) + " kg aluminium", "2 Felgen: " + f.n(v.mj) + " kg Aluminium") }),
          text: metin("Bisikletiyle birlikte kütlesi m = {m} kg olan bir sürücü, h = {h} m yüksekliğindeki bir yokuşun başından ilk hızsız harekete başlıyor ve frenlere basarak yokuşun sonuna v = {v} m/s süratle ulaşıyor. Hava direnci önemsizdir; kaybolan mekanik enerjinin yüzde {eta} kadarı, toplam kütlesi {mj} kg olan iki alüminyum jantta iç enerjiye dönüşüyor. (Alüminyumun öz ısısı c = 900 J/(kg·°C), g = 10 m/s²)",
            "A cyclist whose mass with the bicycle is m = {m} kg starts from rest at the top of a hill h = {h} m high and, using the brakes, reaches the bottom at v = {v} m/s. Air resistance is negligible; {eta} percent of the mechanical energy lost becomes internal energy of the two aluminium rims, which have a total mass of {mj} kg. (Specific heat of aluminium c = 900 J/(kg·°C), g = 10 m/s²)",
            "Eine Radfahrerin (mit Rad m = {m} kg) startet aus der Ruhe am oberen Ende eines h = {h} m hohen Hangs und erreicht bremsend das untere Ende mit v = {v} m/s. Der Luftwiderstand ist vernachlässigbar; {eta} % der verlorenen mechanischen Energie werden zu innerer Energie der beiden Aluminiumfelgen mit zusammen {mj} kg. (Spezifische Wärmekapazität von Aluminium c = 900 J/(kg·°C), g = 10 m/s²)"),
          parts: [
            P("J", "E", 0, ["Yokuş boyunca kaç J mekanik enerji kaybolmuştur?", "How much mechanical energy, in J, is lost on the way down?", "Wie viel mechanische Energie in J geht am Hang verloren?"],
              ["Başta yalnız m·g·h = {m}·10·{h} = {=m*10*h} J, sonda yalnız ½·m·v² = ½·{m}·{v}² = {=m*v*v/2} J vardır. E = {=m*10*h} − {=m*v*v/2} = {E} J.", "At the top there is only m·g·h = {m}·10·{h} = {=m*10*h} J, at the bottom only ½·m·v² = ½·{m}·{v}² = {=m*v*v/2} J. E = {=m*10*h} − {=m*v*v/2} = {E} J.", "Oben gibt es nur m·g·h = {m}·10·{h} = {=m*10*h} J, unten nur ½·m·v² = ½·{m}·{v}² = {=m*v*v/2} J. E = {=m*10*h} − {=m*v*v/2} = {E} J."]),
            pQ("jantlara", "the rims", "die Felgen"),
            pT("mj", 900, "Jantların", "the rims", "der Felgen"),
          ],
        },
        { // k5 otomobil yavaşlıyor (durmuyor): E = ½·m·(v₁² − v₂²)
          vars: { m: { values: [1000, 1200, 1500] }, v1: { values: [25, 30] }, v2: { values: [10, 15, 20] }, eta: { values: [75, 80, 90] }, md: { values: [20, 24, 25, 30] }, E: "m * (v1 * v1 - v2 * v2) / 2", Q: "eta / 100 * E", y: "Q / (md * 450)" },
          where: ["y >= 5", isInt("Q"), isInt("y", 1)],
          figure: (v, f) => ID.fren(f, { v: f.n(v.v1) + " m/s → " + f.n(v.v2) + " m/s", m: "m = " + f.n(v.m) + " kg", disk: FC(f, "4 disk: " + f.n(v.md) + " kg demir", "4 discs: " + f.n(v.md) + " kg iron", "4 Scheiben: " + f.n(v.md) + " kg Eisen") }),
          text: metin("Kütlesi m = {m} kg olan bir otomobil, düz yolda süratini fren yaparak {v1} m/s'den {v2} m/s'ye düşürüyor. Kaybolan kinetik enerjinin yüzde {eta} kadarı, toplam kütlesi {md} kg olan dört demir fren diskinde iç enerjiye dönüşüyor. (Demirin öz ısısı c = 450 J/(kg·°C))",
            "A car of mass m = {m} kg slows down on a level road from {v1} m/s to {v2} m/s by braking. {eta} percent of the kinetic energy lost becomes internal energy of the four iron brake discs, which have a total mass of {md} kg. (Specific heat of iron c = 450 J/(kg·°C))",
            "Ein Auto der Masse m = {m} kg bremst auf ebener Straße von {v1} m/s auf {v2} m/s ab. {eta} % der verlorenen kinetischen Energie werden zu innerer Energie der vier eisernen Bremsscheiben mit zusammen {md} kg. (Spezifische Wärmekapazität von Eisen c = 450 J/(kg·°C))"),
          parts: [
            P("J", "E", 0, ["Otomobil frenleme sırasında kaç J kinetik enerji kaybetmiştir?", "How much kinetic energy, in J, does the car lose while braking?", "Wie viel kinetische Energie in J verliert das Auto beim Bremsen?"],
              ["E = ½·m·(v₁² − v₂²) = ½·{m}·({v1}² − {v2}²) = {E} J.", "E = ½·m·(v₁² − v₂²) = ½·{m}·({v1}² − {v2}²) = {E} J.", "E = ½·m·(v₁² − v₂²) = ½·{m}·({v1}² − {v2}²) = {E} J."]),
            pQ("disklere", "the discs", "die Scheiben"),
            pT("md", 450, "Disklerin", "the discs", "der Scheiben"),
          ],
        },
      ],
    });
  }
})();
