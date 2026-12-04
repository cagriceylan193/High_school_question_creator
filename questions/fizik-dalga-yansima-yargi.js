// FİZİK · Dalgalar — su dalgalarında yansıma (Maarif 2026, 10. sınıf Dalgalar: FİZ.10.4.5; eski programda 10. sınıf → TYT).
//   Dalga leğeninde düz engelin önündeki noktasal kaynak: yansıyan dalgaların görünür merkezi, dalga boyu,
//   sürat ve frekansın yansımada ve kaynak/derinlik değişiminde davranışı (yargı, şekilli).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak (ayna görüntüsü,
// sığ su dalga sürati v ∝ √h ve λ = v / f ile) yeniden hesaplar. Adım adım çözüm dosyanın sonundaki QB.solve bloğundadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const flat = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");
  const flatT = (k, tr, en, de) => T(flat(k, tr), flat(k, en), flat(k, de));

  QB.add({
    id: "fiz10-dalga-legen-engel-yansima-yargi",
    subject: "fizik", topic: "dalga", grade: 10, level: 1,
    outcome: "FİZ.10.4.5", beceri: ["FBAB10"],
    vars: {
      a: { values: [4, 5, 6, 8, 10] },
      lam: { values: [1, 1.5, 2, 2.5, 3] },
      f: { values: [4, 5, 6, 8, 10] },
      v: "lam * f", w: "2 * lam * f",
      a1: { values: [1, 2] }, s1: { values: [0, 1] },
      a2: { min: 1, max: 3 }, s2: { values: [0, 1] },
      a3: { min: 1, max: 3 }, s3: { values: [0, 1] },
    },
    where: ["2 * lam < a"],
    statements: [
      {
        text: flatT("a1",
          ["Engelden yansıyan dalgalar, engelin {if:s1|{a}|{=2*a}} cm arkasındaki bir noktadan çıkıyormuş gibi yayılır.", "Engelden yansıyan dalgaların tepe çizgileri {if:s1|dairesel|doğrusal} biçimdedir."],
          ["The waves reflected from the barrier spread out as if they came from a point {if:s1|{a}|{=2*a}} cm behind the barrier.", "The crests of the waves reflected from the barrier are {if:s1|circular|straight}."],
          ["Die am Hindernis reflektierten Wellen breiten sich so aus, als kämen sie von einem Punkt {if:s1|{a}|{=2*a}} cm hinter dem Hindernis.", "Die Wellenberge der am Hindernis reflektierten Wellen sind {if:s1|kreisförmig|gerade}."]),
        truth: "s1",
      },
      {
        text: flatT("a2",
          ["Yansıyan dalgaların dalga boyu, gelen dalgalarınkine {if:s2|eşittir|göre daha küçüktür}.", "Dalgaların yayılma sürati {if:s2|{v}|{w}} cm/s'dir.", "Yansıma sırasında dalgaların frekansı {if:s2|değişmez|artar}."],
          ["The wavelength of the reflected waves is {if:s2|equal to|smaller than} that of the incoming waves.", "The waves travel at {if:s2|{v}|{w}} cm/s.", "During reflection the frequency of the waves {if:s2|does not change|increases}."],
          ["Die Wellenlänge der reflektierten Wellen ist {if:s2|gleich der|kleiner als die} der einlaufenden Wellen.", "Die Ausbreitungsgeschwindigkeit der Wellen beträgt {if:s2|{v}|{w}} cm/s.", "Bei der Reflexion {if:s2|ändert sich die Frequenz der Wellen nicht|nimmt die Frequenz der Wellen zu}."]),
        truth: "s2",
      },
      {
        text: flatT("a3",
          ["Su derinliği aynı kalmak üzere kaynağın frekansı artırılırsa dalga boyu {if:s3|azalır|artar}.", "Kaynağın frekansı aynı kalmak üzere leğene su eklenip derinlik artırılırsa dalga boyu {if:s3|artar|azalır}.", "Su derinliği aynı kalmak üzere kaynağın frekansı artırılırsa dalgaların yayılma sürati {if:s3|değişmez|artar}."],
          ["If the source frequency is increased with the water depth unchanged, the wavelength {if:s3|decreases|increases}.", "If water is added to the tank to increase the depth with the source frequency unchanged, the wavelength {if:s3|increases|decreases}.", "If the source frequency is increased with the water depth unchanged, the speed of the waves {if:s3|does not change|increases}."],
          ["Wird bei gleicher Wassertiefe die Frequenz der Quelle erhöht, {if:s3|nimmt die Wellenlänge ab|nimmt die Wellenlänge zu}.", "Wird bei gleicher Frequenz Wasser nachgefüllt und so die Tiefe vergrößert, {if:s3|nimmt die Wellenlänge zu|nimmt die Wellenlänge ab}.", "Wird bei gleicher Wassertiefe die Frequenz der Quelle erhöht, {if:s3|bleibt die Ausbreitungsgeschwindigkeit gleich|nimmt die Ausbreitungsgeschwindigkeit zu}."]),
        truth: "s3",
      },
    ],
    text: T(
      "Derinliği her yerde aynı olan bir dalga leğeninde, düz bir engelden {a} cm uzaktaki S noktasına {f} Hz frekansla titreşen noktasal bir kaynak konuyor. Kaynağın oluşturduğu ardışık iki dalga tepesi arasındaki uzaklık {lam} cm'dir. Buna göre,",
      "In a ripple tank of uniform depth, a point source vibrating at {f} Hz is placed at point S, {a} cm from a straight barrier. The distance between two successive crests produced by the source is {lam} cm. Accordingly,",
      "In einer Wellenwanne mit überall gleicher Wassertiefe steht im Punkt S, {a} cm vor einem geraden Hindernis, eine punktförmige Quelle, die mit {f} Hz schwingt. Der Abstand zweier aufeinanderfolgender Wellenberge beträgt {lam} cm. Demnach gilt:",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 215);
      const k = Math.min(150 / v.a, 30), xb = 250, ys = 95, xs = xb - v.a * k;
      s.add(f.line(xb, 8, xb, 182, "opaque"));
      for (let r = v.lam * k; r < v.a * k - 2; r += v.lam * k) {
        const ang = Math.asin(Math.min(0.97, 80 / r));
        s.add(f.path(`M${(xs + r * Math.cos(ang)).toFixed(1)},${(ys - r * Math.sin(ang)).toFixed(1)} A${r.toFixed(1)},${r.toFixed(1)} 0 0 1 ${(xs + r * Math.cos(ang)).toFixed(1)},${(ys + r * Math.sin(ang)).toFixed(1)}`, "plot"));
      }
      s.add(f.dot(xs, ys, 4), f.text(xs - 10, ys, "S", { cls: "b", a: "end" }),
        f.dimH(xs, xb, 200, f.n(v.a) + " cm"),
        f.text(xb + 8, 20, f.t({ tr: "engel", en: "barrier", de: "Hindernis" }), { a: "start", cls: "mut" }));
      return s;
    },
  });

  QB.solve({
    "fiz10-dalga-legen-engel-yansima-yargi": {
      tr: [
        "Düz engel su dalgaları için düzlem ayna gibi davranır: dairesel dalgalar yansıdıktan sonra da daireseldir ve engelin arkasında, kaynağın engele uzaklığı kadar ({a} cm) uzaktaki S' noktasından çıkıyormuş gibi yayılır.",
        "Yansımada dalgalar aynı ortamda kalır: sürat, frekans ve dalga boyu değişmez. Sürat: v = λ · f = {lam} · {f} = {v} cm/s.",
        "Su dalgalarının sürati yalnız ortama (derinliğe) bağlıdır; derinlik artınca sürat ve aynı frekansta dalga boyu artar. Frekans artınca sürat değişmez, λ = v / f azalır.",
        "I. {if:s1|doğru|yanlış}; II. {if:s2|doğru|yanlış}; III. {if:s3|doğru|yanlış}.",
      ],
      en: [
        "A straight barrier acts like a plane mirror for water waves: circular waves stay circular after reflection and spread as if they came from a point S' behind the barrier, as far from it as the source ({a} cm).",
        "On reflection the waves stay in the same medium: speed, frequency and wavelength do not change. Speed: v = λ · f = {lam} · {f} = {v} cm/s.",
        "The speed of water waves depends only on the medium (depth); a greater depth gives a greater speed and, at the same frequency, a longer wavelength. Raising the frequency does not change the speed; λ = v / f decreases.",
        "I. {if:s1|true|false}; II. {if:s2|true|false}; III. {if:s3|true|false}.",
      ],
      de: [
        "Ein gerades Hindernis wirkt für Wasserwellen wie ein ebener Spiegel: Kreiswellen bleiben nach der Reflexion kreisförmig und breiten sich aus, als kämen sie von einem Punkt S' hinter dem Hindernis, im selben Abstand wie die Quelle ({a} cm).",
        "Bei der Reflexion bleiben die Wellen im selben Medium: Geschwindigkeit, Frequenz und Wellenlänge ändern sich nicht. Geschwindigkeit: v = λ · f = {lam} · {f} = {v} cm/s.",
        "Die Geschwindigkeit von Wasserwellen hängt nur vom Medium (der Tiefe) ab; größere Tiefe ergibt größere Geschwindigkeit und bei gleicher Frequenz größere Wellenlänge. Eine höhere Frequenz ändert die Geschwindigkeit nicht; λ = v / f wird kleiner.",
        "I. {if:s1|richtig|falsch}; II. {if:s2|richtig|falsch}; III. {if:s3|richtig|falsch}.",
      ],
    },
  });
})();
