// FİZİK · optik (10. sınıf) — aile 30: açık uçlu iki kalıp (düzlem aynada görüntü, bağıl hız ve ayna boyu; ışığın ortamda hızı, görünür derinlik ve ışık dairesi).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile30.js) yeniden hesaplar.
(function () {
  "use strict";

  const { X, FC, L3 } = QB.ORTAK;

  // ---------- Aile "optik-duzlem-ayna-hareket" (10 | optik, açık uçlu): görüntü uzaklığı, bağıl hız, ayna boyu ----------
  {
    const PX = 50; // yandan görünüş: px / m
    // yandan görünüş: sağda düşey ayna (duvar), solda kişi; d ölçekli; o: {vk (kişi hızı oku), um (ayna hızı oku), arabali}
    const yan = (o) => (v, f) => {
      const s = f.svg(340, 165), yz = 124, mx = 296, xp = mx - v.d * PX;
      s.add(f.ground(16, 326, yz), f.kisi(xp, yz, 84, 1), f.dimH(xp, mx, yz + 24, "d = " + f.$("d") + " m", true, true));
      if (o.arabali) s.add(f.line(mx, 24, mx, yz - 18, "ln thick"), f.nesne("cart", mx - 28, yz - 18, 56, 18, ""));
      else s.add(f.duvar(mx, 24, yz, 1), f.line(mx, 24, mx, yz, "ln thick"));
      s.add(f.text(mx - 8, 14, FC(f, "ayna", "mirror", "Spiegel"), { cls: "mut", halo: true, a: "end" }));
      if (o.vk) s.add(f.arrow(xp - 4, 30, xp + 36, 30, "acc"), f.text(xp + 16, 16, "v = " + f.$("v") + " m/s", { cls: "mut", halo: true }));
      if (o.um) s.add(f.arrow(mx - 8, 40, mx - 48, 40, "acc"), f.text(mx - 28, 26, "u = " + f.$("u") + " m/s", { cls: "mut", halo: true }));
      return s;
    };
    // üstten görünüş: altta ayna çizgisi, kişi (daire) ve hareket oku; o: {aci (hareket doğrultusu ile ayna arası, °; 0: ayna boyunca)}
    const ust = (o) => (v, f) => {
      const s = f.svg(340, 165), ym = 142, px = 30, xp = 120, yp = ym - v.d * px;
      s.add(f.ground(16, 326, ym), f.text(326, ym - 12, FC(f, "ayna", "mirror", "Spiegel"), { cls: "mut", halo: true, a: "end" }), f.circle(xp, yp, 9), f.text(xp - 14, yp - 12, FC(f, "kişi", "person", "Person"), { cls: "mut", halo: true, a: "end" }), f.dimV(xp - 44, yp + 9, ym, "d = " + f.$("d") + " m", true, true));
      const a = ((o.aci || 0) * Math.PI) / 180, L = 70;
      if (o.aci) s.add(f.arrow(xp + 12, yp, xp + 12 + L * Math.cos(a), yp + L * Math.sin(a), "acc"), f.dashed(xp + 12, yp, xp + 12 + L, yp), f.text(xp + 12 + L * 0.5, yp - 10, "α = " + o.aci + "°", { cls: "mut", halo: true }), f.text(xp + 12 + L * Math.cos(a) + 8, yp + L * Math.sin(a) + 2, "v = " + f.$("v") + " m/s", { cls: "mut", halo: true, a: "start" }));
      else s.add(f.arrow(xp + 14, yp, xp + 90, yp, "acc"), f.text(xp + 52, yp - 12, "v = " + f.$("v") + " m/s", { cls: "mut", halo: true }));
      return s;
    };
    QB.add({
      id: "yazili-optik-duzlem-ayna-goruntu-hiz-boy", subject: "fizik", topic: "optik", grade: 10, level: 2,
      aile: "optik-duzlem-ayna-hareket",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 2, unit: "m", answer: "D", decimals: 1,
          text: L3("Kişi ile aynadaki görüntüsü arasındaki uzaklık başlangıçta kaç m'dir?", "What is the initial distance between the person and the person's image in the mirror, in m?", "Wie groß ist anfangs der Abstand zwischen der Person und ihrem Spiegelbild in m?"),
          solution: L3("Düzlem aynada görüntü, ayna kadar arkadadır: kişi aynadan {d} m ise görüntü de {d} m arkadadır; D = 2d = 2 · {d} = {D} m.", "In a plane mirror the image is as far behind the mirror as the object is in front: D = 2d = 2 · {d} = {D} m.", "Im Planspiegel liegt das Bild ebenso weit hinter dem Spiegel, wie der Gegenstand davor steht: D = 2d = 2 · {d} = {D} m.") },
        { kind: "number", points: 3, unit: "m/s", answer: "vg", decimals: 1,
          text: L3("Kişi ile görüntüsü arasındaki uzaklığın değişme hızının büyüklüğü kaç m/s'dir?", "What is the magnitude of the rate at which the distance between the person and the image changes, in m/s?", "Wie groß ist der Betrag der Änderungsrate des Abstands zwischen Person und Bild in m/s?"),
          partial: [{ points: 1, text: L3("Uzaklığın ayna ile kişi arasındaki uzaklığın iki katı olduğunu kullanır.", "Uses that the distance is twice the distance between the mirror and the person.", "Nutzt, dass der Abstand doppelt so groß wie der Abstand zwischen Spiegel und Person ist.") }],
          solution: L3("{if:kurgu == 1|Ayna sabittir; kişi aynaya v hızla yaklaşırken D = 2d iki katı hızla azalır: 2 · {v} = {vg} m/s.|{if:kurgu == 2|Kişi durmaktadır; ayna u hızla uzaklaşırken d, dolayısıyla D = 2d, 2u hızla artar: 2 · {u} = {vg} m/s.|{if:kurgu == 3|Kişi ve ayna birbirine yaklaşır; d, v + u hızla azalır, D = 2d ise 2(v + u) = 2 · {=v+u:1} = {vg} m/s hızla azalır.|{if:kurgu == 4|Kişi aynaya paralel yürüdüğünden d değişmez; görüntü de aynı hız ve yönde hareket eder, aralarındaki uzaklık sabit kalır: 0 m/s.|Kişinin aynaya dik bileşeni v·sinα = {v} · {sn} = {=v*sn:2} m/s'dir; D = 2d olduğundan hız 2 · {=v*sn:2} = {vg} m/s olur.}}}}", "{if:kurgu == 1|The mirror is fixed; as the person approaches it at v, D = 2d shrinks at twice that rate: 2 · {v} = {vg} m/s.|{if:kurgu == 2|The person stands still; as the mirror moves away at u, d and hence D = 2d grows at 2u: 2 · {u} = {vg} m/s.|{if:kurgu == 3|Person and mirror approach each other; d decreases at v + u and D = 2d at 2(v + u) = 2 · {=v+u:1} = {vg} m/s.|{if:kurgu == 4|The person walks parallel to the mirror, so d does not change; the image moves with the same speed and direction, so the distance stays constant: 0 m/s.|The component of the velocity perpendicular to the mirror is v·sinα = {v} · {sn} = {=v*sn:2} m/s; since D = 2d the rate is 2 · {=v*sn:2} = {vg} m/s.}}}}", "{if:kurgu == 1|Der Spiegel steht fest; nähert sich die Person mit v, schrumpft D = 2d doppelt so schnell: 2 · {v} = {vg} m/s.|{if:kurgu == 2|Die Person steht still; entfernt sich der Spiegel mit u, wächst d und damit D = 2d mit 2u: 2 · {u} = {vg} m/s.|{if:kurgu == 3|Person und Spiegel nähern sich; d nimmt mit v + u ab und D = 2d mit 2(v + u) = 2 · {=v+u:1} = {vg} m/s.|{if:kurgu == 4|Die Person geht parallel zum Spiegel, d ändert sich also nicht; das Bild bewegt sich mit gleichem Betrag und gleicher Richtung, der Abstand bleibt konstant: 0 m/s.|Die Geschwindigkeitskomponente senkrecht zum Spiegel ist v·sinα = {v} · {sn} = {=v*sn:2} m/s; wegen D = 2d beträgt die Rate 2 · {=v*sn:2} = {vg} m/s.}}}}") },
        { kind: "number", points: 2, unit: "cm", answer: "hm", decimals: 1,
          text: L3("Kişinin boyu {h} cm'dir. Kendini baştan ayağa görebilmesi için gereken en küçük düşey ayna boyu kaç cm'dir?", "The person is {h} cm tall. What is the smallest vertical mirror height, in cm, that lets the person see themselves from head to toe?", "Die Person ist {h} cm groß. Welche kleinste senkrechte Spiegelhöhe in cm braucht sie, um sich von Kopf bis Fuß zu sehen?"),
          solution: L3("Gereken ayna boyu, kişi boyunun yarısıdır: {h} / 2 = {hm} cm (kişi aynaya ne kadar yakın olursa olsun).", "The required mirror height is half the person's height: {h} / 2 = {hm} cm (no matter how far the person stands).", "Die erforderliche Spiegelhöhe ist die halbe Körpergröße: {h} / 2 = {hm} cm (unabhängig vom Abstand).") },
        { kind: "number", points: 2, unit: "cm", answer: "ha", decimals: 2,
          text: L3("Gözün yerden yüksekliği {e} cm'dir. Aynanın alt kenarı yerden en çok kaç cm yüksekte olabilir (kişi ayaklarını görebilsin)?", "The eyes are {e} cm above the floor. At most how many cm above the floor can the lower edge of the mirror be (so that the person can see their feet)?", "Die Augen liegen {e} cm über dem Boden. Wie viele cm über dem Boden darf die Unterkante des Spiegels höchstens liegen (damit die Person ihre Füße sieht)?"),
          solution: L3("Ayna alt kenarı, göz yüksekliğinin yarısındadır: {e} / 2 = {ha} cm.", "The lower edge is at half the eye height: {e} / 2 = {ha} cm.", "Die Unterkante liegt auf halber Augenhöhe: {e} / 2 = {ha} cm.") },
      ],
      scenarios: [
        { // k1 kişi sabit duvar aynasına doğru yürür
          vars: { d: { values: [2, 2.5, 3, 4] }, v: { values: [0.5, 1, 1.5] }, u: 0, h: { values: [160, 170, 180, 190] }, e: "h - 10", al: 0, sn: 1, D: "2 * d", vg: "2 * v", hm: "h / 2", ha: "e / 2" },
          figure: yan({ vk: true }),
          text: X((w) => w("Bir mağazada boyu {h} cm olan bir müşteri, duvardaki düşey düzlem aynaya {d} m uzaklıktan aynaya doğru v = {v} m/s sabit hızla yürüyor (şekil, yandan görünüş). Göz hizası yerden (boydan 10 cm aşağıda) {e} cm yüksektedir. Aşağıdaki soruları cevaplayınız.",
            "In a shop a customer {h} cm tall walks towards a vertical plane mirror on the wall, starting {d} m away, at a constant v = {v} m/s (figure, side view). The customer's eyes are {e} cm above the floor (10 cm below the top of the head). Answer the questions.",
            "In einem Geschäft geht ein {h} cm großer Kunde aus {d} m Entfernung mit konstanten v = {v} m/s auf einen senkrechten Planspiegel an der Wand zu (Abbildung, Seitenansicht). Die Augen des Kunden liegen {e} cm über dem Boden (10 cm unter dem Scheitel). Beantworte die Fragen.")),
        },
        { // k2 kişi durur, ayna arabası uzaklaşır
          vars: { d: { values: [1.5, 2, 3] }, v: 0, u: { values: [0.2, 0.4, 0.5] }, h: { values: [150, 165, 175] }, e: "h - 10", al: 0, sn: 1, D: "2 * d", vg: "2 * u", hm: "h / 2", ha: "e / 2" },
          figure: yan({ um: true, arabali: true }),
          text: X((w) => w("Boyu {h} cm olan bir çocuk, tekerlekli bir arabaya sabitlenmiş düşey düzlem aynanın önünde {d} m uzaklıkta duruyor; ayna arabası çocuktan uzağa doğru u = {u} m/s sabit hızla gidiyor (şekil, yandan görünüş). Gözleri yerden {e} cm yüksektedir. Aşağıdaki soruları cevaplayınız.",
            "A child {h} cm tall stands {d} m in front of a vertical plane mirror fixed to a wheeled trolley; the trolley moves away from the child at a constant u = {u} m/s (figure, side view). The child's eyes are {e} cm above the floor. Answer the questions.",
            "Ein {h} cm großes Kind steht {d} m vor einem senkrechten Planspiegel auf einem Rollwagen; der Wagen entfernt sich mit konstanten u = {u} m/s vom Kind (Abbildung, Seitenansicht). Die Augen des Kindes liegen {e} cm über dem Boden. Beantworte die Fragen.")),
        },
        { // k3 kişi ve ayna birbirine yaklaşır
          vars: { d: { values: [3, 4] }, v: { values: [0.5, 1] }, u: { values: [0.5, 1] }, h: { values: [160, 175, 185] }, e: "h - 10", al: 0, sn: 1, D: "2 * d", vg: "2 * (v + u)", hm: "h / 2", ha: "e / 2" },
          figure: yan({ vk: true, um: true, arabali: true }),
          text: X((w) => w("Bir dans salonunda boyu {h} cm olan bir dansçı, {d} m uzaktaki hareketli bir aynalı panele doğru v = {v} m/s hızla ilerliyor; panel de dansçıya doğru u = {u} m/s hızla kayıyor (şekil, yandan görünüş). Dansçının gözleri yerden {e} cm yüksektedir. Aşağıdaki soruları cevaplayınız.",
            "In a dance studio a dancer {h} cm tall moves at v = {v} m/s towards a movable mirror panel {d} m away; the panel also slides towards the dancer at u = {u} m/s (figure, side view). The dancer's eyes are {e} cm above the floor. Answer the questions.",
            "In einem Tanzstudio bewegt sich eine {h} cm große Tänzerin mit v = {v} m/s auf eine {d} m entfernte, bewegliche Spiegelwand zu; die Wand gleitet mit u = {u} m/s ebenfalls auf die Tänzerin zu (Abbildung, Seitenansicht). Die Augen der Tänzerin liegen {e} cm über dem Boden. Beantworte die Fragen.")),
        },
        { // k4 kişi aynaya paralel yürür (üstten görünüş)
          vars: { d: { values: [1, 1.5, 2, 3] }, v: { values: [0.5, 1, 1.5] }, u: 0, h: { values: [165, 175, 185] }, e: "h - 10", al: 0, sn: 1, D: "2 * d", vg: 0, hm: "h / 2", ha: "e / 2" },
          figure: ust({}),
          text: X((w) => w("Boyu {h} cm olan bir yürüyüşçü, uzun bir koridorun duvarındaki düşey düzlem aynaya {d} m uzaklıkta, aynaya paralel doğrultuda v = {v} m/s sabit hızla yürüyor (şekil, üstten görünüş). Gözleri yerden {e} cm yüksektedir. Aşağıdaki soruları cevaplayınız.",
            "A walker {h} cm tall walks along a long corridor at a constant v = {v} m/s in a direction parallel to a vertical plane mirror on the wall, {d} m away from it (figure, view from above). The walker's eyes are {e} cm above the floor. Answer the questions.",
            "Ein {h} cm großer Spaziergänger geht in einem langen Flur mit konstanten v = {v} m/s parallel zu einem senkrechten Planspiegel an der Wand, {d} m von ihm entfernt (Abbildung, Draufsicht). Die Augen liegen {e} cm über dem Boden. Beantworte die Fragen.")),
        },
        { // k5 kişi aynaya eğik doğrultuda yürür
          vars: { d: { values: [2, 3, 4] }, v: { values: [1, 1.5, 2] }, u: 0, al: { values: [37, 53] }, sn: "if(al == 37, 0.6, 0.8)", h: { values: [165, 175, 185] }, e: "h - 10", D: "2 * d", vg: "2 * v * sn", hm: "h / 2", ha: "e / 2" },
          figure: (v, f) => ust({ aci: v.al })(v, f),
          text: X((w) => w("Boyu {h} cm olan bir kişi, düzlem aynaya {d} m uzaklıkta durmaktadır ve aynanın yüzeyiyle α = {al}° açı yapan bir doğrultuda aynaya doğru v = {v} m/s sabit hızla yürümeye başlıyor (şekil, üstten görünüş; sin37° = 0,6, sin53° = 0,8). Gözleri yerden {e} cm yüksektedir. Aşağıdaki soruları cevaplayınız.",
            "A person {h} cm tall stands {d} m from a plane mirror and starts walking towards it at a constant v = {v} m/s in a direction making an angle α = {al}° with the surface of the mirror (figure, view from above; sin37° = 0.6, sin53° = 0.8). The person's eyes are {e} cm above the floor. Answer the questions.",
            "Eine {h} cm große Person steht {d} m von einem Planspiegel entfernt und geht mit konstanten v = {v} m/s in einer Richtung los, die mit der Spiegelfläche einen Winkel α = {al}° bildet (Abbildung, Draufsicht; sin37° = 0,6, sin53° = 0,8). Die Augen liegen {e} cm über dem Boden. Beantworte die Fragen.")),
        },
      ],
    });
  }

  // ---------- Aile "optik-kirilma-katman-isik" (10 | optik, açık uçlu): ortamda ışık hızı, görünür derinlik, ışığın çıkabildiği daire ----------
  {
    // yandan görünüş: katmanlı ortam kabı. o: {kat: [{n etiketi, h px oranı, cls}], ad (alt kaynak), ad2}
    const kapFig = (o) => (v, f) => {
      const s = f.svg(340, 170), x0 = 40, x1 = 240, yt = 30, yb = 142, tot = v.h1 + v.h2, H = yb - yt;
      let y = yt;
      const lay = [[v.h1, o.cls1 || "liq", "n_1 = " + f.$("n1"), "h_1 = " + f.$("h1") + " cm"]];
      if (v.h2 > 0) lay.push([v.h2, o.cls2 || "liq2", "n_2 = " + f.$("n2"), "h_2 = " + f.$("h2") + " cm"]);
      lay.forEach(([h, cls, nn, hh], i) => {
        const hp = (H * h) / tot, ty = i === 0 ? yt + 12 : yb - 26;
        s.add(o.sekil === "elmas" && i === 0 ? f.poly([[x0 + 24, y], [x1 - 24, y], [x1, y + 18], [x1, y + hp], [x0, y + hp], [x0, y + 18]], cls) : f.rect(x0, y, x1 - x0, hp, cls), f.text(x1 + 18, ty, nn, { cls: "mut", a: "start" }), f.text(x1 + 18, ty + 16, hh, { cls: "mut", a: "start" }));
        y += hp;
      });
      if (o.sekil === "gol") s.add(f.su(x0, x1, yt), f.line(x0, yt, x0, yb), f.line(x1, yt, x1, yb), f.line(x0, yb, x1, yb), f.ground(x0 - 10, x1 + 10, yb + 2));
      else if (o.sekil === "kap") s.add(f.line(x0 - 6, yt - 4, x0, yt - 4), f.line(x1, yt - 4, x1 + 6, yt - 4), f.line(x0, yt - 4, x0, yb), f.line(x1, yt - 4, x1, yb), f.line(x0, yb, x1, yb), f.line(x0, yb + 6, x1, yb + 6, "thin"));
      else if (o.sekil === "elmas") s.add(f.line(x0, yb, x1, yb), f.line(x0 - 14, yt, x1 + 14, yt, "dash"));
      else s.add(f.line(x0, yt, x1, yt), f.line(x0, yb, x1, yb), f.line(x0 - 14, yt, x1 + 14, yt, "dash"), f.text(x0 + 8, yb + 14, FC(f, "levha", "slab", "Platte"), { cls: "mut", a: "start" }));
      if (o.sekil === "gol" || o.sekil === "kap") s.add(f.line(x0 - 14, yt, x1 + 14, yt, "dash"));
      s.add(f.circle((x0 + x1) / 2, yb - 8, 7, "obj"), f.text((x0 + x1) / 2, yb - 24, o.ad(f), { cls: "mut", halo: true }), f.text(x0 - 6, yt - 10, FC(f, "hava", "air", "Luft"), { cls: "mut", a: "end" }));
      return s;
    };
    const ek = { nl: "if(h2 > 0, n2, n1)", vh: "3 / nl", ha: "h1 / n1 + if(h2 > 0, h2 / n2, 0)", r: "h1 / sqrt(n1 * n1 - 1) + if(h2 > 0, h2 / sqrt(n2 * n2 - 1), 0)" };
    QB.add({
      id: "yazili-optik-kirilma-gorunur-derinlik-isik-dairesi", subject: "fizik", topic: "optik", grade: 10, level: 3,
      aile: "optik-kirilma-katman-isik",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 2, unit: "10⁸ m/s", answer: "vh", decimals: 2,
          text: L3("Işığın boşluktaki hızı 3·10<sup>8</sup> m/s'dir. Işık kaynağının bulunduğu ortamda ışığın hızı kaç 10<sup>8</sup> m/s'dir?", "The speed of light in vacuum is 3·10<sup>8</sup> m/s. What is the speed of light in the medium containing the light source, in units of 10<sup>8</sup> m/s?", "Die Lichtgeschwindigkeit im Vakuum beträgt 3·10<sup>8</sup> m/s. Wie groß ist die Lichtgeschwindigkeit in dem Medium mit der Lichtquelle, in Einheiten von 10<sup>8</sup> m/s?"),
          solution: L3("v = c / n = 3 / {nl} = {vh} · 10<sup>8</sup> m/s.", "v = c / n = 3 / {nl} = {vh} · 10<sup>8</sup> m/s.", "v = c / n = 3 / {nl} = {vh} · 10<sup>8</sup> m/s.") },
        { kind: "number", points: 3, unit: "cm", answer: "ha", decimals: 2,
          text: L3("Havadaki bir gözlemci kaynağa tam yukarıdan (düşey doğrultuda) bakıyor. Kaynak gözlemciye yüzeyden kaç cm derinde görünür?", "An observer in the air looks at the source from straight above (vertically). At what depth below the surface does the source appear, in cm?", "Ein Beobachter in der Luft blickt senkrecht von oben auf die Quelle. In welcher Tiefe unter der Oberfläche erscheint sie, in cm?"),
          partial: [{ points: 1, text: L3("Görünür derinliğin gerçek derinlik / kırılma indisi olduğunu kullanır.", "Uses apparent depth = real depth / refractive index.", "Verwendet scheinbare Tiefe = wahre Tiefe / Brechungsindex.") }],
          solution: L3("{if:kurgu == 5|Her katman için görünür derinlik h / n alınır ve toplanır: {h1} / {n1} + {h2} / {n2} = {ha} cm.|Görünür derinlik = gerçek derinlik / n = {h1} / {n1} = {ha} cm.}", "{if:kurgu == 5|For each layer the apparent depth is h / n; add them: {h1} / {n1} + {h2} / {n2} = {ha} cm.|Apparent depth = real depth / n = {h1} / {n1} = {ha} cm.}", "{if:kurgu == 5|Für jede Schicht ist die scheinbare Tiefe h / n; man addiert: {h1} / {n1} + {h2} / {n2} = {ha} cm.|Scheinbare Tiefe = wahre Tiefe / n = {h1} / {n1} = {ha} cm.}") },
        { kind: "number", points: 3, unit: "cm", answer: "r", decimals: 2,
          text: L3("Kaynak her yöne ışık yayıyor. Ortamın üst yüzeyinde ışığın havaya çıkabildiği dairesel bölgenin yarıçapı kaç cm'dir? (Kritik açıda sinθ = 1/n; tanθ = 1 / √(n² − 1))", "The source emits light in all directions. What is the radius of the circular region on the upper surface through which light can escape into the air, in cm? (At the critical angle sinθ = 1/n; tanθ = 1 / √(n² − 1))", "Die Quelle sendet Licht in alle Richtungen. Welchen Radius hat der kreisförmige Bereich der oberen Fläche, durch den Licht in die Luft austreten kann, in cm? (Grenzwinkel: sinθ = 1/n; tanθ = 1 / √(n² − 1))"),
          partial: [{ points: 1, text: L3("Kritik açıyı sinθ<sub>k</sub> = 1/n bağıntısından kullanır.", "Uses the critical angle from sinθ<sub>c</sub> = 1/n.", "Verwendet den Grenzwinkel aus sinθ<sub>g</sub> = 1/n.") }],
          solution: L3("{if:kurgu == 5|Her katmanda yatay yer değiştirme h·tanθ<sub>k</sub> = h / √(n² − 1): r = {h1} / √({n1}² − 1) + {h2} / √({n2}² − 1) = {r} cm.|r = h·tanθ<sub>k</sub> = h / √(n² − 1) = {h1} / √({n1}² − 1) = {r} cm.}", "{if:kurgu == 5|In each layer the horizontal displacement is h·tanθ<sub>c</sub> = h / √(n² − 1): r = {h1} / √({n1}² − 1) + {h2} / √({n2}² − 1) = {r} cm.|r = h·tanθ<sub>c</sub> = h / √(n² − 1) = {h1} / √({n1}² − 1) = {r} cm.}", "{if:kurgu == 5|In jeder Schicht beträgt die waagerechte Verschiebung h·tanθ<sub>g</sub> = h / √(n² − 1): r = {h1} / √({n1}² − 1) + {h2} / √({n2}² − 1) = {r} cm.|r = h·tanθ<sub>g</sub> = h / √(n² − 1) = {h1} / √({n1}² − 1) = {r} cm.}") },
      ],
      scenarios: [
        { // k1 göl: dalgıç lambası
          vars: { n1: 1.33, h1: { values: [40, 60, 80, 100, 120] }, n2: 1, h2: 0, ...ek },
          figure: kapFig({ sekil: "gol", ad: (f) => FC(f, "dalgıç lambası", "diver's lamp", "Taucherlampe"), cls1: "liq" }),
          text: X((w) => w("Bir gölde su yüzeyinin {h1} cm altına yerleştirilmiş küçük bir dalgıç lambası her yöne ışık yayıyor (şekil; suyun kırılma indisi n = 1,33). Aşağıdaki soruları cevaplayınız.",
            "A small diver's lamp placed {h1} cm below the water surface of a lake emits light in all directions (figure; refractive index of water n = 1.33). Answer the questions.",
            "Eine kleine Taucherlampe, {h1} cm unter der Wasseroberfläche eines Sees angebracht, sendet Licht in alle Richtungen (Abbildung; Brechungsindex von Wasser n = 1,33). Beantworte die Fragen.")),
        },
        { // k2 pleksiglas levhanın altında LED
          vars: { n1: 1.49, h1: { values: [2, 3, 4, 5, 6] }, n2: 1, h2: 0, ...ek },
          figure: kapFig({ sekil: "levha", ad: (f) => FC(f, "LED", "LED", "LED"), cls1: "liq3" }),
          text: X((w) => w("Kalınlığı {h1} cm olan bir pleksiglas levhanın alt yüzüne yapıştırılmış küçük bir LED her yöne ışık yayıyor (şekil; pleksiglasın kırılma indisi n = 1,49). Aşağıdaki soruları cevaplayınız.",
            "A small LED glued to the lower face of a perspex slab {h1} cm thick emits light in all directions (figure; refractive index of perspex n = 1.49). Answer the questions.",
            "Eine kleine LED, auf die Unterseite einer {h1} cm dicken Plexiglasplatte geklebt, sendet Licht in alle Richtungen (Abbildung; Brechungsindex von Plexiglas n = 1,49). Beantworte die Fragen.")),
        },
        { // k3 gliserin dolu kapta tohum
          vars: { n1: 1.47, h1: { values: [5, 8, 10, 12, 15] }, n2: 1, h2: 0, ...ek },
          figure: kapFig({ sekil: "kap", ad: (f) => FC(f, "parlayan boncuk", "glowing bead", "leuchtende Perle"), cls1: "liq2" }),
          text: X((w) => w("Bir laboratuvarda {h1} cm yüksekliğinde gliserin dolu bir kabın dibine, ışık yayan küçük bir boncuk konmuştur (şekil; gliserinin kırılma indisi n = 1,47). Aşağıdaki soruları cevaplayınız.",
            "In a laboratory a small light-emitting bead lies at the bottom of a vessel filled with glycerine to a depth of {h1} cm (figure; refractive index of glycerine n = 1.47). Answer the questions.",
            "In einem Labor liegt eine kleine leuchtende Perle am Boden eines bis zu einer Höhe von {h1} cm mit Glyzerin gefüllten Gefäßes (Abbildung; Brechungsindex von Glyzerin n = 1,47). Beantworte die Fragen.")),
        },
        { // k4 elmas: küçük kalınlık, büyük n
          vars: { n1: 2.4, h1: { values: [0.5, 0.8, 1, 1.5, 2] }, n2: 1, h2: 0, ...ek },
          figure: kapFig({ sekil: "elmas", ad: (f) => FC(f, "kusur noktası", "flaw", "Einschluss"), cls1: "liq3" }),
          text: X((w) => w("{h1} cm kalınlığındaki düz bir elmas plakanın alt yüzünde küçük bir ışık yayan kusur bulunuyor (şekil; elmasın kırılma indisi n = 2,4). Aşağıdaki soruları cevaplayınız.",
            "A flat diamond plate {h1} cm thick has a small light-emitting flaw on its lower face (figure; refractive index of diamond n = 2.4). Answer the questions.",
            "Eine flache, {h1} cm dicke Diamantplatte hat an ihrer Unterseite einen kleinen leuchtenden Einschluss (Abbildung; Brechungsindex von Diamant n = 2,4). Beantworte die Fragen.")),
        },
        { // k5 iki katman: üstte su, altta cam
          vars: { n1: 1.33, h1: { values: [20, 30, 40] }, n2: 1.5, h2: { values: [3, 6, 9] }, ...ek },
          figure: kapFig({ sekil: "kap", ad: (f) => FC(f, "lamba", "lamp", "Lampe"), cls1: "liq", cls2: "liq3" }),
          text: X((w) => w("Cam tabanlı bir akvaryumda, {h2} cm kalınlığındaki cam tabanın altında bir lamba bulunur; camın üstünde {h1} cm yüksekliğinde su vardır (şekil; n<sub>su</sub> = n<sub>1</sub> = 1,33; n<sub>cam</sub> = n<sub>2</sub> = 1,5). Işık kaynağı camın alt yüzündedir ve her yöne ışık yayar. Aşağıdaki soruları cevaplayınız (ışığın hızı: kaynağın bulunduğu ortamda).",
            "In an aquarium with a glass floor, a lamp lies at the lower face of the {h2} cm thick glass floor; above the glass there is water {h1} cm deep (figure; n<sub>water</sub> = n<sub>1</sub> = 1.33; n<sub>glass</sub> = n<sub>2</sub> = 1.5). The source emits light in all directions. Answer the questions (speed of light: in the medium containing the source).",
            "In einem Aquarium mit Glasboden liegt eine Lampe an der Unterseite des {h2} cm dicken Glasbodens; über dem Glas steht das Wasser {h1} cm hoch (Abbildung; n<sub>Wasser</sub> = n<sub>1</sub> = 1,33; n<sub>Glas</sub> = n<sub>2</sub> = 1,5). Die Quelle sendet Licht in alle Richtungen. Beantworte die Fragen (Lichtgeschwindigkeit: in dem Medium mit der Quelle).")),
        },
      ],
    });
  }
})();
