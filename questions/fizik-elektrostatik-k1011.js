// FİZİK · Elektrostatik / Coulomb yasası (11. sınıf) — k1011: aynı noktadan asılı iki yüklü sarkaç (eşit ve
// farklı kütleler, yük paylaşımı, sabit yük üstünde asılı top), düşey ve eğik yalıtkan boruda yüzen yüklü
// bilye, eşkenar üçgenin köşesindeki yüke etkiyen bileşke kuvvet.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-k1011-es.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3, FC } = QB.ORTAK;
  const T = (tr, en, de) => X((w) => w(tr, en, de));
  const ST = (...a) => X((w) => a.map((t) => w(t[0], t[1], t[2])));
  const K9 = "k = 9·10<sup>9</sup> N·m²/C²";
  const isr = (q) => (q > 0 ? "+" : "−");
  const qy = (f, q, b) => (q > 0 ? "+" : "−") + f.n(Math.abs(q)) + " " + (b || "μC");

  // ---------- şekiller ----------
  // Aynı noktadan asılı iki top. o: {t1, t2 (derece, çizim), e1, e2 (etiket), L (ip etiketi), r (uzaklık etiketi), sabit (1. top sabit, ip yok), not}
  const sarkacFig = (f, o) => {
    const s = f.svg(340, 220), ox = 170, oy = 18, Lp = 140, a1 = (o.t1 || 30) * Math.PI / 180, a2 = (o.t2 || 30) * Math.PI / 180;
    const x1 = o.sabit ? ox : ox - Lp * Math.sin(a1), y1 = o.sabit ? oy + Lp : oy + Lp * Math.cos(a1), x2 = ox + Lp * Math.sin(a2), y2 = oy + Lp * Math.cos(a2);
    s.add(f.tavan(ox - 50, ox + 50, oy), f.dashed(ox, oy, ox, Math.max(y1, y2) + 18));
    if (o.sabit) s.add(f.line(ox, y1 + 12, ox, 210, "ln"), f.line(ox - 18, 210, ox + 18, 210), f.text(ox - 22, 200, FC(f, "yalıtkan ayak", "insulating stand", "isolierender Fuß"), { a: "end", cls: "mut", halo: true }));
    else s.add(f.line(ox, oy, x1, y1), f.text(ox - 10, oy + 40, "θ₁", { a: "end", cls: "mut", halo: true }));
    s.add(f.line(ox, oy, x2, y2), f.text(ox + 10, oy + 40, o.sabit ? "θ" : "θ₂", { a: "start", cls: "mut", halo: true }));
    s.add(f.yuk(x1, y1, o.s1 || "+", { r: 10, size: 11 }), f.yuk(x2, y2, o.s2 || "+", { r: 10, size: 11 }));
    const yan = Math.max(o.t1 || 30, o.t2 || 30) <= 30;
    if (o.sabit || yan) s.add(f.text(x1 - 14, y1 + 4, o.e1, { a: "end", halo: true }));
    else s.add(f.text(x1, y1 + 26, o.e1, { halo: true }));
    if (yan || o.sabit) s.add(f.text(x2 + 14, y2 + 4, o.e2, { a: "start", halo: true }));
    else s.add(f.text(x2, y2 + 26, o.e2, { halo: true }));
    if (o.L) s.add(f.text((ox + x2) / 2 + 10, (oy + y2) / 2, o.L, { a: "start", cls: "mut", halo: true }));
    if (o.r && o.sabit) s.add(f.dashed(x1, y1, x2, y2), f.text((x1 + x2) / 2 + 6, (y1 + y2) / 2 + 14, o.r, { a: "start", cls: "mut", halo: true }));
    else if (o.r) s.add(f.dimH(x1, x2, Math.max(y1, y2) + (yan ? 26 : 40), o.r, true, true));
    if (o.not) s.add(f.text(334, 16, o.not, { a: "end", cls: "mut", halo: true }));
    return s;
  };
  // Düşey ya da eğik yalıtkan boruda yüzen bilye. o: {aci (yatayla açı; yoksa düşey), alt, ust (etiketler), r, ek (bilyenin üstünde sabit yük etiketi), not}
  const boruFig = (f, o) => {
    const s = f.svg(340, 220), a = (o.aci || 90) * Math.PI / 180, bx = o.aci ? 70 : 150, by = 196, L = 168, ux = Math.cos(a), uy = -Math.sin(a);
    const P = (t, n) => [bx + ux * t - uy * n, by + uy * t + ux * n];
    if (o.aci) { s.add(f.line(30, 200, 320, 200), f.text(bx + 40, 192, "α", { cls: "mut", halo: true })); }
    else s.add(f.line(bx - 40, 204, bx + 40, 204));
    const [p1x, p1y] = P(0, -9), [p2x, p2y] = P(L, -9), [p3x, p3y] = P(0, 9), [p4x, p4y] = P(L, 9);
    s.add(f.line(p1x, p1y, p2x, p2y, "thin"), f.line(p3x, p3y, p4x, p4y, "thin"));
    const [qx, qy2] = P(10, 0), [mx, my] = P(o.ek ? 92 : 110, 0);
    s.add(f.yuk(qx, qy2, o.s1 || "+", { r: 8, size: 10 }), o.aci ? f.text(qx - 14, qy2 - 8, o.alt, { a: "end", halo: true }) : f.text(qx + 18, qy2 + 4, o.alt, { a: "start", halo: true }));
    s.add(f.yuk(mx, my, o.s2 || "+", { r: 8, size: 10 }), f.text(mx + 18, my + 4, o.ust, { a: "start", halo: true }));
    if (o.ek) { const [ex, ey] = P(160, 0); s.add(f.yuk(ex, ey, o.s3 || "+", { r: 8, size: 10 }), f.text(ex + 18, ey + 4, o.ek, { a: "start", halo: true })); }
    if (o.r) { const [rx, ry] = P((10 + (o.ek ? 92 : 110)) / 2, 0); s.add(f.text(rx - 18, ry, o.r, { a: "end", cls: "mut", halo: true })); }
    if (o.not) s.add(f.text(334, 16, o.not, { a: "end", cls: "mut", halo: true }));
    return s;
  };
  // Eşkenar üçgen: A sol alt, B sağ alt, C tepe; merkez: ağırlık merkezinde ek yük. o: {sa, sb, sc, ea, eb, ec, merkez, sm, em, a, not}
  const ucgenFig = (f, o) => {
    const s = f.svg(340, 220), Ax = 80, Bx = 260, y = 186, Cx = 170, Cy = y - 180 * 0.866, Oy = y - 180 * 0.866 / 3;
    s.add(f.line(Ax, y, Bx, y, "thin"), f.line(Ax, y, Cx, Cy, "thin"), f.line(Bx, y, Cx, Cy, "thin"));
    s.add(f.yuk(Ax, y, o.sa, {}), f.text(Ax - 16, y - 18, o.ea, { a: "end", halo: true }), f.yuk(Bx, y, o.sb, {}), f.text(Bx + 16, y - 18, o.eb, { a: "start", halo: true }));
    s.add(f.yuk(Cx, Cy, o.sc, { r: 10, size: 11 }), f.text(Cx + 16, Cy - 4, o.ec, { a: "start", halo: true }));
    if (o.merkez) s.add(f.dashed(Ax, y, Cx, Oy), f.dashed(Bx, y, Cx, Oy), f.dashed(Cx, Cy, Cx, Oy), f.yuk(Cx, Oy, o.sm, { r: 9, size: 11 }), f.text(Cx + 14, Oy + 14, o.em, { a: "start", halo: true }));
    s.add(f.text(170, y + 22, f.n(o.a) + " cm", { cls: "mut", halo: true }));
    if (o.not) s.add(f.text(334, 16, o.not, { a: "end", cls: "mut", halo: true }));
    return s;
  };
  // İple asılı top ve altında sabit yük (mod "ip") ya da masadaki top ve üstünde sabit yük (mod "masa"). o: {mod, sb, sf, eb, ef, r, not}
  const asiliFig = (f, o) => {
    const s = f.svg(340, 220), x = 170;
    if (o.mod === "masa") {
      s.add(f.tavan(x - 50, x + 50, 14), f.line(x, 14, x, 58, "ln"), f.text(x - 10, 36, FC(f, "yalıtkan çubuk", "insulating rod", "isolierender Stab"), { a: "end", cls: "mut", halo: true }));
      s.add(f.yuk(x, 70, o.sf || "+", {}), f.text(x + 18, 70, o.ef, { a: "start", halo: true }));
      s.add(f.rect(60, 190, 220, 10, "obj", 1), f.yuk(x, 178, o.sb || "+", {}), f.text(x + 18, 178, o.eb, { a: "start", halo: true }));
      if (o.r) s.add(f.dashed(x - 30, 70, x - 30, 178), f.text(x - 36, 124, o.r, { a: "end", cls: "mut", halo: true }));
    } else {
      s.add(f.tavan(x - 50, x + 50, 14), f.line(x, 14, x, 68), f.yuk(x, 80, o.sb || "+", {}), f.text(x + 18, 80, o.eb, { a: "start", halo: true }));
      s.add(f.yuk(x, 178, o.sf || "+", {}), f.text(x + 18, 178, o.ef, { a: "start", halo: true }), f.line(x, 190, x, 210, "ln"), f.line(x - 20, 210, x + 20, 210));
      if (o.r) s.add(f.dashed(x - 30, 80, x - 30, 178), f.text(x - 36, 129, o.r, { a: "end", cls: "mut", halo: true }));
    }
    if (o.not) s.add(f.text(334, 16, o.not, { a: "end", cls: "mut", halo: true }));
    return s;
  };

  // ---------- Aile "k1011-es-cift-sarkac": aynı noktadan asılı iki yüklü top ----------
  // Birimler: q nC, r ve L cm, kütle g → F (mN) = 0,09·q₁q₂/r², G (mN) = 10·m.
  const SN = "if(th == 37, 0.6, 0.8)", CS = "if(th == 37, 0.8, 0.6)";
  const AC = { th: { values: [37, 53] }, sn: SN, cs: CS };
  const iki = (o) => Object.assign({}, AC, o);
  const SC = ["sin 37° = 0,6; sin 53° = 0,8", "sin 37° = 0.6; sin 53° = 0.8", "sin 37° = 0,6; sin 53° = 0,8"];
  QB.add({
    id: "fiz11-coulomb-cift-sarkac-orta", subject: "fizik", topic: "elektrostatik", grade: 11, level: 2,
    aile: "k1011-es-cift-sarkac", outcome: "FİZ.11.2.1", celdiriciIsaret: true,
    unit: "nC", decimals: 0,
    scenarios: [
      { // k1 eşit yüklü özdeş toplar: yük
        vars: iki({ L: { values: [10, 15, 20] }, m: { values: [1, 2, 3] }, r: "2 * L * sn", F: "10 * m * sn / cs" }),
        answer: "r * sqrt(F / 0.09)", distractors: ["r * F / 0.09", "L * sqrt(F / 0.09)", "r * sqrt(10 * m / 0.09)", "r * sqrt(F / 0.9)"],
        figure: (v, f) => sarkacFig(f, { t1: v.th, t2: v.th, e1: "q, " + f.n(v.m) + " g", e2: "q, " + f.n(v.m) + " g", L: "L = " + f.n(v.L) + " cm", not: "θ₁ = θ₂ = " + v.th + "°" }),
        text: T("Kütleleri {m} g olan özdeş iki küçük top, aynı noktaya bağlı {L} cm uzunluğunda yalıtkan iplerle asılıdır. Toplara eşit q yükleri verilince her ip düşeyle {th}° açı yapacak biçimde dengeye geliyorlar. q kaç nC'dur? (g = 10 m/s², " + SC[0] + ", ortam hava) " + K9,
          "Two identical small balls of mass {m} g hang from the same point on insulating threads {L} cm long. When they are given equal charges q, they come to rest with each thread at {th}° to the vertical. What is q, in nC? (g = 10 m/s², " + SC[1] + ", the medium is air) " + K9,
          "Zwei gleiche kleine Kugeln der Masse {m} g hängen an {L} cm langen isolierenden Fäden am selben Punkt. Erhalten sie gleiche Ladungen q, kommen sie zur Ruhe, wobei jeder Faden {th}° mit der Senkrechten bildet. Wie groß ist q in nC? (g = 10 m/s², " + SC[2] + ", Medium Luft) " + K9),
        steps: ST(["Toplar arası uzaklık r = 2L·sin θ = {=r:1} cm; denge: F = mg·tan θ = {=10*m:0}·{=sn/cs:2} = {=F:2} mN.", "Separation r = 2L·sin θ = {=r:1} cm; equilibrium: F = mg·tan θ = {=10*m:0}·{=sn/cs:2} = {=F:2} mN.", "Abstand r = 2L·sin θ = {=r:1} cm; Gleichgewicht: F = mg·tan θ = {=10*m:0}·{=sn/cs:2} = {=F:2} mN."],
          ["F = k·q²/r² → q = r·√(F/k) = {=r:1}·√({=F:2}/0,09) = {=r*sqrt(F/0.09):0} nC.", "F = k·q²/r² → q = r·√(F/k) = {=r:1}·√({=F:2}/0.09) = {=r*sqrt(F/0.09):0} nC.", "F = k·q²/r² → q = r·√(F/k) = {=r:1}·√({=F:2}/0,09) = {=r*sqrt(F/0.09):0} nC."]),
      },
      { // k2 yükten kütle
        vars: iki({ q: { values: [100, 150, 200] }, L: { values: [10, 15] }, r: "2 * L * sn", F: "0.09 * q ^ 2 / r ^ 2" }),
        answer: "F * cs / (10 * sn)", unit: "g", decimals: 3, distractors: ["F * sn / (10 * cs)", "F / 10", "F * cs / sn", "0.09 * q ^ 2 / L ^ 2 * cs / (10 * sn)"],
        figure: (v, f) => sarkacFig(f, { t1: v.th, t2: v.th, e1: "+" + f.n(v.q) + " nC", e2: "+" + f.n(v.q) + " nC", L: "L = " + f.n(v.L) + " cm", not: "m = ?" }),
        text: T("Aynı noktadan {L} cm'lik yalıtkan iplerle asılı özdeş iki topun her birinin yükü +{q} nC'dur. Dengede ipler düşeyle {th}°'lik açı yapıyor. Toplardan birinin kütlesi kaç gramdır? (g = 10 m/s², " + SC[0] + ", ortam hava) " + K9,
          "Two identical balls hang from the same point on insulating threads {L} cm long, each with a charge of +{q} nC. At equilibrium the threads make {th}° with the vertical. What is the mass of one ball, in grams? (g = 10 m/s², " + SC[1] + ", the medium is air) " + K9,
          "Zwei gleiche Kugeln hängen an {L} cm langen isolierenden Fäden am selben Punkt; jede trägt +{q} nC. Im Gleichgewicht bilden die Fäden {th}° mit der Senkrechten. Wie groß ist die Masse einer Kugel in Gramm? (g = 10 m/s², " + SC[2] + ", Medium Luft) " + K9),
        steps: ST(["r = 2L·sin θ = {=r:1} cm → F = 0,09·{q}²/{=r:1}² = {=F:2} mN.", "r = 2L·sin θ = {=r:1} cm → F = 0.09·{q}²/{=r:1}² = {=F:2} mN.", "r = 2L·sin θ = {=r:1} cm → F = 0,09·{q}²/{=r:1}² = {=F:2} mN."],
          ["tan θ = F/(mg) → mg = {=F*cs/sn:2} mN → m = {=F*cs/(10*sn):3} g.", "tan θ = F/(mg) → mg = {=F*cs/sn:2} mN → m = {=F*cs/(10*sn):3} g.", "tan θ = F/(mg) → mg = {=F*cs/sn:2} mN → m = {=F*cs/(10*sn):3} g."]),
      },
      { // k3 ipteki gerilme, açı uzaklıktan
        vars: { q: { values: [100, 200] }, L: { values: [10, 20, 25] }, r: "1.2 * L", F: "0.09 * q ^ 2 / r ^ 2" },
        answer: "F / 0.6", unit: "mN", decimals: 1, distractors: ["F / 0.8", "F", "F * 0.6", "F / 0.6 + F"],
        figure: (v, f) => sarkacFig(f, { t1: 37, t2: 37, e1: "+" + f.n(v.q) + " nC", e2: "+" + f.n(v.q) + " nC", L: "L = " + f.n(v.L) + " cm", r: f.n(v.r) + " cm", not: "T = ?" }),
        text: T("Aynı noktadan {L} cm'lik yalıtkan iplerle asılı, +{q} nC yüklü özdeş iki top dengede birbirinden {=r:0} cm uzaktadır. İplerden birindeki gerilme kuvveti kaç mN'dur? (Toplar arası doğru yataydır; sin 37° = 0,6; ortam hava) " + K9,
          "Two identical balls with +{q} nC each hang from the same point on insulating threads {L} cm long and rest {=r:0} cm apart. What is the tension in one thread, in mN? (The line between the balls is horizontal; sin 37° = 0.6; the medium is air) " + K9,
          "Zwei gleiche Kugeln mit je +{q} nC hängen an {L} cm langen isolierenden Fäden am selben Punkt und ruhen {=r:0} cm voneinander entfernt. Wie groß ist die Kraft in einem Faden in mN? (Die Verbindungslinie der Kugeln ist waagerecht; sin 37° = 0,6; Medium Luft) " + K9),
        steps: ST(["sin θ = (r/2)/L = {=r/2:0}/{L} = 0,6 → θ = 37°; F = 0,09·{q}²/{=r:0}² = {=F:2} mN.", "sin θ = (r/2)/L = {=r/2:0}/{L} = 0.6 → θ = 37°; F = 0.09·{q}²/{=r:0}² = {=F:2} mN.", "sin θ = (r/2)/L = {=r/2:0}/{L} = 0,6 → θ = 37°; F = 0,09·{q}²/{=r:0}² = {=F:2} mN."],
          ["Yatay denge: T·sin θ = F → T = {=F:2}/0,6 = {=F/0.6:1} mN.", "Horizontal balance: T·sin θ = F → T = {=F:2}/0.6 = {=F/0.6:1} mN.", "Waagerechtes Gleichgewicht: T·sin θ = F → T = {=F:2}/0,6 = {=F/0.6:1} mN."]),
      },
      { // k4 farklı yükler, eşit açılar
        vars: { q: { values: [50, 100] }, n: { values: [2, 3, 4] }, L: { values: [10, 15] }, r: "1.2 * L", F: "0.09 * n * q ^ 2 / r ^ 2" },
        answer: "F * 0.8 / (10 * 0.6)", unit: "g", decimals: 3, distractors: ["F * 0.6 / (10 * 0.8)", "0.09 * q ^ 2 / r ^ 2 * 0.8 / 6", "F * 0.8 / (10 * 0.6) / n", "F / 10"],
        figure: (v, f) => sarkacFig(f, { t1: 37, t2: 37, e1: "+" + f.n(v.q) + " nC", e2: "+" + f.n(v.n * v.q) + " nC", L: "L = " + f.n(v.L) + " cm", r: f.n(v.r) + " cm", not: "m₁ = m₂ = ?" }),
        text: T("Kütleleri eşit iki küçük top aynı noktadan {L} cm'lik yalıtkan iplerle asılıdır. Toplardan birinin yükü +{q} nC, diğerininki +{=n*q:0} nC'dur. Dengede toplar aynı yatay hizada ve {=r:0} cm arayla duruyor. Toplardan birinin kütlesi kaç gramdır? (g = 10 m/s², sin 37° = 0,6; ortam hava) " + K9,
          "Two small balls of equal mass hang from the same point on insulating threads {L} cm long. One ball carries +{q} nC, the other +{=n*q:0} nC. At equilibrium they are at the same height, {=r:0} cm apart. What is the mass of one ball, in grams? (g = 10 m/s², sin 37° = 0.6; the medium is air) " + K9,
          "Zwei kleine Kugeln gleicher Masse hängen an {L} cm langen isolierenden Fäden am selben Punkt. Eine trägt +{q} nC, die andere +{=n*q:0} nC. Im Gleichgewicht sind sie auf gleicher Höhe, {=r:0} cm voneinander entfernt. Wie groß ist die Masse einer Kugel in Gramm? (g = 10 m/s², sin 37° = 0,6; Medium Luft) " + K9),
        steps: ST(["Etki–tepki: iki topa etkiyen elektriksel kuvvet eşittir; kütleler eşit olduğu için açılar da eşittir: sin θ = {=r/2:0}/{L} = 0,6 → θ = 37°.", "Action–reaction: both balls feel equal electric forces; with equal masses the angles are equal too: sin θ = {=r/2:0}/{L} = 0.6 → θ = 37°.", "Actio = Reactio: beide Kugeln erfahren gleich große Kräfte; bei gleichen Massen sind auch die Winkel gleich: sin θ = {=r/2:0}/{L} = 0,6 → θ = 37°."],
          ["F = 0,09·{q}·{=n*q:0}/{=r:0}² = {=F:2} mN; m = F/(g·tan 37°) = {=F*0.8/6:3} g.", "F = 0.09·{q}·{=n*q:0}/{=r:0}² = {=F:2} mN; m = F/(g·tan 37°) = {=F*0.8/6:3} g.", "F = 0,09·{q}·{=n*q:0}/{=r:0}² = {=F:2} mN; m = F/(g·tan 37°) = {=F*0.8/6:3} g."]),
      },
      { // k5 dokunmayla paylaşılan yük
        vars: { L: { values: [10, 20] }, m: { values: [1, 2] }, r: "1.2 * L", F: "10 * m * 0.75" },
        answer: "2 * r * sqrt(F / 0.09)", distractors: ["r * sqrt(F / 0.09)", "4 * r * sqrt(F / 0.09)", "2 * r * F / 0.09", "sqrt(2) * r * sqrt(F / 0.09)"],
        figure: (v, f) => sarkacFig(f, { t1: 37, t2: 37, e1: "Q/2", e2: "Q/2", L: "L = " + f.n(v.L) + " cm", not: "θ = 37°, m = " + f.n(v.m) + " g" }),
        text: T("Aynı noktadan {L} cm'lik yalıtkan iplerle asılı, kütleleri {m} g olan özdeş iki metal küreden birinde Q yükü vardır, diğeri yüksüzdür. Küreler birbirine dokundurulup bırakılınca her ip düşeyle 37° açı yapacak biçimde dengeye geliyor. Q kaç nC'dur? (g = 10 m/s², sin 37° = 0,6; ortam hava) " + K9,
          "Two identical metal spheres of mass {m} g hang from the same point on insulating threads {L} cm long; one carries charge Q and the other is neutral. After the spheres are touched together and released, they come to rest with each thread at 37° to the vertical. What is Q, in nC? (g = 10 m/s², sin 37° = 0.6; the medium is air) " + K9,
          "Zwei gleiche Metallkugeln der Masse {m} g hängen an {L} cm langen isolierenden Fäden am selben Punkt; eine trägt die Ladung Q, die andere ist neutral. Nachdem sie sich berührt haben und losgelassen wurden, ruhen sie so, dass jeder Faden 37° mit der Senkrechten bildet. Wie groß ist Q in nC? (g = 10 m/s², sin 37° = 0,6; Medium Luft) " + K9),
        steps: ST(["Özdeş kürelere dokunmada yük eşit paylaşılır: her biri Q/2. r = 2L·sin 37° = {=r:0} cm; F = mg·tan 37° = {=F:1} mN.", "Identical spheres share the charge equally on contact: Q/2 each. r = 2L·sin 37° = {=r:0} cm; F = mg·tan 37° = {=F:1} mN.", "Gleiche Kugeln teilen die Ladung bei Berührung gleichmäßig: je Q/2. r = 2L·sin 37° = {=r:0} cm; F = mg·tan 37° = {=F:1} mN."],
          ["Q/2 = r·√(F/k) = {=r*sqrt(F/0.09):0} nC → Q = {=2*r*sqrt(F/0.09):0} nC.", "Q/2 = r·√(F/k) = {=r*sqrt(F/0.09):0} nC → Q = {=2*r*sqrt(F/0.09):0} nC.", "Q/2 = r·√(F/k) = {=r*sqrt(F/0.09):0} nC → Q = {=2*r*sqrt(F/0.09):0} nC."]),
      },
    ],
  });

  QB.add({
    id: "fiz11-coulomb-cift-sarkac-zor", subject: "fizik", topic: "elektrostatik", grade: 11, level: 3,
    aile: "k1011-es-cift-sarkac", outcome: "FİZ.11.2.1", celdiriciIsaret: true,
    unit: "cm", decimals: 1,
    scenarios: [
      { // k1 farklı kütleler, farklı açılar
        vars: { m1: { values: [2, 4] }, m2: { values: [1, 3, 6] } },
        answer: "atan(0.75 * m1 / m2)", unit: "°", decimals: 0, distractors: ["37", "atan(0.75 * m2 / m1)", "90 - atan(0.75 * m1 / m2)", "atan(0.75 * m1 * m2)"],
        figure: (v, f) => sarkacFig(f, { t1: 37, t2: Math.atan(0.75 * v.m1 / v.m2) * 180 / Math.PI, e1: f.n(v.m1) + " g", e2: f.n(v.m2) + " g", not: "θ₁ = 37°, θ₂ = ?" }),
        text: T("Kütleleri {m1} g ve {m2} g olan iki yüklü top aynı noktadan yalıtkan iplerle asılıdır ve birbirini itiyor. Dengede toplar aynı yatay hizadadır; {m1} g'lık topun ipi düşeyle 37° açı yapıyor. Diğer ip düşeyle kaç derecelik açı yapar? (tan 37° = 0,75)",
          "Two charged balls of mass {m1} g and {m2} g hang from the same point on insulating threads and repel each other. At equilibrium they are at the same height; the thread of the {m1} g ball makes 37° with the vertical. What angle, in degrees, does the other thread make with the vertical? (tan 37° = 0.75)",
          "Zwei geladene Kugeln mit {m1} g und {m2} g hängen an isolierenden Fäden am selben Punkt und stoßen sich ab. Im Gleichgewicht sind sie auf gleicher Höhe; der Faden der {m1}-g-Kugel bildet 37° mit der Senkrechten. Welchen Winkel in Grad bildet der andere Faden mit der Senkrechten? (tan 37° = 0,75)"),
        steps: ST(["Etki–tepki: iki topa etkiyen elektriksel kuvvetler eşit büyüklüktedir (yükler farklı olsa bile).", "Action–reaction: the electric forces on the two balls are equal in size (even if the charges differ).", "Actio = Reactio: die elektrischen Kräfte auf beide Kugeln sind gleich groß (auch bei verschiedenen Ladungen)."],
          ["F = m₁g·tan θ₁ = m₂g·tan θ₂ → tan θ₂ = {m1}·0,75/{m2} = {=0.75*m1/m2:2} → θ₂ ≈ {=atan(0.75*m1/m2):0}°.", "F = m₁g·tan θ₁ = m₂g·tan θ₂ → tan θ₂ = {m1}·0.75/{m2} = {=0.75*m1/m2:2} → θ₂ ≈ {=atan(0.75*m1/m2):0}°.", "F = m₁g·tan θ₁ = m₂g·tan θ₂ → tan θ₂ = {m1}·0,75/{m2} = {=0.75*m1/m2:2} → θ₂ ≈ {=atan(0.75*m1/m2):0}°."]),
      },
      { // k2 yük kaçağı, küçük açı yaklaşımı
        vars: { r: { values: [6, 9, 12] }, f: { values: [0.5, 0.25] } },
        answer: "r * f ^ (2 / 3)", distractors: ["r * f", "r * sqrt(f)", "r * f ^ (1 / 3)", "r * f ^ 2"],
        figure: (v, f) => sarkacFig(f, { t1: 10, t2: 10, e1: "q", e2: "q", r: f.n(v.r) + " cm", not: FC(f, "küçük açılar", "small angles", "kleine Winkel") }),
        text: T("Aynı noktadan uzun yalıtkan iplerle asılı, eşit q yüklü özdeş iki küçük top dengede {r} cm arayla duruyor (açılar küçük). Nemli havada iki topun yükü de yavaş yavaş azalıp {f} katına iniyor. Yeni dengede toplar arası uzaklık kaç cm olur? (Küçük açılarda tan θ ≈ sin θ alınız.)",
          "Two identical small balls with equal charges q hang from the same point on long insulating threads and rest {r} cm apart (small angles). In damp air both charges slowly fall to {f} times their value. What is the separation at the new equilibrium, in cm? (For small angles take tan θ ≈ sin θ.)",
          "Zwei gleiche kleine Kugeln mit gleichen Ladungen q hängen an langen isolierenden Fäden am selben Punkt und ruhen {r} cm voneinander entfernt (kleine Winkel). In feuchter Luft sinken beide Ladungen langsam auf das {f}-Fache. Wie groß ist der Abstand im neuen Gleichgewicht in cm? (Für kleine Winkel tan θ ≈ sin θ.)"),
        steps: ST(["tan θ ≈ sin θ = r/(2L) ve tan θ = F/(mg) = k·q²/(r²·mg) → r³ = 2kq²L/(mg), yani r³ ∝ q².", "tan θ ≈ sin θ = r/(2L) and tan θ = F/(mg) = k·q²/(r²·mg) → r³ = 2kq²L/(mg), so r³ ∝ q².", "tan θ ≈ sin θ = r/(2L) und tan θ = F/(mg) = k·q²/(r²·mg) → r³ = 2kq²L/(mg), also r³ ∝ q²."],
          ["r' = r·(q'/q)^(2/3) = {r}·{f}^(2/3) = {=r*f^(2/3):1} cm.", "r' = r·(q'/q)^(2/3) = {r}·{f}^(2/3) = {=r*f^(2/3):1} cm.", "r' = r·(q'/q)^(2/3) = {r}·{f}^(2/3) = {=r*f^(2/3):1} cm."]),
      },
      { // k3 küçük açıyla uzaklık
        vars: { q: { values: [50, 100] }, L: { values: [50, 100] }, m: { values: [1, 2] } },
        answer: "(0.018 * L * q ^ 2 / m) ^ (1 / 3)", distractors: ["(0.009 * L * q ^ 2 / m) ^ (1 / 3)", "sqrt(0.018 * L * q ^ 2 / m)", "(0.018 * q ^ 2 / m) ^ (1 / 3)", "(0.018 * L * q / m) ^ (1 / 3)"],
        figure: (v, f) => sarkacFig(f, { t1: 10, t2: 10, e1: "+" + f.n(v.q) + " nC", e2: "+" + f.n(v.q) + " nC", L: "L = " + f.n(v.L) + " cm", r: "r = ?", not: f.n(v.m) + " g" }),
        text: T("Kütleleri {m} g olan özdeş iki küçük top aynı noktadan {L} cm'lik yalıtkan iplerle asılıdır ve her birinin yükü +{q} nC'dur. Açılar küçük olduğuna göre dengede toplar arası uzaklık kaç cm'dir? (g = 10 m/s², tan θ ≈ sin θ; ortam hava) " + K9,
          "Two identical small balls of mass {m} g hang from the same point on insulating threads {L} cm long, each with a charge of +{q} nC. Taking the angles as small, what is their separation at equilibrium, in cm? (g = 10 m/s², tan θ ≈ sin θ; the medium is air) " + K9,
          "Zwei gleiche kleine Kugeln der Masse {m} g hängen an {L} cm langen isolierenden Fäden am selben Punkt; jede trägt +{q} nC. Wie groß ist bei kleinen Winkeln ihr Abstand im Gleichgewicht in cm? (g = 10 m/s², tan θ ≈ sin θ; Medium Luft) " + K9),
        steps: ST(["F/(mg) = r/(2L): 0,09·q²/r² ÷ (10·m) = r/(2L) (F mN, r ve L cm).", "F/(mg) = r/(2L): 0.09·q²/r² ÷ (10·m) = r/(2L) (F in mN, r and L in cm).", "F/(mg) = r/(2L): 0,09·q²/r² ÷ (10·m) = r/(2L) (F in mN, r und L in cm)."],
          ["r³ = 0,018·L·q²/m = {=0.018*L*q^2/m:0} → r = {=(0.018*L*q^2/m)^(1/3):1} cm.", "r³ = 0.018·L·q²/m = {=0.018*L*q^2/m:0} → r = {=(0.018*L*q^2/m)^(1/3):1} cm.", "r³ = 0,018·L·q²/m = {=0.018*L*q^2/m:0} → r = {=(0.018*L*q^2/m)^(1/3):1} cm."]),
      },
      { // k4 asılma noktasının altında sabit yük
        vars: { q1: { values: [100, 200, 300] }, q2: { values: [100, 200] }, L: { values: [20, 30, 40] }, m: { values: [1, 2] } },
        where: "(0.009 * q1 * q2 * L / m) ^ (1 / 3) < 1.5 * L",
        answer: "(0.009 * q1 * q2 * L / m) ^ (1 / 3)", distractors: ["sqrt(0.009 * q1 * q2 * L / m)", "(0.018 * q1 * q2 * L / m) ^ (1 / 3)", "(0.009 * q1 * q2 / m) ^ (1 / 3)", "(0.09 * q1 * q2 * L / m) ^ (1 / 3)"],
        figure: (v, f) => sarkacFig(f, { sabit: true, t2: 34, e1: "+" + f.n(v.q1) + " nC", e2: "+" + f.n(v.q2) + " nC", L: "L = " + f.n(v.L) + " cm", not: "OA = L · m = " + f.n(v.m) + " g" }),
        text: T("O noktasından {L} cm'lik yalıtkan iple asılı, {m} g kütleli ve +{q2} nC yüklü bir top vardır. O'nun tam {L} cm altındaki A noktasına, yalıtkan bir ayak üzerinde +{q1} nC'luk küçük bir küre sabitleniyor ve top iterek yana kayıp dengeye geliyor. Top ile küre arasındaki uzaklık kaç cm olur? (g = 10 m/s², ortam hava) " + K9,
          "A ball of mass {m} g and charge +{q2} nC hangs from point O on an insulating thread {L} cm long. A small sphere of +{q1} nC is fixed on an insulating stand at point A, exactly {L} cm below O, and the ball is pushed aside until it comes to rest. What is the distance between the ball and the sphere, in cm? (g = 10 m/s², the medium is air) " + K9,
          "Eine Kugel der Masse {m} g mit +{q2} nC hängt an einem {L} cm langen isolierenden Faden im Punkt O. Im Punkt A, genau {L} cm unter O, wird auf einem isolierenden Fuß eine kleine Kugel mit +{q1} nC befestigt; die hängende Kugel wird zur Seite gedrückt und kommt zur Ruhe. Wie groß ist der Abstand zwischen beiden Kugeln in cm? (g = 10 m/s², Medium Luft) " + K9),
        steps: ST(["OA = OB = L olduğundan kuvvet üçgeni (G, F, T) ile OAB üçgeni benzerdir: F/G = r/L.", "Since OA = OB = L, the force triangle (G, F, T) is similar to triangle OAB: F/G = r/L.", "Da OA = OB = L, ist das Kräftedreieck (G, F, T) ähnlich zum Dreieck OAB: F/G = r/L."],
          ["0,09·{q1}·{q2}/r² ÷ (10·{m}) = r/{L} → r³ = {=0.009*q1*q2*L/m:0} → r = {=(0.009*q1*q2*L/m)^(1/3):1} cm.", "0.09·{q1}·{q2}/r² ÷ (10·{m}) = r/{L} → r³ = {=0.009*q1*q2*L/m:0} → r = {=(0.009*q1*q2*L/m)^(1/3):1} cm.", "0,09·{q1}·{q2}/r² ÷ (10·{m}) = r/{L} → r³ = {=0.009*q1*q2*L/m:0} → r = {=(0.009*q1*q2*L/m)^(1/3):1} cm."]),
      },
      { // k5 aynı düzenekte bilinmeyen yük
        vars: { q1: { values: [100, 200] }, L: { values: [20, 30] }, m: { values: [1, 2] }, r: { values: [10, 12, 18] } },
        answer: "r ^ 3 * m / (0.009 * q1 * L)", unit: "nC", decimals: 1, distractors: ["r ^ 2 * m / (0.009 * q1 * L)", "r ^ 3 * m / (0.009 * q1)", "r ^ 3 * m / (0.09 * q1 * L)", "r ^ 3 / (0.009 * q1 * L)"],
        figure: (v, f) => sarkacFig(f, { sabit: true, t2: 34, e1: "+" + f.n(v.q1) + " nC", e2: "q = ?", L: "L = " + f.n(v.L) + " cm", r: f.n(v.r) + " cm", not: "OA = L · m = " + f.n(v.m) + " g" }),
        text: T("O noktasından {L} cm'lik yalıtkan iple {m} g kütleli yüklü bir top asılıdır. O'nun {L} cm altına +{q1} nC'luk küçük bir küre sabitlenince top itilip, küreden {r} cm uzakta dengeye geliyor. Topun yükü kaç nC'dur? (g = 10 m/s², ortam hava) " + K9,
          "A charged ball of mass {m} g hangs from point O on an insulating thread {L} cm long. When a small sphere of +{q1} nC is fixed {L} cm below O, the ball is pushed away and comes to rest {r} cm from the sphere. What is the ball's charge, in nC? (g = 10 m/s², the medium is air) " + K9,
          "Eine geladene Kugel der Masse {m} g hängt an einem {L} cm langen isolierenden Faden im Punkt O. Wird {L} cm unter O eine kleine Kugel mit +{q1} nC befestigt, wird die hängende Kugel weggedrückt und ruht {r} cm von ihr entfernt. Wie groß ist die Ladung der hängenden Kugel in nC? (g = 10 m/s², Medium Luft) " + K9),
        steps: ST(["Benzer üçgenler: F/G = r/L → F = 10·{m}·{r}/{L} = {=10*m*r/L:2} mN.", "Similar triangles: F/G = r/L → F = 10·{m}·{r}/{L} = {=10*m*r/L:2} mN.", "Ähnliche Dreiecke: F/G = r/L → F = 10·{m}·{r}/{L} = {=10*m*r/L:2} mN."],
          ["F = 0,09·q₁q/r² → q = F·r²/(0,09·{q1}) = {=r^3*m/(0.009*q1*L):1} nC.", "F = 0.09·q₁q/r² → q = F·r²/(0.09·{q1}) = {=r^3*m/(0.009*q1*L):1} nC.", "F = 0,09·q₁q/r² → q = F·r²/(0,09·{q1}) = {=r^3*m/(0.009*q1*L):1} nC."]),
      },
    ],
  });

  // ---------- Aile "k1011-es-dusey-denge": yüklü bilyenin düşey/eğik doğrultuda dengesi ----------
  // Birimler: q μC, r cm, m g → F (N) = 90·q₁q₂/r², G (N) = 0,01·m.
  const SA = "if(al == 30, 0.5, if(al == 37, 0.6, 0.8))";
  QB.add({
    id: "fiz11-coulomb-dusey-denge-orta", subject: "fizik", topic: "elektrostatik", grade: 11, level: 2,
    aile: "k1011-es-dusey-denge", outcome: "FİZ.11.2.1", celdiriciIsaret: true,
    unit: "cm", decimals: 1,
    scenarios: [
      { // k1 düşey boruda yüzen bilye: uzaklık
        vars: { q1: { values: [1, 2, 3] }, q2: { values: [1, 2] }, m: { values: [10, 20, 40] } },
        answer: "sqrt(9000 * q1 * q2 / m)", distractors: ["9000 * q1 * q2 / m", "sqrt(900 * q1 * q2 / m)", "sqrt(90 * q1 * q2 / m)", "sqrt(9000 * q1 / m)"],
        figure: (v, f) => boruFig(f, { alt: "+" + f.n(v.q1) + " μC", ust: "+" + f.n(v.q2) + " μC, " + f.n(v.m) + " g", r: "r = ?", not: FC(f, "sürtünmesiz yalıtkan boru", "frictionless insulating tube", "reibungsfreies isolierendes Rohr") }),
        text: T("Düşey, sürtünmesiz ve yalıtkan bir borunun dibine +{q1} μC'luk küçük bir küre sabitlenmiştir. Borunun içine bırakılan {m} g kütleli, +{q2} μC yüklü bir bilye, sabit kürenin üstünde havada asılı kalıyor. Bilye ile küre arasındaki uzaklık kaç cm'dir? (g = 10 m/s², ortam hava) " + K9,
          "A small sphere of +{q1} μC is fixed at the bottom of a vertical, frictionless insulating tube. A bead of mass {m} g and charge +{q2} μC dropped into the tube floats above the fixed sphere. What is the distance between the bead and the sphere, in cm? (g = 10 m/s², the medium is air) " + K9,
          "Am Boden eines senkrechten, reibungsfreien isolierenden Rohrs ist eine kleine Kugel mit +{q1} μC befestigt. Eine in das Rohr fallengelassene Perle der Masse {m} g mit +{q2} μC schwebt über der festen Kugel. Wie groß ist der Abstand zwischen Perle und Kugel in cm? (g = 10 m/s², Medium Luft) " + K9),
        steps: ST(["Denge: k·q₁q₂/r² = mg. q μC ve r cm iken F = 90·q₁q₂/r² N; mg = {=0.01*m:2} N.", "Balance: k·q₁q₂/r² = mg. With q in μC and r in cm, F = 90·q₁q₂/r² N; mg = {=0.01*m:2} N.", "Gleichgewicht: k·q₁q₂/r² = mg. Mit q in μC und r in cm gilt F = 90·q₁q₂/r² N; mg = {=0.01*m:2} N."],
          ["r² = 90·{q1}·{q2}/{=0.01*m:2} = {=9000*q1*q2/m:0} → r = {=sqrt(9000*q1*q2/m):1} cm.", "r² = 90·{q1}·{q2}/{=0.01*m:2} = {=9000*q1*q2/m:0} → r = {=sqrt(9000*q1*q2/m):1} cm.", "r² = 90·{q1}·{q2}/{=0.01*m:2} = {=9000*q1*q2/m:0} → r = {=sqrt(9000*q1*q2/m):1} cm."]),
      },
      { // k2 uzaklıktan kütle
        vars: { q1: { values: [2, 4] }, q2: { values: [1, 3] }, r: { values: [20, 30, 50] } },
        answer: "9000 * q1 * q2 / r ^ 2", unit: "g", decimals: 1, distractors: ["9000 * q1 * q2 / r", "900 * q1 * q2 / r ^ 2", "90 * q1 * q2 / r ^ 2", "9000 * q1 * q2 / r ^ 2 / 10"],
        figure: (v, f) => boruFig(f, { alt: "+" + f.n(v.q1) + " μC", ust: "+" + f.n(v.q2) + " μC, m = ?", r: f.n(v.r) + " cm" }),
        text: T("Düşey yalıtkan bir borunun dibindeki +{q1} μC'luk sabit kürenin {r} cm yukarısında, +{q2} μC yüklü bir bilye dengede duruyor. Sürtünme önemsiz olduğuna göre bilyenin kütlesi kaç gramdır? (g = 10 m/s², ortam hava) " + K9,
          "A bead with +{q2} μC rests in balance {r} cm above a fixed sphere of +{q1} μC at the bottom of a vertical insulating tube. Ignoring friction, what is the mass of the bead, in grams? (g = 10 m/s², the medium is air) " + K9,
          "Eine Perle mit +{q2} μC ruht im Gleichgewicht {r} cm über einer festen Kugel mit +{q1} μC am Boden eines senkrechten isolierenden Rohrs. Wie groß ist die Masse der Perle in Gramm, wenn die Reibung vernachlässigt wird? (g = 10 m/s², Medium Luft) " + K9),
        steps: ST(["F = 90·{q1}·{q2}/{r}² = {=90*q1*q2/r^2:3} N.", "F = 90·{q1}·{q2}/{r}² = {=90*q1*q2/r^2:3} N.", "F = 90·{q1}·{q2}/{r}² = {=90*q1*q2/r^2:3} N."],
          ["Denge: mg = F → m = F/g = {=9*q1*q2/r^2:4} kg = {=9000*q1*q2/r^2:1} g.", "Balance: mg = F → m = F/g = {=9*q1*q2/r^2:4} kg = {=9000*q1*q2/r^2:1} g.", "Gleichgewicht: mg = F → m = F/g = {=9*q1*q2/r^2:4} kg = {=9000*q1*q2/r^2:1} g."]),
      },
      { // k3 bilyenin yükü değişince yeni uzaklık
        vars: { r: { values: [10, 15, 20] }, n: { values: [2, 3, 4] } },
        answer: "r * sqrt(n)", distractors: ["r * n", "r / sqrt(n)", "r * n ^ 2", "r"],
        figure: (v, f) => boruFig(f, { alt: "+Q", ust: "+q → +" + f.n(v.n) + "q", r: f.n(v.r) + " cm", not: FC(f, "yalıtkan boru", "insulating tube", "isolierendes Rohr") }),
        text: T("Düşey yalıtkan bir boruda, dipteki sabit +Q yükünün {r} cm yukarısında +q yüklü bir bilye havada duruyor. Bilyenin kütlesi değişmeden yükü {n}q'ya çıkarılırsa yeni denge konumunda bilye ile sabit yük arasındaki uzaklık kaç cm olur?",
          "In a vertical insulating tube, a bead with charge +q floats {r} cm above a fixed charge +Q at the bottom. If the bead's charge is raised to {n}q while its mass stays the same, what is the distance between the bead and the fixed charge at the new equilibrium, in cm?",
          "In einem senkrechten isolierenden Rohr schwebt eine Perle mit +q {r} cm über einer festen Ladung +Q am Boden. Wird die Ladung der Perle bei gleicher Masse auf {n}q erhöht, wie groß ist dann der Abstand im neuen Gleichgewicht in cm?"),
        steps: ST(["Denge: kQq/r² = mg → r² ∝ q (Q ve m sabit).", "Balance: kQq/r² = mg → r² ∝ q (Q and m fixed).", "Gleichgewicht: kQq/r² = mg → r² ∝ q (Q und m fest)."],
          ["r' = r·√{n} = {=r*sqrt(n):1} cm.", "r' = r·√{n} = {=r*sqrt(n):1} cm.", "r' = r·√{n} = {=r*sqrt(n):1} cm."]),
      },
      { // k4 iple asılı top, altında zıt yük: ipteki gerilme
        vars: { q1: { values: [1, 2] }, q2: { values: [2, 3] }, r: { values: [20, 30] }, m: { values: [10, 20, 50] } },
        answer: "0.01 * m + 90 * q1 * q2 / r ^ 2", unit: "N", decimals: 3, distractors: ["0.01 * m - 90 * q1 * q2 / r ^ 2", "90 * q1 * q2 / r ^ 2", "0.1 * m + 90 * q1 * q2 / r ^ 2", "0.01 * m + 90 * q1 * q2 / r"],
        where: "0.01 * m > 90 * q1 * q2 / r ^ 2 / 4",
        figure: (v, f) => asiliFig(f, { mod: "ip", sb: "+", sf: "−", eb: "+" + f.n(v.q1) + " μC, " + f.n(v.m) + " g", ef: "−" + f.n(v.q2) + " μC", r: f.n(v.r) + " cm" }),
        text: T("Tavana yalıtkan bir iple asılı, {m} g kütleli ve +{q1} μC yüklü bir topun {r} cm altına, yalıtkan bir ayak üzerinde −{q2} μC'luk küçük bir küre sabitleniyor. Top dengede durduğuna göre ipteki gerilme kuvveti kaç N'dur? (g = 10 m/s², ortam hava) " + K9,
          "A ball of mass {m} g and charge +{q1} μC hangs from the ceiling on an insulating thread. A small sphere of −{q2} μC is fixed on an insulating stand {r} cm below it. With the ball at rest, what is the tension in the thread, in N? (g = 10 m/s², the medium is air) " + K9,
          "Eine Kugel der Masse {m} g mit +{q1} μC hängt an einem isolierenden Faden an der Decke. {r} cm darunter ist auf einem isolierenden Fuß eine kleine Kugel mit −{q2} μC befestigt. Wie groß ist die Fadenkraft in N, wenn die Kugel ruht? (g = 10 m/s², Medium Luft) " + K9),
        steps: ST(["Zıt yükler çeker: aşağı yönlü F = 90·{q1}·{q2}/{r}² = {=90*q1*q2/r^2:3} N; ağırlık G = {=0.01*m:2} N.", "Opposite charges attract: downward F = 90·{q1}·{q2}/{r}² = {=90*q1*q2/r^2:3} N; weight G = {=0.01*m:2} N.", "Ungleiche Ladungen ziehen sich an: F nach unten = 90·{q1}·{q2}/{r}² = {=90*q1*q2/r^2:3} N; Gewicht G = {=0.01*m:2} N."],
          ["İp her ikisini de dengeler: T = G + F = {=0.01*m+90*q1*q2/r^2:3} N.", "The thread balances both: T = G + F = {=0.01*m+90*q1*q2/r^2:3} N.", "Der Faden hält beiden das Gleichgewicht: T = G + F = {=0.01*m+90*q1*q2/r^2:3} N."]),
      },
      { // k5 masadaki top, üstünde aynı işaretli yük: tepki kuvveti
        vars: { q1: { values: [1, 2, 4] }, q2: { values: [1, 2] }, r: { values: [10, 20] }, m: { values: [20, 50] } },
        answer: "0.01 * m + 90 * q1 * q2 / r ^ 2", unit: "N", decimals: 3, distractors: ["0.01 * m - 90 * q1 * q2 / r ^ 2", "0.01 * m", "90 * q1 * q2 / r ^ 2", "0.1 * m + 90 * q1 * q2 / r ^ 2"],
        figure: (v, f) => asiliFig(f, { mod: "masa", sb: "+", sf: "+", eb: "+" + f.n(v.q2) + " μC, " + f.n(v.m) + " g", ef: "+" + f.n(v.q1) + " μC", r: f.n(v.r) + " cm" }),
        text: T("Yalıtkan bir masa üzerinde {m} g kütleli, +{q2} μC yüklü küçük bir top duruyor. Topun tam {r} cm yukarısına, tavana bağlı yalıtkan bir çubuğun ucunda +{q1} μC'luk bir küre getiriliyor. Masanın topa uyguladığı tepki kuvveti kaç N olur? (g = 10 m/s², ortam hava) " + K9,
          "A small ball of mass {m} g and charge +{q2} μC sits on an insulating table. A sphere of +{q1} μC on the end of an insulating rod fixed to the ceiling is brought exactly {r} cm above the ball. What is the normal force of the table on the ball, in N? (g = 10 m/s², the medium is air) " + K9,
          "Auf einem isolierenden Tisch liegt eine kleine Kugel der Masse {m} g mit +{q2} μC. Genau {r} cm darüber wird eine Kugel mit +{q1} μC am Ende eines an der Decke befestigten isolierenden Stabs gebracht. Wie groß ist die Normalkraft des Tisches auf die Kugel in N? (g = 10 m/s², Medium Luft) " + K9),
        steps: ST(["Aynı işaretli yükler iter: üstteki küre topu aşağı iter, F = 90·{q1}·{q2}/{r}² = {=90*q1*q2/r^2:3} N.", "Like charges repel: the upper sphere pushes the ball down, F = 90·{q1}·{q2}/{r}² = {=90*q1*q2/r^2:3} N.", "Gleichnamige Ladungen stoßen sich ab: die obere Kugel drückt die Kugel nach unten, F = 90·{q1}·{q2}/{r}² = {=90*q1*q2/r^2:3} N."],
          ["N = G + F = {=0.01*m:2} + {=90*q1*q2/r^2:3} = {=0.01*m+90*q1*q2/r^2:3} N.", "N = G + F = {=0.01*m:2} + {=90*q1*q2/r^2:3} = {=0.01*m+90*q1*q2/r^2:3} N.", "N = G + F = {=0.01*m:2} + {=90*q1*q2/r^2:3} = {=0.01*m+90*q1*q2/r^2:3} N."]),
      },
    ],
  });

  QB.add({
    id: "fiz11-coulomb-dusey-denge-zor", subject: "fizik", topic: "elektrostatik", grade: 11, level: 3,
    aile: "k1011-es-dusey-denge", outcome: "FİZ.11.2.1", celdiriciIsaret: true,
    unit: "cm", decimals: 1,
    scenarios: [
      { // k1 iki sabit yük arasında bilye: üstteki yük
        vars: { q: { values: [1, 2] }, Q1: { values: [4, 6, 8] }, m: { values: [10, 20] }, x: { values: [20, 30] }, D: { values: [50, 60] },
          F1: "90 * q * Q1 / x ^ 2" },
        where: "F1 > 0.01 * m * 1.2",
        answer: "(F1 - 0.01 * m) * (D - x) ^ 2 / (90 * q)", unit: "μC", decimals: 3,
        distractors: ["(F1 + 0.01 * m) * (D - x) ^ 2 / (90 * q)", "(F1 - 0.01 * m) * x ^ 2 / (90 * q)", "(F1 - 0.01 * m) * D ^ 2 / (90 * q)", "F1 * (D - x) ^ 2 / (90 * q)"],
        figure: (v, f) => boruFig(f, { alt: "+" + f.n(v.Q1) + " μC", ust: "+" + f.n(v.q) + " μC, " + f.n(v.m) + " g", ek: "Q₂ = ?", r: f.n(v.x) + " cm", not: FC(f, "uçlar arası ", "ends apart ", "Abstand der Enden ") + f.n(v.D) + " cm" }),
        text: T("Düşey yalıtkan bir borunun alt ucuna +{Q1} μC'luk, üst ucuna +Q₂ yüklü küçük küreler sabitlenmiştir; iki küre arası {D} cm'dir. Boru içindeki {m} g kütleli, +{q} μC yüklü bilye, alttaki kürenin {x} cm yukarısında dengede duruyor. Q₂ kaç μC'dur? (Sürtünme yok; g = 10 m/s², ortam hava) " + K9,
          "Small spheres are fixed at the ends of a vertical insulating tube: +{Q1} μC at the bottom and +Q₂ at the top, {D} cm apart. A bead of mass {m} g and charge +{q} μC inside the tube is in balance {x} cm above the lower sphere. What is Q₂, in μC? (No friction; g = 10 m/s², the medium is air) " + K9,
          "An den Enden eines senkrechten isolierenden Rohrs sind kleine Kugeln befestigt: unten +{Q1} μC, oben +Q₂, {D} cm voneinander entfernt. Eine Perle der Masse {m} g mit +{q} μC im Rohr ist {x} cm über der unteren Kugel im Gleichgewicht. Wie groß ist Q₂ in μC? (Keine Reibung; g = 10 m/s², Medium Luft) " + K9),
        steps: ST(["Alttaki küre yukarı iter: F₁ = 90·{q}·{Q1}/{x}² = {=F1:3} N. Üstteki küre ve ağırlık aşağı yönlüdür: F₁ = G + F₂.", "The lower sphere pushes up: F₁ = 90·{q}·{Q1}/{x}² = {=F1:3} N. The upper sphere and the weight act downward: F₁ = G + F₂.", "Die untere Kugel drückt nach oben: F₁ = 90·{q}·{Q1}/{x}² = {=F1:3} N. Obere Kugel und Gewicht wirken nach unten: F₁ = G + F₂."],
          ["F₂ = {=F1:3} − {=0.01*m:2} = {=F1-0.01*m:3} N = 90·{q}·Q₂/{=D-x:0}² → Q₂ = {=(F1-0.01*m)*(D-x)^2/(90*q):3} μC.", "F₂ = {=F1:3} − {=0.01*m:2} = {=F1-0.01*m:3} N = 90·{q}·Q₂/{=D-x:0}² → Q₂ = {=(F1-0.01*m)*(D-x)^2/(90*q):3} μC.", "F₂ = {=F1:3} − {=0.01*m:2} = {=F1-0.01*m:3} N = 90·{q}·Q₂/{=D-x:0}² → Q₂ = {=(F1-0.01*m)*(D-x)^2/(90*q):3} μC."]),
      },
      { // k2 eğik boru
        vars: { al: { values: [30, 37, 53] }, sa: SA, q1: { values: [1, 2] }, q2: { values: [1, 3] }, m: { values: [10, 30] } },
        answer: "sqrt(9000 * q1 * q2 / (m * sa))", distractors: ["sqrt(9000 * q1 * q2 / m)", "sqrt(9000 * q1 * q2 * sa / m)", "9000 * q1 * q2 / (m * sa)", "sqrt(900 * q1 * q2 / (m * sa))"],
        figure: (v, f) => boruFig(f, { aci: v.al, alt: "+" + f.n(v.q1) + " μC", ust: "+" + f.n(v.q2) + " μC, " + f.n(v.m) + " g", r: "r = ?", not: "α = " + v.al + "°" }),
        text: T("Yatayla {al}° açı yapan sürtünmesiz, yalıtkan bir borunun alt ucuna +{q1} μC'luk küçük bir küre sabitlenmiştir. Borunun içindeki {m} g kütleli, +{q2} μC yüklü bilye boru boyunca dengede duruyor. Bilye ile küre arasındaki uzaklık kaç cm'dir? (g = 10 m/s², sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; ortam hava) " + K9,
          "A small sphere of +{q1} μC is fixed at the lower end of a frictionless insulating tube inclined at {al}° to the horizontal. A bead of mass {m} g and charge +{q2} μC inside the tube rests in balance along it. What is the distance between the bead and the sphere, in cm? (g = 10 m/s², sin 30° = 0.5; sin 37° = 0.6; sin 53° = 0.8; the medium is air) " + K9,
          "Am unteren Ende eines reibungsfreien isolierenden Rohrs, das {al}° gegen die Waagerechte geneigt ist, ist eine kleine Kugel mit +{q1} μC befestigt. Eine Perle der Masse {m} g mit +{q2} μC ruht im Rohr im Gleichgewicht. Wie groß ist der Abstand zwischen Perle und Kugel in cm? (g = 10 m/s², sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; Medium Luft) " + K9),
        steps: ST(["Boru doğrultusunda yalnız ağırlığın bileşeni mg·sin α = {=0.01*m*sa:4} N elektriksel kuvveti dengeler; dik bileşeni boru tutar.", "Along the tube only the weight component mg·sin α = {=0.01*m*sa:4} N balances the electric force; the tube takes the perpendicular part.", "Entlang des Rohrs gleicht nur die Gewichtskomponente mg·sin α = {=0.01*m*sa:4} N die elektrische Kraft aus; die senkrechte Komponente trägt das Rohr."],
          ["90·{q1}·{q2}/r² = {=0.01*m*sa:4} → r = √({=9000*q1*q2/(m*sa):1}) = {=sqrt(9000*q1*q2/(m*sa)):1} cm.", "90·{q1}·{q2}/r² = {=0.01*m*sa:4} → r = √({=9000*q1*q2/(m*sa):1}) = {=sqrt(9000*q1*q2/(m*sa)):1} cm.", "90·{q1}·{q2}/r² = {=0.01*m*sa:4} → r = √({=9000*q1*q2/(m*sa):1}) = {=sqrt(9000*q1*q2/(m*sa)):1} cm."]),
      },
      { // k3 yük kaçağı: bilyenin inme miktarı
        vars: { r: { values: [20, 30, 40] }, f: { values: [0.25, 0.36, 0.64] } },
        answer: "r * (1 - sqrt(f))", distractors: ["r * (1 - f)", "r * sqrt(f)", "r * (1 - f ^ 2)", "r * f"],
        figure: (v, f) => boruFig(f, { alt: "+Q", ust: "+q", r: f.n(v.r) + " cm", not: "q → " + f.n(v.f) + "q" }),
        text: T("Düşey yalıtkan bir boruda, dipteki sabit +Q yükünün {r} cm yukarısında +q yüklü bir bilye dengededir. Nemli havada bilyenin yükü yavaşça azalıp {f}q'ya iniyor. Bu sürede bilye kaç cm aşağı iner?",
          "In a vertical insulating tube, a bead with +q is in balance {r} cm above a fixed charge +Q at the bottom. In damp air the bead's charge slowly falls to {f}q. How many cm does the bead move down in that time?",
          "In einem senkrechten isolierenden Rohr ist eine Perle mit +q {r} cm über einer festen Ladung +Q am Boden im Gleichgewicht. In feuchter Luft sinkt die Ladung der Perle langsam auf {f}q. Um wie viele cm sinkt die Perle dabei?"),
        steps: ST(["Her an denge var: kQq/r² = mg → r ∝ √q. Yeni uzaklık r' = {r}·√{f} = {=r*sqrt(f):1} cm.", "It is in balance at every moment: kQq/r² = mg → r ∝ √q. New distance r' = {r}·√{f} = {=r*sqrt(f):1} cm.", "In jedem Moment herrscht Gleichgewicht: kQq/r² = mg → r ∝ √q. Neuer Abstand r' = {r}·√{f} = {=r*sqrt(f):1} cm."],
          ["İnme = r − r' = {=r*(1-sqrt(f)):1} cm.", "Drop = r − r' = {=r*(1-sqrt(f)):1} cm.", "Absenkung = r − r' = {=r*(1-sqrt(f)):1} cm."]),
      },
      { // k4 dengenin altından bırakılan bilyenin ilk ivmesi
        vars: { q1: { values: [2, 4] }, q2: { values: [1, 2] }, m: { values: [10, 20] }, d: { values: [10, 15, 20] } },
        where: "90000 * q1 * q2 / (m * d ^ 2) > 12",
        answer: "90000 * q1 * q2 / (m * d ^ 2) - 10", unit: "m/s²", decimals: 1,
        distractors: ["90000 * q1 * q2 / (m * d ^ 2)", "90000 * q1 * q2 / (m * d ^ 2) + 10", "90 * q1 * q2 / (m * d ^ 2) - 10", "9000 * q1 * q2 / (m * d ^ 2) - 10"],
        figure: (v, f) => boruFig(f, { alt: "+" + f.n(v.q1) + " μC", ust: "+" + f.n(v.q2) + " μC, " + f.n(v.m) + " g", r: f.n(v.d) + " cm", not: FC(f, "ilk an: a = ?", "first instant: a = ?", "erster Moment: a = ?") }),
        text: T("Düşey, sürtünmesiz ve yalıtkan bir borunun dibine +{q1} μC'luk küçük bir küre sabitlenmiştir. {m} g kütleli, +{q2} μC yüklü bir bilye, kürenin {d} cm yukarısında elle tutulup serbest bırakılıyor. Bırakıldığı anda bilyenin ivmesi kaç m/s²'dir? (g = 10 m/s², ortam hava) " + K9,
          "A small sphere of +{q1} μC is fixed at the bottom of a vertical, frictionless insulating tube. A bead of mass {m} g and charge +{q2} μC is held {d} cm above the sphere and released. What is the bead's acceleration at the moment of release, in m/s²? (g = 10 m/s², the medium is air) " + K9,
          "Am Boden eines senkrechten, reibungsfreien isolierenden Rohrs ist eine kleine Kugel mit +{q1} μC befestigt. Eine Perle der Masse {m} g mit +{q2} μC wird {d} cm über der Kugel festgehalten und losgelassen. Wie groß ist ihre Beschleunigung im Moment des Loslassens in m/s²? (g = 10 m/s², Medium Luft) " + K9),
        steps: ST(["F = 90·{q1}·{q2}/{d}² = {=90*q1*q2/d^2:3} N (yukarı); G = {=0.01*m:2} N (aşağı).", "F = 90·{q1}·{q2}/{d}² = {=90*q1*q2/d^2:3} N (up); G = {=0.01*m:2} N (down).", "F = 90·{q1}·{q2}/{d}² = {=90*q1*q2/d^2:3} N (nach oben); G = {=0.01*m:2} N (nach unten)."],
          ["a = (F − G)/m = ({=90*q1*q2/d^2:3} − {=0.01*m:2})/{=m/1000:3} = {=90000*q1*q2/(m*d^2)-10:1} m/s², yukarı yönlü.", "a = (F − G)/m = ({=90*q1*q2/d^2:3} − {=0.01*m:2})/{=m/1000:3} = {=90000*q1*q2/(m*d^2)-10:1} m/s², upward.", "a = (F − G)/m = ({=90*q1*q2/d^2:3} − {=0.01*m:2})/{=m/1000:3} = {=90000*q1*q2/(m*d^2)-10:1} m/s², nach oben."]),
      },
      { // k5 eğik boruda bilinmeyen yük
        vars: { al: { values: [30, 37, 53] }, sa: SA, q1: { values: [1, 3] }, m: { values: [10, 20] }, r: { values: [15, 20, 30] } },
        answer: "m * sa * r ^ 2 / (9000 * q1)", unit: "μC", decimals: 3,
        distractors: ["m * r ^ 2 / (9000 * q1)", "m * sa * r / (9000 * q1)", "m * sa * r ^ 2 / (900 * q1)", "m * r ^ 2 / (9000 * q1 * sa)"],
        figure: (v, f) => boruFig(f, { aci: v.al, alt: "+" + f.n(v.q1) + " μC", ust: "q = ?, " + f.n(v.m) + " g", r: f.n(v.r) + " cm", not: "α = " + v.al + "°" }),
        text: T("Yatayla {al}° açı yapan sürtünmesiz yalıtkan bir borunun alt ucunda +{q1} μC'luk sabit bir küre vardır. Borudaki {m} g kütleli yüklü bilye, küreden {r} cm uzakta dengede duruyor. Bilyenin yükü kaç μC'dur? (g = 10 m/s², sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; ortam hava) " + K9,
          "A fixed sphere of +{q1} μC sits at the lower end of a frictionless insulating tube inclined at {al}° to the horizontal. A charged bead of mass {m} g in the tube rests in balance {r} cm from the sphere. What is the bead's charge, in μC? (g = 10 m/s², sin 30° = 0.5; sin 37° = 0.6; sin 53° = 0.8; the medium is air) " + K9,
          "Am unteren Ende eines reibungsfreien isolierenden Rohrs, das {al}° gegen die Waagerechte geneigt ist, sitzt eine feste Kugel mit +{q1} μC. Eine geladene Perle der Masse {m} g ruht im Rohr {r} cm von der Kugel entfernt im Gleichgewicht. Wie groß ist die Ladung der Perle in μC? (g = 10 m/s², sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; Medium Luft) " + K9),
        steps: ST(["Boru boyunca: F = mg·sin α = {=0.01*m*sa:4} N.", "Along the tube: F = mg·sin α = {=0.01*m*sa:4} N.", "Entlang des Rohrs: F = mg·sin α = {=0.01*m*sa:4} N."],
          ["q = F·r²/(90·{q1}) = {=0.01*m*sa:4}·{r}²/{=90*q1:0} = {=m*sa*r^2/(9000*q1):3} μC.", "q = F·r²/(90·{q1}) = {=0.01*m*sa:4}·{r}²/{=90*q1:0} = {=m*sa*r^2/(9000*q1):3} μC.", "q = F·r²/(90·{q1}) = {=0.01*m*sa:4}·{r}²/{=90*q1:0} = {=m*sa*r^2/(9000*q1):3} μC."]),
      },
    ],
  });

  // ---------- Aile "k1011-es-ucgen": eşkenar üçgenin köşelerindeki yükler ----------
  // Birimler: q μC, a cm → F (N) = 90·q₁q₂/a².
  QB.add({
    id: "fiz11-coulomb-eskenar-kuvvet-zor", subject: "fizik", topic: "elektrostatik", grade: 11, level: 3,
    aile: "k1011-es-ucgen", outcome: "FİZ.11.2.1", celdiriciIsaret: true,
    unit: "N", decimals: 3,
    scenarios: [
      { // k1 üç eşit yük
        vars: { q: { values: [1, 2, 3] }, a: { values: [10, 20, 30] }, F: "90 * q ^ 2 / a ^ 2" },
        answer: "sqrt(3) * F", distractors: ["2 * F", "F", "3 * F", "sqrt(2) * F"],
        figure: (v, f) => ucgenFig(f, { sa: "+", sb: "+", sc: "+", ea: "A: +" + f.n(v.q) + " μC", eb: "B: +" + f.n(v.q) + " μC", ec: "C: +" + f.n(v.q) + " μC", a: v.a, not: FC(f, "F_C = ?", "F_C = ?", "F_C = ?") }),
        text: T("Kenar uzunluğu {a} cm olan eşkenar üçgenin köşelerine +{q} μC'luk üç noktasal yük sabitlenmiştir. C köşesindeki yüke etkiyen bileşke elektriksel kuvvet kaç N'dur? (ortam hava) " + K9,
          "Three point charges of +{q} μC are fixed at the corners of an equilateral triangle with side {a} cm. What is the resultant electric force on the charge at corner C, in N? (the medium is air) " + K9,
          "An den Ecken eines gleichseitigen Dreiecks mit {a} cm Seitenlänge sind drei Punktladungen von je +{q} μC befestigt. Wie groß ist die resultierende elektrische Kraft auf die Ladung in Ecke C in N? (Medium Luft) " + K9),
        steps: ST(["A ve B'nin C'ye uyguladığı kuvvetler eşit: F = 90·{q}²/{a}² = {=F:3} N; aralarındaki açı 60°.", "The forces from A and B on C are equal: F = 90·{q}²/{a}² = {=F:3} N; the angle between them is 60°.", "Die Kräfte von A und B auf C sind gleich: F = 90·{q}²/{a}² = {=F:3} N; der Winkel zwischen ihnen ist 60°."],
          ["F_C = 2F·cos 30° = √3·F = {=sqrt(3)*F:3} N.", "F_C = 2F·cos 30° = √3·F = {=sqrt(3)*F:3} N.", "F_C = 2F·cos 30° = √3·F = {=sqrt(3)*F:3} N."]),
      },
      { // k2 A ve B zıt işaretli
        vars: { q: { values: [1, 2, 4] }, a: { values: [20, 30] }, F: "90 * q ^ 2 / a ^ 2" },
        answer: "F", distractors: ["sqrt(3) * F", "2 * F", "0", "F / 2"],
        figure: (v, f) => ucgenFig(f, { sa: "+", sb: "−", sc: "+", ea: "A: +" + f.n(v.q) + " μC", eb: "B: −" + f.n(v.q) + " μC", ec: "C: +" + f.n(v.q) + " μC", a: v.a }),
        text: T("Kenarı {a} cm olan eşkenar üçgenin A köşesinde +{q} μC, B köşesinde −{q} μC, C köşesinde +{q} μC'luk yükler vardır. C'deki yüke etkiyen bileşke elektriksel kuvvet kaç N'dur? (ortam hava) " + K9,
          "An equilateral triangle with side {a} cm has +{q} μC at corner A, −{q} μC at corner B and +{q} μC at corner C. What is the resultant electric force on the charge at C, in N? (the medium is air) " + K9,
          "Ein gleichseitiges Dreieck mit {a} cm Seitenlänge trägt in Ecke A +{q} μC, in Ecke B −{q} μC und in Ecke C +{q} μC. Wie groß ist die resultierende elektrische Kraft auf die Ladung in C in N? (Medium Luft) " + K9),
        steps: ST(["A, C'yi AC doğrultusunda iter; B, C'yi CB doğrultusunda çeker. İki kuvvet de F = {=F:3} N ve aralarındaki açı 120°.", "A pushes C along AC; B pulls C along CB. Both forces are F = {=F:3} N with 120° between them.", "A stößt C entlang AC ab; B zieht C entlang CB an. Beide Kräfte sind F = {=F:3} N, der Winkel zwischen ihnen ist 120°."],
          ["Eşit iki kuvvet 120° açı yapınca bileşke F'ye eşittir (AB'ye paralel): F_C = {=F:3} N.", "Two equal forces at 120° add to a resultant equal to F (parallel to AB): F_C = {=F:3} N.", "Zwei gleiche Kräfte unter 120° ergeben eine Resultierende gleich F (parallel zu AB): F_C = {=F:3} N."]),
      },
      { // k3 farklı büyüklükte yükler
        vars: { qa: { values: [1, 2] }, qb: { values: [3, 4] }, qc: { values: [1, 2] }, a: { values: [10, 20] },
          Fa: "90 * qa * qc / a ^ 2", Fb: "90 * qb * qc / a ^ 2" },
        answer: "sqrt(Fa ^ 2 + Fb ^ 2 + Fa * Fb)", distractors: ["Fa + Fb", "sqrt(Fa ^ 2 + Fb ^ 2)", "sqrt(Fa ^ 2 + Fb ^ 2 - Fa * Fb)", "abs(Fb - Fa)"],
        figure: (v, f) => ucgenFig(f, { sa: "+", sb: "+", sc: "+", ea: "A: +" + f.n(v.qa) + " μC", eb: "B: +" + f.n(v.qb) + " μC", ec: "C: +" + f.n(v.qc) + " μC", a: v.a, not: "q_A ≠ q_B" }),
        text: T("Kenarı {a} cm olan eşkenar üçgenin A, B ve C köşelerinde sırasıyla +{qa} μC, +{qb} μC ve +{qc} μC'luk yükler sabittir. C'deki yüke etkiyen bileşke elektriksel kuvvet kaç N'dur? (ortam hava) " + K9,
          "Charges of +{qa} μC, +{qb} μC and +{qc} μC are fixed at corners A, B and C of an equilateral triangle with side {a} cm. What is the resultant electric force on the charge at C, in N? (the medium is air) " + K9,
          "In den Ecken A, B und C eines gleichseitigen Dreiecks mit {a} cm Seitenlänge sind die Ladungen +{qa} μC, +{qb} μC und +{qc} μC befestigt. Wie groß ist die resultierende elektrische Kraft auf die Ladung in C in N? (Medium Luft) " + K9),
        steps: ST(["F_A = 90·{qa}·{qc}/{a}² = {=Fa:3} N, F_B = 90·{qb}·{qc}/{a}² = {=Fb:3} N; ikisi de iter ve aralarındaki açı 60°'dir.", "F_A = 90·{qa}·{qc}/{a}² = {=Fa:3} N, F_B = 90·{qb}·{qc}/{a}² = {=Fb:3} N; both repel and the angle between them is 60°.", "F_A = 90·{qa}·{qc}/{a}² = {=Fa:3} N, F_B = 90·{qb}·{qc}/{a}² = {=Fb:3} N; beide stoßen ab, der Winkel zwischen ihnen ist 60°."],
          ["F_C = √(F_A² + F_B² + 2F_AF_B·cos 60°) = {=sqrt(Fa^2+Fb^2+Fa*Fb):3} N.", "F_C = √(F_A² + F_B² + 2F_AF_B·cos 60°) = {=sqrt(Fa^2+Fb^2+Fa*Fb):3} N.", "F_C = √(F_A² + F_B² + 2F_AF_B·cos 60°) = {=sqrt(Fa^2+Fb^2+Fa*Fb):3} N."]),
      },
      { // k4 merkezdeki yük köşeleri dengede tutuyor
        vars: { q: { values: [3, 6, 9] }, a: { values: [10, 20] } },
        answer: "q / sqrt(3)", unit: "μC", decimals: 2, distractors: ["q / 3", "q * sqrt(3)", "q / 2", "q"],
        figure: (v, f) => ucgenFig(f, { sa: "+", sb: "+", sc: "+", ea: "A: +" + f.n(v.q) + " μC", eb: "B: +" + f.n(v.q) + " μC", ec: "C: +" + f.n(v.q) + " μC", merkez: true, sm: "−", em: "O: −Q", a: v.a }),
        text: T("Kenarı {a} cm olan eşkenar üçgenin köşelerinde +{q} μC'luk üç yük, üçgenin ağırlık merkezi O'da ise −Q yükü vardır. Köşelerdeki yüklere etkiyen bileşke kuvvetin sıfır olması için Q kaç μC olmalıdır?",
          "An equilateral triangle with side {a} cm has three charges of +{q} μC at its corners and a charge −Q at its centroid O. What must Q be, in μC, for the resultant force on each corner charge to be zero?",
          "Ein gleichseitiges Dreieck mit {a} cm Seitenlänge trägt an den Ecken drei Ladungen von je +{q} μC und im Schwerpunkt O die Ladung −Q. Wie groß muss Q in μC sein, damit die resultierende Kraft auf jede Eckladung null ist?"),
        steps: ST(["C'ye A ve B'den gelen itme: √3·kq²/a², O'dan dışa doğru. O'nun C'ye uzaklığı a/√3.", "The push on C from A and B: √3·kq²/a², away from O. The distance from O to C is a/√3.", "Die Abstoßung von A und B auf C: √3·kq²/a², von O weg. Der Abstand von O zu C ist a/√3."],
          ["Denge: k·Q·q/(a²/3) = √3·kq²/a² → 3Q = √3·q → Q = q/√3 = {=q/sqrt(3):2} μC (a'dan bağımsız).", "Balance: k·Q·q/(a²/3) = √3·kq²/a² → 3Q = √3·q → Q = q/√3 = {=q/sqrt(3):2} μC (independent of a).", "Gleichgewicht: k·Q·q/(a²/3) = √3·kq²/a² → 3Q = √3·q → Q = q/√3 = {=q/sqrt(3):2} μC (unabhängig von a)."]),
      },
      { // k5 bileşke kuvvetten yük
        vars: { a: { values: [10, 20, 30] }, Fc: { values: [1.56, 3.12, 6.24] } },
        answer: "a * sqrt(Fc / (90 * sqrt(3)))", unit: "μC", decimals: 2,
        distractors: ["a * sqrt(Fc / 90)", "a * sqrt(Fc / (180))", "a * Fc / (90 * sqrt(3))", "a ^ 2 * Fc / (90 * sqrt(3))"],
        figure: (v, f) => ucgenFig(f, { sa: "+", sb: "+", sc: "+", ea: "A: +q", eb: "B: +q", ec: "C: +q", a: v.a, not: "F_C = " + f.n(v.Fc) + " N" }),
        text: T("Kenarı {a} cm olan eşkenar üçgenin köşelerine eşit +q yükleri yerleştirildiğinde C'deki yüke etkiyen bileşke kuvvet {Fc} N ölçülüyor. q kaç μC'dur? (ortam hava; √3 ≈ 1,73) " + K9,
          "When equal charges +q are placed at the corners of an equilateral triangle with side {a} cm, the resultant force on the charge at C is measured as {Fc} N. What is q, in μC? (the medium is air; √3 ≈ 1.73) " + K9,
          "Werden an den Ecken eines gleichseitigen Dreiecks mit {a} cm Seitenlänge gleiche Ladungen +q angebracht, misst man auf die Ladung in C eine resultierende Kraft von {Fc} N. Wie groß ist q in μC? (Medium Luft; √3 ≈ 1,73) " + K9),
        steps: ST(["F_C = √3·F → F = {Fc}/√3 = {=Fc/sqrt(3):3} N.", "F_C = √3·F → F = {Fc}/√3 = {=Fc/sqrt(3):3} N.", "F_C = √3·F → F = {Fc}/√3 = {=Fc/sqrt(3):3} N."],
          ["F = 90·q²/a² → q = a·√(F/90) = {a}·√({=Fc/sqrt(3):3}/90) = {=a*sqrt(Fc/(90*sqrt(3))):2} μC.", "F = 90·q²/a² → q = a·√(F/90) = {a}·√({=Fc/sqrt(3):3}/90) = {=a*sqrt(Fc/(90*sqrt(3))):2} μC.", "F = 90·q²/a² → q = a·√(F/90) = {a}·√({=Fc/sqrt(3):3}/90) = {=a*sqrt(Fc/(90*sqrt(3))):2} μC."]),
      },
    ],
  });

  // ---------- Açık uçlu: aynı noktadan asılı iki yüklü sarkaç ----------
  const ROT = (a, b, c) => [0, 1, 2].map((j) => { const o = {}; for (const l of ["tr", "en", "de"]) { const x = [a[l], b[l], c[l]]; o[l] = `{if:rot == 0|${x[j]}|{if:rot == 1|${x[(j + 1) % 3]}|${x[(j + 2) % 3]}}}`; } return o; });
  QB.add({
    id: "yazili-elektrostatik-k1011-cift-sarkac", subject: "fizik", topic: "elektrostatik", grade: 11, level: 3,
    aile: "k1011-es-cift-sarkac", type: "yazili", skills: ["hesap", "model", "gerekce"], outcome: "FİZ.11.2.1",
    parts: [
      { kind: "number", points: 1, unit: "mN", answer: "10 * m * 0.75", decimals: 2,
        text: L3("Toplardan birine etkiyen elektriksel kuvvet kaç mN'dur? (g = 10 m/s², tan 37° = 0,75)", "What is the electric force on one ball, in mN? (g = 10 m/s², tan 37° = 0.75)", "Wie groß ist die elektrische Kraft auf eine Kugel in mN? (g = 10 m/s², tan 37° = 0,75)"),
        solution: L3("Denge: F = mg·tan 37° = {=10*m:0}·0,75 = {=7.5*m:2} mN.", "Balance: F = mg·tan 37° = {=10*m:0}·0.75 = {=7.5*m:2} mN.", "Gleichgewicht: F = mg·tan 37° = {=10*m:0}·0,75 = {=7.5*m:2} mN.") },
      { kind: "number", points: 2, unit: "nC", answer: "1.2 * L * sqrt(7.5 * m / (0.09 * n))", decimals: 0,
        text: L3("Toplar arası uzaklığı bularak q yükünü nC cinsinden hesaplayınız. (sin 37° = 0,6; k = 9·10⁹ N·m²/C²)", "Find the distance between the balls and work out the charge q in nC. (sin 37° = 0.6; k = 9·10⁹ N·m²/C²)", "Bestimme den Abstand der Kugeln und berechne die Ladung q in nC. (sin 37° = 0,6; k = 9·10⁹ N·m²/C²)"),
        partial: [{ points: 1, text: L3("r = 2L·sin 37° = {=1.2*L:0} cm bulur.", "Finds r = 2L·sin 37° = {=1.2*L:0} cm.", "Bestimmt r = 2L·sin 37° = {=1.2*L:0} cm.") }],
        solution: L3("r = 2L·sin 37° = {=1.2*L:0} cm. F = 0,09·q·{n}q/r² (F mN, q nC, r cm) → q = r·√(F/(0,09·{n})) = {=1.2*L*sqrt(7.5*m/(0.09*n)):0} nC.", "r = 2L·sin 37° = {=1.2*L:0} cm. F = 0.09·q·{n}q/r² (F in mN, q in nC, r in cm) → q = r·√(F/(0.09·{n})) = {=1.2*L*sqrt(7.5*m/(0.09*n)):0} nC.", "r = 2L·sin 37° = {=1.2*L:0} cm. F = 0,09·q·{n}q/r² (F in mN, q in nC, r in cm) → q = r·√(F/(0,09·{n})) = {=1.2*L*sqrt(7.5*m/(0.09*n)):0} nC.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("İki ip düşeyle eşit açı yapar", "Both threads make equal angles with the vertical", "Beide Fäden bilden gleiche Winkel mit der Senkrechten"),
          L3("Yükü büyük olan topun ipi daha çok açılır", "The thread of the ball with more charge opens wider", "Der Faden der stärker geladenen Kugel wird weiter ausgelenkt"),
          L3("Yükü küçük olan topun ipi daha çok açılır", "The thread of the ball with less charge opens wider", "Der Faden der schwächer geladenen Kugel wird weiter ausgelenkt")),
        text: L3("Toplardan birinin yükü {n} kat büyük olduğu hâlde ipler için hangisi doğrudur?", "Although one ball has {n} times the charge, which statement about the threads is true?", "Obwohl eine Kugel die {n}-fache Ladung trägt: welche Aussage über die Fäden ist richtig?"),
        solution: L3("Etki–tepki ilkesine göre iki topa etkiyen elektriksel kuvvetler eşit büyüklüktedir; kütleler de eşit olduğundan tan θ = F/(mg) iki ip için aynıdır.", "By action–reaction, the electric forces on the two balls are equal in size; the masses are equal too, so tan θ = F/(mg) is the same for both threads.", "Nach Actio = Reactio sind die elektrischen Kräfte auf beide Kugeln gleich groß; da auch die Massen gleich sind, ist tan θ = F/(mg) für beide Fäden gleich.") },
      { kind: "text",
        text: L3("Toplardan birinin kütlesi iki katına çıkarılırsa (yükler aynı kalırsa) iplerin açıları nasıl değişir? Gerekçesiyle açıklayınız.", "If the mass of one ball is doubled (with the same charges), how do the angles of the threads change? Explain your reasoning.", "Wie ändern sich die Winkel der Fäden, wenn die Masse einer Kugel verdoppelt wird (bei gleichen Ladungen)? Begründe."),
        model: L3("Elektriksel kuvvetler yine eşittir (etki–tepki), ama F = mg·tan θ olduğundan ağır topun ipi düşeye daha yakın kalır: m₁·tan θ₁ = m₂·tan θ₂. Ağır topun açısı küçülür, hafif topunki büyür; toplar arası uzaklık değiştiği için F de değişir ve yeni denge bu iki koşulu birlikte sağlar.", "The electric forces are still equal (action–reaction), but since F = mg·tan θ the heavier ball's thread stays closer to the vertical: m₁·tan θ₁ = m₂·tan θ₂. The heavier ball's angle gets smaller and the lighter ball's larger; since the separation changes, F changes too, and the new balance meets both conditions together.", "Die elektrischen Kräfte sind weiterhin gleich (Actio = Reactio), aber wegen F = mg·tan θ bleibt der Faden der schwereren Kugel näher an der Senkrechten: m₁·tan θ₁ = m₂·tan θ₂. Der Winkel der schwereren Kugel wird kleiner, der der leichteren größer; da sich der Abstand ändert, ändert sich auch F, und das neue Gleichgewicht erfüllt beide Bedingungen."),
        rubric: [
          { points: 1, text: L3("Elektriksel kuvvetlerin eşit kaldığını yazar.", "States that the electric forces stay equal.", "Gibt an, dass die elektrischen Kräfte gleich bleiben.") },
          { points: 1, text: L3("m·tan θ'nın iki top için eşit olduğunu kullanır.", "Uses that m·tan θ is equal for both balls.", "Nutzt, dass m·tan θ für beide Kugeln gleich ist.") },
          { points: 1, text: L3("Ağır topun açısının küçüldüğünü, hafifinkinin büyüdüğünü söyler.", "Says the heavier ball's angle shrinks and the lighter ball's grows.", "Nennt, dass der Winkel der schwereren Kugel kleiner und der der leichteren größer wird.") },
        ] },
    ],
    scenarios: [
      { // k1 laboratuvar sarkaçları
        vars: { rot: "0", ans: "1", m: { values: [1, 2] }, L: { values: [10, 20] }, n: { values: [2, 4] } },
        figure: (v, f) => sarkacFig(f, { t1: 37, t2: 37, e1: "+q", e2: "+" + v.n + "q", L: "L = " + f.n(v.L) + " cm", not: "m = " + f.n(v.m) + " g · θ = 37°" }),
        text: T("Kütleleri {m} g olan iki küçük top, aynı noktaya bağlı {L} cm'lik yalıtkan iplerle asılıdır. Toplardan birinin yükü +q, diğerininki +{n}q'dur. Dengede iki ip de düşeyle 37° açı yapıyor (ortam hava). Aşağıdaki soruları cevaplayınız.",
          "Two small balls of mass {m} g hang from the same point on insulating threads {L} cm long. One ball carries +q, the other +{n}q. At equilibrium both threads make 37° with the vertical (the medium is air). Answer the questions below.",
          "Zwei kleine Kugeln der Masse {m} g hängen an {L} cm langen isolierenden Fäden am selben Punkt. Eine trägt +q, die andere +{n}q. Im Gleichgewicht bilden beide Fäden 37° mit der Senkrechten (Medium Luft). Beantworte die folgenden Fragen."),
      },
      { // k2 köpük toplar
        vars: { rot: "1", ans: "3", m: { values: [0.5, 1] }, L: { values: [15, 25] }, n: { values: [3, 4] } },
        figure: (v, f) => sarkacFig(f, { t1: 37, t2: 37, e1: "+q", e2: "+" + v.n + "q", L: "L = " + f.n(v.L) + " cm", not: FC(f, "köpük toplar", "foam balls", "Schaumkugeln") + " · " + f.n(v.m) + " g" }),
        text: T("Alüminyum folyoyla kaplı, {m} g kütleli iki köpük top aynı çiviye bağlı {L} cm'lik ipek ipliklerle asılıdır. Yün kumaşla yüklenen toplardan birinin yükü +q, diğerininki +{n}q olmuş; dengede iki iplik de düşeyle 37° açı yapıyor (ortam hava). Aşağıdaki soruları cevaplayınız.",
          "Two foam balls of mass {m} g covered with aluminium foil hang from the same nail on silk threads {L} cm long. Charged with a woollen cloth, one ball now carries +q and the other +{n}q; at equilibrium both threads make 37° with the vertical (the medium is air). Answer the questions below.",
          "Zwei mit Alufolie überzogene Schaumkugeln der Masse {m} g hängen an {L} cm langen Seidenfäden am selben Nagel. Mit einem Wolltuch geladen, trägt eine Kugel +q, die andere +{n}q; im Gleichgewicht bilden beide Fäden 37° mit der Senkrechten (Medium Luft). Beantworte die folgenden Fragen."),
      },
      { // k3 elektroskop yaprakları benzeri
        vars: { rot: "2", ans: "2", m: { values: [2, 3] }, L: { values: [10, 15] }, n: { values: [2, 3] } },
        figure: (v, f) => sarkacFig(f, { t1: 37, t2: 37, e1: "+q", e2: "+" + v.n + "q", L: "L = " + f.n(v.L) + " cm", not: FC(f, "metal boncuklar", "metal beads", "Metallperlen") + " · " + f.n(v.m) + " g" }),
        text: T("Bir öğrenci {m} g'lık iki metal boncuğu, tavandaki aynı kancaya {L} cm'lik naylon iplerle asıyor. Boncuklardan birine +q, ötekine +{n}q yük veriliyor ve iki ip düşeyle 37°'lik açılarla dengeye geliyor (ortam hava). Aşağıdaki soruları cevaplayınız.",
          "A student hangs two metal beads of {m} g from the same hook on the ceiling using nylon threads {L} cm long. One bead is given +q and the other +{n}q, and both threads settle at 37° to the vertical (the medium is air). Answer the questions below.",
          "Eine Schülerin hängt zwei Metallperlen von je {m} g an {L} cm langen Nylonfäden am selben Haken an der Decke auf. Eine Perle erhält +q, die andere +{n}q, und beide Fäden kommen unter 37° zur Senkrechten zur Ruhe (Medium Luft). Beantworte die folgenden Fragen."),
      },
      { // k4 grafit kaplı küreler
        vars: { rot: "0", ans: "1", m: { values: [1.5, 2.5] }, L: { values: [20, 25] }, n: { values: [2, 5] } },
        figure: (v, f) => sarkacFig(f, { t1: 37, t2: 37, e1: "+q", e2: "+" + v.n + "q", L: "L = " + f.n(v.L) + " cm", not: FC(f, "grafit kaplı küreler", "graphite-coated spheres", "graphitbeschichtete Kugeln") }),
        text: T("Grafitle kaplanmış, her biri {m} g olan iki hafif küre aynı noktadan {L} cm'lik yalıtkan iplerle sarkıtılmıştır. Kürelerin yükleri +q ve +{n}q'dur; dengede ipler düşeyle 37° açı yapıyor (ortam hava). Aşağıdaki soruları cevaplayınız.",
          "Two light graphite-coated spheres of {m} g each hang from the same point on insulating threads {L} cm long. Their charges are +q and +{n}q; at equilibrium the threads make 37° with the vertical (the medium is air). Answer the questions below.",
          "Zwei leichte, mit Graphit beschichtete Kugeln von je {m} g hängen an {L} cm langen isolierenden Fäden am selben Punkt. Ihre Ladungen sind +q und +{n}q; im Gleichgewicht bilden die Fäden 37° mit der Senkrechten (Medium Luft). Beantworte die folgenden Fragen."),
      },
      { // k5 plastik boncuklar
        vars: { rot: "1", ans: "3", m: { values: [1, 3] }, L: { values: [10, 30] }, n: { values: [3, 6] } },
        figure: (v, f) => sarkacFig(f, { t1: 37, t2: 37, e1: "+q", e2: "+" + v.n + "q", L: "L = " + f.n(v.L) + " cm", not: FC(f, "eşit kütleler", "equal masses", "gleiche Massen") + ": " + f.n(v.m) + " g" }),
        text: T("Fen kulübünde eşit kütleli ({m} g) iki plastik boncuk, aynı noktadan {L} cm'lik yalıtkan iplerle asılmıştır. Sürtünmeyle yüklenen boncukların yükleri +q ve +{n}q'dur; ipler düşeyle 37°'lik açılarla duruyor (ortam hava). Aşağıdaki soruları cevaplayınız.",
          "In a science club, two plastic beads of equal mass ({m} g) hang from the same point on insulating threads {L} cm long. Charged by rubbing, the beads carry +q and +{n}q; the threads rest at 37° to the vertical (the medium is air). Answer the questions below.",
          "Im Naturwissenschaftsclub hängen zwei Plastikperlen gleicher Masse ({m} g) an {L} cm langen isolierenden Fäden am selben Punkt. Durch Reibung geladen, tragen sie +q und +{n}q; die Fäden ruhen unter 37° zur Senkrechten (Medium Luft). Beantworte die folgenden Fragen."),
      },
    ],
  });
})();
