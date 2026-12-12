// FİZİK · tork ve denge (11) — sürtünmesiz duvara dayalı merdiven; tabanı yatay bir kuvvetle tutulur.
// orta (ters): tutma kuvveti verilir, merdivenin kütlesi sorulur; zor: merdivende bir kişi s oranında yükselmişken tutma kuvveti sorulur.
// K14 parti 15, aile-18, 2026-12-07. Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile18.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X } = QB.ORTAK;
  const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
  const XW = 262, YG = 176;

  // ---- şekil: merdiven (ölçekli), duvar sağda; tabanda yatay kuvveti sağlayan düzenek kurguya göre değişir ----
  // k: 1 pürüzlü beton zemin (sürtünme) · 2 tabandan duvar dibine yatay ip · 3 kaldırım kenarı (tampon) · 4 tabanı iten işçi · 5 laboratuvar: model merdiven + yatay dinamometre
  const sahne = (k, mod) => (v, f) => {
    const zor = mod === "zor", ppm = Math.min(140 / v.h, 190 / v.b), xb = XW - v.b * ppm, yt = YG - v.h * ppm, s = f.svg(380, 232);
    let g = f.duvar(XW, 14, YG, 1) + (k === 5 ? f.rect(20, YG, XW - 20, 8, "obj") + f.rect(26, YG + 8, 6, 20, "obj") + f.rect(XW - 40, YG + 8, 6, 20, "obj") : f.ground(10, XW, YG));
    const base = YG;
    let ok = "", et = "";
    if (k === 1) { ok = f.arrow(xb - 2, base - 4, xb + 42, base - 4, "acc", 9); et = f.text(xb + 20, base - 14, "f", { halo: true }); }
    else if (k === 2) { g += f.line(xb, base - 3, XW, base - 3, "thin") + f.dot(XW, base - 3, 2.6) + f.dot(xb, base - 3, 2.6); ok = f.arrow(xb + 6, base - 12, xb + 46, base - 12, "acc", 9); et = f.text(xb + 28, base - 22, "T", { halo: true }); }
    else if (k === 3) { g += f.rect(xb - 26, base - 18, 22, 18, "obj", 1); ok = f.arrow(xb - 2, base - 26, xb + 34, base - 26, "acc", 9); et = f.text(xb + 16, base - 36, "N", { halo: true }); }
    else if (k === 4) { g += f.kisi(xb - 34, base, 56, 1); ok = f.arrow(xb - 2, base - 26, xb + 34, base - 26, "acc", 9); et = f.text(xb + 16, base - 36, "F", { halo: true }); }
    else { const px = xb + 78; g += f.rect(px, base - 22, 6, 22, "obj") + f.line(xb, base - 8, xb + 20, base - 8) + f.rect(xb + 20, base - 14, 34, 12, "obj", 2) + f.line(xb + 54, base - 8, px, base - 8) + f.text(xb + 37, base + 22, zor ? "F = ?" : "F = " + f.n(v.F) + " N", { halo: true, cls: zor ? "b" : "" }) + f.dot(xb, base - 8, 2.6); }
    s.add(g, f.line(xb, base, XW, yt, "ln thick"));
    // ağırlık merkezi işareti ve kişi
    const mx = (xb + XW) / 2, my = (base + yt) / 2;
    s.add(f.dot(mx, my, 3));
    s.add(f.text(8, 32, zor ? "M = " + f.n(v.M) + " kg" : "M = ?", { a: "start", cls: zor ? "" : "b" }));
    if (zor) { const q = v.s, px = xb + (XW - xb) * q, py = base + (yt - base) * q; s.add(f.kisi(px - 12, py, 34, 1), f.text(px - 22, py - 38, "m = " + f.n(v.P) + " kg", { a: "end", halo: true })); }
    s.add(ok, et);
    s.add(f.dimH(xb, XW, base + (k === 5 ? 50 : 30), "b = " + f.n(v.b) + " m", false, true), f.dimV(XW + 22, yt, base, "h = " + f.n(v.h) + " m", false, true));
    s.add(f.text(8, 14, k === 1 || k === 2 || k === 3 || k === 4 ? (k === 1 ? "f" : k === 2 ? "T" : k === 3 ? "N" : "F") + " = " + (zor ? "?" : f.n(v.F) + " N") : "", { a: "start", halo: true, cls: zor ? "b" : "" }));
    return s;
  };

  const GEO = "sqrt(b * b + h * h)";
  const MO = "2 * F * h / (10 * b)";
  const sO = (o) => ({ vars: o.vars, where: [ex(GEO, 1), ex(MO, o.dec), "h > b"], unit: "kg", decimals: o.dec, figure: sahne(o.k, "orta"), text: o.text });
  const VB = [1.2, 1.5, 2.4, 3, 3.6, 4.5], VH = [1.6, 2, 3.2, 4, 4.8, 6];
  QB.add({
    id: "fiz11-tork-merdiven-orta", subject: "fizik", topic: "tork", grade: 11, level: 2,
    aile: "tork-merdiven", outcome: "FİZ.12.1.2",
    answer: MO, unit: "kg", decimals: 1,
    distractors: ["F * h / (10 * b)", "2 * F * b / (10 * h)", "F * h / (5 * sqrt(b * b + h * h))", "F / 10"],
    steps: X((w) => [
      w("Duvar sürtünmesiz olduğundan duvarın merdivene tepkisi yataydır. Merdivene etki eden dış kuvvetler: ağırlık (merkezde), duvar tepkisi (üstte, yatay), zeminden dikey tepki ve tabanda yatay F kuvveti. Tabana göre tork alınırsa zemin tepkisi ve F tork üretmez.", "Since the wall is frictionless its force on the ladder is horizontal. External forces: weight (at the centre), wall force (top, horizontal), vertical reaction of the ground and a horizontal force F at the foot. Taking torques about the foot removes the ground reaction and F.", "Da die Wand reibungsfrei ist, wirkt sie waagerecht auf die Leiter. Äußere Kräfte: Gewicht (in der Mitte), Wandkraft (oben, waagerecht), senkrechte Bodenkraft und waagerechte Kraft F am Fuß. Das Drehmoment um den Fuß eliminiert Bodenkraft und F."),
      w("Yatay denge: duvar tepkisi N_w = F = {F} N. Tabana göre tork: N_w·h = M·g·(b/2) → M = 2·F·h/(g·b).", "Horizontal balance: wall force N_w = F = {F} N. Torque about the foot: N_w·h = M·g·(b/2) → M = 2·F·h/(g·b).", "Waagerechtes Gleichgewicht: Wandkraft N_w = F = {F} N. Drehmoment um den Fuß: N_w·h = M·g·(b/2) → M = 2·F·h/(g·b)."),
      w("M = 2·{F}·{h} / (10·{b}) = {=2*F*h/(10*b):2} (b ve h bir dik üçgenin dik kenarları; merdiven boyu {=sqrt(b*b+h*h):1} m ile ayrıca tutarlıdır).", "M = 2·{F}·{h} / (10·{b}) = {=2*F*h/(10*b):2} (b and h are the legs of a right triangle; the ladder length is {=sqrt(b*b+h*h):1} m).", "M = 2·{F}·{h} / (10·{b}) = {=2*F*h/(10*b):2} (b und h sind die Katheten; die Leiterlänge beträgt {=sqrt(b*b+h*h):1} m).")]),
    scenarios: [
      sO({ k: 1, dec: 1, vars: { b: { values: [1.2, 1.5] }, h: { values: [1.6, 2] }, F: { values: [30, 36, 40, 45, 48, 60, 72, 80, 90, 120, 150] } },
        text: X((w) => w("Sürtünmesiz bir duvara dayalı homojen bir merdivenin tabanı duvardan {b} m, merdivenin duvara değdiği nokta zeminden {h} m yüksektedir. Merdivenin tabanı beton zeminde, merdiven kaymayacak biçimde durmaktadır ve zeminin tabana uyguladığı yatay sürtünme kuvveti {F} N'dur. Merdivenin kütlesi kaç kg'dır? (g = 10 m/s²)",
          "A uniform ladder leans against a frictionless wall; its foot is {b} m from the wall and it touches the wall {h} m above the floor. The foot rests on a concrete floor without slipping, and the horizontal friction force of the floor on the foot is {F} N. What is the mass of the ladder, in kg? (g = 10 m/s²)",
          "Eine homogene Leiter lehnt an einer reibungsfreien Wand; ihr Fuß ist {b} m von der Wand entfernt, und sie berührt die Wand {h} m über dem Boden. Der Fuß steht auf Betonboden ohne zu rutschen, die waagerechte Reibungskraft des Bodens am Fuß beträgt {F} N. Welche Masse hat die Leiter (in kg)? (g = 10 m/s²)")) }),
      sO({ k: 2, dec: 1, vars: { b: { values: [1, 1.5] }, h: { values: [2.4, 3.6] }, F: { values: [30, 36, 40, 45, 48, 60, 72, 80, 90, 120, 150] } },
        text: X((w) => w("Cilalı bir zeminde sürtünmesiz bir duvara dayalı homojen bir merdivenin tabanı duvardan {b} m, değdiği nokta zeminden {h} m yüksektedir. Kaymaması için merdivenin tabanı, duvarın dibindeki bir kancaya yatay bir iple bağlanmıştır ve ipteki gerilme {F} N'dur. Merdivenin kütlesi kaç kg'dır? (g = 10 m/s²)",
          "A uniform ladder leans against a frictionless wall on a polished floor; its foot is {b} m from the wall and it touches the wall {h} m above the floor. To stop it slipping, the foot is tied by a horizontal rope to a hook at the base of the wall, and the tension in the rope is {F} N. What is the mass of the ladder, in kg? (g = 10 m/s²)",
          "Eine homogene Leiter lehnt auf poliertem Boden an einer reibungsfreien Wand; ihr Fuß ist {b} m von der Wand entfernt, und sie berührt die Wand {h} m über dem Boden. Damit sie nicht rutscht, ist der Fuß mit einem waagerechten Seil an einem Haken am Wandfuß befestigt; die Seilspannung beträgt {F} N. Welche Masse hat die Leiter (in kg)? (g = 10 m/s²)")) }),
      sO({ k: 3, dec: 1, vars: { b: { values: [2.4, 3] }, h: { values: [3.2, 4] }, F: { values: [30, 36, 40, 45, 48, 60, 72, 80, 90, 120, 150] } },
        text: X((w) => w("Bir kaldırımın kenarına dayanan homojen bir merdiven, sürtünmesiz bir duvara yaslanmıştır; tabanı duvardan {b} m, değdiği nokta zeminden {h} m yüksektedir. Merdivenin tabanı, kaldırım kenarının sağladığı yatay bir tepkiyle kaymadan durmaktadır ve bu tepki {F} N'dur. Merdivenin kütlesi kaç kg'dır? (g = 10 m/s²)",
          "A uniform ladder whose foot is held by a kerb leans against a frictionless wall; its foot is {b} m from the wall and it touches the wall {h} m above the ground. The kerb provides a horizontal reaction of {F} N that keeps the foot from slipping. What is the mass of the ladder, in kg? (g = 10 m/s²)",
          "Eine homogene Leiter, deren Fuß an einer Bordsteinkante anliegt, lehnt an einer reibungsfreien Wand; ihr Fuß ist {b} m von der Wand entfernt, und sie berührt die Wand {h} m über dem Boden. Die Bordsteinkante liefert eine waagerechte Gegenkraft von {F} N, die den Fuß am Rutschen hindert. Welche Masse hat die Leiter (in kg)? (g = 10 m/s²)")) }),
      sO({ k: 4, dec: 1, vars: { b: { values: [2.5, 4.5] }, h: { values: [6] }, F: { values: [30, 36, 40, 45, 48, 60, 72, 80, 90, 120, 150] } },
        text: X((w) => w("Bir işçi, sürtünmesiz bir duvara dayalı homojen bir merdivenin tabanını duvara doğru yatay olarak {F} N'luk kuvvetle iterek merdiveni tam kaymak üzereyken tutuyor. Merdivenin tabanı duvardan {b} m, değdiği nokta zeminden {h} m yüksektedir. Merdivenin kütlesi kaç kg'dır? (g = 10 m/s²)",
          "A worker holds a uniform ladder that is leaning on a frictionless wall by pushing its foot horizontally towards the wall with a force of {F} N; the ladder is just about to slip. The foot is {b} m from the wall and the ladder touches the wall {h} m above the floor. What is the mass of the ladder, in kg? (g = 10 m/s²)",
          "Ein Arbeiter hält eine an einer reibungsfreien Wand lehnende homogene Leiter, indem er ihren Fuß mit {F} N waagerecht zur Wand drückt; die Leiter steht gerade vor dem Rutschen. Der Fuß ist {b} m von der Wand entfernt, die Leiter berührt die Wand {h} m über dem Boden. Welche Masse hat die Leiter (in kg)? (g = 10 m/s²)")) }),
      sO({ k: 5, dec: 1, vars: { b: { values: [0.6, 0.9] }, h: { values: [0.8, 1.2] }, F: { values: [3, 3.6, 4, 4.5, 4.8, 6, 7.2, 8, 9, 12] } },
        text: X((w) => w("Laboratuvarda masanın üzerinde, sürtünmesiz bir duvara dayalı homojen bir model merdiven vardır: tabanı duvardan {b} m, değdiği nokta masadan {h} m yüksektedir. Merdivenin tabanı, duvara doğru uzanan yatay bir dinamometre ile bir desteğe bağlanmıştır ve dinamometre {F} N göstermektedir. Merdivenin kütlesi kaç kg'dır? (g = 10 m/s²)",
          "In a laboratory a uniform model ladder leans against a frictionless wall on a bench: its foot is {b} m from the wall and it touches the wall {h} m above the bench. The foot is connected to a support by a horizontal dynamometer running towards the wall, and the dynamometer reads {F} N. What is the mass of the ladder, in kg? (g = 10 m/s²)",
          "Im Labor lehnt eine homogene Modellleiter auf einer Werkbank an einer reibungsfreien Wand: Ihr Fuß ist {b} m von der Wand entfernt, und sie berührt die Wand {h} m über der Werkbank. Der Fuß ist über einen waagerechten Kraftmesser zur Wand hin an einer Halterung befestigt, der Kraftmesser zeigt {F} N an. Welche Masse hat die Leiter (in kg)? (g = 10 m/s²)")) }),
    ],
  });

  const FZ = "(M / 2 + P * s) * 10 * b / h";
  const sZ = (o) => ({ vars: o.vars, where: [ex(GEO, 1), ex(FZ, o.dec), "h > b"], unit: "N", decimals: o.dec, figure: sahne(o.k, "zor"), text: o.text });
  const VM = [10, 12, 16, 20, 24, 30], VP = [40, 50, 60, 70, 80], VS = [0.25, 0.4, 0.5, 0.6, 0.75];
  const dz = (bb, hh, a, b, c) => ({ b: { values: bb }, h: { values: hh }, M: { values: a }, P: { values: b }, s: { values: c } });
  QB.add({
    id: "fiz11-tork-merdiven-zor", subject: "fizik", topic: "tork", grade: 11, level: 3,
    aile: "tork-merdiven", outcome: "FİZ.12.1.2",
    answer: FZ, unit: "N", decimals: 1,
    distractors: ["(M / 2 + P * s) * 10", "(M / 2 + P) * 10 * b / h", "(M + P * s) * 10 * b / h", "(M / 2 + P * s) * 10 * h / b"],
    steps: X((w) => [
      w("Dış kuvvetler: merdivenin ağırlığı M·g (orta noktada), kişinin ağırlığı m·g (tabandan merdiven boyunun s katı uzaklıkta), duvarın yatay tepkisi N_w (üstte), zeminden dikey tepki ve tabanda yatay F. Tabana göre tork alınır.", "External forces: the ladder's weight M·g (at its midpoint), the person's weight m·g (at s times the ladder length from the foot), the wall's horizontal force N_w (top), the vertical ground reaction and a horizontal F at the foot. Take torques about the foot.", "Äußere Kräfte: Leitergewicht M·g (in der Mitte), Gewicht der Person m·g (im s-fachen der Leiterlänge vom Fuß), waagerechte Wandkraft N_w (oben), senkrechte Bodenkraft und waagerechte Kraft F am Fuß. Drehmomente um den Fuß."),
      w("Yatay konumlar tabandan ölçülür: ağırlık merkezi b/2, kişi s·b uzaklıktadır (benzer üçgenler). N_w·h = M·g·b/2 + m·g·s·b.", "Horizontal distances from the foot: the centre of mass is at b/2, the person at s·b (similar triangles). N_w·h = M·g·b/2 + m·g·s·b.", "Waagerechte Abstände vom Fuß: Schwerpunkt bei b/2, Person bei s·b (ähnliche Dreiecke). N_w·h = M·g·b/2 + m·g·s·b."),
      w("Yatay denge: F = N_w = (M/2 + m·s)·g·b/h = ({M}/2 + {P}·{s})·10·{b}/{h} = {=(M/2+P*s)*10*b/h:2} N.", "Horizontal balance: F = N_w = (M/2 + m·s)·g·b/h = ({M}/2 + {P}·{s})·10·{b}/{h} = {=(M/2+P*s)*10*b/h:2} N.", "Waagerechtes Gleichgewicht: F = N_w = (M/2 + m·s)·g·b/h = ({M}/2 + {P}·{s})·10·{b}/{h} = {=(M/2+P*s)*10*b/h:2} N.")]),
    scenarios: [
      sZ({ k: 1, dec: 1, vars: dz([1.2, 1.5], [1.6, 2], VM, VP, VS),
        text: X((w) => w("Sürtünmesiz bir duvara dayalı {M} kg kütleli homojen bir merdivenin tabanı duvardan {b} m, duvara değdiği nokta zeminden {h} m yüksektedir. {P} kg kütleli bir kişi, merdivenin tabanından itibaren boyunun {s} katı kadar yükseğe çıkmıştır. Merdiven beton zeminde kaymadan durduğuna göre zeminin tabana uyguladığı sürtünme kuvveti kaç N'dur? (g = 10 m/s²)",
          "A uniform ladder of mass {M} kg leans against a frictionless wall; its foot is {b} m from the wall and it touches the wall {h} m above the floor. A person of mass {P} kg has climbed to {s} times the ladder's length from the foot. The ladder does not slip on the concrete floor. What is the friction force of the floor on the foot, in N? (g = 10 m/s²)",
          "Eine homogene Leiter der Masse {M} kg lehnt an einer reibungsfreien Wand; ihr Fuß ist {b} m von der Wand entfernt, und sie berührt die Wand {h} m über dem Boden. Eine Person von {P} kg ist bis zum {s}-fachen der Leiterlänge vom Fuß aus hinaufgestiegen. Die Leiter rutscht auf dem Betonboden nicht. Wie groß ist die Reibungskraft des Bodens am Fuß (in N)? (g = 10 m/s²)")) }),
      sZ({ k: 2, dec: 1, vars: dz([1, 1.5], [2.4, 3.6], VM, VP, VS),
        text: X((w) => w("Cilalı bir zeminde, sürtünmesiz bir duvara dayalı {M} kg kütleli homojen bir merdivenin tabanı duvardan {b} m, değdiği nokta zeminden {h} m yüksektedir. Merdivenin tabanı, duvarın dibindeki bir kancaya yatay bir iple bağlıdır. {P} kg kütleli bir kişi tabandan itibaren merdiven boyunun {s} katı kadar yükseğe çıktığında ipteki gerilme kaç N olur? (g = 10 m/s²)",
          "On a polished floor, a uniform ladder of mass {M} kg leans against a frictionless wall; its foot is {b} m from the wall and it touches the wall {h} m above the floor. The foot is tied to a hook at the base of the wall by a horizontal rope. When a person of mass {P} kg has climbed to {s} times the ladder's length from the foot, what is the tension in the rope, in N? (g = 10 m/s²)",
          "Auf poliertem Boden lehnt eine homogene Leiter der Masse {M} kg an einer reibungsfreien Wand; ihr Fuß ist {b} m von der Wand entfernt, und sie berührt die Wand {h} m über dem Boden. Der Fuß ist mit einem waagerechten Seil an einem Haken am Wandfuß befestigt. Ist eine Person von {P} kg bis zum {s}-fachen der Leiterlänge vom Fuß hinaufgestiegen, wie groß ist dann die Seilspannung (in N)? (g = 10 m/s²)")) }),
      sZ({ k: 3, dec: 1, vars: dz([2.4, 3], [3.2, 4], VM, VP, VS),
        text: X((w) => w("Tabanı bir kaldırım kenarına dayanan {M} kg kütleli homojen bir merdiven, sürtünmesiz bir duvara yaslanmıştır; tabanı duvardan {b} m, değdiği nokta zeminden {h} m yüksektedir. {P} kg kütleli bir kişi, tabandan itibaren merdiven boyunun {s} katı kadar yükseğe çıkmıştır. Kaldırım kenarının merdivenin tabanına uyguladığı yatay tepki kaç N'dur? (g = 10 m/s²)",
          "A uniform ladder of mass {M} kg, its foot against a kerb, leans against a frictionless wall; its foot is {b} m from the wall and it touches the wall {h} m above the ground. A person of mass {P} kg has climbed to {s} times the ladder's length from the foot. What horizontal reaction does the kerb exert on the foot, in N? (g = 10 m/s²)",
          "Eine homogene Leiter der Masse {M} kg, deren Fuß an einer Bordsteinkante anliegt, lehnt an einer reibungsfreien Wand; ihr Fuß ist {b} m von der Wand entfernt, und sie berührt die Wand {h} m über dem Boden. Eine Person von {P} kg ist bis zum {s}-fachen der Leiterlänge vom Fuß hinaufgestiegen. Welche waagerechte Gegenkraft übt die Bordsteinkante auf den Fuß aus (in N)? (g = 10 m/s²)")) }),
      sZ({ k: 4, dec: 1, vars: dz([2.5, 4.5], [6], VM, VP, VS),
        text: X((w) => w("Bir işçi, sürtünmesiz bir duvara dayalı {M} kg kütleli homojen bir merdivenin tabanını duvara doğru yatay itmektedir. Tabanın duvara uzaklığı {b} m, merdivenin duvara değdiği nokta zeminden {h} m yüksektedir. Merdivende {P} kg kütleli bir kişi, tabandan itibaren merdiven boyunun {s} katı kadar yükseğe çıkmıştır. Merdivenin kaymaması için işçinin uygulaması gereken yatay kuvvet kaç N'dur? (g = 10 m/s²)",
          "A worker pushes the foot of a uniform ladder of mass {M} kg, leaning on a frictionless wall, horizontally towards the wall. The foot is {b} m from the wall and the ladder touches the wall {h} m above the floor. A person of mass {P} kg has climbed to {s} times the ladder's length from the foot. What horizontal force must the worker apply so that the ladder does not slip, in N? (g = 10 m/s²)",
          "Ein Arbeiter drückt den Fuß einer homogenen Leiter der Masse {M} kg, die an einer reibungsfreien Wand lehnt, waagerecht zur Wand. Der Fuß ist {b} m von der Wand entfernt, die Leiter berührt die Wand {h} m über dem Boden. Eine Person von {P} kg ist bis zum {s}-fachen der Leiterlänge vom Fuß hinaufgestiegen. Welche waagerechte Kraft muss der Arbeiter aufbringen, damit die Leiter nicht rutscht (in N)? (g = 10 m/s²)")) }),
      sZ({ k: 5, dec: 1, vars: dz([0.6, 0.9], [0.8, 1.2], [1, 1.2, 1.6, 2, 2.4, 3], [0.4, 0.5, 0.6, 0.8], VS),
        text: X((w) => w("Laboratuvarda masanın üzerinde, sürtünmesiz bir duvara dayalı {M} kg kütleli homojen bir model merdiven vardır: tabanı duvardan {b} m, değdiği nokta masadan {h} m yüksektedir. Merdivenin tabanı, duvara doğru uzanan yatay bir dinamometre ile bir desteğe bağlıdır. Merdivene tabandan itibaren boyunun {s} katı kadar yükseğe {P} kg'lık bir oyuncak figür konulduğunda dinamometre kaç N gösterir? (g = 10 m/s²)",
          "In a laboratory a uniform model ladder of mass {M} kg leans against a frictionless wall on a bench: its foot is {b} m from the wall and it touches the wall {h} m above the bench. The foot is connected to a support by a horizontal dynamometer running towards the wall. A toy figure of {P} kg is placed on the ladder at {s} times its length from the foot. What does the dynamometer read, in N? (g = 10 m/s²)",
          "Im Labor lehnt eine homogene Modellleiter der Masse {M} kg auf einer Werkbank an einer reibungsfreien Wand: Ihr Fuß ist {b} m von der Wand entfernt, und sie berührt die Wand {h} m über der Werkbank. Der Fuß ist über einen waagerechten Kraftmesser zur Wand hin an einer Halterung befestigt. Eine Spielfigur von {P} kg wird beim {s}-fachen der Leiterlänge vom Fuß aus auf die Leiter gesetzt. Was zeigt der Kraftmesser an (in N)? (g = 10 m/s²)")) }),
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
