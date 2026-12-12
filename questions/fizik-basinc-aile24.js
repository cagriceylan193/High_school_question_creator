// FİZİK · basınç (10. sınıf, zor) — aile-24 (#33): manometre, akışta süreklilik, sıvı sütunu ve barometre.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile24.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const TAM = (e) => `abs((${e}) - round(${e})) < 0.000001`;
  const E1 = (e) => `abs(10 * (${e}) - round(10 * (${e}))) < 0.000001`;
  const E2 = (e) => `abs(100 * (${e}) - round(100 * (${e}))) < 0.000001`;

  // uBoru: solda gaz deposu (ya da manşet), sağda U borulu manometre.
  //   o: {depo (depo yazısı), hL, hR (sol ve sağ koldaki sıvı üst seviyesi, y px), cls, kapali (sağ kolun ucu kapalı ve üstü boşluk),
  //       olcu (seviye farkı yazısı), ust, ust2, alt, ek}
  function uBoru(f, o) {
    const s = f.svg(340, 210), xL = 134, xR = 212, w = 18, yb = 176, yt = 30, cls = o.cls || "liq3";
    s.add(f.rect(xL, o.hL, w, yb - o.hL, cls), f.rect(xR, o.hR, w, yb - o.hR, cls), f.rect(xL, yb, xR + w - xL, 14, cls));
    s.add(f.rect(16, 50, 80, 70, "obj", 8), f.text(56, 85, o.depo, { halo: true }));
    s.add(f.line(96, 64, xL + w, 64), f.line(96, 76, xL, 76),
      f.line(xL, 76, xL, yb + 14), f.line(xL + w, 64, xL + w, yb), f.line(xL, yb + 14, xR + w, yb + 14), f.line(xL + w, yb, xR, yb),
      f.line(xR, yb, xR, yt), f.line(xR + w, yb + 14, xR + w, yt));
    if (o.kapali) s.add(f.line(xR, yt, xR + w, yt), f.text(xR + w / 2, yt - 10, FC(f, "boşluk", "vacuum", "Vakuum"), { cls: "mut", halo: true }));
    else s.add(f.text(xR + w / 2, yt - 10, FC(f, "açık", "open", "offen"), { cls: "mut", halo: true }));
    if (o.olcu) {
      const y1 = Math.min(o.hL, o.hR), y2 = Math.max(o.hL, o.hR);
      s.add(f.dashed(xL - 6, y1, xR + w + 36, y1), f.dashed(xL - 6, y2, xR + w + 36, y2), f.dimV(xR + w + 30, y1, y2, o.olcu, false, true));
    }
    if (o.ust) s.add(f.text(20, 18, o.ust, { a: "start", cls: "mut", halo: true }));
    if (o.ust2) s.add(f.text(20, 36, o.ust2, { a: "start", cls: "mut", halo: true }));
    if (o.alt) s.add(f.text(56, 150, o.alt, { cls: "b", halo: true }));
    if (o.ek) s.add(o.ek);
    return s;
  }

  // boru: yatay boru parçaları (yan görünüş); her parçada akış oku ve sürat yazısı.
  //   par: [{x0, x1, d (iç çap px), et (yazı)}]; yc boru ekseni
  function boru(f, par, yc, cls) {
    let out = "";
    par.forEach((p, i) => {
      out += f.rect(p.x0, yc - p.d / 2, p.x1 - p.x0, p.d, cls || "liq") + f.line(p.x0, yc - p.d / 2, p.x1, yc - p.d / 2, "ln thick") + f.line(p.x0, yc + p.d / 2, p.x1, yc + p.d / 2, "ln thick");
      if (i > 0) { const q = par[i - 1]; out += f.line(p.x0, yc - Math.max(p.d, q.d) / 2, p.x0, yc - Math.min(p.d, q.d) / 2, "ln thick") + f.line(p.x0, yc + Math.min(p.d, q.d) / 2, p.x0, yc + Math.max(p.d, q.d) / 2, "ln thick"); }
      const m = (p.x0 + p.x1) / 2;
      out += f.arrow(m - 18, yc, m + 18, yc, "acc", 7);
      if (p.et) out += f.text(m, yc - p.d / 2 - 12, p.et, { halo: true });
      if (p.alt) out += f.text(m, yc + p.d / 2 + 16, p.alt, { cls: "mut", halo: true });
    });
    return out;
  }

  // baro: cıva çanağına ters çevrilmiş boru. o: {x (boru ekseni), h (cıva sütunu px), egik (borunun yatayla açısı, derece; boşsa düşey), ust (boşluk yazısı), et (sütun yazısı), L (eğik boyu yazısı)}
  function baro(f, o) {
    const yc = 170, x = o.x, w = 14;
    let out = f.rect(x - 60, yc - 14, 120, 26, "liq3") + f.polyline([[x - 64, yc - 22], [x - 64, yc + 14], [x + 64, yc + 14], [x + 64, yc - 22]]);
    if (!o.egik) {
      const top = yc - 14 - o.boy;
      out += f.rect(x - w / 2, yc - 14 - o.h, w, o.h + 14, "liq3") + f.line(x - w / 2, top, x - w / 2, yc + 4) + f.line(x + w / 2, top, x + w / 2, yc + 4) + f.line(x - w / 2, top, x + w / 2, top);
      if (o.ust) out += f.text(x + w / 2 + 6, top + 12, o.ust, { a: "start", cls: "mut", halo: true });
      if (o.et) out += f.dashed(x + w / 2, yc - 14 - o.h, x + 40, yc - 14 - o.h) + f.dimV(x + 34, yc - 14 - o.h, yc - 14, o.et, false, true);
    } else {
      const a = (o.egik * Math.PI) / 180, ux = Math.cos(a), uy = -Math.sin(a), L = o.h / Math.sin(a), Lb = L + 30;
      const bx = x - 20, by = yc + 4, nx = -uy * (w / 2), ny = ux * (w / 2);
      const P = (t, sgn) => [bx + ux * t + sgn * nx, by + uy * t + sgn * ny];
      out += f.poly([P(0, 1), P(L + 18, 1), P(L + 18, -1), P(0, -1)], "liq3");
      out += f.polyline([P(0, 1), P(Lb, 1), P(Lb, -1), P(0, -1)]);
      out += f.dashed(bx + ux * (L + 18), by + uy * (L + 18), x + 150, by + uy * (L + 18)) + f.dimV(x + 140, by + uy * (L + 18), yc - 14, o.et, false, true);
      if (o.L) out += f.text(bx + ux * (L / 2) - 12, by + uy * (L / 2) - 14, o.L, { a: "end", cls: "b", halo: true });
    }
    return out;
  }

  // ---------- Aile "basinc-manometre" (10 | basinc | zor): U borulu manometreyle gaz basıncı ----------
  QB.add({
    id: "fiz10-basinc-manometre-zor", subject: "fizik", topic: "basinc", grade: 10, level: 3,
    aile: "basinc-manometre",
    unit: "kPa",
    scenarios: [
      { // k1 açık uçlu cıvalı manometre: P = P0 + d·g·h
        vars: { h: { values: [5, 10, 15, 20, 25] } },
        answer: "100 + 13600 * 10 * (h / 100) / 1000", decimals: 1,
        distractors: ["100 - 13600 * 10 * (h / 100) / 1000", "13600 * 10 * (h / 100) / 1000", "100 + h", "100 + 1000 * 10 * (h / 100) / 1000"],
        figure: (v, f) => uBoru(f, { depo: FC(f, "gaz", "gas", "Gas"), hL: 150 - v.h * 2, hR: 150 - v.h * 2 - v.h * 2.4, olcu: "h = " + f.n(v.h) + " cm", ust: "P₀ = 100 kPa", ust2: FC(f, "cıva: 13600 kg/m³", "mercury: 13600 kg/m³", "Quecksilber: 13600 kg/m³"), alt: "P = ?" }),
        text: X((w) => w("Bir oksijen tüpüne şekildeki gibi açık uçlu, cıvalı bir U borusu (manometre) bağlanıyor. Denge kurulunca açık koldaki cıva seviyesi, tüp tarafındaki koldan {h} cm yukarıda kalıyor. Açık hava basıncı 100 kPa olduğuna göre tüpteki gazın basıncı kaç kPa'dır? (Cıvanın özkütlesi 13600 kg/m³, g = 10 m/s²)",
          "An open-ended U-tube with mercury (a manometer) is connected to an oxygen cylinder as shown. At equilibrium the mercury in the open arm stands {h} cm higher than in the arm on the cylinder side. The atmospheric pressure is 100 kPa. What is the pressure of the gas in the cylinder, in kPa? (Density of mercury 13600 kg/m³, g = 10 m/s²)",
          "An eine Sauerstoffflasche ist wie gezeigt ein offenes U-Rohr mit Quecksilber (Manometer) angeschlossen. Im Gleichgewicht steht das Quecksilber im offenen Schenkel {h} cm höher als im Schenkel auf der Flaschenseite. Der Luftdruck ist 100 kPa. Wie groß ist der Gasdruck in der Flasche, in kPa? (Dichte von Quecksilber 13600 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Tüp tarafındaki cıva yüzeyi hizasında iki kolda basınç eşittir: P = P₀ + d·g·h.", "At the level of the mercury surface on the cylinder side the pressure is the same in both arms: P = P₀ + ρ·g·h.", "Auf Höhe der Quecksilberoberfläche auf der Flaschenseite ist der Druck in beiden Schenkeln gleich: P = P₀ + ρ·g·h."),
          w("d·g·h = 13600·10·{=h/100:2} = {=1360*h} Pa = {=1.36*h:1} kPa; P = 100 + {=1.36*h:1} = {=100+1.36*h:1} kPa.", "ρ·g·h = 13600·10·{=h/100:2} = {=1360*h} Pa = {=1.36*h:1} kPa; P = 100 + {=1.36*h:1} = {=100+1.36*h:1} kPa.", "ρ·g·h = 13600·10·{=h/100:2} = {=1360*h} Pa = {=1.36*h:1} kPa; P = 100 + {=1.36*h:1} = {=100+1.36*h:1} kPa.")]),
      },
      { // k2 sulu manometre, kutuda düşük basınç; kapağa net kuvvet
        vars: { h: { values: [20, 30, 40, 50] }, A: { values: [100, 200, 400, 500] } },
        answer: "(1000 * 10 * (h / 100)) * (A / 10000)", decimals: 0, unit: "N",
        distractors: ["(100000 - 1000 * 10 * (h / 100)) * (A / 10000)", "1000 * 10 * h * (A / 10000)", "(1000 * 10 * (h / 100)) * (A / 100)", "1000 * 10 * (h / 100)"],
        figure: (v, f) => uBoru(f, { depo: FC(f, "kutu", "box", "Box"), cls: "liq", hL: 150 - v.h * 0.6 - v.h * 0.9, hR: 150 - v.h * 0.6, olcu: "h = " + f.n(v.h) + " cm",
          ust: FC(f, "su manometresi", "water manometer", "Wassermanometer"), ust2: FC(f, "kapak: ", "lid: ", "Deckel: ") + f.n(v.A) + " cm²", alt: "F (" + FC(f, "net", "net", "netto") + ") = ?" }),
        text: X((w) => w("Bir vakum pompası, kapalı bir kutunun içindeki havanın bir kısmını çekiyor. Kutuya bağlı açık uçlu, sulu U borusunda kutu tarafındaki su seviyesi, açık koldakinden {h} cm yukarıda kalıyor. Kutunun alanı {A} cm² olan kapağına iç ve dış hava basınçlarının uyguladığı net kuvvet kaç N'dur? (Suyun özkütlesi 1000 kg/m³, g = 10 m/s²)",
          "A vacuum pump removes part of the air inside a closed box. In the open-ended water U-tube connected to the box, the water on the box side stands {h} cm higher than in the open arm. What net force do the inside and outside air pressures exert on the box's lid of area {A} cm², in N? (Density of water 1000 kg/m³, g = 10 m/s²)",
          "Eine Vakuumpumpe saugt einen Teil der Luft aus einer geschlossenen Box. Im angeschlossenen offenen Wasser-U-Rohr steht das Wasser auf der Boxseite {h} cm höher als im offenen Schenkel. Welche Nettokraft üben Innen- und Außendruck auf den Deckel mit {A} cm² Fläche aus, in N? (Dichte von Wasser 1000 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Kutu tarafında su yükseldiğine göre içerideki basınç dışarıdakinden düşüktür: P₀ − P = d·g·h = 1000·10·{=h/100:2} = {=100*h} Pa.", "The water rises on the box side, so the inside pressure is lower: P₀ − P = ρ·g·h = 1000·10·{=h/100:2} = {=100*h} Pa.", "Das Wasser steigt auf der Boxseite, also ist der Innendruck kleiner: P₀ − P = ρ·g·h = 1000·10·{=h/100:2} = {=100*h} Pa."),
          w("F = ΔP·A = {=100*h}·{=A/10000:2} = {=h*A/100} N.", "F = ΔP·A = {=100*h}·{=A/10000:2} = {=h*A/100} N.", "F = ΔP·A = {=100*h}·{=A/10000:2} = {=h*A/100} N.")]),
      },
      { // k3 kapalı uçlu manometre (üstü boşluk) → açık uçlu manometrede okunacak fark
        vars: { h: { values: [86, 90, 96, 100, 106] } },
        answer: "h - 76", decimals: 0, unit: "cm",
        distractors: ["h + 76", "h", "76 - h / 2", "(h - 76) / 2"],
        figure: (v, f) => uBoru(f, { depo: FC(f, "gaz", "gas", "Gas"), kapali: true, hL: 170, hR: 170 - v.h * 1.2, olcu: "h = " + f.n(v.h) + " cm", ust: "P₀ = 76 cmHg", alt: "Δh (" + FC(f, "açık uç", "open end", "offen") + ") = ?" }),
        text: X((w) => w("Bir gaz deposuna, ucu kapalı ve kapalı ucundaki bölmesi tamamen boş (vakum) olan cıvalı bir U borusu bağlanmıştır; iki koldaki cıva seviyeleri arasındaki fark {h} cm'dir. Bu U borusu yerine aynı depoya, ucu açık cıvalı bir U borusu bağlansaydı iki koldaki cıva seviyeleri arasındaki fark kaç cm olurdu? (Açık hava basıncı 76 cmHg)",
          "A mercury U-tube whose closed end holds a complete vacuum is connected to a gas tank; the difference between the mercury levels in the two arms is {h} cm. If an open-ended mercury U-tube were connected to the same tank instead, what would the difference between the mercury levels be, in cm? (Atmospheric pressure 76 cmHg)",
          "An einen Gasbehälter ist ein Quecksilber-U-Rohr angeschlossen, dessen geschlossenes Ende ein vollständiges Vakuum enthält; der Unterschied der Quecksilberstände beträgt {h} cm. Wie groß wäre der Unterschied, wenn stattdessen ein offenes Quecksilber-U-Rohr angeschlossen würde, in cm? (Luftdruck 76 cmHg)")),
        steps: X((w) => [
          w("Üstü boşluk olan kol, gazın mutlak basıncını gösterir: P = {h} cmHg.", "The arm with vacuum above it shows the absolute gas pressure: P = {h} cmHg.", "Der Schenkel mit Vakuum zeigt den absoluten Gasdruck: P = {h} cmHg."),
          w("Açık uçlu manometre P − P₀ farkını gösterir: {h} − 76 = {=h-76} cm.", "An open manometer shows P − P₀: {h} − 76 = {=h-76} cm.", "Ein offenes Manometer zeigt P − P₀: {h} − 76 = {=h-76} cm.")]),
      },
      { // k4 gaz ısınır; açık koldaki cıva x cm yükselir → fark 2x artar
        vars: { x: { values: [1, 1.5, 2, 2.5, 3, 4] } },
        answer: "13600 * 10 * (2 * x / 100) / 1000", decimals: 2,
        distractors: ["13600 * 10 * (x / 100) / 1000", "1000 * 10 * (2 * x / 100) / 1000", "13600 * 10 * (4 * x / 100) / 1000", "2 * x"],
        figure: (v, f) => uBoru(f, { depo: FC(f, "gaz", "gas", "Gas"), hL: 110, hR: 90, ust: FC(f, "gaz ısıtılıyor", "gas is heated", "Gas wird erwärmt"),
          ek: f.arrow(221, 86, 221, 60, "acc", 7) + f.text(244, 70, "+" + f.n(v.x) + " cm", { a: "start", cls: "b", halo: true }) + f.arrow(143, 114, 143, 138, "acc", 7), alt: "ΔP = ?" }),
        text: X((w) => w("Bir gaz deposuna bağlı, kolları eşit ve düzgün kesitli, açık uçlu cıvalı bir U borusu vardır. Depodaki gaz ısıtılınca açık koldaki cıva seviyesi {x} cm yükseliyor. Gazın basıncı kaç kPa artmıştır? (Cıvanın özkütlesi 13600 kg/m³, g = 10 m/s²)",
          "An open-ended mercury U-tube with equal, uniform arms is connected to a gas tank. When the gas in the tank is heated, the mercury level in the open arm rises by {x} cm. By how much has the gas pressure increased, in kPa? (Density of mercury 13600 kg/m³, g = 10 m/s²)",
          "An einem Gasbehälter hängt ein offenes Quecksilber-U-Rohr mit gleichen, gleichmäßigen Schenkeln. Wird das Gas erwärmt, steigt das Quecksilber im offenen Schenkel um {x} cm. Um wie viel ist der Gasdruck gestiegen, in kPa? (Dichte von Quecksilber 13600 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Açık kolda {x} cm yükselen cıva, depo tarafındaki kolda {x} cm alçalır; seviye farkı 2·{x} = {=2*x} cm artar.", "The mercury that rises {x} cm in the open arm falls {x} cm on the tank side, so the level difference grows by 2·{x} = {=2*x} cm.", "Steigt das Quecksilber offen um {x} cm, sinkt es auf der Behälterseite um {x} cm; der Unterschied wächst um 2·{x} = {=2*x} cm."),
          w("ΔP = 13600·10·{=2*x/100:2} = {=2720*x:0} Pa = {=2.72*x:2} kPa.", "ΔP = 13600·10·{=2*x/100:2} = {=2720*x:0} Pa = {=2.72*x:2} kPa.", "ΔP = 13600·10·{=2*x/100:2} = {=2720*x:0} Pa = {=2.72*x:2} kPa.")]),
      },
      { // k5 tansiyon: mmHg okunan basıncı su sütununa çevir
        vars: { S: { values: [100, 110, 120, 130, 140] } },
        answer: "13.6 * S / 1000", decimals: 2, unit: "m",
        distractors: ["S / 1000", "S / (13.6 * 1000)", "13.6 * S / 100", "1.36 * S / 1000"],
        figure: (v, f) => uBoru(f, { depo: FC(f, "manşet", "cuff", "Manschette"), hL: 140, hR: 140 - v.S * 0.5, olcu: f.n(v.S) + " mm", ust: FC(f, "tansiyon aleti (cıvalı)", "blood pressure gauge (mercury)", "Blutdruckmesser (Quecksilber)"), alt: FC(f, "su: ? m", "water: ? m", "Wasser: ? m") }),
        text: X((w) => w("Cıvalı bir tansiyon aletinde manşetteki havanın basıncı, açık hava basıncından {S} mm cıva sütunu kadar yüksek okunuyor. Aynı basınç farkını su sütunuyla gösteren bir alet kullanılsaydı su sütununun yüksekliği kaç m olurdu? (Cıvanın özkütlesi 13600 kg/m³, suyun özkütlesi 1000 kg/m³)",
          "On a mercury blood pressure gauge, the air pressure in the cuff reads {S} mm of mercury above atmospheric pressure. If a device showing the same pressure difference with a column of water were used, how tall would the water column be, in m? (Density of mercury 13600 kg/m³, density of water 1000 kg/m³)",
          "Ein Quecksilber-Blutdruckmesser zeigt in der Manschette einen Luftdruck, der um {S} mm Quecksilbersäule über dem Luftdruck liegt. Wie hoch wäre eine Wassersäule, die denselben Druckunterschied zeigt, in m? (Dichte von Quecksilber 13600 kg/m³, Dichte von Wasser 1000 kg/m³)")),
        steps: X((w) => [
          w("Aynı basınç: d(cıva)·g·h(cıva) = d(su)·g·h(su), yani h(su) = 13,6·h(cıva).", "Same pressure: ρ(Hg)·g·h(Hg) = ρ(water)·g·h(water), so h(water) = 13.6·h(Hg).", "Gleicher Druck: ρ(Hg)·g·h(Hg) = ρ(Wasser)·g·h(Wasser), also h(Wasser) = 13,6·h(Hg)."),
          w("h(su) = 13,6·{S} mm = {=13.6*S:0} mm = {=13.6*S/1000:2} m.", "h(water) = 13.6·{S} mm = {=13.6*S:0} mm = {=13.6*S/1000:2} m.", "h(Wasser) = 13,6·{S} mm = {=13.6*S:0} mm = {=13.6*S/1000:2} m.")]),
      },
    ],
  });

  // ---------- Aile "basinc-akis-debi" (10 | basinc | zor): akışta süreklilik, A₁·v₁ = A₂·v₂ ve debi ----------
  QB.add({
    id: "fiz10-basinc-akis-debi-zor", subject: "fizik", topic: "basinc", grade: 10, level: 3,
    aile: "basinc-akis-debi",
    unit: "m/s",
    scenarios: [
      { // k1 hortum ucu: debi (L/min) ve uç kesitinden çıkış sürati
        vars: { Q: { values: [12, 18, 24, 30, 36] }, A: { values: [0.5, 1, 1.5, 2] } },
        where: [E1("Q / (6 * A)")],
        answer: "(Q / 1000 / 60) / (A / 10000)", decimals: 1,
        distractors: ["Q / A", "(Q / 1000) / (A / 10000)", "(Q / 1000 / 60) / (A / 100)", "Q / (60 * A)"],
        figure: (v, f) => {
          const s = f.svg(340, 170);
          s.add(boru(f, [{ x0: 20, x1: 200, d: 40, et: f.n(v.Q) + " L/min" }, { x0: 200, x1: 270, d: 14, alt: "A = " + f.n(v.A) + " cm²" }], 80));
          s.add(f.polyline([[270, 78], [300, 84], [322, 100]], "liq-edge"), f.polyline([[270, 82], [298, 92], [316, 112]], "liq-edge"), f.text(300, 50, "v = ?", { cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Bir bahçe hortumundan dakikada {Q} L su akıyor. Hortumun ucundaki püskürtme başlığının çıkış kesit alanı {A} cm²'dir. Su, başlıktan kaç m/s süratle çıkar? (Akış kararlıdır; 1 L = 1000 cm³)",
          "{Q} L of water flows through a garden hose each minute. The outlet of the spray nozzle at the end of the hose has a cross-sectional area of {A} cm². At what speed does the water leave the nozzle, in m/s? (The flow is steady; 1 L = 1000 cm³)",
          "Durch einen Gartenschlauch fließen {Q} L Wasser pro Minute. Der Auslass der Spritzdüse am Schlauchende hat {A} cm² Querschnitt. Mit welcher Geschwindigkeit tritt das Wasser aus, in m/s? (Stationäre Strömung; 1 L = 1000 cm³)")),
        steps: X((w) => [
          w("Debi: Q = {Q} L/min = {=Q/1000:3} m³ / 60 s = {=Q/60000:5} m³/s.", "Flow rate: Q = {Q} L/min = {=Q/1000:3} m³ / 60 s = {=Q/60000:5} m³/s.", "Volumenstrom: Q = {Q} L/min = {=Q/1000:3} m³ / 60 s = {=Q/60000:5} m³/s."),
          w("v = Q / A = {=Q/60000:5} / {=A/10000:5} = {=Q/(6*A):1} m/s.", "v = Q / A = {=Q/60000:5} / {=A/10000:5} = {=Q/(6*A):1} m/s.", "v = Q / A = {=Q/60000:5} / {=A/10000:5} = {=Q/(6*A):1} m/s.")]),
      },
      { // k2 boru daralır: yarıçap oranının karesi
        vars: { i: { values: [1, 2, 3, 4, 5] }, r1: "pick(i, 2, 3, 3, 4, 5)", r2: "pick(i, 1, 1, 2, 2, 2)", v1: { values: [0.4, 0.8, 1.2, 2] } },
        where: [E2("v1 * r1 * r1 / (r2 * r2)")],
        answer: "v1 * (r1 / r2) * (r1 / r2)", decimals: 2,
        distractors: ["v1 * r1 / r2", "v1 * (r2 / r1) * (r2 / r1)", "v1 * r2 / r1", "v1 * (r1 + r2) / r2"],
        figure: (v, f) => {
          const s = f.svg(340, 170);
          s.add(boru(f, [{ x0: 20, x1: 170, d: v.r1 * 16, et: "v₁ = " + f.n(v.v1) + " m/s", alt: "r₁ = " + f.n(v.r1) + " cm" }, { x0: 170, x1: 320, d: v.r2 * 16, et: "v₂ = ?", alt: "r₂ = " + f.n(v.r2) + " cm" }], 86));
          return s;
        },
        text: X((w) => w("Bir binanın ana su borusunun iç yarıçapı {r1} cm'dir ve su bu boruda {v1} m/s süratle akıyor. Boru, iç yarıçapı {r2} cm olan bir boruyla devam ediyor. Akış kararlı ve boru her yerde dolu olduğuna göre su dar boruda kaç m/s süratle akar?",
          "Water flows at {v1} m/s in a building's main water pipe, whose inner radius is {r1} cm. The pipe continues as a pipe with an inner radius of {r2} cm. The flow is steady and the pipe is full everywhere. At what speed does the water flow in the narrow pipe, in m/s?",
          "Im Hauptwasserrohr eines Gebäudes mit {r1} cm Innenradius fließt Wasser mit {v1} m/s. Das Rohr geht in ein Rohr mit {r2} cm Innenradius über. Die Strömung ist stationär, das Rohr überall gefüllt. Mit welcher Geschwindigkeit fließt das Wasser im engen Rohr, in m/s?")),
        steps: X((w) => [
          w("Süreklilik: A₁·v₁ = A₂·v₂; kesit alanı π·r² olduğundan v₂ = v₁·(r₁/r₂)².", "Continuity: A₁·v₁ = A₂·v₂; with area π·r², v₂ = v₁·(r₁/r₂)².", "Kontinuität: A₁·v₁ = A₂·v₂; mit A = π·r² gilt v₂ = v₁·(r₁/r₂)²."),
          w("v₂ = {v1}·({r1}/{r2})² = {v1}·{=r1*r1/(r2*r2):2} = {=v1*r1*r1/(r2*r2):2} m/s.", "v₂ = {v1}·({r1}/{r2})² = {v1}·{=r1*r1/(r2*r2):2} = {=v1*r1*r1/(r2*r2):2} m/s.", "v₂ = {v1}·({r1}/{r2})² = {v1}·{=r1*r1/(r2*r2):2} = {=v1*r1*r1/(r2*r2):2} m/s.")]),
      },
      { // k3 havuz dolum süresi: debi = A·v
        vars: { V: { values: [6, 9, 12, 18, 24] }, A: { values: [10, 20, 25, 50] }, v: { values: [1, 2, 3] } },
        where: [TAM("V / (A / 10000 * v * 60)"), "V / (A / 10000 * v * 60) <= 300"],
        answer: "V / (A / 10000 * v) / 60", decimals: 0, unit: "min",
        distractors: ["V / (A / 10000 * v)", "V / (A / 100 * v) / 60", "V * A / 10000 * v / 60", "V / (A * v) / 60"],
        figure: (v, f) => {
          const s = f.svg(340, 190);
          s.add(boru(f, [{ x0: 20, x1: 150, d: 18, et: "v = " + f.n(v.v) + " m/s", alt: "A = " + f.n(v.A) + " cm²" }], 50));
          s.add(f.kapSivi(170, 70, 150, 100, 30, { kind: "akvaryum", cls: "liq" }), f.polyline([[150, 46], [168, 52], [180, 96]], "liq-edge"), f.polyline([[150, 54], [164, 60], [172, 96]], "liq-edge"),
            f.text(245, 120, "V = " + f.n(v.V) + " m³", { halo: true }), f.text(80, 140, "t = ?", { cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Boş bir süs havuzu, iç kesit alanı {A} cm² olan bir borudan {v} m/s süratle akan suyla dolduruluyor. Havuzun hacmi {V} m³ olduğuna göre havuz kaç dakikada dolar? (Akış kararlıdır ve boru her yerde doludur.)",
          "An empty ornamental pool is filled by water flowing at {v} m/s through a pipe with an inner cross-sectional area of {A} cm². The pool holds {V} m³. In how many minutes is the pool full? (The flow is steady and the pipe is full.)",
          "Ein leeres Zierbecken wird mit Wasser gefüllt, das mit {v} m/s durch ein Rohr mit {A} cm² Innenquerschnitt fließt. Das Becken fasst {V} m³. Nach wie vielen Minuten ist es voll? (Stationäre Strömung, Rohr gefüllt.)")),
        steps: X((w) => [
          w("Debi: Q = A·v = {=A/10000:4}·{v} = {=A*v/10000:4} m³/s.", "Flow rate: Q = A·v = {=A/10000:4}·{v} = {=A*v/10000:4} m³/s.", "Volumenstrom: Q = A·v = {=A/10000:4}·{v} = {=A*v/10000:4} m³/s."),
          w("t = V / Q = {V} / {=A*v/10000:4} = {=V*10000/(A*v):0} s = {=V*10000/(A*v*60):0} min.", "t = V / Q = {V} / {=A*v/10000:4} = {=V*10000/(A*v):0} s = {=V*10000/(A*v*60):0} min.", "t = V / Q = {V} / {=A*v/10000:4} = {=V*10000/(A*v):0} s = {=V*10000/(A*v*60):0} min.")]),
      },
      { // k4 ana boru n özdeş kola ayrılır
        vars: { A: { values: [20, 30, 40, 60] }, a: { values: [5, 10] }, n: { values: [2, 3, 4] }, v: { values: [1, 1.5, 2, 3] } },
        where: [E1("A * v / (n * a)"), "n * a != A"],
        answer: "A * v / (n * a)", decimals: 1,
        distractors: ["A * v / a", "n * a * v / A", "v / n", "A * v * n / a"],
        figure: (v, f) => {
          const s = f.svg(340, 200), yc = 100, sp = 130 / (v.n - 1 || 1);
          s.add(boru(f, [{ x0: 20, x1: 150, d: 30, et: "v = " + f.n(v.v) + " m/s", alt: "A = " + f.n(v.A) + " cm²" }], yc));
          const y0 = yc - (sp * (v.n - 1)) / 2;
          s.add(f.line(150, y0 - 6, 150, y0 + (v.n - 1) * sp + 6, "ln thick"));
          for (let i = 0; i < v.n; i++) {
            const y = y0 + i * sp;
            s.add(f.rect(150, y - 5, 120, 10, "liq"), f.line(150, y - 5, 270, y - 5), f.line(150, y + 5, 270, y + 5), f.arrow(244, y, 280, y, "acc", 6));
          }
          s.add(f.text(210, y0 - 16, "a = " + f.n(v.a) + " cm²", { size: 12, halo: true }), f.text(288, y0 + (v.n - 1) * sp, "v' = ?", { a: "start", cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Bir sulama sisteminde, kesit alanı {A} cm² olan ana borudan su {v} m/s süratle akıyor. Ana boru, her birinin kesit alanı {a} cm² olan {n} özdeş kola ayrılıyor. Su her kolda aynı süratle aktığına göre bu sürat kaç m/s'dir? (Akış kararlıdır; borular doludur.)",
          "In an irrigation system, water flows at {v} m/s in a main pipe with a cross-sectional area of {A} cm². The main pipe splits into {n} identical branches, each with a cross-sectional area of {a} cm². The water flows equally fast in every branch. What is this speed, in m/s? (Steady flow; the pipes are full.)",
          "In einer Bewässerungsanlage fließt Wasser mit {v} m/s im Hauptrohr mit {A} cm² Querschnitt. Es teilt sich in {n} gleiche Zweige mit je {a} cm² Querschnitt, in denen das Wasser gleich schnell fließt. Wie groß ist diese Geschwindigkeit, in m/s? (Stationär; Rohre gefüllt.)")),
        steps: X((w) => [
          w("Ana borudaki debi kollara paylaşılır: A·v = {n}·a·v'.", "The main pipe's flow rate is shared by the branches: A·v = {n}·a·v'.", "Der Volumenstrom verteilt sich: A·v = {n}·a·v'."),
          w("v' = {A}·{v} / ({n}·{a}) = {=A*v} / {=n*a} = {=A*v/(n*a):1} m/s.", "v' = {A}·{v} / ({n}·{a}) = {=A*v} / {=n*a} = {=A*v/(n*a):1} m/s.", "v' = {A}·{v} / ({n}·{a}) = {=A*v} / {=n*a} = {=A*v/(n*a):1} m/s.")]),
      },
      { // k5 kanal (dikdörtgen kesit) daralır ve derinleşir
        vars: { b: { values: [12, 16, 20, 24] }, d: { values: [1, 1.5, 2] }, b2: { values: [4, 6, 8] }, d2: { values: [2, 3] }, v: { values: [0.5, 1, 1.5] } },
        where: [E2("b * d * v / (b2 * d2)"), "b * d > b2 * d2"],
        answer: "b * d * v / (b2 * d2)", decimals: 2,
        distractors: ["b * v / b2", "b2 * d2 * v / (b * d)", "d * v / d2", "b * d * v / (b2 + d2)"],
        figure: (v, f) => {
          const s = f.svg(340, 190), y = 84, h1 = 70, h2 = 70 * v.b2 / v.b;
          s.add(f.rect(20, y - h1 / 2, 150, h1, "liq"), f.rect(200, y - h2 / 2, 120, h2, "liq"), f.poly([[170, y - h1 / 2], [200, y - h2 / 2], [200, y + h2 / 2], [170, y + h1 / 2]], "liq"),
            f.polyline([[20, y - h1 / 2], [170, y - h1 / 2], [200, y - h2 / 2], [320, y - h2 / 2]], "ln thick"), f.polyline([[20, y + h1 / 2], [170, y + h1 / 2], [200, y + h2 / 2], [320, y + h2 / 2]], "ln thick"),
            f.arrow(70, y, 120, y, "acc", 7), f.arrow(240, y, 290, y, "acc", 7),
            f.text(95, y + h1 / 2 + 18, f.n(v.b) + " m × " + f.n(v.d) + " m", { halo: true }), f.text(260, y + h1 / 2 + 18, f.n(v.b2) + " m × " + f.n(v.d2) + " m", { halo: true }),
            f.text(95, 26, "v = " + f.n(v.v) + " m/s", { halo: true }), f.text(260, 26, "v' = ?", { cls: "b", halo: true }),
            f.text(170, 178, FC(f, "üstten görünüş (genişlik × derinlik)", "top view (width × depth)", "Draufsicht (Breite × Tiefe)"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Dikdörtgen kesitli bir sulama kanalında su, genişliği {b} m ve derinliği {d} m olan bölümde {v} m/s süratle akıyor. Kanal, genişliği {b2} m ve su derinliği {d2} m olan bir bölüme geçiyor. Su bu bölümde kaç m/s süratle akar? (Akış kararlıdır; kanal kesitinin tamamında sürat aynı kabul edilecektir.)",
          "In an irrigation canal with a rectangular cross-section, water flows at {v} m/s where the canal is {b} m wide and {d} m deep. The canal then passes into a section {b2} m wide with water {d2} m deep. At what speed does the water flow there, in m/s? (Steady flow; take the speed as the same across the whole cross-section.)",
          "In einem Bewässerungskanal mit Rechteckquerschnitt fließt Wasser mit {v} m/s, wo der Kanal {b} m breit und {d} m tief ist. Danach folgt ein Abschnitt mit {b2} m Breite und {d2} m Wassertiefe. Wie schnell fließt das Wasser dort, in m/s? (Stationär; Geschwindigkeit über den Querschnitt gleich.)")),
        steps: X((w) => [
          w("Kesit alanları: A₁ = {b}·{d} = {=b*d} m², A₂ = {b2}·{d2} = {=b2*d2} m².", "Cross-sections: A₁ = {b}·{d} = {=b*d} m², A₂ = {b2}·{d2} = {=b2*d2} m².", "Querschnitte: A₁ = {b}·{d} = {=b*d} m², A₂ = {b2}·{d2} = {=b2*d2} m²."),
          w("v' = A₁·v / A₂ = {=b*d}·{v} / {=b2*d2} = {=b*d*v/(b2*d2):2} m/s.", "v' = A₁·v / A₂ = {=b*d}·{v} / {=b2*d2} = {=b*d*v/(b2*d2):2} m/s.", "v' = A₁·v / A₂ = {=b*d}·{v} / {=b2*d2} = {=b*d*v/(b2*d2):2} m/s.")]),
      },
    ],
  });

  // ---------- Aile "basinc-sutun-barometre" (10 | basinc | zor): sıvı sütunu, barometre ve pipet ----------
  QB.add({
    id: "fiz10-basinc-sutun-barometre-zor", subject: "fizik", topic: "basinc", grade: 10, level: 3,
    aile: "basinc-sutun-barometre",
    unit: "m",
    scenarios: [
      { // k1 sulu barometre: cıva okumasından su sütunu (m)
        vars: { h: { values: [70, 72, 74, 75, 76] } },
        answer: "13.6 * h / 100", decimals: 2,
        distractors: ["h / 100", "h / 13.6", "13.6 * h / 1000", "1.36 * h / 100"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(baro(f, { x: 110, h: v.h * 1.4, boy: v.h * 1.4 + 22, ust: FC(f, "boşluk", "vacuum", "Vakuum"), et: f.n(v.h) + " cm" }),
            f.text(182, 172, FC(f, "cıva", "mercury", "Quecksilber"), { a: "start", cls: "mut", halo: true }), f.text(260, 60, FC(f, "su ile?", "with water?", "mit Wasser?"), { cls: "b", halo: true }), f.text(260, 84, "h = ? m", { cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Bir günde cıvalı barometre {h} cmHg gösteriyor. Aynı gün, aynı yerde cıva yerine su kullanılan bir Torricelli düzeneği kurulsaydı borudaki su sütununun yüksekliği kaç m olurdu? (Cıvanın özkütlesi 13600 kg/m³, suyun özkütlesi 1000 kg/m³; suyun buharlaşması önemsenmeyecektir.)",
          "On a certain day a mercury barometer reads {h} cmHg. If, on the same day and at the same place, a Torricelli apparatus were set up with water instead of mercury, how tall would the water column in the tube be, in m? (Density of mercury 13600 kg/m³, density of water 1000 kg/m³; ignore evaporation of the water.)",
          "An einem Tag zeigt ein Quecksilberbarometer {h} cmHg. Wie hoch wäre am selben Tag und Ort die Wassersäule in einem Torricelli-Aufbau mit Wasser statt Quecksilber, in m? (Dichte von Quecksilber 13600 kg/m³, Dichte von Wasser 1000 kg/m³; Verdunstung vernachlässigen.)")),
        steps: X((w) => [
          w("İki sütun aynı açık hava basıncını dengeler: d(cıva)·h(cıva) = d(su)·h(su).", "Both columns balance the same air pressure: ρ(Hg)·h(Hg) = ρ(water)·h(water).", "Beide Säulen halten denselben Luftdruck: ρ(Hg)·h(Hg) = ρ(Wasser)·h(Wasser)."),
          w("h(su) = 13,6·{h} cm = {=13.6*h:1} cm = {=13.6*h/100:2} m.", "h(water) = 13.6·{h} cm = {=13.6*h:1} cm = {=13.6*h/100:2} m.", "h(Wasser) = 13,6·{h} cm = {=13.6*h:1} cm = {=13.6*h/100:2} m.")]),
      },
      { // k2 eğik Torricelli borusu: düşey yükseklik sabit, boru boyunca uzunluk h / sin θ
        vars: { i: { values: [1, 2] }, th: "pick(i, 37, 53)", sn: "pick(i, 0.6, 0.8)", h: { values: [72, 75, 76] } },
        where: [E1("h / sn")],
        answer: "h / sn", decimals: 1, unit: "cm",
        distractors: ["h * sn", "h", "h / (1 - sn)", "h * (1 - sn)"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(baro(f, { x: 110, h: v.h * 1.4, egik: v.th, et: f.n(v.h) + " cm", L: "L = ?" }),
            f.text(130, 192, "θ = " + v.th + "°", { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Cıvalı bir barometre düşey tutulduğunda cıva sütununun yüksekliği {h} cm'dir. Aynı yerde boru, yatayla {th}° açı yapacak biçimde eğiliyor; borunun üst ucu hâlâ boştur (vakum). Cıvanın boru boyunca ölçülen uzunluğu kaç cm olur? (sin 37° = 0,6; sin 53° = 0,8)",
          "When a mercury barometer is held vertical, its mercury column is {h} cm high. At the same place the tube is tilted to make an angle of {th}° with the horizontal; the top of the tube is still empty (vacuum). How long is the mercury measured along the tube, in cm? (sin 37° = 0.6; sin 53° = 0.8)",
          "Senkrecht gehalten zeigt ein Quecksilberbarometer eine Säule von {h} cm. Am selben Ort wird das Rohr so geneigt, dass es mit der Waagerechten {th}° einschließt; oben ist weiter Vakuum. Wie lang ist das Quecksilber entlang des Rohres, in cm? (sin 37° = 0,6; sin 53° = 0,8)")),
        steps: X((w) => [
          w("Basıncı belirleyen düşey yüksekliktir; eğik boruda da düşey yükseklik {h} cm kalır.", "What sets the pressure is the vertical height; in the tilted tube it stays {h} cm.", "Für den Druck zählt die senkrechte Höhe; sie bleibt {h} cm."),
          w("L·sin {th}° = {h} ⇒ L = {h} / {sn} = {=h/sn:1} cm.", "L·sin {th}° = {h} ⇒ L = {h} / {sn} = {=h/sn:1} cm.", "L·sin {th}° = {h} ⇒ L = {h} / {sn} = {=h/sn:1} cm.")]),
      },
      { // k3 dağ yüksekliği: barometre düşüşü, havanın özkütlesi sabit kabul
        vars: { dx: { values: [1, 2, 2.5, 3, 4, 5] } },
        answer: "13600 * (dx / 100) / 1.25", decimals: 1,
        distractors: ["13600 * dx / 1.25", "1.25 * (dx / 100) / 13600", "13600 * (dx / 100)", "(dx / 100) / 1.25"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.poly([[150, 190], [250, 50], [330, 190]], "obj"), f.ground(10, 330, 190),
            f.circle(250, 50, 4, "obj"), f.text(250, 32, FC(f, "zirve", "summit", "Gipfel"), { cls: "mut", halo: true }),
            f.circle(60, 186, 4, "obj"), f.text(60, 172, FC(f, "etek", "foot", "Fuß"), { cls: "mut", halo: true }),
            f.text(20, 30, FC(f, "barometre ", "barometer ", "Barometer ") + f.n(v.dx) + FC(f, " cm düşüyor", " cm lower", " cm tiefer"), { a: "start", halo: true }),
            f.dashed(60, 50, 246, 50), f.dimV(60, 50, 186, "H = ?", true, true));
          return s;
        },
        text: X((w) => w("Bir dağcı, cıvalı barometresini dağın eteğinde ve zirvesinde okuyor; zirvedeki okuma eteğe göre {dx} cm daha düşük çıkıyor. Havanın özkütlesinin bu yükseklik boyunca 1,25 kg/m³ değerinde sabit kaldığı kabul edilirse zirve, eteğe göre kaç m yüksektedir? (Cıvanın özkütlesi 13600 kg/m³)",
          "A climber reads a mercury barometer at the foot and at the summit of a mountain; the summit reading is {dx} cm lower. Taking the density of air as a constant 1.25 kg/m³ over this height, how many metres higher than the foot is the summit? (Density of mercury 13600 kg/m³)",
          "Eine Bergsteigerin liest ein Quecksilberbarometer am Fuß und auf dem Gipfel ab; oben zeigt es {dx} cm weniger. Wie viele Meter liegt der Gipfel über dem Fuß, wenn die Luftdichte über diese Höhe konstant 1,25 kg/m³ ist? (Dichte von Quecksilber 13600 kg/m³)")),
        steps: X((w) => [
          w("Basınç düşüşü, aradaki hava sütununun basıncına eşittir: d(cıva)·g·Δx = d(hava)·g·H.", "The pressure drop equals the pressure of the air column between: ρ(Hg)·g·Δx = ρ(air)·g·H.", "Der Druckabfall ist der Druck der Luftsäule dazwischen: ρ(Hg)·g·Δx = ρ(Luft)·g·H."),
          w("H = 13600·{=dx/100:3} / 1,25 = {=136*dx:1} / 1,25 = {=108.8*dx:1} m.", "H = 13600·{=dx/100:3} / 1.25 = {=136*dx:1} / 1.25 = {=108.8*dx:1} m.", "H = 13600·{=dx/100:3} / 1,25 = {=136*dx:1} / 1,25 = {=108.8*dx:1} m.")]),
      },
      { // k4 borunun üstünde hava kalmış barometre: hava basıncı (kPa)
        vars: { h: { values: [66, 68, 70, 72, 74] } },
        answer: "13600 * 10 * ((76 - h) / 100) / 1000", decimals: 2, unit: "kPa",
        distractors: ["13600 * 10 * (h / 100) / 1000", "13600 * 10 * (76 / 100) / 1000", "76 - h", "13600 * 10 * ((76 + h) / 100) / 1000"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(baro(f, { x: 130, h: v.h * 1.4, boy: v.h * 1.4 + 24, ust: FC(f, "hava", "air", "Luft"), et: f.n(v.h) + " cm" }),
            f.text(20, 26, FC(f, "doğru okuma: 76 cmHg", "correct reading: 76 cmHg", "richtiger Wert: 76 cmHg"), { a: "start", cls: "mut", halo: true }),
            f.text(250, 192, FC(f, "P (hava) = ?", "P (air) = ?", "P (Luft) = ?"), { cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Açık hava basıncının 76 cmHg olduğu bir yerde kurulan bir Torricelli düzeneğinde, boru doldurulurken üst uçta bir miktar hava kalmıştır. Bu yüzden cıva sütununun yüksekliği yalnız {h} cm olarak okunuyor. Borunun üstünde kalan havanın basıncı kaç kPa'dır? (Cıvanın özkütlesi 13600 kg/m³, g = 10 m/s²)",
          "In a Torricelli apparatus set up where atmospheric pressure is 76 cmHg, some air was left at the top while the tube was being filled. Because of this the mercury column reads only {h} cm. What is the pressure of the air trapped at the top of the tube, in kPa? (Density of mercury 13600 kg/m³, g = 10 m/s²)",
          "In einem Torricelli-Aufbau an einem Ort mit 76 cmHg Luftdruck blieb beim Füllen etwas Luft oben im Rohr. Deshalb zeigt die Quecksilbersäule nur {h} cm. Wie groß ist der Druck der eingeschlossenen Luft, in kPa? (Dichte von Quecksilber 13600 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Çanaktaki yüzey hizasında: P₀ = P(hava) + h ⇒ P(hava) = 76 − {h} = {=76-h} cmHg.", "At the dish surface: P₀ = P(air) + h ⇒ P(air) = 76 − {h} = {=76-h} cmHg.", "An der Schalenoberfläche: P₀ = P(Luft) + h ⇒ P(Luft) = 76 − {h} = {=76-h} cmHg."),
          w("P = 13600·10·{=(76-h)/100:2} = {=1360*(76-h)} Pa = {=1.36*(76-h):2} kPa.", "P = 13600·10·{=(76-h)/100:2} = {=1360*(76-h)} Pa = {=1.36*(76-h):2} kPa.", "P = 13600·10·{=(76-h)/100:2} = {=1360*(76-h)} Pa = {=1.36*(76-h):2} kPa.")]),
      },
      { // k5 pipetle meyve suyu: ağızdaki basınç düşüşünün çıkarabileceği en büyük yükseklik
        vars: { P: { values: [97, 98, 98.5, 99] }, d: { values: [1000, 1040, 1250] } },
        where: [E1("(100 - P) * 100000 / (d * 10)")],
        answer: "(100 - P) * 1000 / (d * 10) * 100", decimals: 1, unit: "cm",
        distractors: ["P * 1000 / (d * 10) * 100", "(100 - P) * 1000 / d * 100", "(100 - P) / (d * 10) * 100", "(100 - P) * 1000 / (1000 * 10) * 10"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.kapSivi(110, 90, 90, 100, 70, { kind: "beher", cls: "liq2" }), f.line(150, 20, 150, 180, "ln thick"), f.line(160, 20, 160, 180, "ln thick"),
            f.text(20, 20, FC(f, "ağız: ", "mouth: ", "Mund: ") + f.n(v.P) + " kPa", { a: "start", halo: true }), f.text(20, 44, "P₀ = 100 kPa", { a: "start", cls: "mut", halo: true }),
            f.dashed(160, 120, 260, 120), f.dashed(160, 20, 260, 20), f.dimV(250, 20, 120, "h = ?", false, true),
            f.text(230, 160, "d = " + f.n(v.d) + " kg/m³", { a: "start", size: 12, halo: true }));
          return s;
        },
        text: X((w) => w("Bir çocuk, açık bardaktaki meyve suyunu düşey bir pipetle içiyor. Çocuk ağzındaki hava basıncını en fazla {P} kPa'a kadar düşürebiliyor. Açık hava basıncı 100 kPa olduğuna göre çocuk, bardaktaki sıvı yüzeyinden en fazla kaç cm yüksekliğe kadar meyve suyu çekebilir? (Meyve suyunun özkütlesi {d} kg/m³, g = 10 m/s²)",
          "A child drinks fruit juice from an open glass through a vertical straw. The child can lower the air pressure in their mouth to at most {P} kPa. The atmospheric pressure is 100 kPa. Up to what greatest height above the surface of the juice in the glass can the child draw the juice, in cm? (Density of the juice {d} kg/m³, g = 10 m/s²)",
          "Ein Kind trinkt Fruchtsaft aus einem offenen Glas mit einem senkrechten Strohhalm. Es kann den Luftdruck im Mund höchstens auf {P} kPa senken. Der Luftdruck ist 100 kPa. Bis zu welcher größten Höhe über der Saftoberfläche kann es den Saft ziehen, in cm? (Dichte des Safts {d} kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Sıvıyı yukarı iten, dış basınçla ağızdaki basıncın farkıdır: ΔP = 100 − {P} = {=100-P:1} kPa = {=1000*(100-P):0} Pa.", "What pushes the juice up is the difference between outside and mouth pressure: ΔP = 100 − {P} = {=100-P:1} kPa = {=1000*(100-P):0} Pa.", "Der Saft wird durch den Unterschied von Außen- und Munddruck gehoben: ΔP = 100 − {P} = {=100-P:1} kPa = {=1000*(100-P):0} Pa."),
          w("h = ΔP / (d·g) = {=1000*(100-P):0} / ({d}·10) = {=(100-P)*100/d:3} m = {=(100-P)*10000/d:1} cm.", "h = ΔP / (ρ·g) = {=1000*(100-P):0} / ({d}·10) = {=(100-P)*100/d:3} m = {=(100-P)*10000/d:1} cm.", "h = ΔP / (ρ·g) = {=1000*(100-P):0} / ({d}·10) = {=(100-P)*100/d:3} m = {=(100-P)*10000/d:1} cm.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
