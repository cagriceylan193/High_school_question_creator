// FİZİK · AYT dönme hareketi (4. tur kalıplar).
//   Patencinin kollarını çekerken yaptığı iş — açısal momentumun korunumu (Maarif 2026, 12. sınıf FİZ.12.1.6);
//   dönen platforma bırakılan kil: açısal sürat, kinetik enerji ve açısal momentum yargıları (şekilli; FİZ.12.1.6);
//   eğik düzlemde kaymadan yuvarlanan cisimlerin dipteki süratlerinin sıralaması (şekilli; FİZ.12.1.5).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar
// (adım adım zaman integrali, kütle ve yarıçapla enerji denklemi).
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k), out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };

  // ---------- 1) Patenci: kollarını çekerken yaptığı iş ----------
  // I₁·ω₁ = I₂·ω₂ ; W = ½·I₂·ω₂² − ½·I₁·ω₁² = ½·I₁·ω₁²·(k − 1), k = I₁/I₂
  QB.add({
    id: "fiz12-acisal-momentum-patenci-is",
    subject: "fizik", topic: "momentum", grade: 12, level: 3,
    outcome: "FİZ.12.1.6", beceri: ["FBAB10"],
    vars: {
      I1: { values: [3, 4, 4.5, 5, 6] },
      k: { values: [1.5, 2, 2.5, 3] },
      w1: { values: [2, 3, 4, 5, 6] },
      I2: "I1 / k",
      W: "I1 * w1 * w1 * (k - 1) / 2",
      d1: "I1 * w1 * w1 * k / 2",            // son kinetik enerji (fark yerine)
      d2: "I1 * w1 * w1 * (k * k - 1) / 2",  // ω₂ = k·ω₁ alınıp eylemsizlik momenti değiştirilmedi
      d3: "I1 * w1 * w1 / 2",                // ilk kinetik enerji
      d4: "I1 * w1 * w1 * (1 - 1 / k) / 2",  // ω₂ = ω₁/k sanıldı (ters oran), farkın büyüklüğü
    },
    where: ["abs(round(100 * I2) - 100 * I2) < 0.000001", "abs(round(10 * W) - 10 * W) < 0.000001", ...distinct(["W", "d1", "d2", "d3", "d4"], 1)],
    answer: "W", decimals: 1, unit: "J",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Buz üzerinde kendi ekseni çevresinde dönen bir patencinin, kolları açıkken eylemsizlik momenti {I1} kg·m², açısal sürati {w1} rad/s'dir. Patenci kollarını gövdesine çekince eylemsizlik momenti {I2} kg·m²'ye iniyor. Buzun sürtünmesi ve hava direnci önemsiz olduğuna göre patencinin kollarını çekerken yaptığı iş kaç J'dür?",
      "A skater spinning about her own axis on ice has a moment of inertia of {I1} kg·m² and an angular speed of {w1} rad/s with her arms stretched out. When she pulls her arms in, her moment of inertia drops to {I2} kg·m². Neglecting friction from the ice and air resistance, how much work does the skater do while pulling her arms in, in J?",
      "Eine Eiskunstläuferin dreht sich um ihre eigene Achse; mit ausgestreckten Armen beträgt ihr Trägheitsmoment {I1} kg·m² und ihre Winkelgeschwindigkeit {w1} rad/s. Zieht sie die Arme an, sinkt ihr Trägheitsmoment auf {I2} kg·m². Reibung und Luftwiderstand sind vernachlässigbar. Wie viel Arbeit in J verrichtet die Läuferin beim Anziehen der Arme?",
    ),
  });

  // ---------- 2) Dönen platforma bırakılan kil (şekilli, yargı) ----------
  // I_p = ½·M·R² ; ω' = I_p·ω₀ / (I_p + m·r²)
  QB.add({
    id: "fiz12-acisal-momentum-platform-kil-yargi",
    subject: "fizik", topic: "momentum", grade: 12, level: 3,
    outcome: "FİZ.12.1.6", beceri: ["FBAB10"],
    vars: {
      M: { values: [20, 40, 60, 80] },
      R: { values: [1, 2] },
      m: { values: [5, 10, 20] },
      e: { values: [1, 2] },
      r: "R / e",
      w0: { values: [2, 3, 4, 6] },
      Ip: "M * R * R / 2",
      w: "Ip * w0 / (Ip + m * r * r)",
      ww: "w0 * M / (M + m)",              // çizgisel momentum gibi kütle oranıyla hesap (yanlış)
      s1: { values: [0, 1] }, q2: { values: [1, 2, 2, 3] }, q3: { values: [0, 1] },
      ws: "if(s1 == 1, w, ww)",
    },
    where: ["abs(round(100 * w) - 100 * w) < 0.000001", "abs(w - ww) > 0.05"],
    statements: [
      {
        text: T("Kil yapıştıktan sonra platformun açısal sürati {ws} rad/s olur.", "After the clay sticks, the angular speed of the platform is {ws} rad/s.", "Nachdem der Ton haften bleibt, beträgt die Winkelgeschwindigkeit der Scheibe {ws} rad/s."),
        truth: "abs(ws - w) < 0.000001",
      },
      {
        text: T(
          "Sistemin dönme kinetik enerjisi {if:q2 == 1|artar|{if:q2 == 2|azalır|değişmez}}.",
          "The rotational kinetic energy of the system {if:q2 == 1|increases|{if:q2 == 2|decreases|stays the same}}.",
          "Die Rotationsenergie des Systems {if:q2 == 1|nimmt zu|{if:q2 == 2|nimmt ab|bleibt gleich}}.",
        ),
        truth: "q2 == 2",
      },
      {
        text: T(
          "{if:q3 == 1|Platform ve kilden oluşan sistemin|Yalnız platformun} açısal momentumu değişmez.",
          "The angular momentum of {if:q3 == 1|the system of platform and clay|the platform alone} does not change.",
          "Der Drehimpuls {if:q3 == 1|des Systems aus Scheibe und Ton|der Scheibe allein} ändert sich nicht.",
        ),
        truth: "q3 == 1",
      },
    ],
    // yanılgı: "kinetik enerji de korunur" ve "platformun açısal momentumu korunur"
    lures: [["abs(ws - w) < 0.000001", "q2 == 3", "1"]],
    text: T(
      "Kütlesi {M} kg, yarıçapı {R} m olan türdeş disk biçimli yatay bir platform (I = ½·M·R²), sürtünmesiz düşey bir mil çevresinde {w0} rad/s açısal süratle dönüyor. Kütlesi {m} kg olan bir kil parçası, platformun merkezinden {r} m uzaktaki P noktasına düşey olarak bırakılıyor ve yapışıyor. Buna göre,",
      "A horizontal platform shaped like a uniform disc of mass {M} kg and radius {R} m (I = ½·M·R²) rotates about a frictionless vertical axle with an angular speed of {w0} rad/s. A lump of clay of mass {m} kg is dropped vertically onto point P, {r} m from the centre of the platform, and sticks to it. Accordingly,",
      "Eine waagerechte Scheibe (homogene Kreisscheibe, Masse {M} kg, Radius {R} m, I = ½·M·R²) dreht sich mit {w0} rad/s um eine reibungsfreie senkrechte Achse. Ein Tonklumpen der Masse {m} kg wird senkrecht auf den Punkt P, {r} m vom Mittelpunkt entfernt, fallen gelassen und bleibt haften. Demnach gilt:",
    ),
    figure: (v, f) => {
      const s = f.svg(300, 200);
      const cx = 120, cy = 112, Rp = 70, rp = (Rp * v.r) / v.R;
      s.add(f.circle(cx, cy, Rp), f.dot(cx, cy, 3), f.dashed(cx, cy, cx + rp, cy));
      s.add(f.path(`M${cx - 50},${cy - 82} A90,90 0 0 1 ${cx + 50},${cy - 82}`, "acc"), f.arrow(cx + 40, cy - 85, cx + 54, cy - 79, "acc", 8));
      s.add(f.text(cx + 62, cy - 96, "ω₀ = " + f.n(v.w0) + " rad/s", { cls: "mut", a: "start" }));
      s.add(f.dot(cx + rp, cy, 4), f.text(cx + rp + 4, cy + 12, "P", { cls: "b", a: "start" }));
      s.add(f.circle(250, 40, 8, "obj"), f.text(250, 40, "m", { size: 10 }), f.dashed(250, 50, 250, 140), f.text(262, 120, f.t({ tr: "kil", en: "clay", de: "Ton" }), { cls: "mut", a: "start" }));
      s.add(f.text(cx + rp / 2, cy - 10, f.n(v.r) + " m", { cls: "mut" }));
      return s;
    },
  });

  // ---------- 3) Eğik düzlemde yuvarlanan cisimlerin dipteki süratleri (şekilli) ----------
  // tür: 1 ince halka (c = 1), 2 dolu disk (c = ½), 3 dolu küre (c = 2/5), 4 sürtünmesiz yüzeyde kayan kutu (c = 0)
  // v² = 2·g·h / (1 + c)
  const cOf = (X) => `pick(t${X}, 1, 0.5, 0.4, 0)`;
  QB.add({
    id: "fiz12-donme-yuvarlanma-surat-siralama",
    subject: "fizik", topic: "momentum", grade: 12, level: 3,
    outcome: "FİZ.12.1.5", beceri: ["FBAB10"],
    vars: {
      tK: { min: 1, max: 4 }, tL: { min: 1, max: 4 }, tM: { min: 1, max: 4 },
      hK: { values: [1, 1.2, 1.5, 2] }, hL: { values: [1, 1.2, 1.5, 2] }, hM: { values: [1, 1.2, 1.5, 2] },
      mK: { values: [1, 2, 3, 4] }, mL: { values: [1, 2, 3, 4] }, mM: { values: [1, 2, 3, 4] },
      vK: `sqrt(2 * 10 * hK / (1 + ${cOf("K")}))`, vL: `sqrt(2 * 10 * hL / (1 + ${cOf("L")}))`, vM: `sqrt(2 * 10 * hM / (1 + ${cOf("M")}))`,
    },
    where: [
      "tK != tL", "tL != tM", "tK != tM",
      "abs(vK - vL) < 0.000001 or abs(vK - vL) > 0.03", "abs(vL - vM) < 0.000001 or abs(vL - vM) > 0.03", "abs(vK - vM) < 0.000001 or abs(vK - vM) > 0.03",
    ],
    items: { K: "vK", L: "vL", M: "vM" },
    // yanılgılar: dönme enerjisi yok sayılır (yalnız yükseklik); ağır cisim hızlı iner
    lures: [{ K: "hK", L: "hL", M: "hM" }, { K: "mK", L: "mL", M: "mM" }],
    symbol: "υ",
    text: T(
      "K, L ve M cisimleri, eğik düzlemlerin şekilde yükseklikleri verilen noktalarından ilk hızsız bırakılıyor. Cisimlerin türü ve kütlesi şekilde yazılıdır; yuvarlanan cisimler kaymadan yuvarlanıyor, kutu ise sürtünmesiz bir yüzeyde kayıyor. Buna göre cisimlerin eğik düzlemin dibindeki süratleri υ<sub>K</sub>, υ<sub>L</sub> ve υ<sub>M</sub> arasındaki ilişki nedir? (Eylemsizlik momentleri: ince halka m·r², dolu disk ½·m·r², dolu küre (2/5)·m·r²; hava direnci önemsizdir.)",
      "Objects K, L and M are released from rest at the points of the inclines whose heights are given in the figure. The type and mass of each object are written in the figure; the rolling objects roll without slipping, and the box slides on a frictionless surface. How are the speeds υ<sub>K</sub>, υ<sub>L</sub> and υ<sub>M</sub> at the bottom of the inclines related? (Moments of inertia: thin ring m·r², solid disc ½·m·r², solid sphere (2/5)·m·r²; air resistance is negligible.)",
      "Die Körper K, L und M werden an den Punkten der schiefen Ebenen losgelassen, deren Höhen in der Abbildung stehen. Art und Masse der Körper sind angegeben; die rollenden Körper rollen ohne zu gleiten, die Kiste gleitet auf einer reibungsfreien Fläche. Wie verhalten sich die Geschwindigkeiten υ<sub>K</sub>, υ<sub>L</sub> und υ<sub>M</sub> am Fuß der Ebenen? (Trägheitsmomente: dünner Ring m·r², Vollscheibe ½·m·r², Vollkugel (2/5)·m·r²; Luftwiderstand vernachlässigbar.)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 170);
      const yg = 140, hmax = 2, k = 100 / hmax;
      const name = (t) => f.t([null,
        { tr: "halka", en: "ring", de: "Ring" }, { tr: "disk", en: "disc", de: "Scheibe" },
        { tr: "küre", en: "sphere", de: "Kugel" }, { tr: "kutu", en: "box", de: "Kiste" }][t]);
      ["K", "L", "M"].forEach((n, i) => {
        const x0 = 10 + i * 112, x1 = x0 + 100, h = v["h" + n] * k, t = v["t" + n];
        s.add(f.poly([[x0, yg], [x1, yg], [x0, yg - h]], "obj"));
        const ang = Math.atan2(h, 100), px = x0 + 14 * Math.cos(ang), py = yg - h + 14 * Math.sin(ang);
        const nx = Math.sin(ang), ny = -Math.cos(ang);
        if (t === 4) s.add(`<g transform="rotate(${(ang * 180) / Math.PI} ${px} ${py})">` + f.rect(px - 9, py - 14, 18, 14, "obj") + "</g>");
        else s.add(f.circle(px + 9 * nx, py + 9 * ny, 9, t === 1 ? "ln" : "obj"), t === 1 ? f.circle(px + 9 * nx, py + 9 * ny, 6.5, "ln") : "");
        s.add(f.text(x0 + 4, yg - 12, "h = " + f.n(v["h" + n]) + " m", { cls: "mut", size: 11, a: "start" }));
        s.add(f.text(x0 + 50, yg + 14, n + ": " + name(t) + ", " + f.n(v["m" + n]) + " kg", { size: 11 }));
      });
      return s;
    },
  });

  QB.solve({
    "fiz12-acisal-momentum-patenci-is": {
      tr: [
        "Dış tork yok → açısal momentum korunur: I₁·ω₁ = I₂·ω₂ → ω₂ = {I1} · {w1} / {I2} = {=w1*k} rad/s.",
        "Kinetik enerjiler: E₁ = ½ · {I1} · {w1}² = {d3} J; E₂ = ½ · {I2} · {=w1*k}² = {d1} J.",
        "Patencinin kas kuvvetleri iç iş yapar: W = E₂ − E₁ = {W} J. (Açısal momentum korunur, kinetik enerji korunmaz.)",
      ],
      en: [
        "No external torque → angular momentum is conserved: I₁·ω₁ = I₂·ω₂ → ω₂ = {I1} · {w1} / {I2} = {=w1*k} rad/s.",
        "Kinetic energies: E₁ = ½ · {I1} · {w1}² = {d3} J; E₂ = ½ · {I2} · {=w1*k}² = {d1} J.",
        "The skater's muscles do internal work: W = E₂ − E₁ = {W} J. (Angular momentum is conserved, kinetic energy is not.)",
      ],
      de: [
        "Kein äußeres Drehmoment → der Drehimpuls bleibt erhalten: I₁·ω₁ = I₂·ω₂ → ω₂ = {I1} · {w1} / {I2} = {=w1*k} rad/s.",
        "Rotationsenergien: E₁ = ½ · {I1} · {w1}² = {d3} J; E₂ = ½ · {I2} · {=w1*k}² = {d1} J.",
        "Die Muskeln der Läuferin verrichten innere Arbeit: W = E₂ − E₁ = {W} J. (Der Drehimpuls bleibt erhalten, die Energie nicht.)",
      ],
    },
    "fiz12-acisal-momentum-platform-kil-yargi": {
      tr: [
        "I. Platformun eylemsizlik momenti I<sub>p</sub> = ½ · {M} · {R}² = {Ip} kg·m², kilinki m·r² = {m} · {r}² = {=m*r*r} kg·m². Mil sürtünmesiz → sistemin açısal momentumu korunur: {Ip} · {w0} = ({Ip} + {=m*r*r}) · ω' → ω' = {w} rad/s. I {if:s1 == 1|doğru|yanlış} (kütle oranıyla {=ww:2} bulunur, yanlış).",
        "II. E önce = ½ · {Ip} · {w0}² = {=Ip*w0*w0/2} J, sonra = ½ · {=Ip+m*r*r} · {w}² = {=(Ip+m*r*r)*w*w/2:1} J → kinetik enerji azalır (esnek olmayan yapışma). II {if:q2 == 2|doğru|yanlış}.",
        "III. Sistemin açısal momentumu korunur; platform ise açısal momentumunun bir kısmını kile aktarır, kendi açısal momentumu azalır. III {if:q3 == 1|doğru|yanlış}.",
      ],
      en: [
        "I. Moment of inertia of the platform I<sub>p</sub> = ½ · {M} · {R}² = {Ip} kg·m², of the clay m·r² = {m} · {r}² = {=m*r*r} kg·m². The axle is frictionless → the system's angular momentum is conserved: {Ip} · {w0} = ({Ip} + {=m*r*r}) · ω' → ω' = {w} rad/s. I is {if:s1 == 1|true|false} (a mass ratio gives {=ww:2}, which is wrong).",
        "II. E before = ½ · {Ip} · {w0}² = {=Ip*w0*w0/2} J, after = ½ · {=Ip+m*r*r} · {w}² = {=(Ip+m*r*r)*w*w/2:1} J → the kinetic energy decreases (inelastic sticking). II is {if:q2 == 2|true|false}.",
        "III. The angular momentum of the system is conserved; the platform passes part of its angular momentum to the clay, so its own angular momentum decreases. III is {if:q3 == 1|true|false}.",
      ],
      de: [
        "I. Trägheitsmoment der Scheibe I<sub>p</sub> = ½ · {M} · {R}² = {Ip} kg·m², des Tons m·r² = {m} · {r}² = {=m*r*r} kg·m². Die Achse ist reibungsfrei → der Drehimpuls des Systems bleibt erhalten: {Ip} · {w0} = ({Ip} + {=m*r*r}) · ω' → ω' = {w} rad/s. I ist {if:s1 == 1|richtig|falsch} (mit dem Massenverhältnis erhält man {=ww:2}, falsch).",
        "II. E vorher = ½ · {Ip} · {w0}² = {=Ip*w0*w0/2} J, nachher = ½ · {=Ip+m*r*r} · {w}² = {=(Ip+m*r*r)*w*w/2:1} J → die Energie nimmt ab (unelastisches Haften). II ist {if:q2 == 2|richtig|falsch}.",
        "III. Der Drehimpuls des Systems bleibt erhalten; die Scheibe gibt einen Teil ihres Drehimpulses an den Ton ab, ihr eigener Drehimpuls nimmt ab. III ist {if:q3 == 1|richtig|falsch}.",
      ],
    },
    "fiz12-donme-yuvarlanma-surat-siralama": {
      tr: [
        "Enerji korunumu (kaymadan yuvarlanmada sürtünme iş yapmaz): m·g·h = ½·m·υ² + ½·I·ω², ω = υ/r, I = c·m·r² → υ = √(2·g·h / (1 + c)). Kütle ve yarıçap sadeleşir.",
        "c: halka 1, disk ½, küre 2/5, kayan kutu 0. υ<sub>K</sub> = √(20 · {hK} / (1 + {=pick(tK,1,0.5,0.4,0)})) = {vK:2} m/s, υ<sub>L</sub> = {vL:2} m/s, υ<sub>M</sub> = {vM:2} m/s.",
        "(Sık yanılgılar: dönme kinetik enerjisini unutup yalnız yüksekliğe bakmak; ağır cismin daha hızlı ineceğini sanmak.)",
      ],
      en: [
        "Energy conservation (when rolling without slipping friction does no work): m·g·h = ½·m·υ² + ½·I·ω², ω = υ/r, I = c·m·r² → υ = √(2·g·h / (1 + c)). Mass and radius cancel.",
        "c: ring 1, disc ½, sphere 2/5, sliding box 0. υ<sub>K</sub> = √(20 · {hK} / (1 + {=pick(tK,1,0.5,0.4,0)})) = {vK:2} m/s, υ<sub>L</sub> = {vL:2} m/s, υ<sub>M</sub> = {vM:2} m/s.",
        "(Common misconceptions: forgetting the rotational kinetic energy and looking only at the height; thinking the heavier object rolls down faster.)",
      ],
      de: [
        "Energieerhaltung (beim Rollen ohne Gleiten verrichtet die Reibung keine Arbeit): m·g·h = ½·m·υ² + ½·I·ω², ω = υ/r, I = c·m·r² → υ = √(2·g·h / (1 + c)). Masse und Radius kürzen sich.",
        "c: Ring 1, Scheibe ½, Kugel 2/5, gleitende Kiste 0. υ<sub>K</sub> = √(20 · {hK} / (1 + {=pick(tK,1,0.5,0.4,0)})) = {vK:2} m/s, υ<sub>L</sub> = {vL:2} m/s, υ<sub>M</sub> = {vM:2} m/s.",
        "(Häufige Irrtümer: die Rotationsenergie vergessen und nur auf die Höhe achten; glauben, der schwerere Körper rolle schneller.)",
      ],
    },
  });
})();
