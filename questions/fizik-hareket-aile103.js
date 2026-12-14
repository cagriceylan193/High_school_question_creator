// FİZİK · hareket (10. sınıf, Maarif 10) — aile103 (#158): açık uçlu kalıplar.
//   1) iki ışık kapısıyla sürat ve ivme ölçümü, kapılar arası uzaklık.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır (MEB/ÖSYM/yayınevi sorularından alınmamıştır).
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile103.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const isInt = (x) => `abs((${x}) - round(${x})) < 0.000001`;

  // ---------- 1) İki ışık kapısıyla sürat ve ivme ölçümü (FİZ.10.1.2) ----------
  {
    // Yandan görünüş: yol/ray (o.zemin), 1. ve 2. kapı (ışın kesikli), soldaki cisim (o.ciz) ve üstünde b ölçüsü; altta ölçüm tablosu.
    // o: {zemin: (s, f, yz), ciz: (s, f, x, yz) cisim, bw: b'nin yarı genişliği (px), by: b ölçüsünün y'si (yz'ye göre), ad: [tr, en, de] tablo satırı adı}
    const kapi = (o) => (v, f) => {
      const s = f.svg(340, 186), yz = 92, g1 = 150, g2 = 268, x = 62;
      o.zemin(s, f, yz);
      for (const [g, k] of [[g1, "1"], [g2, "2"]]) s.add(f.rect(g - 7, 22, 14, 9, "obj", 2), f.line(g, 31, g, yz - 2, "dash"), f.text(g, 14, FC(f, k + ". kapı", "gate " + k, k + ". Schranke"), { cls: "mut", halo: true }));
      o.ciz(s, f, x, yz);
      s.add(f.dimH(x - o.bw, x + o.bw, yz + o.by, "b", false, true), f.arrow(x + o.bw + 6, yz - 46, x + o.bw + 40, yz - 46, "thin", 6));
      s.add(f.table(20, 112, [104, 84, 84], 22, [["", FC(f, "1. kapı", "gate 1", "Schranke 1"), FC(f, "2. kapı", "gate 2", "Schranke 2")], ["Δt (ms)", f.n(v.t1, 1), f.n(v.t2, 1)]]));
      s.add(f.text(20, 176, FC(f, "1. kapıdan 2. kapıya geçen süre: " + f.$("T") + " s", "time from gate 1 to gate 2: " + f.$("T") + " s", "Zeit von Schranke 1 bis Schranke 2: " + f.$("T") + " s"), { cls: "mut", a: "start" }));
      return s;
    };
    const KV = { t1: "10 * b / v1", t2: "10 * b / v2", a: "(v2 - v1) / T", D: "(v1 + v2) / 2 * T" };
    const kk = (amax) => [isInt("10 * t1"), isInt("10 * t2"), isInt("100 * a"), isInt("1000 * D"), "v1 != v2", `abs(a) <= ${amax}`, "t1 <= 200 * T", "t2 <= 200 * T"];

    QB.add({
      id: "yazili-hareket-isik-kapisi-ivme", subject: "fizik", topic: "hareket", grade: 10, level: 3,
      aile: "aile103", outcome: "FİZ.10.1.2",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "m/s", answer: "v1", decimals: 2,
          text: L3("Cismin 1. kapıdan geçerken sürati kaç m/s'dir?", "What is the speed of the body as it passes gate 1, in m/s?", "Wie groß ist das Tempo des Körpers an Schranke 1 in m/s?"),
          solution: L3("Işın, b uzunluğu geçerken kesik kalır: v₁ = b / Δt₁ = {=b/100:2} m / {=t1/1000:4} s = {v1} m/s (cm → m, ms → s).", "The beam is blocked while the length b passes: v₁ = b / Δt₁ = {=b/100:2} m / {=t1/1000:4} s = {v1} m/s (cm → m, ms → s).", "Der Strahl ist unterbrochen, solange die Länge b vorbeizieht: v₁ = b / Δt₁ = {=b/100:2} m / {=t1/1000:4} s = {v1} m/s (cm → m, ms → s).") },
        { kind: "number", points: 1, unit: "m/s", answer: "v2", decimals: 2,
          text: L3("Cismin 2. kapıdan geçerken sürati kaç m/s'dir?", "What is the speed of the body as it passes gate 2, in m/s?", "Wie groß ist das Tempo des Körpers an Schranke 2 in m/s?"),
          solution: L3("v₂ = b / Δt₂ = {=b/100:2} / {=t2/1000:4} = {v2} m/s.", "v₂ = b / Δt₂ = {=b/100:2} / {=t2/1000:4} = {v2} m/s.", "v₂ = b / Δt₂ = {=b/100:2} / {=t2/1000:4} = {v2} m/s.") },
        { kind: "number", points: 2, unit: "m/s²", answer: "a", decimals: 2,
          text: L3("Cismin ivmesi kaç m/s²'dir? (Hareket yönünü pozitif alınız; işaretiyle yazınız.)", "What is the acceleration of the body, in m/s²? (Take the direction of motion as positive; give the sign.)", "Wie groß ist die Beschleunigung des Körpers in m/s²? (Bewegungsrichtung positiv; mit Vorzeichen.)"),
          partial: [{ points: 1, text: L3("a = Δv / Δt bağıntısını kullanır.", "Uses a = Δv / Δt.", "Verwendet a = Δv / Δt.") }],
          solution: L3("a = (v₂ − v₁) / T = ({v2} − {v1}) / {T} = {a} m/s²{if:a < 0| (sürat azalıyor, ivme hareket yönüne ters)|}.", "a = (v₂ − v₁) / T = ({v2} − {v1}) / {T} = {a} m/s²{if:a < 0| (the speed decreases, the acceleration is opposite to the motion)|}.", "a = (v₂ − v₁) / T = ({v2} − {v1}) / {T} = {a} m/s²{if:a < 0| (das Tempo nimmt ab, die Beschleunigung zeigt gegen die Bewegung)|}.") },
        { kind: "number", points: 2, unit: "m", answer: "D", decimals: 3,
          text: L3("İvme sabit kabul edilirse iki kapı arasındaki uzaklık kaç m'dir?", "If the acceleration is taken as constant, what is the distance between the two gates, in m?", "Wie groß ist bei konstanter Beschleunigung der Abstand der beiden Schranken in m?"),
          solution: L3("Sabit ivmede ortalama hız (v₁ + v₂) / 2'dir: Δx = (v₁ + v₂) / 2 · T = ({v1} + {v2}) / 2 · {T} = {D} m.", "With constant acceleration the average velocity is (v₁ + v₂) / 2: Δx = (v₁ + v₂) / 2 · T = ({v1} + {v2}) / 2 · {T} = {D} m.", "Bei konstanter Beschleunigung ist die mittlere Geschwindigkeit (v₁ + v₂) / 2: Δx = (v₁ + v₂) / 2 · T = ({v1} + {v2}) / 2 · {T} = {D} m.") },
        { kind: "text", points: 3,
          text: L3("b / Δt ile bulunan sürat, cismin kapıdaki anlık sürati midir? Açıklayınız. Ölçümü iyileştirmek için bir öneride bulununuz ve bulduğunuz ivmenin işaretini yorumlayınız.", "Is the speed found from b / Δt the instantaneous speed at the gate? Explain. Suggest one way to improve the measurement and interpret the sign of the acceleration you found.", "Ist das aus b / Δt bestimmte Tempo das Momentantempo an der Schranke? Begründe. Mache einen Vorschlag zur Verbesserung der Messung und deute das Vorzeichen der gefundenen Beschleunigung."),
          model: L3("Hayır; b / Δt, b uzunluğu geçerken geçen kısa süredeki ortalama sürattir. Sürat bu sürede {if:a > 0|arttığı|azaldığı} için anlık sürate yalnız yaklaşıktır. Δt ne kadar kısa olursa yaklaşım o kadar iyi olur: {if:kurgu == 4|bisikletin tamamı yerine yalnız tekerleğe takılı dar bir plaka kullanılabilir|daha dar bir bayrak (b) kullanılabilir}; ölçüm birkaç kez tekrarlanıp ortalama alınabilir. İvme {if:a > 0|pozitiftir: hız vektörü ile ivme aynı yönlüdür, cisim hızlanmaktadır|negatiftir: ivme hareket yönüne terstir, cisim yavaşlamaktadır}.",
            "No; b / Δt is the average speed during the short time the length b takes to pass. Because the speed {if:a > 0|increases|decreases} during that time, it only approximates the instantaneous speed. The shorter Δt, the better the approximation: {if:kurgu == 4|a narrow plate fixed to the wheel can be used instead of the whole bicycle|a narrower flag (b) can be used}; the measurement can be repeated and averaged. The acceleration is {if:a > 0|positive: velocity and acceleration point the same way, the body speeds up|negative: it points against the motion, the body slows down}.",
            "Nein; b / Δt ist das mittlere Tempo während der kurzen Zeit, in der die Länge b vorbeizieht. Da das Tempo in dieser Zeit {if:a > 0|zunimmt|abnimmt}, nähert es das Momentantempo nur an. Je kürzer Δt, desto besser: {if:kurgu == 4|statt des ganzen Fahrrads kann eine schmale Platte am Rad verwendet werden|eine schmalere Fahne (b) kann verwendet werden}; die Messung kann wiederholt und gemittelt werden. Die Beschleunigung ist {if:a > 0|positiv: Geschwindigkeit und Beschleunigung zeigen in dieselbe Richtung, der Körper wird schneller|negativ: sie zeigt gegen die Bewegung, der Körper wird langsamer}."),
          rubric: [
            { points: 1, text: L3("b / Δt'nin kısa aralıktaki ortalama sürat olduğunu açıklar.", "Explains that b / Δt is the average speed over a short interval.", "Erklärt, dass b / Δt das mittlere Tempo in einem kurzen Intervall ist.") },
            { points: 1, text: L3("Δt'yi kısaltan (daha dar b) ya da tekrarlı ölçüm gibi uygun bir öneri yapar.", "Makes a suitable suggestion such as shortening Δt (narrower b) or repeated measurements.", "Macht einen geeigneten Vorschlag, z. B. kürzeres Δt (schmaleres b) oder Wiederholungsmessungen.") },
            { points: 1, text: L3("İvmenin işaretini hızlanma/yavaşlama ile doğru ilişkilendirir.", "Correctly relates the sign of the acceleration to speeding up / slowing down.", "Ordnet das Vorzeichen der Beschleunigung richtig dem Schneller-/Langsamerwerden zu.") },
          ] },
      ],
      scenarios: [
        { // k1 hava rayı kızağı (bayraklı)
          vars: { b: { values: [4, 5, 8, 10] }, v1: { values: [0.2, 0.25, 0.4, 0.5] }, v2: { values: [0.5, 0.8, 1, 1.25] }, T: { values: [0.5, 0.8, 1, 1.2, 1.5] }, ...KV },
          where: kk(2),
          figure: kapi({ bw: 10, by: -54,
            zemin: (s, f, yz) => { s.add(f.rect(16, yz - 6, 300, 10, "obj", 2), f.line(30, yz + 4, 30, yz + 14), f.line(300, yz + 4, 300, yz + 14)); for (let xx = 30; xx < 310; xx += 16) s.add(f.circle(xx, yz - 1, 1.2)); },
            ciz: (s, f, x, yz) => s.add(f.poly([[x - 24, yz - 6], [x + 24, yz - 6], [x + 14, yz - 22], [x - 14, yz - 22]], "obj"), f.rect(x - 10, yz - 46, 20, 24, "obj")) }),
          text: X((w) => w("Laboratuvarda yatay bir hava rayı üzerindeki kızağa, ipe bağlı bir ağırlık yardımıyla sabit bir kuvvet uygulanıyor. Kızağın üstüne genişliği b = {b} cm olan dikdörtgen bir bayrak takılmıştır. Bayrak her ışık kapısının ışınını, içinden geçtiği Δt süresi boyunca keser. Ölçülen süreler tabloda verilmiştir; kızağın 1. kapıdan 2. kapıya varması {T} s sürmüştür (şekil). Aşağıdaki soruları cevaplayınız.",
            "In the laboratory a constant force is applied to a glider on a horizontal air track by a hanging weight on a string. A rectangular flag of width b = {b} cm is mounted on the glider. The flag blocks the beam of each light gate for the time Δt it takes to pass through. The measured times are given in the table; the glider takes {T} s to get from gate 1 to gate 2 (figure). Answer the questions.",
            "Im Labor wird auf einen Gleiter auf einer waagerechten Luftkissenbahn über ein an einer Schnur hängendes Gewicht eine konstante Kraft ausgeübt. Auf dem Gleiter sitzt eine rechteckige Fahne der Breite b = {b} cm. Die Fahne unterbricht den Strahl jeder Lichtschranke während der Zeit Δt, in der sie hindurchläuft. Die gemessenen Zeiten stehen in der Tabelle; der Gleiter braucht von Schranke 1 bis Schranke 2 {T} s (Abbildung). Beantworte die Fragen.")),
        },
        { // k2 masada yavaşlayan blok
          vars: { b: { values: [2, 4, 5] }, v1: { values: [0.8, 1, 1.2, 1.25] }, v2: { values: [0.25, 0.4, 0.5, 0.6] }, T: { values: [0.4, 0.5, 0.6, 0.8] }, ...KV },
          where: kk(3),
          figure: kapi({ bw: 6, by: -48,
            zemin: (s, f, yz) => s.add(f.rect(10, yz, 318, 8, "obj"), f.line(24, yz + 8, 24, yz + 18), f.line(314, yz + 8, 314, yz + 18)),
            ciz: (s, f, x, yz) => s.add(f.rect(x - 22, yz - 22, 44, 22, "obj", 2), f.rect(x - 6, yz - 40, 12, 18, "obj")) }),
          text: X((w) => w("Bir öğrenci, yatay masa üzerindeki tahta bloğu kısa bir itişle harekete geçirip bırakıyor; blok sürtünme nedeniyle yavaşlıyor. Bloğun üstüne genişliği b = {b} cm olan ince bir bayrak takılmıştır ve bayrak her ışık kapısının ışınını, içinden geçtiği Δt süresince kesiyor. Ölçülen süreler tabloda verilmiştir; blok 1. kapıdan 2. kapıya {T} s'de varıyor (şekil). Aşağıdaki soruları cevaplayınız.",
            "A student starts a wooden block on a horizontal table with a short push and lets go; friction slows the block down. A thin flag of width b = {b} cm is fixed on the block, and it blocks the beam of each light gate for the time Δt it takes to pass through. The measured times are in the table; the block gets from gate 1 to gate 2 in {T} s (figure). Answer the questions.",
            "Eine Schülerin stößt einen Holzklotz auf einem waagerechten Tisch kurz an und lässt ihn los; die Reibung bremst ihn ab. Auf dem Klotz sitzt eine dünne Fahne der Breite b = {b} cm, die den Strahl jeder Lichtschranke während der Durchlaufzeit Δt unterbricht. Die gemessenen Zeiten stehen in der Tabelle; der Klotz braucht von Schranke 1 bis Schranke 2 {T} s (Abbildung). Beantworte die Fragen.")),
        },
        { // k3 oyuncak elektrikli tren (lokomotif boyu)
          vars: { b: { values: [12, 15, 16, 20] }, v1: { values: [0.3, 0.4, 0.5, 0.6] }, v2: { values: [0.8, 1, 1.2] }, T: { values: [1, 1.5, 2, 2.5] }, ...KV },
          where: kk(1),
          figure: kapi({ bw: 22, by: -44,
            zemin: (s, f, yz) => { s.add(f.line(10, yz, 330, yz, "ln thick")); for (let xx = 16; xx < 330; xx += 14) s.add(f.rect(xx, yz + 1, 8, 4, "obj")); },
            ciz: (s, f, x, yz) => s.add(f.rect(x - 22, yz - 24, 44, 16, "obj", 2), f.rect(x - 22, yz - 34, 14, 10, "obj", 1), f.rect(x + 10, yz - 30, 6, 6, "obj"), f.circle(x - 12, yz - 4, 4, "obj"), f.circle(x + 12, yz - 4, 4, "obj")) }),
          text: X((w) => w("Yatay bir rayda duran oyuncak elektrikli tren çalıştırılıyor ve düzgün olarak hızlanıyor. Rayın yanına iki ışık kapısı yerleştirilmiştir. Lokomotifin boyu b = {b} cm'dir ve lokomotif her kapının ışınını, önünden geçtiği Δt süresince kesiyor. Ölçülen süreler tabloda verilmiştir; lokomotif 1. kapıdan 2. kapıya {T} s'de varıyor (şekil). Aşağıdaki soruları cevaplayınız.",
            "A toy electric train standing on a horizontal track is switched on and speeds up steadily. Two light gates are placed beside the track. The locomotive is b = {b} cm long and blocks the beam of each gate for the time Δt it takes to pass. The measured times are in the table; the locomotive gets from gate 1 to gate 2 in {T} s (figure). Answer the questions.",
            "Eine Spielzeug-Elektrolok auf einem waagerechten Gleis wird eingeschaltet und wird gleichmäßig schneller. Neben dem Gleis stehen zwei Lichtschranken. Die Lok ist b = {b} cm lang und unterbricht den Strahl jeder Schranke während der Vorbeifahrzeit Δt. Die gemessenen Zeiten stehen in der Tabelle; die Lok braucht von Schranke 1 bis Schranke 2 {T} s (Abbildung). Beantworte die Fragen.")),
        },
        { // k4 bisiklet yolunda hızlanan bisikletli
          vars: { b: { values: [180] }, v1: { values: [4, 4.5, 5, 6] }, v2: { values: [6, 7.5, 8, 9] }, T: { values: [2, 2.5, 3, 4] }, ...KV },
          where: kk(1.5),
          figure: kapi({ bw: 19, by: -50,
            zemin: (s, f, yz) => s.add(f.ground(10, 330, yz)),
            ciz: (s, f, x, yz) => s.add(f.simge("bike", x, yz - 12), f.circle(x - 2, yz - 36, 5, "obj"), f.line(x - 2, yz - 31, x - 2, yz - 20)) }),
          text: X((w) => w("Bir bisiklet yolunda antrenman yapan bisikletli düz yolda pedal çevirerek düzgün olarak hızlanıyor. Yolun kenarına iki ışık kapısı konmuştur. Bisikletin ön tekerleğinden arka tekerleğine kadar boyu b = {b} cm'dir ve bisiklet her kapının ışınını, önünden geçtiği Δt süresince kesiyor. Ölçülen süreler tabloda verilmiştir; bisiklet 1. kapıdan 2. kapıya {T} s'de varıyor (şekil). Aşağıdaki soruları cevaplayınız.",
            "A cyclist training on a bike path pedals on a level stretch and speeds up steadily. Two light gates stand at the side of the path. The bicycle is b = {b} cm long from front wheel to back wheel and blocks the beam of each gate for the time Δt it takes to pass. The measured times are in the table; the bicycle gets from gate 1 to gate 2 in {T} s (figure). Answer the questions.",
            "Eine Radfahrerin trainiert auf einem ebenen Radweg und wird gleichmäßig schneller. Am Wegrand stehen zwei Lichtschranken. Das Fahrrad ist vom Vorder- bis zum Hinterrad b = {b} cm lang und unterbricht den Strahl jeder Schranke während der Vorbeifahrzeit Δt. Die gemessenen Zeiten stehen in der Tabelle; das Fahrrad braucht von Schranke 1 bis Schranke 2 {T} s (Abbildung). Beantworte die Fragen.")),
        },
        { // k5 kalkan taşıma bandında koli
          vars: { b: { values: [20, 24, 30] }, v1: { values: [0.4, 0.5, 0.6, 0.75, 0.8] }, v2: { values: [1, 1.2, 1.5] }, T: { values: [1.5, 2, 2.5, 3] }, ...KV },
          where: kk(0.5),
          figure: kapi({ bw: 22, by: -44,
            zemin: (s, f, yz) => { s.add(f.rect(12, yz, 316, 12, "obj", 6)); for (const xx of [20, 170, 320]) s.add(f.circle(xx, yz + 6, 4)); s.add(f.line(60, yz + 12, 60, yz + 17), f.line(280, yz + 12, 280, yz + 17)); },
            ciz: (s, f, x, yz) => s.add(f.rect(x - 22, yz - 30, 44, 30, "obj", 1), f.line(x - 22, yz - 22, x + 22, yz - 22, "thin")) }),
          text: X((w) => w("Bir kargo deposunda duran yatay taşıma bandı çalıştırılıyor; bandın üstündeki koli bantla birlikte düzgün olarak hızlanıyor. Bandın yanına iki ışık kapısı konmuştur. Kolinin hareket yönündeki boyu b = {b} cm'dir ve koli her kapının ışınını, önünden geçtiği Δt süresince kesiyor. Ölçülen süreler tabloda verilmiştir; koli 1. kapıdan 2. kapıya {T} s'de varıyor (şekil). Aşağıdaki soruları cevaplayınız.",
            "In a parcel depot a stationary horizontal conveyor belt is switched on; the parcel on it speeds up steadily together with the belt. Two light gates stand beside the belt. The parcel is b = {b} cm long in the direction of motion and blocks the beam of each gate for the time Δt it takes to pass. The measured times are in the table; the parcel gets from gate 1 to gate 2 in {T} s (figure). Answer the questions.",
            "In einem Paketlager wird ein stehendes waagerechtes Förderband eingeschaltet; das Paket darauf wird mit dem Band gleichmäßig schneller. Neben dem Band stehen zwei Lichtschranken. Das Paket ist in Bewegungsrichtung b = {b} cm lang und unterbricht den Strahl jeder Schranke während der Vorbeifahrzeit Δt. Die gemessenen Zeiten stehen in der Tabelle; das Paket braucht von Schranke 1 bis Schranke 2 {T} s (Abbildung). Beantworte die Fragen.")),
        },
      ],
    });
  }
})();
