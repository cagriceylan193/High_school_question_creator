// FİZİK · dalga (Maarif 10, orta) — aile-43 (#86): ortam değiştiren dalgada frekans sabit (λ ∝ v), yankı/sonarda gidiş–dönüş yolu,
// aynı dalganın iki alıcıya varış zamanı farkı. Her kalıp ters soru ya da durum değişimi içerir.
// Tüm sorular, metinler ve şekiller bu proje için özgündür. Cevaplar kodla hesaplanır; tools/dogruluk.js
// bağımsız çözümle (tools/solvers-aile43.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC } = QB.ORTAK;
  const ex = (e, d = 2) => `abs(${Math.pow(10, d)} * (${e}) - round(${Math.pow(10, d)} * (${e}))) < 0.000001`;
  const gemi = (f, x, y, w = 70) => f.poly([[x, y], [x + w, y], [x + w - 12, y + 16], [x + 12, y + 16]]) + f.rect(x + w * 0.3, y - 14, w * 0.35, 14, "obj", 2) + f.line(x + w * 0.5, y - 14, x + w * 0.5, y - 26);
  const ist = (f, x, y, ad) => f.poly([[x - 9, y], [x + 9, y], [x, y - 16]]) + f.text(x, y + 12, ad, { halo: true });

  // ---------- 1) fiz10-dalga-ortam-gecisi-lambda-orta: ortam değişince frekans sabit, λ ∝ v ----------
  {
    // iki parça ip: sol ince, sağ kalın; her parçada λ (px) ölçekli
    const ipIki = (f, o) => {
      const y = 86, xj = 170, kk = 1.5;
      return f.wave(14, y, o.l1 * kk, 14, xj - 14) + f.wave(xj, y, o.l2 * kk, 14, 326 - xj) + f.rect(xj - 3, y - 6, 6, 12, "obj", 2) +
        f.dimH(14 + (o.l1 * kk) / 4, 14 + (5 * o.l1 * kk) / 4, y + 34, o.t1, true, true) + f.dimH(xj + (o.l2 * kk) / 4, xj + (5 * o.l2 * kk) / 4, y + 34, o.t2, true, true);
    };
    QB.add({
      id: "fiz10-dalga-ortam-gecisi-lambda-orta", subject: "fizik", topic: "dalga", grade: 10, level: 2,
      aile: "d43-ortam", outcome: "FİZ.10.4.4", beceri: ["FBAB3"], celdiriciIsaret: true,
      unit: "cm", decimals: 1,
      scenarios: [
        { // k1 ince ip → kalın ip, λ₂ soruluyor
          vars: { l1: { values: [20, 24, 30, 40, 60] }, v1: { values: [10, 12, 15, 20, 24] }, v2: { values: [5, 6, 8, 10, 16, 30] }, l2: "l1 * v2 / v1" },
          where: ["v2 != v1", "l2 <= 80", ex("l2", 1)],
          answer: "l2", distractors: ["l1 * v1 / v2", "l1", "l1 + v2 - v1", "l1 * (v1 + v2) / v1"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(ipIki(f, { l1: v.l1 / 2, l2: v.l2 / 2, t1: "λ₁ = " + f.$("l1") + " cm", t2: "λ₂ = ?" }), f.text(92, 30, "v₁ = " + f.$("v1") + " m/s", { halo: true }), f.text(250, 30, "v₂ = " + f.$("v2") + " m/s", { halo: true }),
              f.text(92, 54, FC(f, "ince ip", "thin rope", "dünnes Seil"), { cls: "mut", halo: true }), f.text(250, 54, FC(f, "kalın ip", "thick rope", "dickes Seil"), { cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Bir vibratör, ince bir ipin ucunu sabit frekansla titreştiriyor. İpteki dalgaların dalga boyu λ₁ = {l1} cm ve sürati v₁ = {v1} m/s'dir. İpin ucuna bağlı başka bir ipte dalgaların sürati v₂ = {v2} m/s olduğuna göre bu ipteki dalga boyu kaç cm'dir? (Kaynağın frekansı değişmiyor.)",
            "A vibrator shakes the end of a thin rope at a fixed frequency. The waves on this rope have wavelength λ₁ = {l1} cm and speed v₁ = {v1} m/s. The wave speed in another rope joined to its end is v₂ = {v2} m/s. What is the wavelength in this second rope, in cm? (The source frequency does not change.)",
            "Ein Vibrator regt das Ende eines dünnen Seils mit fester Frequenz an. Die Wellen auf diesem Seil haben die Wellenlänge λ₁ = {l1} cm und die Geschwindigkeit v₁ = {v1} m/s. In einem anderen, angeknüpften Seil beträgt die Wellengeschwindigkeit v₂ = {v2} m/s. Wie groß ist die Wellenlänge im zweiten Seil, in cm? (Die Frequenz der Quelle bleibt gleich.)")),
          steps: X((w) => [
            w("Ortam değişince frekans değişmez: f = v₁ / λ₁ = {v1} / {=l1/100:2} = {=v1/(l1/100):1} Hz.", "The frequency does not change when the medium changes: f = v₁ / λ₁ = {v1} / {=l1/100:2} = {=v1/(l1/100):1} Hz.", "Beim Medienwechsel bleibt die Frequenz gleich: f = v₁ / λ₁ = {v1} / {=l1/100:2} = {=v1/(l1/100):1} Hz."),
            w("λ₂ = v₂ / f = {v2} / {=v1/(l1/100):1} = {=l2/100:3} m = {l2:1} cm.", "λ₂ = v₂ / f = {v2} / {=v1/(l1/100):1} = {=l2/100:3} m = {l2:1} cm.", "λ₂ = v₂ / f = {v2} / {=v1/(l1/100):1} = {=l2/100:3} m = {l2:1} cm."),
          ]),
        },
        { // k2 dalga leğeni: derin → sığ; v₂ soruluyor
          unit: "cm/s", decimals: 1,
          vars: { l1: { values: [4, 5, 6, 8] }, l2: { values: [2, 2.5, 3, 4] }, v1: { values: [20, 24, 30, 40] }, v2: "v1 * l2 / l1" },
          where: ["l2 < l1", ex("v2", 1)],
          answer: "v2", distractors: ["v1 * l1 / l2", "v1", "v1 + l1 - l2", "v1 * (l1 - l2) / l1"],
          figure: (v, f) => {
            const s = f.svg(340, 194);
            s.add(f.suDalgaLegeni({ x: 20, y: 36, w: 300, h: 100, xb: 170, lam1: v.l1 * 8, lam2: v.l2 * 8, et1: FC(f, "derin", "deep", "tief"), et2: FC(f, "sığ", "shallow", "flach"), lamEt1: "λ₁ = " + f.$("l1") + " cm", lamEt2: "λ₂ = " + f.$("l2") + " cm", ok: true, okKalin: true, etKutu: true }),
              f.text(95, 176, "v₁ = " + f.$("v1") + " cm/s", { halo: true }), f.text(245, 176, "v₂ = ?", { halo: true }));
            return s;
          },
          text: X((w) => w("Bir dalga leğeninin derin bölgesinde düzlem su dalgalarının dalga boyu λ₁ = {l1} cm, sürati v₁ = {v1} cm/s'dir. Dalgalar sınırı dik geçerek sığ bölgeye girince dalga boyu λ₂ = {l2} cm oluyor. Sığ bölgede dalgaların sürati kaç cm/s'dir?",
            "In the deep part of a ripple tank, plane water waves have wavelength λ₁ = {l1} cm and speed v₁ = {v1} cm/s. When the waves cross the boundary perpendicularly into the shallow part, their wavelength becomes λ₂ = {l2} cm. What is the wave speed in the shallow part, in cm/s?",
            "Im tiefen Teil einer Wellenwanne haben ebene Wasserwellen die Wellenlänge λ₁ = {l1} cm und die Geschwindigkeit v₁ = {v1} cm/s. Beim senkrechten Übergang in den flachen Teil beträgt die Wellenlänge λ₂ = {l2} cm. Wie groß ist die Wellengeschwindigkeit im flachen Teil, in cm/s?")),
          steps: X((w) => [
            w("Frekansı kaynak belirler, sınırda değişmez: f = v₁ / λ₁ = {v1} / {l1} = {=v1/l1:2} Hz.", "The source sets the frequency and it does not change at the boundary: f = v₁ / λ₁ = {v1} / {l1} = {=v1/l1:2} Hz.", "Die Quelle bestimmt die Frequenz, sie ändert sich an der Grenze nicht: f = v₁ / λ₁ = {v1} / {l1} = {=v1/l1:2} Hz."),
            w("v₂ = λ₂·f = {l2} · {=v1/l1:2} = {v2:1} cm/s (sığda sürat ve dalga boyu küçülür).", "v₂ = λ₂·f = {l2} · {=v1/l1:2} = {v2:1} cm/s (both speed and wavelength decrease in the shallow part).", "v₂ = λ₂·f = {l2} · {=v1/l1:2} = {v2:1} cm/s (im Flachen werden Geschwindigkeit und Wellenlänge kleiner)."),
          ]),
        },
        { // k3 hava → su (ses): suda sürat soruluyor
          unit: "m/s", decimals: 0,
          vars: { f0: { values: [250, 500, 1000] }, vs: { values: [1450, 1480, 1500] }, la: "340 / f0", ls: "vs / f0" },
          answer: "vs", distractors: ["340 * la / ls", "340 + ls - la", "340 * (ls + la) / la", "vs / 2"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(f.rect(20, 20, 300, 60, "ghost"), f.rect(20, 80, 300, 70, "liq"), f.text(30, 34, FC(f, "hava", "air", "Luft"), { a: "start", cls: "mut", halo: true }), f.text(30, 134, FC(f, "su", "water", "Wasser"), { a: "start", cls: "mut", halo: true }),
              f.wave(70, 44, v.la * 18, Math.min(8, v.la * 9), 110), f.wave(90, 112, v.ls * 18, 8, 200), f.dimH(70 + (v.la * 18) / 4, 70 + (5 * v.la * 18) / 4, 64, "λ₁ = " + f.$("la") + " m", false, true),
              f.dimH(90 + (v.ls * 18) / 4, 90 + (5 * v.ls * 18) / 4, 140, "λ₂ = " + f.$("ls") + " m", true, true));
            return s;
          },
          text: X((w) => w("Bir hoparlör sabit frekansta ses yayıyor. Hava içinde sesin dalga boyu λ₁ = {la} m ölçülüyor; ses suya geçtiğinde ise dalga boyu λ₂ = {ls} m oluyor. Havada ses sürati 340 m/s olduğuna göre sudaki ses sürati kaç m/s'dir?",
            "A loudspeaker emits sound of fixed frequency. In air the wavelength is measured as λ₁ = {la} m; when the sound passes into water the wavelength is λ₂ = {ls} m. The speed of sound in air is 340 m/s. What is the speed of sound in water, in m/s?",
            "Ein Lautsprecher sendet Schall fester Frequenz aus. In Luft misst man die Wellenlänge λ₁ = {la} m; im Wasser beträgt sie λ₂ = {ls} m. In Luft ist die Schallgeschwindigkeit 340 m/s. Wie groß ist die Schallgeschwindigkeit im Wasser, in m/s?")),
          steps: X((w) => [
            w("Frekans ortam değişince sabit kalır: f = v₁ / λ₁ = 340 / {la} = {=340/la:0} Hz.", "The frequency stays constant when the medium changes: f = v₁ / λ₁ = 340 / {la} = {=340/la:0} Hz.", "Beim Medienwechsel bleibt die Frequenz konstant: f = v₁ / λ₁ = 340 / {la} = {=340/la:0} Hz."),
            w("v₂ = λ₂·f = {ls} · {=340/la:0} = {vs:0} m/s.", "v₂ = λ₂·f = {ls} · {=340/la:0} = {vs:0} m/s.", "v₂ = λ₂·f = {ls} · {=340/la:0} = {vs:0} m/s."),
          ]),
        },
        { // k4 sığ → derin (ters yön): derindeki sürat soruluyor
          unit: "cm/s", decimals: 1,
          vars: { ls: { values: [2, 3, 4] }, ld: { values: [4, 5, 6, 8] }, vs: { values: [12, 15, 18, 20] }, vd: "vs * ld / ls" },
          where: ["ld > ls", ex("vd", 1)],
          answer: "vd", distractors: ["vs * ls / ld", "vs", "vs + ld - ls", "vs * (ld - ls) / ls"],
          figure: (v, f) => {
            const s = f.svg(340, 170), x = 20, y = 20, w = 300, h = 90, xb = 170;
            s.add(f.rect(x, y, xb - x, h, "thead"), f.rect(xb, y, x + w - xb, h, "liq"), f.rect(x, y, w, h, "ghost"), f.line(xb, y, xb, y + h, "dash"));
            for (let a = xb + v.ld * 4; a < x + w - 6; a += v.ld * 8) s.add(f.line(a, y + 3, a, y + h - 3, "ln"));
            for (let a = xb - v.ls * 4; a > x + 6; a -= v.ls * 8) s.add(f.line(a, y + 3, a, y + h - 3, "ln"));
            s.add(f.arrow(300, y + h / 2, 266, y + h / 2, "acc", 8), f.text(170, y + h + 16, FC(f, "sığ: λ = ", "shallow: λ = ", "flach: λ = ") + f.$("ls") + " cm, v = " + f.$("vs") + " cm/s", { halo: true, size: 12 }),
              f.text(170, y + h + 36, FC(f, "derin: λ = ", "deep: λ = ", "tief: λ = ") + f.$("ld") + " cm, v = ?", { halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Bir dalga leğeninde su dalgaları sığ bölgeden derin bölgeye doğru ilerliyor. Sığ bölgede dalga boyu {ls} cm, sürati {vs} cm/s; derin bölgede ise dalga boyu {ld} cm'dir. Derin bölgedeki dalga sürati kaç cm/s'dir?",
            "In a ripple tank, water waves travel from the shallow region towards the deep region. In the shallow region the wavelength is {ls} cm and the speed is {vs} cm/s; in the deep region the wavelength is {ld} cm. What is the wave speed in the deep region, in cm/s?",
            "In einer Wellenwanne laufen Wasserwellen vom flachen in den tiefen Bereich. Im flachen Bereich beträgt die Wellenlänge {ls} cm und die Geschwindigkeit {vs} cm/s; im tiefen Bereich beträgt die Wellenlänge {ld} cm. Wie groß ist die Wellengeschwindigkeit im tiefen Bereich, in cm/s?")),
          steps: X((w) => [
            w("Frekans sabit: f = vₛ / λₛ = {vs} / {ls} = {=vs/ls:2} Hz.", "The frequency is constant: f = vₛ / λₛ = {vs} / {ls} = {=vs/ls:2} Hz.", "Die Frequenz ist konstant: f = vₛ / λₛ = {vs} / {ls} = {=vs/ls:2} Hz."),
            w("v_d = λ_d·f = {ld} · {=vs/ls:2} = {vd:1} cm/s (derinde dalga boyu ve sürat büyür).", "v_d = λ_d·f = {ld} · {=vs/ls:2} = {vd:1} cm/s (in deep water both wavelength and speed are larger).", "v_t = λ_t·f = {ld} · {=vs/ls:2} = {vd:1} cm/s (im Tiefen sind Wellenlänge und Geschwindigkeit größer)."),
          ]),
        },
        { // k5 üç parçalı ip: son parçadaki λ soruluyor (ara ortam işe karışmaz)
          vars: { l1: { values: [10, 12, 15, 20, 30] }, v1: { values: [6, 8, 10, 12] }, v2: { values: [4, 5, 9, 15] }, v3: { values: [3, 4, 5, 15, 24] }, l3: "l1 * v3 / v1" },
          where: ["v3 != v1", "l3 <= 80", ex("l3", 1)],
          answer: "l3", distractors: ["l1 * v3 / v2", "l1 * v2 / v1", "l1 * v1 / v3", "l1"],
          figure: (v, f) => {
            const s = f.svg(340, 150), y = 62, xs = [14, 126, 238, 326];
            s.add(f.wave(xs[0], y, v.l1 * 1.5, 12, xs[1] - xs[0]), f.wave(xs[1], y, (v.l1 * v.v2 / v.v1) * 1.5, 12, xs[2] - xs[1]), f.wave(xs[2], y, v.l3 * 1.5, 12, xs[3] - xs[2]),
              f.rect(xs[1] - 3, y - 6, 6, 12, "obj", 2), f.rect(xs[2] - 3, y - 6, 6, 12, "obj", 2),
              f.text(70, 24, "v₁ = " + f.$("v1") + " m/s", { halo: true }), f.text(182, 24, "v₂ = " + f.$("v2") + " m/s", { halo: true }), f.text(284, 24, "v₃ = " + f.$("v3") + " m/s", { halo: true, size: 12 }),
              f.dimH(xs[0] + (v.l1 * 1.5) / 4, xs[0] + (5 * v.l1 * 1.5) / 4, y + 34, "λ₁ = " + f.$("l1") + " cm", true, true), f.text(284, y + 40, "λ₃ = ?", { halo: true }));
            return s;
          },
          text: X((w) => w("Farklı kalınlıkta üç ip uç uca bağlanmıştır. Birinci ipin ucu sabit frekansla titreştiriliyor; birinci ipte dalga boyu λ₁ = {l1} cm ve sürat v₁ = {v1} m/s, ikinci ipte sürat v₂ = {v2} m/s, üçüncü ipte sürat v₃ = {v3} m/s'dir. Üçüncü ipteki dalga boyu kaç cm'dir?",
            "Three ropes of different thickness are joined end to end. The end of the first rope is shaken at a fixed frequency; in the first rope the wavelength is λ₁ = {l1} cm and the speed is v₁ = {v1} m/s, in the second rope the speed is v₂ = {v2} m/s and in the third rope it is v₃ = {v3} m/s. What is the wavelength in the third rope, in cm?",
            "Drei Seile unterschiedlicher Dicke sind hintereinander verknüpft. Das Ende des ersten Seils wird mit fester Frequenz angeregt; im ersten Seil beträgt die Wellenlänge λ₁ = {l1} cm und die Geschwindigkeit v₁ = {v1} m/s, im zweiten Seil v₂ = {v2} m/s und im dritten Seil v₃ = {v3} m/s. Wie groß ist die Wellenlänge im dritten Seil, in cm?")),
          steps: X((w) => [
            w("Frekans kaynaktan gelir ve her ipte aynıdır: f = v₁ / λ₁ = {v1} / {=l1/100:2} = {=v1/(l1/100):1} Hz. (İkinci ipin sürati sonucu etkilemez.)", "The frequency comes from the source and is the same in every rope: f = v₁ / λ₁ = {v1} / {=l1/100:2} = {=v1/(l1/100):1} Hz. (The speed in the second rope does not affect the result.)", "Die Frequenz stammt von der Quelle und ist in jedem Seil gleich: f = v₁ / λ₁ = {v1} / {=l1/100:2} = {=v1/(l1/100):1} Hz. (Die Geschwindigkeit im zweiten Seil beeinflusst das Ergebnis nicht.)"),
            w("λ₃ = v₃ / f = {v3} / {=v1/(l1/100):1} = {=l3/100:3} m = {l3:1} cm.", "λ₃ = v₃ / f = {v3} / {=v1/(l1/100):1} = {=l3/100:3} m = {l3:1} cm.", "λ₃ = v₃ / f = {v3} / {=v1/(l1/100):1} = {=l3/100:3} m = {l3:1} cm."),
          ]),
        },
      ],
    });
  }

  // ---------- 2) fiz10-dalga-yanki-sonar-orta: yankıda ses gidip gelir (2d = v·t) ----------
  {
    QB.add({
      id: "fiz10-dalga-yanki-sonar-orta", subject: "fizik", topic: "dalga", grade: 10, level: 2,
      aile: "d43-yanki", outcome: "FİZ.10.4.4", beceri: ["FBAB3"], celdiriciIsaret: true,
      unit: "m", decimals: 0,
      scenarios: [
        { // k1 gemi sonarı: derinlik
          vars: { t: { values: [0.2, 0.4, 0.6, 0.8, 1, 1.2, 2] }, d: "750 * t" },
          where: [ex("d", 1)],
          answer: "d", distractors: ["1500 * t", "375 * t", "750 * t + 1500", "1500 / t"],
          figure: (v, f) => {
            const s = f.svg(340, 170), yw = 50, yb = 146;
            s.add(f.rect(20, yw, 300, yb - yw, "liq"), f.line(20, yw, 320, yw, "ln"), gemi(f, 40, yw - 16), f.ground(20, 320, yb), f.dashed(75, yw + 16, 75, yb - 4), f.dimV(280, yw, yb, "d = ?", true, true),
              f.text(200, 80, FC(f, "sonar sinyali gidip yansıyarak döndü", "the sonar pulse goes down and returns", "der Sonarimpuls läuft hinunter und zurück"), { size: 11, halo: true }), f.text(200, 100, "t = " + f.$("t") + " s", { halo: true }));
            return s;
          },
          text: X((w) => w("Bir geminin sonar cihazı deniz tabanına ses darbesi gönderiyor ve yansıyan darbe {t} s sonra geri alınıyor. Sesin sudaki sürati 1500 m/s olduğuna göre bu noktada deniz kaç m derinliktedir?",
            "A ship's sonar sends a sound pulse towards the sea floor and the reflected pulse is received {t} s later. The speed of sound in water is 1500 m/s. How deep is the sea at this point, in m?",
            "Das Sonar eines Schiffs sendet einen Schallimpuls zum Meeresboden; der reflektierte Impuls wird {t} s später empfangen. Die Schallgeschwindigkeit im Wasser beträgt 1500 m/s. Wie tief ist das Meer an dieser Stelle, in m?")),
          steps: X((w) => [
            w("Darbe tabana gidip geri döndüğü için {t} s boyunca 2d yol alır: 2d = v·t = 1500 · {t} = {=1500*t:0} m.", "The pulse travels to the bottom and back, so in {t} s it covers 2d: 2d = v·t = 1500 · {t} = {=1500*t:0} m.", "Der Impuls läuft zum Boden und zurück, legt in {t} s also 2d zurück: 2d = v·t = 1500 · {t} = {=1500*t:0} m."),
            w("d = {=1500*t:0} / 2 = {d:0} m.", "d = {=1500*t:0} / 2 = {d:0} m.", "d = {=1500*t:0} / 2 = {d:0} m."),
          ]),
        },
        { // k2 vadide yankı: duyulma süresi soruluyor
          unit: "s", decimals: 2,
          vars: { d: { values: [85, 170, 255, 340, 510] }, t: "d / 170" },
          answer: "t", distractors: ["d / 340", "d / 85", "2 * d / 170 + 1", "d * 170"],
          figure: (v, f) => {
            const s = f.svg(340, 170), yb = 140;
            s.add(f.ground(20, 320, yb), f.kisi(60, yb, 52, 1), f.duvar(280, 50, yb, 1), f.arrow(80, 80, 268, 80, "ln", 8), f.arrow(268, 100, 80, 100, "ln", 8),
              f.dimH(60, 280, 156, "d = " + f.$("d") + " m", true, true), f.text(170, 30, "t = ?", { halo: true }));
            return s;
          },
          text: X((w) => w("Bir dağcı, kendisinden {d} m uzaktaki dik bir kaya duvarına doğru bağırıyor. Havada ses sürati 340 m/s olduğuna göre dağcı kendi sesinin yankısını kaç s sonra duyar?",
            "A hiker shouts towards a steep rock wall {d} m away. The speed of sound in air is 340 m/s. After how many seconds does the hiker hear the echo of the shout?",
            "Ein Wanderer ruft gegen eine {d} m entfernte steile Felswand. Die Schallgeschwindigkeit in Luft beträgt 340 m/s. Nach wie vielen Sekunden hört er das Echo?")),
          steps: X((w) => [
            w("Ses duvara gidip geri geldiği için toplam yol 2d = 2 · {d} = {=2*d:0} m.", "The sound goes to the wall and back, so the total path is 2d = 2 · {d} = {=2*d:0} m.", "Der Schall läuft zur Wand und zurück, der Gesamtweg ist 2d = 2 · {d} = {=2*d:0} m."),
            w("t = 2d / v = {=2*d:0} / 340 = {t:2} s.", "t = 2d / v = {=2*d:0} / 340 = {t:2} s.", "t = 2d / v = {=2*d:0} / 340 = {t:2} s."),
          ]),
        },
        { // k3 denizde falez: ses sürati soruluyor
          unit: "m/s", decimals: 0,
          vars: { vs: { values: [330, 340, 350] }, t: { values: [0.2, 0.4, 0.5, 0.6, 1] }, d: "vs * t / 2" },
          where: [ex("d", 1)],
          answer: "vs", distractors: ["d / t", "4 * d / t", "d * t", "d / (2 * t)"],
          figure: (v, f) => {
            const s = f.svg(340, 170), yw = 112;
            s.add(f.rect(20, yw, 230, 40, "liq"), f.line(20, yw, 250, yw, "ln"), gemi(f, 40, yw - 16), f.poly([[250, 150], [250, 40], [276, 40], [276, 70], [300, 70], [300, 100], [320, 100], [320, 150]], "ghost"),
              f.dimH(75, 250, 28, "d = " + f.$("d") + " m", false, true), f.text(112, 60, FC(f, "korna – yankı: t = ", "horn – echo: t = ", "Signalhorn – Echo: t = ") + f.$("t") + " s", { a: "start", halo: true, size: 12 }), f.arrow(120, 90, 244, 90, "ln", 7));
            return s;
          },
          text: X((w) => w("Bir tekne, kıyıdaki dik bir falezden d = {d} m uzaktayken kornasını çalıyor ve yankıyı {t} s sonra duyuyor. Havada sesin sürati kaç m/s'dir?",
            "A boat sounds its horn when it is d = {d} m from a steep cliff on the shore and hears the echo {t} s later. What is the speed of sound in air, in m/s?",
            "Ein Boot lässt sein Signalhorn ertönen, als es d = {d} m von einer steilen Küstenklippe entfernt ist, und hört das Echo {t} s später. Wie groß ist die Schallgeschwindigkeit in Luft, in m/s?")),
          steps: X((w) => [
            w("Ses falez ve tekne arasında gidip geldiği için yol 2d = 2 · {d:1} = {=2*d:1} m.", "The sound goes to the cliff and back, so the path is 2d = 2 · {d:1} = {=2*d:1} m.", "Der Schall läuft zur Klippe und zurück, der Weg ist 2d = 2 · {d:1} = {=2*d:1} m."),
            w("v = 2d / t = {=2*d:1} / {t} = {vs:0} m/s.", "v = 2d / t = {=2*d:1} / {t} = {vs:0} m/s.", "v = 2d / t = {=2*d:1} / {t} = {vs:0} m/s."),
          ]),
        },
        { // k4 durum değişimi: duvara yaklaşılıyor, yürünen yol soruluyor
          vars: { t1: { values: [1, 1.2, 1.5, 2] }, t2: { values: [0.4, 0.6, 0.8, 1] }, x: "170 * (t1 - t2)" },
          where: ["t2 < t1", ex("x", 1)],
          answer: "x", distractors: ["340 * (t1 - t2)", "85 * (t1 - t2)", "170 * (t1 + t2)", "170 * t1"],
          unit: "m", decimals: 1,
          figure: (v, f) => {
            const s = f.svg(340, 170), yb = 118, k = 190 / v.t1, xw = 300, xA = xw - 170 * v.t1 * 190 / (170 * v.t1), xB = xw - 170 * v.t2 * 190 / (170 * v.t1);
            s.add(f.ground(14, 326, yb), f.duvar(xw, 40, yb, 1), f.kisi(xA, yb, 46, 1), f.kisi(xB, yb, 46, 1),
              f.text(xA, 32, "t₁ = " + f.$("t1") + " s", { halo: true }), f.text(xB, 54, "t₂ = " + f.$("t2") + " s", { halo: true }), f.dimH(xA, xB, yb + 22, "x = ?", true, true));
            return s;
          },
          text: X((w) => w("Bir öğrenci, dik bir duvardan uzakta durup alkışlıyor ve yankıyı {t1} s sonra duyuyor. Duvara doğru yürüyüp durduktan sonra tekrar alkışlıyor ve bu kez yankıyı {t2} s sonra duyuyor. Havada ses sürati 340 m/s olduğuna göre öğrenci duvara doğru kaç m yürümüştür?",
            "A student standing far from a steep wall claps and hears the echo {t1} s later. After walking towards the wall and stopping, the student claps again and now hears the echo {t2} s later. The speed of sound in air is 340 m/s. How far did the student walk towards the wall, in m?",
            "Eine Schülerin steht weit von einer steilen Wand entfernt, klatscht und hört das Echo {t1} s später. Nachdem sie auf die Wand zugegangen und stehen geblieben ist, klatscht sie erneut und hört das Echo nun nach {t2} s. Die Schallgeschwindigkeit in Luft beträgt 340 m/s. Wie weit ist sie auf die Wand zugegangen, in m?")),
          steps: X((w) => [
            w("İlk uzaklık d₁ = v·t₁ / 2 = 340 · {t1} / 2 = {=170*t1:1} m, ikinci uzaklık d₂ = 340 · {t2} / 2 = {=170*t2:1} m.", "First distance d₁ = v·t₁ / 2 = 340 · {t1} / 2 = {=170*t1:1} m, second distance d₂ = 340 · {t2} / 2 = {=170*t2:1} m.", "Erster Abstand d₁ = v·t₁ / 2 = 340 · {t1} / 2 = {=170*t1:1} m, zweiter Abstand d₂ = 340 · {t2} / 2 = {=170*t2:1} m."),
            w("Yürünen yol x = d₁ − d₂ = {=170*t1:1} − {=170*t2:1} = {x:1} m.", "Distance walked x = d₁ − d₂ = {=170*t1:1} − {=170*t2:1} = {x:1} m.", "Zurückgelegter Weg x = d₁ − d₂ = {=170*t1:1} − {=170*t2:1} = {x:1} m."),
          ]),
        },
        { // k5 balık bulucu: balık–taban uzaklığı soruluyor
          vars: { tt: { values: [0.2, 0.4, 0.6, 0.8, 1] }, tb: { values: [0.04, 0.1, 0.12, 0.2, 0.3] }, x: "750 * (tt - tb)" },
          where: ["tb < tt", ex("x", 1)],
          answer: "x", distractors: ["1500 * (tt - tb)", "750 * (tt + tb)", "750 * tt", "375 * (tt - tb)"],
          unit: "m", decimals: 1,
          figure: (v, f) => {
            const s = f.svg(340, 170), yw = 40, yb = 146, yf = yw + 20 + 90 * v.tb / v.tt;
            s.add(f.rect(20, yw, 300, yb - yw, "liq"), f.line(20, yw, 320, yw, "ln"), gemi(f, 40, yw - 16), f.ground(20, 320, yb),
              f.poly([[190, yf], [206, yf - 7], [222, yf], [206, yf + 7]], "obj"), f.poly([[222, yf], [232, yf - 6], [232, yf + 6]], "obj"),
              f.dimV(260, yf, yb, "x = ?", true, true), f.text(316, 62, "t₁ = " + f.$("tb") + " s", { a: "end", halo: true }), f.text(316, 82, "t₂ = " + f.$("tt") + " s", { a: "end", halo: true }));
            return s;
          },
          text: X((w) => w("Bir teknenin balık bulucu cihazı aşağıya ses darbeleri gönderiyor. Bir balığa çarpıp dönen darbe {tb} s, deniz tabanından dönen darbe ise {tt} s sonra alınıyor. Sesin sudaki sürati 1500 m/s olduğuna göre balık ile deniz tabanı arasındaki düşey uzaklık kaç m'dir?",
            "The fish finder of a boat sends sound pulses downwards. The pulse reflected by a fish is received {tb} s after sending, and the pulse reflected by the sea floor {tt} s after sending. The speed of sound in water is 1500 m/s. What is the vertical distance between the fish and the sea floor, in m?",
            "Das Fischfinder-Gerät eines Boots sendet Schallimpulse nach unten. Der vom Fisch reflektierte Impuls trifft nach {tb} s ein, der vom Meeresboden reflektierte nach {tt} s. Die Schallgeschwindigkeit im Wasser beträgt 1500 m/s. Wie groß ist der senkrechte Abstand zwischen Fisch und Meeresboden, in m?")),
          steps: X((w) => [
            w("Balığın derinliği d₁ = v·t₁ / 2 = 1500 · {tb} / 2 = {=750*tb:1} m, taban derinliği d₂ = 1500 · {tt} / 2 = {=750*tt:1} m.", "Depth of the fish d₁ = v·t₁ / 2 = 1500 · {tb} / 2 = {=750*tb:1} m, depth of the floor d₂ = 1500 · {tt} / 2 = {=750*tt:1} m.", "Tiefe des Fischs d₁ = v·t₁ / 2 = 1500 · {tb} / 2 = {=750*tb:1} m, Tiefe des Bodens d₂ = 1500 · {tt} / 2 = {=750*tt:1} m."),
            w("Aradaki uzaklık x = d₂ − d₁ = {=750*tt:1} − {=750*tb:1} = {x:1} m.", "The distance between them is x = d₂ − d₁ = {=750*tt:1} − {=750*tb:1} = {x:1} m.", "Der Abstand beträgt x = d₂ − d₁ = {=750*tt:1} − {=750*tb:1} = {x:1} m."),
          ]),
        },
      ],
    });
  }

  // ---------- 3) fiz10-dalga-iki-alici-zaman-orta: aynı kaynaktan çıkan dalga iki alıcıya farklı zamanda ulaşır ----------
  {
    QB.add({
      id: "fiz10-dalga-iki-alici-zaman-orta", subject: "fizik", topic: "dalga", grade: 10, level: 2,
      aile: "d43-alici", outcome: "FİZ.10.4.7", beceri: ["FBAB9"], celdiriciIsaret: true,
      unit: "km/s", decimals: 1,
      scenarios: [
        { // k1 deprem, P dalgası sürati soruluyor (aynı doğrultudaki iki istasyon)
          vars: { vp: { values: [5, 6, 7, 8] }, dA: { values: [30, 60, 90, 120] }, dt: { values: [5, 10, 15, 20] }, dB: "dA + vp * dt" },
          where: ["dB <= 400"],
          answer: "vp", distractors: ["(dB + dA) / dt", "dB / dt", "(dB - dA) * dt", "dA / dt"],
          figure: (v, f) => {
            const s = f.svg(340, 170), y = 96, k = 250 / v.dB, x0 = 36;
            s.add(f.ground(14, 326, y), f.poly([[x0, y - 14], [x0 + 5, y - 5], [x0 + 15, y - 5], [x0 + 7, y + 1], [x0 + 10, y + 11], [x0, y + 5], [x0 - 10, y + 11], [x0 - 7, y + 1], [x0 - 15, y - 5], [x0 - 5, y - 5]], "obj"),
              ist(f, x0 + v.dA * k, y - 2, "A"), ist(f, x0 + v.dB * k, y - 2, "B"), f.dimH(x0, x0 + v.dA * k, y + 36, "d₁ = " + f.$("dA") + " km", true, true), f.dimH(x0, x0 + v.dB * k, y + 58, "d₂ = " + f.$("dB") + " km", true, true),
              f.text(190, 28, FC(f, "P dalgası B'ye A'dan ", "the P wave reaches B ", "die P-Welle erreicht B "), { halo: true }), f.text(190, 46, FC(f, "Δt = " + v.dt + " s sonra ulaşıyor", "Δt = " + v.dt + " s after A", "Δt = " + v.dt + " s nach A"), { halo: true }));
            return s;
          },
          text: X((w) => w("Bir depremin merkez üssü ile aynı doğrultuda bulunan A ve B istasyonlarının merkez üssüne uzaklıkları sırasıyla {dA} km ve {dB} km'dir. P dalgası B istasyonuna A istasyonundan {dt} s sonra ulaşıyor. P dalgasının sürati kaç km/s'dir? (Dalga her iki istasyona doğrusal yolla ve aynı süratle gidiyor.)",
            "Stations A and B lie on the same line as the epicentre of an earthquake, {dA} km and {dB} km from it. The P wave reaches station B {dt} s after it reaches station A. What is the speed of the P wave, in km/s? (The wave travels to both stations on a straight path at the same speed.)",
            "Die Stationen A und B liegen auf einer Linie mit dem Epizentrum eines Erdbebens, {dA} km bzw. {dB} km davon entfernt. Die P-Welle erreicht Station B {dt} s nach Station A. Wie groß ist die Geschwindigkeit der P-Welle, in km/s? (Die Welle läuft geradlinig und mit gleicher Geschwindigkeit zu beiden Stationen.)")),
          steps: X((w) => [
            w("Dalganın B'ye fazladan aldığı yol: Δd = {dB} − {dA} = {=dB-dA:0} km; bu yolu Δt = {dt} s'de gitti.", "The extra distance to B is Δd = {dB} − {dA} = {=dB-dA:0} km, covered in Δt = {dt} s.", "Der zusätzliche Weg bis B beträgt Δd = {dB} − {dA} = {=dB-dA:0} km, in Δt = {dt} s zurückgelegt."),
            w("v = Δd / Δt = {=dB-dA:0} / {dt} = {vp:1} km/s.", "v = Δd / Δt = {=dB-dA:0} / {dt} = {vp:1} km/s.", "v = Δd / Δt = {=dB-dA:0} / {dt} = {vp:1} km/s."),
          ]),
        },
        { // k2 iki mikrofon, havada ses: uzak mikrofonun uzaklığı soruluyor
          unit: "m", decimals: 0,
          vars: { a: { values: [34, 68, 102] }, dt: { values: [0.1, 0.2, 0.3, 0.5] }, b: "a + 340 * dt" },
          answer: "b", distractors: ["340 * dt", "a - 340 * dt", "a * dt", "2 * a + 340 * dt"],
          figure: (v, f) => {
            const s = f.svg(340, 175), y = 70, k = 250 / v.b, x0 = 40;
            s.add(f.rect(14, y - 16, 22, 32, "obj", 2), f.poly([[36, y - 8], [52, y - 20], [52, y + 20], [36, y + 8]]), f.line(36, y + 44, 326, y + 44, "thin"),
              f.circle(x0 + 16 + v.a * k, y, 6, "obj"), f.line(x0 + 16 + v.a * k, y + 6, x0 + 16 + v.a * k, y + 44, "thin"), f.circle(x0 + 16 + v.b * k, y, 6, "obj"), f.line(x0 + 16 + v.b * k, y + 6, x0 + 16 + v.b * k, y + 44, "thin"),
              f.text(x0 + 16 + v.a * k, y - 18, "M₁", { halo: true }), f.text(x0 + 16 + v.b * k, y - 18, "M₂", { halo: true }), f.dimH(x0 + 16, x0 + 16 + v.a * k, y + 62, v.a >= 60 ? "a = " + f.$("a") + " m" : "", true, true),
              f.text(70, 20, "Δt = " + f.$("dt") + " s", { a: "start", halo: true }), f.text(240, 20, "b = ?", { halo: true }));
            if (v.a < 60) s.add(f.text(x0 + 16 + v.a * k + 6, y + 80, "a = " + f.$("a") + " m", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Bir ses kaynağı ile aynı doğrultu üzerindeki iki mikrofon M₁ ve M₂, kaynaktan sırasıyla a = {a} m ve b uzaklığına konmuştur. Kaynaktan çıkan kısa bir ses darbesi M₂'ye M₁'den {dt} s sonra ulaşıyor. Havada ses sürati 340 m/s olduğuna göre b kaç m'dir?",
            "Two microphones M₁ and M₂ are placed on the same line as a sound source, at distances a = {a} m and b from it. A short sound pulse from the source reaches M₂ {dt} s after M₁. The speed of sound in air is 340 m/s. What is b, in m?",
            "Zwei Mikrofone M₁ und M₂ stehen auf einer Linie mit einer Schallquelle, in den Abständen a = {a} m und b von ihr. Ein kurzer Schallimpuls erreicht M₂ {dt} s nach M₁. Die Schallgeschwindigkeit in Luft beträgt 340 m/s. Wie groß ist b, in m?")),
          steps: X((w) => [
            w("Darbenin M₂'ye fazladan aldığı yol: Δd = v·Δt = 340 · {dt} = {=340*dt:0} m.", "The extra distance to M₂ is Δd = v·Δt = 340 · {dt} = {=340*dt:0} m.", "Der zusätzliche Weg bis M₂ beträgt Δd = v·Δt = 340 · {dt} = {=340*dt:0} m."),
            w("b = a + Δd = {a} + {=340*dt:0} = {b:0} m.", "b = a + Δd = {a} + {=340*dt:0} = {b:0} m.", "b = a + Δd = {a} + {=340*dt:0} = {b:0} m."),
          ]),
        },
        { // k3 şimşek: gözlemciler şimşeğin zıt yanlarında; aralarındaki uzaklık
          unit: "m", decimals: 0,
          vars: { t1: { values: [2, 3, 4] }, t2: { values: [3, 4, 5] }, x: "340 * (t1 + t2)" },
          where: ["t1 != t2"],
          answer: "x", distractors: ["340 * (t2 - t1)", "340 * t1 * t2", "170 * (t1 + t2)", "340 * t2"],
          figure: (v, f) => {
            const s = f.svg(340, 170), yb = 140, xs = 170;
            s.add(f.ground(14, 326, yb), f.circle(150, 24, 12, "obj"), f.circle(170, 20, 14, "obj"), f.circle(192, 24, 12, "obj"), f.rect(146, 24, 50, 10, "obj"),
              f.polyline([[xs, 36], [xs + 7, 58], [xs - 2, 70], [xs + 7, 92], [xs - 2, 104], [xs + 2, yb]], "acc"), f.kisi(50, yb, 46, 1), f.kisi(290, yb, 46, -1),
              f.text(50, 60, "K", { halo: true }), f.text(290, 60, "L", { halo: true }), f.text(50, 78, "t₁ = " + f.$("t1") + " s", { halo: true, size: 12 }), f.text(290, 78, "t₂ = " + f.$("t2") + " s", { halo: true, size: 12 }),
              f.dimH(50, 290, 158, "x = ?", true, true));
            return s;
          },
          text: X((w) => w("Yıldırımın düştüğü noktanın iki yanında duran K ve L gözlemcileri şimşeği aynı anda görüyor (ışığın süresi ihmal edilir). Gök gürültüsünü K gözlemcisi {t1} s, L gözlemcisi {t2} s sonra duyuyor. Havada ses sürati 340 m/s olduğuna göre K ile L arasındaki uzaklık kaç m'dir? (Üç nokta aynı doğru üzerinde.)",
            "Observers K and L stand on opposite sides of the point where lightning strikes and see the flash at the same instant (the travel time of light is neglected). K hears the thunder {t1} s later and L hears it {t2} s later. The speed of sound in air is 340 m/s. What is the distance between K and L, in m? (All three points lie on one line.)",
            "Die Beobachter K und L stehen auf gegenüberliegenden Seiten der Einschlagstelle eines Blitzes und sehen ihn gleichzeitig (die Laufzeit des Lichts wird vernachlässigt). K hört den Donner nach {t1} s, L nach {t2} s. Die Schallgeschwindigkeit in Luft beträgt 340 m/s. Wie groß ist der Abstand zwischen K und L, in m? (Alle drei Punkte liegen auf einer Geraden.)")),
          steps: X((w) => [
            w("K'nin uzaklığı d₁ = 340 · {t1} = {=340*t1:0} m, L'nin uzaklığı d₂ = 340 · {t2} = {=340*t2:0} m.", "K is d₁ = 340 · {t1} = {=340*t1:0} m away and L is d₂ = 340 · {t2} = {=340*t2:0} m away.", "K ist d₁ = 340 · {t1} = {=340*t1:0} m entfernt, L ist d₂ = 340 · {t2} = {=340*t2:0} m entfernt."),
            w("Gözlemciler şimşeğin zıt yanlarında olduğundan uzaklıklar toplanır: x = d₁ + d₂ = {=340*t1:0} + {=340*t2:0} = {x:0} m.", "The observers are on opposite sides of the strike, so the distances add: x = d₁ + d₂ = {=340*t1:0} + {=340*t2:0} = {x:0} m.", "Die Beobachter stehen auf entgegengesetzten Seiten, die Abstände addieren sich: x = d₁ + d₂ = {=340*t1:0} + {=340*t2:0} = {x:0} m."),
          ]),
        },
        { // k4 tsunami: iki şamandıra, varış zamanı farkı (dk)
          unit: "dk", decimals: 1,
          vars: { vt: { values: [200, 250, 300] }, dA: { values: [100, 150, 200] }, dd: { values: [30, 60, 90, 120] }, dB: "dA + dd", dt: "dd * 1000 / (vt * 60)" },
          where: [ex("dt", 1)],
          answer: "dt", distractors: ["dd * 1000 / vt", "dB * 1000 / (vt * 60)", "dd / vt", "(dA + dB) * 1000 / (vt * 60)"],
          figure: (v, f) => {
            const s = f.svg(340, 190), y = 62, k = 240 / v.dB, x0 = 40;
            const dalga = []; for (let x = 14; x <= 326; x += 3) dalga.push([x, y + 5 * Math.sin((x - 14) / 7)]);
            s.add(f.polyline(dalga, "ln"), f.rect(14, y + 8, 312, 60, "liq"), f.polyline(dalga, "ln"), f.circle(x0 + 16 + v.dA * k, y - 4, 6, "obj"), f.circle(x0 + 16 + v.dB * k, y - 4, 6, "obj"),
              f.text(x0 + 16 + v.dA * k, y - 20, "A", { halo: true }), f.text(x0 + 16 + v.dB * k, y - 20, "B", { halo: true }), f.dimH(x0, x0 + 16 + v.dA * k, y + 84, "d₁ = " + f.$("dA") + " km", true, true), f.dimH(x0, x0 + 16 + v.dB * k, y + 116, "d₂ = " + f.$("dB") + " km", true, true),
              f.poly([[x0 - 8, y + 8], [x0, y - 12], [x0 + 8, y + 8]], "obj"), f.text(x0, y - 24, FC(f, "deprem", "quake", "Beben"), { cls: "mut", halo: true }), f.text(250, 24, "v = " + f.$("vt") + " m/s", { halo: true }));
            return s;
          },
          text: X((w) => w("Açık denizde bir deprem sonucu oluşan tsunami dalgası, deprem noktasıyla aynı doğrultudaki A ve B şamandıralarına sırasıyla {dA} km ve {dB} km uzaklıktan ulaşıyor (dalganın sürati {vt} m/s, sabit kabul edilir). Dalga B şamandırasına A'dan kaç dakika sonra ulaşır?",
            "A tsunami wave generated by an offshore earthquake reaches buoys A and B, which lie on the same line as the epicentre at distances of {dA} km and {dB} km (the wave speed is {vt} m/s and taken as constant). How many minutes after buoy A does the wave reach buoy B?",
            "Eine durch ein Seebeben ausgelöste Tsunamiwelle erreicht die Bojen A und B, die auf einer Linie mit dem Epizentrum in {dA} km bzw. {dB} km Entfernung liegen (Wellengeschwindigkeit {vt} m/s, als konstant angenommen). Wie viele Minuten nach Boje A erreicht die Welle Boje B?")),
          steps: X((w) => [
            w("Fazladan yol Δd = {dB} − {dA} = {=dB-dA:0} km = {=(dB-dA)*1000:0} m.", "The extra distance is Δd = {dB} − {dA} = {=dB-dA:0} km = {=(dB-dA)*1000:0} m.", "Der zusätzliche Weg ist Δd = {dB} − {dA} = {=dB-dA:0} km = {=(dB-dA)*1000:0} m."),
            w("Δt = Δd / v = {=(dB-dA)*1000:0} / {vt} = {=dd*1000/vt:0} s = {dt:1} dakika.", "Δt = Δd / v = {=(dB-dA)*1000:0} / {vt} = {=dd*1000/vt:0} s = {dt:1} minutes.", "Δt = Δd / v = {=(dB-dA)*1000:0} / {vt} = {=dd*1000/vt:0} s = {dt:1} Minuten."),
          ]),
        },
        { // k5 S dalgası sismogramları: iki istasyonun merkez üssüne uzaklık farkı soruluyor
          unit: "km", decimals: 0,
          vars: { vs: { values: [3.4, 3.5, 4] }, dt: { values: [10, 20, 30, 40] }, dd: "vs * dt" },
          where: [ex("dd", 1)],
          answer: "dd", distractors: ["dt / vs", "2 * vs * dt", "vs * dt / 2", "vs + dt"],
          figure: (v, f) => {
            const s = f.svg(340, 170), xA = 90, xB = xA + v.dt * 3.6;
            const iz = (y, x1) => { const p = [[40, y], [x1, y]]; for (let x = x1; x <= 322; x += 3) p.push([x, y + 12 * Math.sin((x - x1) / 2.2) * Math.exp(-(x - x1) / 120)]); return f.polyline(p, "ln"); };
            s.add(iz(50, xA), iz(110, xB), f.text(14, 50, "A", { halo: true }), f.text(14, 110, "B", { halo: true }), f.dashed(xA, 34, xA, 130), f.dashed(xB, 34, xB, 130), f.dimH(xA, xB, 146, "Δt = " + f.$("dt") + " s", true, true),
              f.text(250, 150, "v_S = " + f.$("vs") + " km/s", { halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Bir depremin S dalgası, merkez üssüyle aynı doğrultudaki A ve B istasyonlarının sismogramlarında şekildeki gibi kaydedilmiştir; S dalgasının B'deki varışı A'dakinden {dt} s sonradır. S dalgasının sürati {vs} km/s olduğuna göre B istasyonu, A istasyonundan merkez üssüne kaç km daha uzaktadır?",
            "The S wave of an earthquake is recorded on the seismograms of stations A and B, which lie on the same line as the epicentre, as shown; the S wave arrives at B {dt} s after it arrives at A. The speed of the S wave is {vs} km/s. By how many km is station B farther from the epicentre than station A?",
            "Die S-Welle eines Erdbebens wird wie abgebildet auf den Seismogrammen der Stationen A und B aufgezeichnet, die auf einer Linie mit dem Epizentrum liegen; sie erreicht B {dt} s nach A. Die S-Welle hat die Geschwindigkeit {vs} km/s. Um wie viele km ist Station B weiter vom Epizentrum entfernt als Station A?")),
          steps: X((w) => [
            w("İki kaydın başlangıcı arasındaki zaman farkı Δt = {dt} s'dir; S dalgası bu sürede fazladan yol alır.", "The time difference between the onsets of the two records is Δt = {dt} s; in this time the S wave covers the extra distance.", "Die Zeitdifferenz zwischen den Einsätzen beider Aufzeichnungen beträgt Δt = {dt} s; in dieser Zeit legt die S-Welle den Mehrweg zurück."),
            w("Δd = v·Δt = {vs} · {dt} = {dd:0} km.", "Δd = v·Δt = {vs} · {dt} = {dd:0} km.", "Δd = v·Δt = {vs} · {dt} = {dd:0} km."),
          ]),
        },
      ],
    });
  }
})();
