// FİZİK · tork ve denge (12. sınıf) — kolay kalıplar (K14 parti 12, aile-15, 2026-12-07). Aile adları aile-13 açık uçlularla aynı.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile15-tork.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
  // dönme yönünü gösteren yay + ok başı (saat yönü; merkez (cx, cy), yarıçap r, a0 → a1 derece)
  const donOk = (f, cx, cy, r, a0 = -160, a1 = -30) => {
    const R = Math.PI / 180, p = (a) => [cx + r * Math.cos(a * R), cy + r * Math.sin(a * R)], [x0, y0] = p(a0), [x1, y1] = p(a1);
    const tx = -Math.sin(a1 * R), ty = Math.cos(a1 * R), nx = -ty, ny = tx;
    return f.path(`M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`, "ln") +
      f.poly([[x1 + tx * 7, y1 + ty * 7], [x1 + nx * 4, y1 + ny * 4], [x1 - nx * 4, y1 - ny * 4]], "fill");
  };
  const olcekYok = (f, y, tr, en, de) => f.text(170, y, FC(f, tr, en, de), { halo: true, cls: "mut", size: 11 });

  // ---------- fiz12-tork-kutle-merkezi-kolay: iki noktasal kütlenin kütle merkezi (m₁'den uzaklık = m₂·d/(m₁+m₂)) ----------
  { // aile tork-kutle-merkezi
    const figs = {
      1: (v, f) => { // hafif çubuk üzerinde iki kütle (80 px/m)
        const s = f.svg(340, 150), k = 100, x1 = 170 - v.d * k / 2, x2 = 170 + v.d * k / 2, r = (m) => 6 + 3 * Math.sqrt(m);
        s.add(f.line(x1, 80, x2, 80, "ln thick"), f.circle(x1, 80, r(v.m1)), f.circle(x2, 80, r(v.m2)), f.text(x1, 80 - r(v.m1) - 10, "m₁ = " + f.n(v.m1) + " kg", { halo: true }), f.text(x2, 80 - r(v.m2) - 10, "m₂ = " + f.n(v.m2) + " kg", { halo: true }),
          f.dimH(x1, x2, 112, "d = " + f.n(v.d) + " m", false, true), olcekYok(f, 144, "(kütle boyutları ölçekli değil)", "(mass sizes not to scale)", "(Massegrößen nicht maßstäblich)"));
        return s;
      },
      2: (v, f) => { // ikili yıldız (30 px/AU)
        const s = f.svg(340, 150), k = 36, x1 = 170 - v.d * k / 2, x2 = 170 + v.d * k / 2, r = (m) => 8 + 8 * Math.cbrt(m);
        s.add(f.circle(x1, 62, r(v.m1)), f.circle(x2, 62, r(v.m2)), f.text(x1, 62 - r(v.m1) - 10, "m₁ = " + f.n(v.m1) + " M☉", { halo: true }), f.text(x2, 62 - r(v.m2) - 10, "m₂ = " + f.n(v.m2) + " M☉", { halo: true }),
          f.dimH(x1, x2, 104, "d = " + f.n(v.d) + FC(f, " AB", " AU", " AE"), false, true), olcekYok(f, 142, "(yıldız boyutları ölçekli değil)", "(star sizes not to scale)", "(Sterngrößen nicht maßstäblich)"));
        return s;
      },
      3: (v, f) => { // iki çocuk, serbest tahta (40 px/m): tahtanın uçları çocukların oturduğu yerlerdir
        const s = f.svg(340, 172), k = 40, x1 = 170 - v.d * k / 2, x2 = 170 + v.d * k / 2;
        s.add(f.rect(x1 - 14, 110, x2 - x1 + 28, 8, "obj", 2), f.kisi(x1, 110, 48), f.kisi(x2, 110, 48, -1), f.text(x1, 38, "m₁ = " + f.n(v.m1) + " kg", { halo: true }), f.text(x2, 38, "m₂ = " + f.n(v.m2) + " kg", { halo: true }),
          f.dimH(x1, x2, 138, "d = " + f.n(v.d) + " m", false, true), olcekYok(f, 166, "(çocukların boyları ölçekli değil)", "(heights of the children not to scale)", "(Körpergrößen nicht maßstäblich)"));
        return s;
      },
      4: (v, f) => { // kano: iki kişi uçlarda (28 px/m)
        const s = f.svg(340, 170), k = 28, x1 = 170 - v.d * k / 2, x2 = 170 + v.d * k / 2;
        s.add(f.su(10, 330, 112), f.poly([[x1 - 22, 96], [x2 + 22, 96], [x2 + 4, 116], [x1 - 4, 116]], "obj"), f.kisi(x1, 96, 40), f.kisi(x2, 96, 40, -1), f.text(x1, 44, "m₁ = " + f.n(v.m1) + " kg", { halo: true }), f.text(x2, 44, "m₂ = " + f.n(v.m2) + " kg", { halo: true }),
          f.dimH(x1, x2, 142, "d = " + f.n(v.d) + " m", false, true), olcekYok(f, 164, "(kişi boyları ölçekli değil)", "(heights of the people not to scale)", "(Körpergrößen nicht maßstäblich)"));
        return s;
      },
      5: (v, f) => { // iki atomlu molekül (atom boyutları ölçekli değil; uzaklık ölçekli)
        const s = f.svg(340, 176), k = 300, x1 = 170 - v.d * k / 2, x2 = 170 + v.d * k / 2, ra = (m) => 4.4 + 0.55 * m;
        s.add(f.line(x1 + ra(v.m1), 66, x2 - ra(v.m2), 66, "thin"), f.circle(x1, 66, ra(v.m1)), f.circle(x2, 66, ra(v.m2)), f.text(x1, 70, "C", { cls: "b", size: 12 }), f.text(x2, 70, "O", { cls: "b", size: 12 }),
          f.text(x1 - 26, 36, FC(f, "karbon: ", "carbon: ", "Kohlenstoff: ") + f.n(v.m1) + " u", { halo: true, size: 12, a: "end" }), f.text(x2 + 26, 36, FC(f, "oksijen: ", "oxygen: ", "Sauerstoff: ") + f.n(v.m2) + " u", { halo: true, size: 12, a: "start" }),
          f.line(x1 - 22, 40, x1 - 6, 58, "thin"), f.line(x2 + 22, 40, x2 + 6, 58, "thin"),
          f.dimH(x1, x2, 120, "d = " + f.n(v.d) + " nm", false, true), olcekYok(f, 160, "(atom boyutları ölçekli değil)", "(atom sizes not to scale)", "(Atomgrößen nicht maßstäblich)"));
        return s;
      },
    };
    QB.add({
      id: "fiz12-tork-kutle-merkezi-kolay", subject: "fizik", topic: "tork", grade: 12, level: 1,
      aile: "tork-kutle-merkezi", outcome: "FİZ.12.1.2",
      answer: "m2 * d / (m1 + m2)", unit: "m",
      distractors: ["d / 2", "m1 * d / (m1 + m2)", "m2 * d / m1", "(m1 + m2) * d / 2"],
      steps: X((w) => [
        w("m₁'in bulunduğu noktayı başlangıç al: x₁ = 0, x₂ = d. İki noktasal kütlenin kütle merkezi x = (m₁·x₁ + m₂·x₂)/(m₁ + m₂) ile bulunur.", "Take the position of m₁ as the origin: x₁ = 0, x₂ = d. The centre of mass of two point masses is x = (m₁·x₁ + m₂·x₂)/(m₁ + m₂).", "Nimm den Ort von m₁ als Ursprung: x₁ = 0, x₂ = d. Der Schwerpunkt zweier Punktmassen ist x = (m₁·x₁ + m₂·x₂)/(m₁ + m₂)."),
        w("x = (m₁·0 + m₂·d)/(m₁ + m₂) = {m2}·{d} / ({m1} + {m2}) = {=m2*d/(m1+m2):3}.", "x = (m₁·0 + m₂·d)/(m₁ + m₂) = {m2}·{d} / ({m1} + {m2}) = {=m2*d/(m1+m2):3}.", "x = (m₁·0 + m₂·d)/(m₁ + m₂) = {m2}·{d} / ({m1} + {m2}) = {=m2*d/(m1+m2):3}.")]),
      scenarios: [
        { // k1: hafif çubuk üzerinde iki kütle
          vars: { m1: { values: [1, 2, 3, 4] }, m2: { values: [2, 3, 4, 6] }, d: { values: [1, 1.2, 1.5, 2] } }, unit: "m", where: ["m1 != m2", ex("m2 * d / (m1 + m2)", 2)], figure: figs[1],
          text: X((w) => w("Kütlesi önemsiz, d = {d} m uzunluğundaki bir çubuğun iki ucuna m₁ = {m1} kg ve m₂ = {m2} kg'lık iki küçük cisim yapıştırılmıştır. Sistemin kütle merkezi m₁'in bulunduğu uçtan kaç m uzaktadır?",
            "Two small bodies of m₁ = {m1} kg and m₂ = {m2} kg are fixed to the two ends of a massless rod of length d = {d} m. How far is the centre of mass of the system from the end where m₁ is, in m?",
            "An den beiden Enden eines masselosen Stabes der Länge d = {d} m sind zwei kleine Körper mit m₁ = {m1} kg und m₂ = {m2} kg befestigt. Wie weit ist der Schwerpunkt des Systems von dem Ende entfernt, an dem m₁ sitzt, in m?")),
        },
        { // k2: ikili yıldız
          vars: { m1: { values: [1, 2, 3, 4] }, m2: { values: [1, 2, 3, 5] }, d: { values: [2, 3, 4, 5, 8] } }, unit: "AB", where: ["m1 != m2", ex("m2 * d / (m1 + m2)", 2)], figure: figs[2],
          text: X((w) => w("Birbirinin etrafında dolanan, kütleleri m₁ = {m1} M☉ ve m₂ = {m2} M☉ olan iki yıldızın merkezleri arasındaki uzaklık d = {d} AB'dir (AB: astronomik birim). Ortak kütle merkezi, m₁ kütleli yıldızın merkezinden kaç AB uzaktadır?",
            "The distance between the centres of two stars orbiting each other, of masses m₁ = {m1} M☉ and m₂ = {m2} M☉, is d = {d} AU (astronomical units). How far is their common centre of mass from the centre of the star of mass m₁, in AU?",
            "Der Abstand zwischen den Mittelpunkten zweier einander umkreisender Sterne der Massen m₁ = {m1} M☉ und m₂ = {m2} M☉ beträgt d = {d} AE (astronomische Einheiten). Wie weit ist ihr gemeinsamer Schwerpunkt vom Mittelpunkt des Sterns der Masse m₁ entfernt, in AE?")),
        },
        { // k3: iki çocuk, serbest tahta
          vars: { m1: { values: [30, 40, 45, 50] }, m2: { values: [40, 45, 50, 60] }, d: { values: [2, 3, 4] } }, unit: "m", where: ["m1 != m2", ex("m2 * d / (m1 + m2)", 2)], figure: figs[3],
          text: X((w) => w("Hafif bir tahtanın iki ucunda, birbirinden d = {d} m uzakta, kütleleri m₁ = {m1} kg ve m₂ = {m2} kg olan iki çocuk duruyor (tahtanın kütlesi önemsizdir). Çocuklardan oluşan sistemin kütle merkezi, m₁ kütleli çocuktan kaç m uzaktadır?",
            "Two children of masses m₁ = {m1} kg and m₂ = {m2} kg stand at the two ends of a light plank, d = {d} m apart (the mass of the plank is negligible). How far is the centre of mass of the two-child system from the child of mass m₁, in m?",
            "Zwei Kinder mit den Massen m₁ = {m1} kg und m₂ = {m2} kg stehen an den beiden Enden eines leichten Brettes, d = {d} m voneinander entfernt (die Masse des Brettes ist vernachlässigbar). Wie weit ist der Schwerpunkt des Zwei-Kinder-Systems von dem Kind der Masse m₁ entfernt, in m?")),
        },
        { // k4: kano
          vars: { m1: { values: [60, 70, 80, 90] }, m2: { values: [40, 50, 60, 80] }, d: { values: [3, 4, 5, 6] } }, unit: "m", where: ["m1 != m2", ex("m2 * d / (m1 + m2)", 2)], figure: figs[4],
          text: X((w) => w("Çok hafif bir kanonun iki ucunda, birbirinden d = {d} m uzakta, kütleleri m₁ = {m1} kg ve m₂ = {m2} kg olan iki kişi duruyor (kanonun kütlesi önemsizdir). Kişilerin kütle merkezi, m₁ kütleli kişiden kaç m uzaktadır?",
            "Two people of masses m₁ = {m1} kg and m₂ = {m2} kg stand at the two ends of a very light canoe, d = {d} m apart (the canoe's mass is negligible). How far is the centre of mass of the two people from the person of mass m₁, in m?",
            "Zwei Personen mit den Massen m₁ = {m1} kg und m₂ = {m2} kg stehen an den beiden Enden eines sehr leichten Kanus, d = {d} m voneinander entfernt (die Masse des Kanus ist vernachlässigbar). Wie weit ist der Schwerpunkt der beiden Personen von der Person der Masse m₁ entfernt, in m?")),
        },
        { // k5: CO molekülü
          vars: { m1: "12", m2: "16", d: { values: [0.112, 0.14, 0.28] } }, unit: "nm", decimals: 3, where: [ex("m2 * d / (m1 + m2)", 3)], figure: figs[5],
          text: X((w) => w("Karbonmonoksit (CO) molekülü iki atomlu bir moleküldür: karbon atomunun kütlesi m₁ = {m1} u, oksijen atomunun kütlesi m₂ = {m2} u'dur ve çekirdekleri arasındaki uzaklık d = {d} nm'dir (u: atomik kütle birimi). Molekülün kütle merkezi, karbon atomunun çekirdeğinden kaç nm uzaktadır?",
            "The carbon monoxide (CO) molecule is diatomic: the carbon atom has mass m₁ = {m1} u, the oxygen atom has mass m₂ = {m2} u, and the distance between their nuclei is d = {d} nm (u: atomic mass unit). How far is the centre of mass of the molecule from the nucleus of the carbon atom, in nm?",
            "Das Kohlenmonoxid-Molekül (CO) ist zweiatomig: Das Kohlenstoffatom hat die Masse m₁ = {m1} u, das Sauerstoffatom die Masse m₂ = {m2} u, und der Abstand ihrer Kerne beträgt d = {d} nm (u: atomare Masseneinheit). Wie weit ist der Schwerpunkt des Moleküls vom Kern des Kohlenstoffatoms entfernt, in nm?")),
        },
      ],
    });
  }

  // ---------- fiz12-tork-donme-dinamigi-kolay: net tork ve eylemsizlik momentinden açısal ivme (α = τ/I) ----------
  { // aile tork-donme-dinamigi
    const iEt = (f, v) => "I = " + f.n(v.I) + " kg·m²";
    const tEt = (f, v) => "τ = " + f.n(v.tau) + " N·m";
    const figs = {
      1: (v, f) => { // volan (disk, yandan)
        const s = f.svg(340, 190);
        s.add(f.circle(150, 90, 64), f.circle(150, 90, 12), f.circle(150, 90, 3, "dot"), f.rect(144, 154, 12, 22, "obj", 1), f.ground(100, 200, 176), donOk(f, 150, 90, 34, -165, -25), f.text(264, 60, tEt(f, v), { halo: true }), f.text(264, 84, iEt(f, v), { halo: true }), f.text(264, 130, FC(f, "volan", "flywheel", "Schwungrad"), { halo: true, cls: "mut" }));
        return s;
      },
      2: (v, f) => { // bisiklet tekeri (jant + teller)
        const s = f.svg(340, 190), cx = 150, cy = 92, R = Math.PI / 180;
        s.add(f.circle(cx, cy, 66), f.circle(cx, cy, 60, "thin"), f.circle(cx, cy, 5, "dot"));
        for (let i = 0; i < 12; i++) s.add(f.line(cx, cy, cx + 60 * Math.cos(i * 30 * R), cy + 60 * Math.sin(i * 30 * R), "thin"));
        s.add(donOk(f, cx, cy, 30, -165, -25), f.text(270, 60, tEt(f, v), { halo: true }), f.text(270, 84, iEt(f, v), { halo: true }), f.text(270, 130, FC(f, "bisiklet tekeri", "bicycle wheel", "Fahrradrad"), { halo: true, cls: "mut" }));
        return s;
      },
      3: (v, f) => { // kapı (üstten): menteşe ekseni etrafında
        const s = f.svg(340, 170);
        s.add(f.line(40, 100, 40, 40, "ln thick"), f.rect(40, 96, 190, 8, "obj", 2), f.circle(40, 100, 4, "dot"), f.line(40, 100, 130, 28, "ghost"), donOk(f, 40, 100, 70, -90, -35), f.text(250, 40, tEt(f, v), { halo: true }), f.text(250, 64, iEt(f, v), { halo: true }), f.text(160, 152, FC(f, "kapı (üstten görünüş)", "door (top view)", "Tür (Draufsicht)"), { halo: true, cls: "mut" }), f.text(40, 122, FC(f, "menteşe", "hinge", "Scharnier"), { halo: true, size: 11 }));
        return s;
      },
      4: (v, f) => { // atlıkarınca (üstten): platform
        const s = f.svg(340, 190), cx = 150, cy = 92, R = Math.PI / 180;
        s.add(f.circle(cx, cy, 72), f.circle(cx, cy, 5, "dot"));
        for (let i = 0; i < 4; i++) s.add(f.rect(cx + 50 * Math.cos(i * 90 * R + 0.5) - 7, cy + 50 * Math.sin(i * 90 * R + 0.5) - 7, 14, 14, "obj", 3));
        s.add(donOk(f, cx, cy, 30, -165, -25), f.text(236, 60, tEt(f, v), { halo: true, a: "start" }), f.text(236, 84, iEt(f, v), { halo: true, a: "start" }), f.text(236, 130, FC(f, "atlıkarınca (üstten)", "merry-go-round (top view)", "Karussell (Draufsicht)"), { halo: true, cls: "mut", size: 11, a: "start" }));
        return s;
      },
      5: (v, f) => { // elektrik motoru rotoru: silindir + mil (yandan)
        const s = f.svg(340, 170);
        s.add(f.line(40, 80, 280, 80, "ln thick"), f.rect(100, 52, 120, 56, "obj", 4), f.line(120, 52, 120, 108, "thin"), f.line(140, 52, 140, 108, "thin"), f.line(160, 52, 160, 108, "thin"), donOk(f, 260, 80, 22, -120, -20), f.text(170, 30, tEt(f, v), { halo: true }), f.text(170, 128, iEt(f, v), { halo: true }), f.text(170, 154, FC(f, "motor rotoru (yandan)", "motor rotor (side view)", "Motorläufer (Seitenansicht)"), { halo: true, cls: "mut" }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-tork-donme-dinamigi-kolay", subject: "fizik", topic: "tork", grade: 12, level: 1,
      aile: "tork-donme-dinamigi", outcome: "FİZ.12.1.5",
      answer: "tau / I", unit: "rad/s²",
      distractors: ["tau * I", "I / tau", "tau / (2 * I)", "tau - I"],
      steps: X((w) => [
        w("Dönme hareketinde net tork, eylemsizlik momenti ile açısal ivmenin çarpımına eşittir: τ = I·α.", "In rotational motion the net torque equals the moment of inertia times the angular acceleration: τ = I·α.", "Bei der Drehbewegung ist das Nettodrehmoment gleich dem Trägheitsmoment mal der Winkelbeschleunigung: τ = I·α."),
        w("α = τ / I = {tau} / {I} = {=tau/I:2} rad/s².", "α = τ / I = {tau} / {I} = {=tau/I:2} rad/s².", "α = τ / I = {tau} / {I} = {=tau/I:2} rad/s².")]),
      scenarios: [
        { // k1: volan
          vars: { I: { values: [2, 4, 5] }, tau: { values: [10, 20, 40, 60] } }, where: [ex("tau / I", 2), "tau != I"], figure: figs[1],
          text: X((w) => w("Eylemsizlik momenti I = {I} kg·m² olan bir volana, dönme eksenine göre net τ = {tau} N·m'lik tork uygulanıyor. Volanın açısal ivmesi kaç rad/s²'dir?",
            "A net torque of τ = {tau} N·m about its axis of rotation is applied to a flywheel with moment of inertia I = {I} kg·m². What is the angular acceleration of the flywheel, in rad/s²?",
            "Auf ein Schwungrad mit dem Trägheitsmoment I = {I} kg·m² wirkt bezüglich seiner Drehachse ein Nettodrehmoment von τ = {tau} N·m. Wie groß ist die Winkelbeschleunigung des Schwungrads, in rad/s²?")),
        },
        { // k2: bisiklet tekeri
          vars: { I: { values: [0.1, 0.2, 0.25] }, tau: { values: [0.5, 1, 2.5] } }, where: [ex("tau / I", 2), "tau != I"], figure: figs[2],
          text: X((w) => w("Eylemsizlik momenti I = {I} kg·m² olan bir bisiklet tekerleği, pedaldan zincirle iletilen net τ = {tau} N·m'lik torkla hızlandırılıyor (sürtünme önemsiz). Tekerleğin açısal ivmesi kaç rad/s²'dir?",
            "A bicycle wheel with moment of inertia I = {I} kg·m² is accelerated by a net torque of τ = {tau} N·m transmitted from the pedal through the chain (friction negligible). What is the angular acceleration of the wheel, in rad/s²?",
            "Ein Fahrradrad mit dem Trägheitsmoment I = {I} kg·m² wird durch ein vom Pedal über die Kette übertragenes Nettodrehmoment von τ = {tau} N·m beschleunigt (Reibung vernachlässigbar). Wie groß ist die Winkelbeschleunigung des Rades, in rad/s²?")),
        },
        { // k3: kapı
          vars: { I: { values: [4, 6, 8] }, tau: { values: [12, 24, 32, 48] } }, where: [ex("tau / I", 2), "tau != I"], figure: figs[3],
          text: X((w) => w("Menteşe eksenine göre eylemsizlik momenti I = {I} kg·m² olan bir kapıyı iten kişi, kapıya menteşeye göre net τ = {tau} N·m'lik tork uyguluyor. Kapının açısal ivmesi kaç rad/s²'dir?",
            "A person pushing a door with moment of inertia I = {I} kg·m² about its hinge axis exerts a net torque of τ = {tau} N·m about the hinge. What is the angular acceleration of the door, in rad/s²?",
            "Eine Person, die eine Tür mit dem Trägheitsmoment I = {I} kg·m² bezüglich der Scharnierachse aufschiebt, übt bezüglich des Scharniers ein Nettodrehmoment von τ = {tau} N·m aus. Wie groß ist die Winkelbeschleunigung der Tür, in rad/s²?")),
        },
        { // k4: atlıkarınca
          vars: { I: { values: [200, 400, 500] }, tau: { values: [400, 800, 1000, 2000] } }, where: [ex("tau / I", 2), "tau != I"], figure: figs[4],
          text: X((w) => w("Dönme eksenine göre eylemsizlik momenti I = {I} kg·m² olan bir atlıkarıncayı iten çocuklar, ona net τ = {tau} N·m'lik tork uyguluyor (sürtünme önemsiz). Atlıkarıncanın açısal ivmesi kaç rad/s²'dir?",
            "Children pushing a merry-go-round with moment of inertia I = {I} kg·m² about its axis exert a net torque of τ = {tau} N·m on it (friction negligible). What is the angular acceleration of the merry-go-round, in rad/s²?",
            "Kinder, die ein Karussell mit dem Trägheitsmoment I = {I} kg·m² bezüglich seiner Achse anschieben, üben ein Nettodrehmoment von τ = {tau} N·m darauf aus (Reibung vernachlässigbar). Wie groß ist die Winkelbeschleunigung des Karussells, in rad/s²?")),
        },
        { // k5: motor rotoru
          vars: { I: { values: [0.02, 0.04, 0.05] }, tau: { values: [0.1, 0.2, 0.5] } }, where: [ex("tau / I", 2), "tau != I"], figure: figs[5],
          text: X((w) => w("Bir elektrik motorunun rotorunun eylemsizlik momenti I = {I} kg·m²'dir ve mil üzerinde net τ = {tau} N·m'lik tork oluşturulmaktadır. Rotorun açısal ivmesi kaç rad/s²'dir?",
            "The rotor of an electric motor has a moment of inertia I = {I} kg·m², and a net torque of τ = {tau} N·m acts on the shaft. What is the angular acceleration of the rotor, in rad/s²?",
            "Der Läufer eines Elektromotors hat das Trägheitsmoment I = {I} kg·m², und auf die Welle wirkt ein Nettodrehmoment von τ = {tau} N·m. Wie groß ist die Winkelbeschleunigung des Läufers, in rad/s²?")),
        },
      ],
    });
  }

  // ---------- fiz12-tork-acisal-momentum-kolay: açısal momentum L = I·ω ----------
  { // aile tork-acisal-momentum
    const iEt = (f, v) => "I = " + f.n(v.I) + " kg·m²";
    const wEt = (f, v) => "ω = " + f.n(v.w) + " rad/s";
    const figs = {
      1: (v, f) => { // volan
        const s = f.svg(340, 190);
        s.add(f.circle(150, 90, 62), f.circle(150, 90, 12), f.circle(150, 90, 3, "dot"), f.rect(144, 152, 12, 22, "obj", 1), f.ground(100, 200, 174), donOk(f, 150, 90, 34, -165, -25), f.text(262, 70, iEt(f, v), { halo: true }), f.text(262, 94, wEt(f, v), { halo: true }), f.text(262, 130, FC(f, "volan", "flywheel", "Schwungrad"), { halo: true, cls: "mut" }));
        return s;
      },
      2: (v, f) => { // patenci: kollar gövdeye bitişik, ayak ucunda dönüyor
        const s = f.svg(340, 206);
        s.add(f.ground(80, 220, 176), f.circle(150, 62, 11), f.line(150, 73, 150, 130), f.line(150, 130, 141, 174), f.line(150, 130, 159, 174), f.line(150, 82, 143, 118), f.line(150, 82, 157, 118), donOk(f, 150, 50, 30, -170, -20), f.text(262, 70, iEt(f, v), { halo: true }), f.text(262, 94, wEt(f, v), { halo: true }),
          f.text(170, 198, FC(f, "patenci (kollar gövdeye bitişik)", "skater (arms held in)", "Eiskunstläuferin (Arme angelegt)"), { halo: true, cls: "mut", size: 12 }));
        return s;
      },
      3: (v, f) => { // helikopter rotoru: yandan, iki kanat + mil
        const s = f.svg(340, 170);
        s.add(f.line(170, 70, 170, 130, "ln thick"), f.rect(150, 130, 40, 20, "obj", 3), f.line(40, 64, 300, 76, "ln thick"), f.circle(170, 70, 5), donOk(f, 170, 60, 24, -170, -20), f.text(252, 120, iEt(f, v), { halo: true }), f.text(252, 142, wEt(f, v), { halo: true }), f.text(90, 120, FC(f, "helikopter rotoru", "helicopter rotor", "Hubschrauberrotor"), { halo: true, cls: "mut", size: 12 }));
        return s;
      },
      4: (v, f) => { // bisiklet tekeri (yandan: tabure üstünde tutuluyor, teller)
        const s = f.svg(340, 190), cx = 150, cy = 92, R = Math.PI / 180;
        s.add(f.circle(cx, cy, 64), f.circle(cx, cy, 58, "thin"), f.circle(cx, cy, 5, "dot"));
        for (let i = 0; i < 12; i++) s.add(f.line(cx, cy, cx + 58 * Math.cos(i * 30 * R), cy + 58 * Math.sin(i * 30 * R), "thin"));
        s.add(donOk(f, cx, cy, 30, -165, -25), f.text(270, 70, iEt(f, v), { halo: true }), f.text(270, 94, wEt(f, v), { halo: true }), f.text(270, 130, FC(f, "bisiklet tekeri", "bicycle wheel", "Fahrradrad"), { halo: true, cls: "mut" }));
        return s;
      },
      5: (v, f) => { // çamaşır makinesi tamburu (önden, silindir)
        const s = f.svg(340, 190);
        s.add(f.rect(60, 12, 160, 166, "obj", 8), f.circle(140, 100, 54), f.circle(140, 100, 44, "thin"), donOk(f, 140, 100, 32, -165, -25), f.text(262, 60, iEt(f, v), { halo: true }), f.text(262, 84, wEt(f, v), { halo: true }), f.text(262, 130, FC(f, "tambur", "drum", "Trommel"), { halo: true, cls: "mut" }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-tork-acisal-momentum-kolay", subject: "fizik", topic: "tork", grade: 12, level: 1,
      aile: "tork-acisal-momentum", outcome: "FİZ.12.1.6",
      answer: "I * w", unit: "kg·m²/s",
      distractors: ["I / w", "w / I", "I * w * w / 2", "I + w"],
      steps: X((w) => [
        w("Dönen bir cismin açısal momentumu, eylemsizlik momentinin açısal hızla çarpımıdır: L = I·ω.", "The angular momentum of a rotating body is its moment of inertia times its angular velocity: L = I·ω.", "Der Drehimpuls eines rotierenden Körpers ist sein Trägheitsmoment mal seiner Winkelgeschwindigkeit: L = I·ω."),
        w("L = {I} · {w} = {=I*w:2} kg·m²/s.", "L = {I} · {w} = {=I*w:2} kg·m²/s.", "L = {I} · {w} = {=I*w:2} kg·m²/s.")]),
      scenarios: [
        { // k1: volan
          vars: { I: { values: [2, 4, 5] }, w: { values: [20, 30, 50, 60] } }, where: [ex("I * w", 2), "I != w"], figure: figs[1],
          text: X((w) => w("Eylemsizlik momenti I = {I} kg·m² olan bir volan, sabit ω = {w} rad/s açısal hızla dönmektedir. Volanın dönme eksenine göre açısal momentumu kaç kg·m²/s'dir?",
            "A flywheel with moment of inertia I = {I} kg·m² rotates at a constant angular velocity ω = {w} rad/s. What is the angular momentum of the flywheel about its axis of rotation, in kg·m²/s?",
            "Ein Schwungrad mit dem Trägheitsmoment I = {I} kg·m² rotiert mit konstanter Winkelgeschwindigkeit ω = {w} rad/s. Wie groß ist der Drehimpuls des Schwungrads bezüglich seiner Drehachse, in kg·m²/s?")),
        },
        { // k2: patenci
          vars: { I: { values: [1.5, 2, 2.5, 3] }, w: { values: [6, 8, 10, 12] } }, where: [ex("I * w", 2), "I != w"], figure: figs[2],
          text: X((w) => w("Buz pistinde ayak ucunda dönen bir patencinin, kollarını gövdesine bitiştirmişken düşey eksene göre eylemsizlik momenti I = {I} kg·m² ve açısal hızı ω = {w} rad/s'dir. Patencinin açısal momentumu kaç kg·m²/s'dir?",
            "A skater spinning on her toe on the ice, with her arms held against her body, has a moment of inertia I = {I} kg·m² about the vertical axis and an angular velocity ω = {w} rad/s. What is the angular momentum of the skater, in kg·m²/s?",
            "Eine Eiskunstläuferin, die sich auf der Spitze ihrer Kufe auf dem Eis dreht und die Arme am Körper hält, hat bezüglich der senkrechten Achse das Trägheitsmoment I = {I} kg·m² und die Winkelgeschwindigkeit ω = {w} rad/s. Wie groß ist ihr Drehimpuls, in kg·m²/s?")),
        },
        { // k3: helikopter rotoru
          vars: { I: { values: [400, 500, 800] }, w: { values: [30, 40, 50] } }, where: [ex("I * w", 2), "I != w"], figure: figs[3],
          text: X((w) => w("Bir helikopterin ana rotorunun dönme eksenine göre eylemsizlik momenti I = {I} kg·m²'dir ve rotor ω = {w} rad/s açısal hızla dönmektedir. Rotorun açısal momentumu kaç kg·m²/s'dir?",
            "The main rotor of a helicopter has a moment of inertia I = {I} kg·m² about its axis of rotation and turns at an angular velocity ω = {w} rad/s. What is the angular momentum of the rotor, in kg·m²/s?",
            "Der Hauptrotor eines Hubschraubers hat bezüglich seiner Drehachse das Trägheitsmoment I = {I} kg·m² und dreht sich mit der Winkelgeschwindigkeit ω = {w} rad/s. Wie groß ist der Drehimpuls des Rotors, in kg·m²/s?")),
        },
        { // k4: bisiklet tekeri
          vars: { I: { values: [0.1, 0.12, 0.2, 0.25] }, w: { values: [10, 20, 25, 30] } }, where: [ex("I * w", 2), "I != w"], figure: figs[4],
          text: X((w) => w("Eylemsizlik momenti I = {I} kg·m² olan bir bisiklet tekerleği, ekseni etrafında ω = {w} rad/s açısal hızla dönmektedir. Tekerleğin açısal momentumu kaç kg·m²/s'dir?",
            "A bicycle wheel with moment of inertia I = {I} kg·m² spins about its axle at an angular velocity ω = {w} rad/s. What is the angular momentum of the wheel, in kg·m²/s?",
            "Ein Fahrradrad mit dem Trägheitsmoment I = {I} kg·m² dreht sich mit der Winkelgeschwindigkeit ω = {w} rad/s um seine Achse. Wie groß ist der Drehimpuls des Rades, in kg·m²/s?")),
        },
        { // k5: çamaşır makinesi tamburu
          vars: { I: { values: [0.4, 0.5, 0.8] }, w: { values: [60, 80, 100] } }, where: [ex("I * w", 2), "I != w"], figure: figs[5],
          text: X((w) => w("Bir çamaşır makinesinin tamburu, çamaşırlarla birlikte eksene göre I = {I} kg·m² eylemsizlik momentine sahiptir ve sıkma sırasında ω = {w} rad/s açısal hızla dönmektedir. Tamburun açısal momentumu kaç kg·m²/s'dir?",
            "The drum of a washing machine, together with the laundry, has a moment of inertia I = {I} kg·m² about its axis and rotates at ω = {w} rad/s during spinning. What is the angular momentum of the drum, in kg·m²/s?",
            "Die Trommel einer Waschmaschine hat zusammen mit der Wäsche das Trägheitsmoment I = {I} kg·m² bezüglich ihrer Achse und dreht sich beim Schleudern mit ω = {w} rad/s. Wie groß ist der Drehimpuls der Trommel, in kg·m²/s?")),
        },
      ],
    });
  }

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
