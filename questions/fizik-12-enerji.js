// FİZİK · 12. sınıf enerji — yeni kalıplar (#225, dal gelistirme/225-12-fizik-2).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. g = 10 m/s² alınır.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-fizik-12-enerji.js) yeniden hesaplar.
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
})();
