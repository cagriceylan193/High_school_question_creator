// FİZİK · hareket (10. sınıf, Maarif 10) — aile103 (#158): açık uçlu kalıplar.
//   1) iki ışık kapısıyla sürat ve ivme ölçümü, kapılar arası uzaklık,
//   2) basamaklı ivme–zaman grafiğinden hız, en büyük sürat ve toplam yer değiştirme,
//   3) t = 0'dan sonra başlayan konum tablosundan sabit hızlı hareketin modeli (x = x₀ + v · t),
//   4) sabit ivmeyle hedef sürate ulaşmak için yolun yeterliliği ve gereken en küçük ivme,
//   5) durgun başlayan cismin konum tablosundan x–t² doğrusallaştırmasıyla ivme ve tahmin.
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
  // ---------- 2) İvme–zaman grafiğinden hız ve yer değiştirme (FİZ.10.1.3) ----------
  {
    // Ölçekli a–t grafiği: üç sabit ivmeli aralık (basamak), eksen işaretleri t₁, t₂, t₃ ve a değerleri.
    const atg = (ikon) => (v, f) => {
      const s = f.svg(340, 200), t3 = v.t3, lo = Math.min(v.a3, v.a2, 0), hi = Math.max(v.a1, v.a2);
      const yt = [v.a1, v.a3], ymin = lo * 1.3, ymax = hi * 1.3, Yp = (a) => 28 + 140 - ((a - ymin) / (ymax - ymin)) * 140, Xp = (t) => 62 + (t / (t3 * 1.08)) * 220;
      s.add(f.graph({ x: 62, y: 28, w: 220, h: 140, xmax: t3 * 1.08, ymin, ymax, xticks: [v.t1, v.t2, v.t3], yticks: yt,
        fx: (t) => f.n(t), fy: (a) => f.n(a), xLabel: "t (s)", yLabel: "a (m/s²)",
        pts: [[0, v.a1], [v.t1, v.a1], [v.t1, v.a2], [v.t2, v.a2], [v.t2, v.a3], [v.t3, v.a3]] }));
      if (v.a2 !== 0) s.add(f.text(Xp((v.t1 + v.t2) / 2), Yp(v.a2) + (v.a2 > 0 ? -10 : 17), "a = " + f.n(v.a2) + " m/s²", { cls: "mut", halo: true }));
      ikon(s, f, 292, 22);
      s.add(f.arrow(270, 36, 314, 36, "thin", 5), f.text(320, 36, "+", { cls: "mut" }));
      return s;
    };
    const AV = { t1: "d1", t2: "d1 + d2", t3: "d1 + d2 + d3", v1: "v0 + a1 * d1", v2: "v0 + a1 * d1 + a2 * d2", v3: "v0 + a1 * d1 + a2 * d2 + a3 * d3", vm: "max(v0 + a1 * d1, v0 + a1 * d1 + a2 * d2)",
      X: "v0 * d1 + a1 * d1 * d1 / 2 + (v0 + a1 * d1) * d2 + a2 * d2 * d2 / 2 + (v0 + a1 * d1 + a2 * d2) * d3 + a3 * d3 * d3 / 2" };
    const ak = (vmax) => [isInt("10 * v1"), isInt("10 * v2"), isInt("10 * v3"), isInt("10 * X"), "v3 > 0", `v2 <= ${vmax}`, "v2 + a3 * d3 > 0"];

    QB.add({
      id: "yazili-hareket-ivme-zaman-grafigi-hiz", subject: "fizik", topic: "hareket", grade: 10, level: 3,
      aile: "aile103", outcome: "FİZ.10.1.3",
      type: "yazili",
      parts: [
        { kind: "number", points: 1, unit: "m/s", answer: "v1", decimals: 1,
          text: L3("t = {t1} s anında sürat kaç m/s'dir?", "What is the speed at t = {t1} s, in m/s?", "Wie groß ist das Tempo zur Zeit t = {t1} s in m/s?"),
          solution: L3("a–t grafiğinin altındaki alan hız değişimini verir: v₁ = v₀ + a₁ · t₁ = {v0} + {a1} · {t1} = {v1} m/s.", "The area under the a–t graph gives the change of velocity: v₁ = v₀ + a₁ · t₁ = {v0} + {a1} · {t1} = {v1} m/s.", "Die Fläche unter dem a-t-Graphen ist die Geschwindigkeitsänderung: v₁ = v₀ + a₁ · t₁ = {v0} + {a1} · {t1} = {v1} m/s.") },
        { kind: "number", points: 1, unit: "m/s", answer: "vm", decimals: 1,
          text: L3("Hareket boyunca ulaşılan en büyük sürat kaç m/s'dir?", "What is the greatest speed reached during the motion, in m/s?", "Welches größte Tempo wird während der Bewegung erreicht, in m/s?"),
          solution: L3("{if:a2 < 0|İvme yalnız ilk aralıkta pozitiftir; ikinci aralıkta negatif olduğundan en büyük sürat t = {t1} s anındadır: {v1} m/s.|İvme t = {t2} s'ye kadar negatif değildir, sonra negatif olur; en büyük sürat t = {t2} s anındadır: v₂ = v₁ + a₂ · (t₂ − t₁) = {v1} + {a2} · {d2} = {v2} m/s.}",
            "{if:a2 < 0|The acceleration is positive only in the first interval; it is negative in the second, so the greatest speed is at t = {t1} s: {v1} m/s.|Up to t = {t2} s the acceleration is not negative, then it becomes negative; the greatest speed is at t = {t2} s: v₂ = v₁ + a₂ · (t₂ − t₁) = {v1} + {a2} · {d2} = {v2} m/s.}",
            "{if:a2 < 0|Die Beschleunigung ist nur im ersten Intervall positiv; im zweiten ist sie negativ, also liegt das größte Tempo bei t = {t1} s: {v1} m/s.|Bis t = {t2} s ist die Beschleunigung nicht negativ, danach wird sie negativ; das größte Tempo liegt bei t = {t2} s: v₂ = v₁ + a₂ · (t₂ − t₁) = {v1} + {a2} · {d2} = {v2} m/s.}") },
        { kind: "number", points: 2, unit: "m/s", answer: "v3", decimals: 1,
          text: L3("t = {t3} s anında sürat kaç m/s'dir?", "What is the speed at t = {t3} s, in m/s?", "Wie groß ist das Tempo zur Zeit t = {t3} s in m/s?"),
          solution: L3("v₂ = {v2} m/s; son aralıkta a₃ = {a3} m/s²: v₃ = v₂ + a₃ · (t₃ − t₂) = {v2} + ({a3}) · {d3} = {v3} m/s.", "v₂ = {v2} m/s; in the last interval a₃ = {a3} m/s²: v₃ = v₂ + a₃ · (t₃ − t₂) = {v2} + ({a3}) · {d3} = {v3} m/s.", "v₂ = {v2} m/s; im letzten Intervall a₃ = {a3} m/s²: v₃ = v₂ + a₃ · (t₃ − t₂) = {v2} + ({a3}) · {d3} = {v3} m/s.") },
        { kind: "number", points: 3, unit: "m", answer: "X", decimals: 1,
          text: L3("0 – {t3} s aralığında toplam yer değiştirme kaç m'dir?", "What is the total displacement between 0 and {t3} s, in m?", "Wie groß ist die gesamte Verschiebung zwischen 0 und {t3} s in m?"),
          partial: [{ points: 1, text: L3("Her aralık için Δx = v<sub>baş</sub> · Δt + ½ · a · Δt² (ya da v–t alanı) kullanır.", "Uses Δx = v<sub>start</sub> · Δt + ½ · a · Δt² (or the v–t area) for each interval.", "Verwendet für jedes Intervall Δx = v<sub>Anfang</sub> · Δt + ½ · a · Δt² (oder die v-t-Fläche).") },
            { points: 1, text: L3("Üç aralığın yer değiştirmesini doğru bulur.", "Finds the displacement of the three intervals correctly.", "Bestimmt die Verschiebungen der drei Intervalle richtig.") }],
          solution: L3("Her aralıkta ortalama hız × süre: Δx₁ = ({v0} + {v1}) / 2 · {d1} = {=(v0+v1)/2*d1:2} m; Δx₂ = ({v1} + {v2}) / 2 · {d2} = {=(v1+v2)/2*d2:2} m; Δx₃ = ({v2} + {v3}) / 2 · {d3} = {=(v2+v3)/2*d3:2} m. Toplam: {X} m (sürat hiç sıfırlanmadığı için hareket hep aynı yöndedir).",
            "In each interval average velocity × time: Δx₁ = ({v0} + {v1}) / 2 · {d1} = {=(v0+v1)/2*d1:2} m; Δx₂ = ({v1} + {v2}) / 2 · {d2} = {=(v1+v2)/2*d2:2} m; Δx₃ = ({v2} + {v3}) / 2 · {d3} = {=(v2+v3)/2*d3:2} m. Total: {X} m (the speed never drops to zero, so the motion is always in the same direction).",
            "In jedem Intervall mittlere Geschwindigkeit × Zeit: Δx₁ = ({v0} + {v1}) / 2 · {d1} = {=(v0+v1)/2*d1:2} m; Δx₂ = ({v1} + {v2}) / 2 · {d2} = {=(v1+v2)/2*d2:2} m; Δx₃ = ({v2} + {v3}) / 2 · {d3} = {=(v2+v3)/2*d3:2} m. Gesamt: {X} m (das Tempo wird nie null, die Bewegung bleibt in derselben Richtung).") },
        { kind: "text", points: 2,
          text: L3("a–t grafiği ile zaman ekseni arasındaki alan neyi verir? Hareketin v–t grafiğinin her aralıktaki biçimini betimleyiniz.", "What does the area between the a–t graph and the time axis give? Describe the shape of the v–t graph of the motion in each interval.", "Was gibt die Fläche zwischen dem a-t-Graphen und der Zeitachse an? Beschreibe die Form des v-t-Graphen in jedem Intervall."),
          model: L3("Alan, o aralıktaki hız değişimini (Δv = a · Δt) verir. v–t grafiği: 0 – {t1} s'de {v0} m/s'den {v1} m/s'ye eğimi {a1} olan artan bir doğru; {t1} – {t2} s'de {if:a2 == 0|yatay bir doğru (sabit hız)|{if:a2 > 0|eğimi {a2} olan, daha yavaş artan bir doğru|eğimi {a2} olan, hafifçe azalan bir doğru}}; {t2} – {t3} s'de eğimi {a3} olan, {v3} m/s'ye inen azalan bir doğru. Grafik her aralıkta doğrudur, çünkü ivme sabittir; eğim ivmeye eşittir.",
            "The area gives the change of velocity in that interval (Δv = a · Δt). v–t graph: from 0 to {t1} s a rising straight line of slope {a1} from {v0} m/s to {v1} m/s; from {t1} to {t2} s {if:a2 == 0|a horizontal line (constant velocity)|{if:a2 > 0|a line of slope {a2}, rising more slowly|a line of slope {a2}, falling slightly}}; from {t2} to {t3} s a falling line of slope {a3} down to {v3} m/s. Each piece is a straight line because the acceleration is constant; the slope equals the acceleration.",
            "Die Fläche ist die Geschwindigkeitsänderung in diesem Intervall (Δv = a · Δt). v-t-Graph: von 0 bis {t1} s eine steigende Gerade der Steigung {a1} von {v0} m/s auf {v1} m/s; von {t1} bis {t2} s {if:a2 == 0|eine waagerechte Gerade (konstante Geschwindigkeit)|{if:a2 > 0|eine langsamer steigende Gerade der Steigung {a2}|eine leicht fallende Gerade der Steigung {a2}}}; von {t2} bis {t3} s eine fallende Gerade der Steigung {a3} bis {v3} m/s. Jedes Stück ist eine Gerade, weil die Beschleunigung konstant ist; die Steigung ist die Beschleunigung."),
          rubric: [
            { points: 1, text: L3("Alanın hız değişimi olduğunu söyler.", "States that the area is the change of velocity.", "Sagt, dass die Fläche die Geschwindigkeitsänderung ist.") },
            { points: 1, text: L3("Üç aralığın v–t biçimini (artan / sabit ya da yavaş değişen / azalan doğru) doğru betimler.", "Describes the v–t shape of the three intervals correctly (rising / constant or slowly changing / falling line).", "Beschreibt die v-t-Form der drei Intervalle richtig (steigend / konstant bzw. langsam ändernd / fallend).") },
          ] },
      ],
      scenarios: [
        { // k1 metro treni istasyonlar arası
          vars: { v0: { values: [0] }, a1: { values: [1, 1.2, 1.25] }, d1: { values: [10, 12, 16] }, a2: { values: [0] }, d2: { values: [20, 30, 40] }, a3: { values: [-1, -1.25, -1.5] }, d3: { values: [6, 8, 10] }, ...AV },
          where: ak(20),
          figure: atg((s, f, x, y) => s.add(f.rect(x - 20, y - 10, 40, 16, "obj", 3), f.line(x - 20, y - 2, x + 20, y - 2, "thin"), f.circle(x - 12, y + 8, 2.5), f.circle(x + 12, y + 8, 2.5))),
          text: X((w) => w("Bir metro treni istasyondan durgun hâlden kalkıyor ve düz, yatay bir hat üzerinde bir sonraki istasyona doğru gidiyor. Trenin ivmesinin zamana göre değişimi grafikte verilmiştir (hareket yönü pozitif). Aşağıdaki soruları cevaplayınız.",
            "A metro train starts from rest at a station and travels along a straight, level line towards the next station. The graph shows its acceleration against time (direction of motion positive). Answer the questions.",
            "Eine U-Bahn fährt aus dem Stand an einer Station an und fährt auf einer geraden, ebenen Strecke zur nächsten Station. Der Graph zeigt ihre Beschleunigung in Abhängigkeit von der Zeit (Bewegungsrichtung positiv). Beantworte die Fragen.")),
        },
        { // k2 sprint koşucusu
          vars: { v0: { values: [0] }, a1: { values: [2.5, 3, 4] }, d1: { values: [2, 3] }, a2: { values: [0.2, 0.25, 0.5] }, d2: { values: [4, 5, 6] }, a3: { values: [-0.5, -1] }, d3: { values: [2, 3, 4] }, ...AV },
          where: ak(12),
          figure: atg((s, f, x, y) => s.add(f.circle(x + 2, y - 10, 3.5, "obj"), f.line(x + 1, y - 6, x - 3, y + 3), f.line(x - 3, y + 3, x + 4, y + 10), f.line(x - 3, y + 3, x - 10, y + 9), f.line(x, y - 3, x + 8, y - 6), f.line(x, y - 3, x - 8, y))),
          text: X((w) => w("Bir atlet 100 m koşusunda çıkış bloklarından durgun hâlden fırlıyor; antrenörünün sensörlü yeleği atletin düz pistteki ivmesini kaydediyor. Kaydedilen ivme–zaman grafiği verilmiştir (koşu yönü pozitif; ivme her aralıkta sabit kabul edilmiştir). Aşağıdaki soruları cevaplayınız.",
            "In a 100 m race an athlete bursts from the starting blocks from rest; a sensor vest records the athlete's acceleration on the straight track. The recorded acceleration–time graph is shown (running direction positive; the acceleration is taken as constant in each interval). Answer the questions.",
            "Bei einem 100-m-Lauf startet ein Sprinter aus dem Stand aus den Startblöcken; eine Sensorweste zeichnet seine Beschleunigung auf der geraden Bahn auf. Der aufgezeichnete Beschleunigungs-Zeit-Graph ist gegeben (Laufrichtung positiv; in jedem Intervall konstante Beschleunigung). Beantworte die Fragen.")),
        },
        { // k3 pervaneli dinamik arabası (hava rayı)
          vars: { v0: { values: [0.2, 0.4] }, a1: { values: [0.2, 0.3, 0.4] }, d1: { values: [2, 3] }, a2: { values: [0] }, d2: { values: [1, 2] }, a3: { values: [-0.2, -0.3] }, d3: { values: [1, 2, 3] }, ...AV },
          where: ak(2),
          figure: atg((s, f, x, y) => s.add(f.rect(x - 16, y - 4, 32, 9, "obj", 2), f.circle(x - 9, y + 8, 2.5), f.circle(x + 9, y + 8, 2.5), f.line(x - 2, y - 4, x - 2, y - 10), f.line(x - 2, y - 10, x - 7, y - 16), f.line(x - 2, y - 10, x + 3, y - 4))),
          text: X((w) => w("Laboratuvarda yatay bir rayda {v0} m/s süratle giden, üstünde küçük bir pervane bulunan dinamik arabasının pervanesi önce ileri, sonra kapalı, en son geri yönde itecek biçimde çalıştırılıyor. Arabadaki ivme sensörünün kaydettiği ivme–zaman grafiği verilmiştir (ilk hareket yönü pozitif; sürtünme önemsizdir). Aşağıdaki soruları cevaplayınız.",
            "In the laboratory a dynamics cart with a small propeller moves along a horizontal track at {v0} m/s. The propeller is set to push forwards first, then switched off, and finally to push backwards. The acceleration–time graph recorded by the cart's sensor is shown (initial direction of motion positive; friction is negligible). Answer the questions.",
            "Im Labor fährt ein Fahrbahnwagen mit kleinem Propeller mit {v0} m/s auf einer waagerechten Schiene. Der Propeller schiebt zuerst vorwärts, ist dann aus und schiebt zuletzt rückwärts. Der vom Sensor des Wagens aufgezeichnete Beschleunigungs-Zeit-Graph ist gegeben (anfängliche Bewegungsrichtung positiv; Reibung vernachlässigbar). Beantworte die Fragen.")),
        },
        { // k4 depoda otonom taşıma robotu
          vars: { v0: { values: [0.5, 1] }, a1: { values: [0.25, 0.5] }, d1: { values: [2, 4] }, a2: { values: [0] }, d2: { values: [6, 8, 10] }, a3: { values: [-0.5, -0.75, -1] }, d3: { values: [1, 2, 3] }, ...AV },
          where: ak(3),
          figure: atg((s, f, x, y) => s.add(f.rect(x - 14, y - 6, 28, 12, "obj", 4), f.circle(x + 8, y - 1, 2), f.line(x - 6, y - 6, x - 6, y - 12), f.circle(x - 6, y - 13, 2), f.circle(x - 8, y + 8, 2.5), f.circle(x + 8, y + 8, 2.5))),
          text: X((w) => w("Bir depoda raflar arasındaki düz koridorda {v0} m/s süratle ilerleyen otonom taşıma robotu, yazılımına göre önce hızlanıyor, sonra sabit hızla gidiyor, en son yük alma noktasına yaklaşırken frenliyor. Robotun ivme–zaman grafiği verilmiştir (hareket yönü pozitif). Aşağıdaki soruları cevaplayınız.",
            "In a warehouse an autonomous transport robot moves along a straight aisle between the shelves at {v0} m/s. Following its software it first speeds up, then travels at constant velocity, and finally brakes as it approaches the pick-up point. The robot's acceleration–time graph is shown (direction of motion positive). Answer the questions.",
            "In einem Lager fährt ein autonomer Transportroboter mit {v0} m/s durch einen geraden Gang zwischen den Regalen. Nach seiner Software beschleunigt er zuerst, fährt dann mit konstanter Geschwindigkeit und bremst zuletzt vor der Ladestelle. Der Beschleunigungs-Zeit-Graph des Roboters ist gegeben (Bewegungsrichtung positiv). Beantworte die Fragen.")),
        },
        { // k5 tramvay: hızlanma, serbest ilerleme, frenleme
          vars: { v0: { values: [4, 5, 6] }, a1: { values: [0.5, 0.8, 1] }, d1: { values: [5, 8, 10] }, a2: { values: [-0.1, -0.2] }, d2: { values: [10, 20] }, a3: { values: [-1, -1.2, -1.5] }, d3: { values: [4, 5, 6] }, ...AV },
          where: [...ak(18), "v1 <= 18"],
          figure: atg((s, f, x, y) => s.add(f.rect(x - 22, y - 6, 44, 12, "obj", 4), f.polyline([[x - 6, y - 6], [x, y - 14], [x + 6, y - 6]], "thin"), f.line(x - 8, y - 14, x + 8, y - 14), f.circle(x - 12, y + 8, 2.5), f.circle(x + 12, y + 8, 2.5))),
          text: X((w) => w("Düz ve yatay bir caddede {v0} m/s süratle giden bir tramvay önce hızlanıyor, ardından motoru kesilip yalnız sürtünmeyle hafifçe yavaşlayarak ilerliyor, en son durağa yaklaşırken frenliyor. Tramvayın ivme–zaman grafiği verilmiştir (hareket yönü pozitif). Aşağıdaki soruları cevaplayınız.",
            "A tram moving at {v0} m/s along a straight, level street first speeds up, then coasts with the motor off, slowing slightly because of friction, and finally brakes as it approaches the stop. The tram's acceleration–time graph is shown (direction of motion positive). Answer the questions.",
            "Eine Straßenbahn fährt mit {v0} m/s auf einer geraden, ebenen Straße. Sie beschleunigt zuerst, rollt dann mit abgeschaltetem Motor und wird durch Reibung etwas langsamer und bremst zuletzt vor der Haltestelle. Der Beschleunigungs-Zeit-Graph der Straßenbahn ist gegeben (Bewegungsrichtung positiv). Beantworte die Fragen.")),
        },
      ],
    });
  }
  // ---------- 3) Konum–zaman tablosundan sabit hızlı hareketin modeli (FİZ.10.1.1) ----------
  {
    // Üstte ölçekli konum ekseni (0 noktası, işaret noktası xL, cisim t = ts anındaki yerinde), altta ölçüm tablosu.
    // o: {ciz: (s, f, x, y) cisim simgesi, ad: [tr, en, de] işaret noktası adı}
    const ktab = (o) => (v, f) => {
      const s = f.svg(340, 176), ts = [v.ts, v.ts + v.dt, v.ts + 2 * v.dt, v.ts + 3 * v.dt], xs = ts.map((t) => v.x0 + v.v * t);
      const lo = Math.min(0, v.xL, ...xs), hi = Math.max(0, v.xL, ...xs), pad = (hi - lo) * 0.12, X = (x) => 30 + ((x - lo + pad) / (hi - lo + 2 * pad)) * 270, ya = 70;
      s.add(f.arrow(18, ya, 322, ya), f.text(326, ya + 1, "x", { a: "start" }));
      s.add(f.line(X(0), ya - 5, X(0), ya + 5), f.text(X(0), ya + 17, "0", { cls: "mut", halo: true }));
      s.add(f.line(X(v.xL), ya - 7, X(v.xL), ya + 7, "ln thick"), f.text(X(v.xL), ya + 17, f.$("xL") + " m", { cls: "mut", halo: true }), f.text(X(v.xL), ya - 38, FC(f, o.ad[0], o.ad[1], o.ad[2]), { cls: "b", halo: true }), f.line(X(v.xL), ya - 30, X(v.xL), ya - 8, "dash"));
      o.ciz(s, f, X(xs[0]), ya - 4);
      s.add(f.arrow(X(xs[0]) - (v.v > 0 ? 8 : -8), ya - 36, X(xs[0]) + (v.v > 0 ? 18 : -18), ya - 36, "thin", 5));
      s.add(f.table(15, 104, [70, 60, 60, 60, 60], 24, [["t (s)", ...ts.map((t) => f.n(t))], ["x (m)", ...xs.map((x) => f.n(x, 2))]]));
      return s;
    };
    const TV = { tx: "(xL - x0) / v", xT: "x0 + v * tL", xa: "x0 + v * ts", xb: "x0 + v * (ts + 3 * dt)" };
    const tk = [isInt("10 * tx"), "tx > ts + 3 * dt", isInt("100 * xT"), isInt("100 * xa"), "abs(xL - x0) > 0.001"];

    QB.add({
      id: "yazili-hareket-konum-tablosu-model", subject: "fizik", topic: "hareket", grade: 10, level: 2,
      aile: "aile103", outcome: "FİZ.10.1.1",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "m/s", answer: "v", decimals: 2,
          text: L3("Cismin hızı kaç m/s'dir? (+x yönünü pozitif alınız; işaretiyle yazınız.)", "What is the velocity of the body, in m/s? (Take +x as positive; give the sign.)", "Wie groß ist die Geschwindigkeit des Körpers in m/s? (+x positiv; mit Vorzeichen.)"),
          solution: L3("Eşit sürelerde konum eşit miktarda değiştiği için hız sabittir: v = Δx / Δt = ({xb} − {xa}) / ({=ts+3*dt:1} − {ts}) = {v} m/s{if:v < 0| (eksi işaret: cisim −x yönünde gidiyor)|}.",
            "The position changes by equal amounts in equal times, so the velocity is constant: v = Δx / Δt = ({xb} − {xa}) / ({=ts+3*dt:1} − {ts}) = {v} m/s{if:v < 0| (minus sign: the body moves in the −x direction)|}.",
            "In gleichen Zeiten ändert sich der Ort um gleiche Beträge, die Geschwindigkeit ist also konstant: v = Δx / Δt = ({xb} − {xa}) / ({=ts+3*dt:1} − {ts}) = {v} m/s{if:v < 0| (Minuszeichen: der Körper bewegt sich in −x-Richtung)|}.") },
        { kind: "number", points: 2, unit: "m", answer: "x0", decimals: 2,
          text: L3("Cismin t = 0 anındaki konumu kaç m'dir?", "What was the position of the body at t = 0, in m?", "Wo befand sich der Körper zur Zeit t = 0, in m?"),
          solution: L3("Tablonun ilk sütunundan geriye doğru: x₀ = x − v · t = {xa} − ({v}) · {ts} = {x0} m.", "Working back from the first column of the table: x₀ = x − v · t = {xa} − ({v}) · {ts} = {x0} m.", "Von der ersten Tabellenspalte zurückgerechnet: x₀ = x − v · t = {xa} − ({v}) · {ts} = {x0} m.") },
        { kind: "number", points: 1, unit: "m", answer: "xT", decimals: 2,
          text: L3("Cisim aynı hızla giderse t = {tL} s anında konumu kaç m olur?", "If the body keeps the same velocity, what is its position at t = {tL} s, in m?", "Wo ist der Körper zur Zeit t = {tL} s, wenn er die gleiche Geschwindigkeit beibehält, in m?"),
          solution: L3("x = x₀ + v · t = {x0} + ({v}) · {tL} = {xT} m.", "x = x₀ + v · t = {x0} + ({v}) · {tL} = {xT} m.", "x = x₀ + v · t = {x0} + ({v}) · {tL} = {xT} m.") },
        { kind: "number", points: 2, unit: "s", answer: "tx", decimals: 1,
          text: L3("Cisim hangi anda (t kaç s iken) " + "{xL} m konumundaki işaret noktasına varır?", "At what time t, in s, does the body reach the marker at {xL} m?", "Zu welcher Zeit t in s erreicht der Körper die Markierung bei {xL} m?"),
          partial: [{ points: 1, text: L3("x₀ + v · t = x<sub>L</sub> denklemini kurar.", "Sets up x₀ + v · t = x<sub>L</sub>.", "Stellt x₀ + v · t = x<sub>L</sub> auf.") }],
          solution: L3("{x0} + ({v}) · t = {xL} → t = ({xL} − {x0}) / ({v}) = {tx} s.", "{x0} + ({v}) · t = {xL} → t = ({xL} − {x0}) / ({v}) = {tx} s.", "{x0} + ({v}) · t = {xL} → t = ({xL} − {x0}) / ({v}) = {tx} s.") },
        { kind: "text", points: 3,
          text: L3("Hareketin konum–zaman bağıntısını (matematiksel modelini) yazınız. x–t grafiğinin biçimini, eğiminin ve eksenleri kestiği noktanın anlamını açıklayınız.", "Write the position–time relation (mathematical model) of the motion. Describe the shape of the x–t graph and explain the meaning of its slope and of its intercept.", "Gib die Ort-Zeit-Beziehung (das mathematische Modell) der Bewegung an. Beschreibe die Form des x-t-Graphen und erkläre die Bedeutung seiner Steigung und seines Achsenabschnitts."),
          model: L3("x = {x0} {if:v < 0|−|+} {=abs(v):2} · t (x metre, t saniye). x–t grafiği bir doğrudur; eğimi hızdır ({v} m/s, {if:v > 0|pozitif: cisim +x yönünde gidiyor|negatif: cisim −x yönünde gidiyor}). Doğrunun konum eksenini kestiği değer, t = 0 anındaki konumdur ({x0} m{if:x0 < 0|, yani cisim başlangıçta 0 noktasının −x tarafındaydı|}).",
            "x = {x0} {if:v < 0|−|+} {=abs(v):2} · t (x in metres, t in seconds). The x–t graph is a straight line; its slope is the velocity ({v} m/s, {if:v > 0|positive: the body moves in the +x direction|negative: the body moves in the −x direction}). The value where the line crosses the position axis is the position at t = 0 ({x0} m{if:x0 < 0|, so at the start the body was on the −x side of point 0|}).",
            "x = {x0} {if:v < 0|−|+} {=abs(v):2} · t (x in Metern, t in Sekunden). Der x-t-Graph ist eine Gerade; ihre Steigung ist die Geschwindigkeit ({v} m/s, {if:v > 0|positiv: der Körper bewegt sich in +x-Richtung|negativ: der Körper bewegt sich in −x-Richtung}). Der Schnittpunkt mit der Ortsachse ist der Ort zur Zeit t = 0 ({x0} m{if:x0 < 0|, der Körper war also anfangs auf der −x-Seite von Punkt 0|})."),
          rubric: [
            { points: 1, text: L3("x = x₀ + v · t modelini sayılarla doğru yazar.", "Writes the model x = x₀ + v · t correctly with numbers.", "Schreibt das Modell x = x₀ + v · t richtig mit Zahlen.") },
            { points: 1, text: L3("Grafiğin doğru olduğunu ve eğimin hız olduğunu (işaretiyle) açıklar.", "Explains that the graph is a straight line whose slope is the velocity (with sign).", "Erklärt, dass der Graph eine Gerade ist, deren Steigung die Geschwindigkeit ist (mit Vorzeichen).") },
            { points: 1, text: L3("Konum eksenini kestiği noktanın başlangıç konumu olduğunu söyler.", "States that the intercept on the position axis is the initial position.", "Sagt, dass der Achsenabschnitt der Anfangsort ist.") },
          ] },
      ],
      scenarios: [
        { // k1 robot süpürge koridorda
          vars: { v: { values: [0.2, 0.25, 0.4] }, x0: { values: [1, 1.5, 2] }, ts: { values: [2, 4] }, dt: { values: [2, 4] }, tL: { values: [30, 40] }, xL: { values: [8, 10, 12] }, ...TV },
          where: tk,
          figure: ktab({ ad: ["kapı", "door", "Tür"], ciz: (s, f, x, y) => s.add(f.circle(x, y - 6, 9, "obj"), f.circle(x + 3, y - 9, 2)) }),
          text: X((w) => w("Bir koridorun başına konum ekseninin 0 noktası işaretlenmiş, koridor boyunca +x yönü seçilmiştir. Koridorda düz bir çizgi üzerinde giden robot süpürgenin konumu bir kamerayla ölçülüyor ve tabloya yazılıyor; ölçüm, robot çalışmaya başladıktan bir süre sonra başlamıştır (t = 0, robotun çalışmaya başladığı andır). Koridorun sonundaki kapı {xL} m konumundadır (şekil). Aşağıdaki soruları cevaplayınız.",
            "Point 0 of a position axis is marked at the beginning of a corridor, and +x is chosen along the corridor. The position of a robot vacuum moving in a straight line along the corridor is measured with a camera and written in the table; the measurement started some time after the robot was switched on (t = 0 is the moment it was switched on). The door at the end of the corridor is at {xL} m (figure). Answer the questions.",
            "Am Anfang eines Flurs ist der Punkt 0 einer Ortsachse markiert, +x zeigt den Flur entlang. Der Ort eines Saugroboters, der geradlinig durch den Flur fährt, wird mit einer Kamera gemessen und in die Tabelle geschrieben; die Messung begann einige Zeit nach dem Einschalten (t = 0 ist der Einschaltmoment). Die Tür am Ende des Flurs liegt bei {xL} m (Abbildung). Beantworte die Fragen.")),
        },
        { // k2 oyuncak tren istasyona dönüyor (v < 0)
          vars: { v: { values: [-0.2, -0.25, -0.3] }, x0: { values: [3, 4, 4.5] }, ts: { values: [1, 2] }, dt: { values: [1, 2] }, tL: { values: [6, 8] }, xL: { values: [0.5, 1] }, ...TV },
          where: [...tk, "xT > xL"],
          figure: ktab({ ad: ["istasyon", "station", "Bahnhof"], ciz: (s, f, x, y) => s.add(f.rect(x - 14, y - 14, 28, 10, "obj", 2), f.circle(x - 8, y - 2, 2.5), f.circle(x + 8, y - 2, 2.5)) }),
          text: X((w) => w("Düz bir oyuncak rayının bir ucu konum ekseninin 0 noktası seçilmiştir. Ray üzerinde sabit hızla giden oyuncak trenin konumları, kronometre çalıştırıldıktan (t = 0) bir süre sonra ölçülmeye başlanmış ve tabloya yazılmıştır. Oyuncak istasyon {xL} m konumundadır (şekil). Aşağıdaki soruları cevaplayınız.",
            "One end of a straight toy track is chosen as point 0 of the position axis. The positions of a toy train moving at constant velocity along the track were measured from some time after the stopwatch was started (t = 0) and written in the table. The toy station is at {xL} m (figure). Answer the questions.",
            "Ein Ende eines geraden Spielzeuggleises ist als Punkt 0 der Ortsachse gewählt. Die Orte eines Spielzeugzugs, der mit konstanter Geschwindigkeit fährt, wurden einige Zeit nach dem Start der Stoppuhr (t = 0) gemessen und in die Tabelle geschrieben. Der Spielzeugbahnhof liegt bei {xL} m (Abbildung). Beantworte die Fragen.")),
        },
        { // k3 havalimanında yürüyen yol üzerinde duran yolcu
          vars: { v: { values: [0.5, 0.6, 0.75] }, x0: { values: [2, 3] }, ts: { values: [4, 5] }, dt: { values: [4, 5] }, tL: { values: [30, 40] }, xL: { values: [45, 50, 60] }, ...TV },
          where: [...tk, "xT < xL"],
          figure: ktab({ ad: ["bant sonu", "end of walkway", "Bandende"], ciz: (s, f, x, y) => s.add(f.circle(x, y - 24, 3.5, "obj"), f.line(x, y - 20, x, y - 9), f.line(x, y - 9, x - 4, y), f.line(x, y - 9, x + 4, y), f.rect(x + 5, y - 10, 7, 10, "obj", 1)) }),
          text: X((w) => w("Bir havalimanında yatay yürüyen yolun girişi konum ekseninin 0 noktası, bandın hareket yönü +x seçilmiştir. Valiziyle bandın üstünde hiç yürümeden duran bir yolcunun konumları, bir kronometre çalıştırıldıktan (t = 0) bir süre sonra kameradan okunarak tabloya yazılmıştır. Bandın sonu {xL} m konumundadır (şekil). Aşağıdaki soruları cevaplayınız.",
            "At an airport the entrance of a horizontal moving walkway is chosen as point 0 and the direction of the belt as +x. A passenger stands still on the belt with a suitcase; the passenger's positions, read from a camera some time after a stopwatch was started (t = 0), are written in the table. The end of the walkway is at {xL} m (figure). Answer the questions.",
            "Auf einem Flughafen ist der Anfang eines waagerechten Laufbands der Punkt 0, die Laufrichtung des Bands ist +x. Ein Fluggast steht mit Koffer still auf dem Band; seine Orte wurden einige Zeit nach dem Start einer Stoppuhr (t = 0) von einer Kamera abgelesen und in die Tabelle geschrieben. Das Bandende liegt bei {xL} m (Abbildung). Beantworte die Fragen.")),
        },
        { // k4 golf arabası (x0 < 0)
          vars: { v: { values: [3, 4, 5] }, x0: { values: [-20, -15, -10] }, ts: { values: [2, 3] }, dt: { values: [2] }, tL: { values: [12, 15] }, xL: { values: [60, 80, 100] }, ...TV },
          where: [...tk, "xT < xL"],
          figure: ktab({ ad: ["bayrak", "flag", "Fahne"], ciz: (s, f, x, y) => s.add(f.rect(x - 13, y - 14, 26, 9, "obj", 2), f.line(x - 9, y - 14, x - 9, y - 24), f.line(x - 11, y - 24, x + 9, y - 24), f.circle(x - 7, y - 3, 3), f.circle(x + 7, y - 3, 3)) }),
          text: X((w) => w("Bir golf sahasında kulüp binasının önü konum ekseninin 0 noktası, sahaya doğru olan yön +x seçilmiştir. Düz bir yolda sabit hızla giden golf arabası, kronometre çalıştırıldığı anda (t = 0) kulüp binasının gerisindeki otoparktaydı. Arabanın sonraki konumları tabloda verilmiştir. Bayraklı delik {xL} m konumundadır (şekil). Aşağıdaki soruları cevaplayınız.",
            "On a golf course the front of the clubhouse is point 0 of the position axis and the direction towards the course is +x. A golf cart moving at constant velocity on a straight path was in the car park behind the clubhouse when the stopwatch was started (t = 0). Its later positions are given in the table. The hole with the flag is at {xL} m (figure). Answer the questions.",
            "Auf einem Golfplatz ist die Vorderseite des Clubhauses der Punkt 0 der Ortsachse, die Richtung zum Platz ist +x. Ein Golfwagen, der auf einem geraden Weg mit konstanter Geschwindigkeit fährt, stand beim Start der Stoppuhr (t = 0) auf dem Parkplatz hinter dem Clubhaus. Seine späteren Orte stehen in der Tabelle. Das Loch mit der Fahne liegt bei {xL} m (Abbildung). Beantworte die Fragen.")),
        },
        { // k5 bisikletli başlangıca dönüyor (v < 0)
          vars: { v: { values: [-4, -5, -6] }, x0: { values: [120, 150, 180] }, ts: { values: [3, 5] }, dt: { values: [2, 3] }, tL: { values: [10, 15] }, xL: { values: [20, 30] }, ...TV },
          where: [...tk, "xT > xL"],
          figure: ktab({ ad: ["köprü", "bridge", "Brücke"], ciz: (s, f, x, y) => s.add(f.simge("bike", x, y - 12)) }),
          text: X((w) => w("Düz bir sahil yolunda yolun başındaki çeşme konum ekseninin 0 noktası seçilmiştir. Çeşmeye doğru sabit hızla dönen bir bisikletlinin konumları, kronometre çalıştırıldıktan (t = 0) bir süre sonra ölçülmüş ve tabloya yazılmıştır. Yol üzerindeki köprü {xL} m konumundadır (şekil). Aşağıdaki soruları cevaplayınız.",
            "On a straight seaside road the fountain at the start of the road is chosen as point 0 of the position axis. A cyclist riding back towards the fountain at constant velocity had their positions measured from some time after the stopwatch was started (t = 0); the values are in the table. The bridge on the road is at {xL} m (figure). Answer the questions.",
            "Auf einer geraden Uferstraße ist der Brunnen am Anfang der Straße der Punkt 0 der Ortsachse. Die Orte einer Person, die mit konstanter Geschwindigkeit zum Brunnen zurückradelt, wurden einige Zeit nach dem Start der Stoppuhr (t = 0) gemessen und in die Tabelle geschrieben. Die Brücke an der Straße liegt bei {xL} m (Abbildung). Beantworte die Fragen.")),
        },
      ],
    });
  }
  // ---------- 4) Hızlanma yolunun yeterliliği (FİZ.10.1.2) ----------
  {
    // Yol şeridi: başlangıçta cisim (v₀ oku), şeridin sonuna kadar L ölçüsü (240 px), sonda bitiş çizgisi.
    // o: {zemin: (s, f, x1, x2, y), ciz: (s, f, x, y) cisim, son: [tr, en, de] bitiş noktasının adı}
    const serit = (o) => (v, f) => {
      const s = f.svg(340, 130), x1 = 52, x2 = 292, y = 66;
      o.zemin(s, f, x1, x2, y);
      s.add(f.line(x2, y + (o.ust || -38), x2, y + 12, "ln thick"), f.text(x2, y - 48, FC(f, o.son[0], o.son[1], o.son[2]), { cls: "b", halo: true }));
      o.ciz(s, f, x1, y);
      if (v.v0k > 0) s.add(f.arrow(x1 + 24, y - 46, x1 + 60, y - 46, "thin", 6), f.text(x1 + 64, y - 46, "v₀ = " + f.$("v0k") + " km/h", { cls: "mut", a: "start", halo: true }));
      else s.add(f.text(x1 + 26, y - 46, FC(f, "durgun", "at rest", "in Ruhe"), { cls: "mut", a: "start", halo: true }));
      s.add(f.line(x1, y + 14, x1, y + 40, "dash"), f.line(x2, y + 14, x2, y + 40, "dash"), f.dimH(x1, x2, y + 36, "L = " + f.$("Lp") + " m", true, true));
      return s;
    };
    const HV = { v0: "v0k / 3.6", v: "vk / 3.6", t: "(vk - v0k) / 3.6 / a", Lr: "((vk / 3.6) * (vk / 3.6) - (v0k / 3.6) * (v0k / 3.6)) / (2 * a)", am: "((vk / 3.6) * (vk / 3.6) - (v0k / 3.6) * (v0k / 3.6)) / (2 * Lp)", em: "1 + floor(Lr / Lp)" };
    const hk = [isInt("10 * v"), isInt("10 * t"), isInt("10 * Lr"), isInt("100 * am"), "abs(Lr - Lp) > 0.001", "Lr < 2 * Lp"];

    QB.add({
      id: "yazili-hareket-hizlanma-yolu-yeterlilik", subject: "fizik", topic: "hareket", grade: 10, level: 2,
      aile: "aile103", outcome: "FİZ.10.1.2",
      type: "yazili",
      parts: [
        { kind: "number", points: 1, unit: "m/s", answer: "v", decimals: 1,
          text: L3("Ulaşılması gereken {vk} km/h sürat kaç m/s'dir?", "What is the required speed of {vk} km/h in m/s?", "Wie viel m/s sind die geforderten {vk} km/h?"),
          solution: L3("1 m/s = 3,6 km/h olduğundan v = {vk} / 3,6 = {v} m/s{if:v0k > 0| (benzer biçimde v₀ = {v0k} / 3,6 = {v0} m/s)|}.", "Since 1 m/s = 3.6 km/h, v = {vk} / 3.6 = {v} m/s{if:v0k > 0| (likewise v₀ = {v0k} / 3.6 = {v0} m/s)|}.", "Da 1 m/s = 3,6 km/h, ist v = {vk} / 3,6 = {v} m/s{if:v0k > 0| (ebenso v₀ = {v0k} / 3,6 = {v0} m/s)|}.") },
        { kind: "number", points: 2, unit: "s", answer: "t", decimals: 1,
          text: L3("Bu sürate kaç saniyede ulaşılır?", "How many seconds does it take to reach this speed?", "Nach wie vielen Sekunden wird dieses Tempo erreicht?"),
          solution: L3("a = Δv / Δt → t = (v − v₀) / a = ({v} − {v0}) / {a} = {t} s.", "a = Δv / Δt → t = (v − v₀) / a = ({v} − {v0}) / {a} = {t} s.", "a = Δv / Δt → t = (v − v₀) / a = ({v} − {v0}) / {a} = {t} s.") },
        { kind: "number", points: 2, unit: "m", answer: "Lr", decimals: 1,
          text: L3("Bu sürede alınan yol kaç m'dir?", "What distance is covered in this time, in m?", "Welche Strecke wird in dieser Zeit zurückgelegt, in m?"),
          partial: [{ points: 1, text: L3("Ortalama hız (v₀ + v) / 2 ya da v² = v₀² + 2 · a · Δx bağıntısını kullanır.", "Uses the average velocity (v₀ + v) / 2 or v² = v₀² + 2 · a · Δx.", "Verwendet die mittlere Geschwindigkeit (v₀ + v) / 2 oder v² = v₀² + 2 · a · Δx.") }],
          solution: L3("Δx = (v₀ + v) / 2 · t = ({v0} + {v}) / 2 · {t} = {Lr} m.", "Δx = (v₀ + v) / 2 · t = ({v0} + {v}) / 2 · {t} = {Lr} m.", "Δx = (v₀ + v) / 2 · t = ({v0} + {v}) / 2 · {t} = {Lr} m.") },
        { kind: "select", points: 1,
          text: L3("{Lp} m uzunluğundaki yol, bu ivmeyle hedef sürate ulaşmak için yeterli midir?", "Is the {Lp} m long stretch enough to reach the target speed with this acceleration?", "Reicht die {Lp} m lange Strecke, um mit dieser Beschleunigung das Zieltempo zu erreichen?"),
          options: [L3("Yeterlidir", "Yes, it is enough", "Ja, sie reicht"), L3("Yeterli değildir", "No, it is not enough", "Nein, sie reicht nicht")], answer: "em",
          solution: L3("Gereken yol {Lr} m, var olan yol {Lp} m: {if:em == 1|{Lr} < {Lp} olduğundan yol yeterlidir ({=Lp-Lr:1} m pay kalır).|{Lr} > {Lp} olduğundan yol yetmez ({=Lr-Lp:1} m eksik).}", "Required distance {Lr} m, available {Lp} m: {if:em == 1|since {Lr} < {Lp}, it is enough ({=Lp-Lr:1} m to spare).|since {Lr} > {Lp}, it is not enough ({=Lr-Lp:1} m short).}", "Benötigt {Lr} m, vorhanden {Lp} m: {if:em == 1|da {Lr} < {Lp}, reicht sie ({=Lp-Lr:1} m Reserve).|da {Lr} > {Lp}, reicht sie nicht (es fehlen {=Lr-Lp:1} m).}") },
        { kind: "number", points: 2, unit: "m/s²", answer: "am", decimals: 2,
          text: L3("Hedef sürate tam yolun sonunda ulaşılabilmesi için ivme en az kaç m/s² olmalıdır?", "What is the smallest acceleration, in m/s², that reaches the target speed exactly at the end of the stretch?", "Welche Beschleunigung in m/s² ist mindestens nötig, damit das Zieltempo genau am Ende der Strecke erreicht wird?"),
          solution: L3("v² = v₀² + 2 · a · L → a = (v² − v₀²) / (2 · L) = ({v}² − {v0}²) / (2 · {Lp}) = {am} m/s².", "v² = v₀² + 2 · a · L → a = (v² − v₀²) / (2 · L) = ({v}² − {v0}²) / (2 · {Lp}) = {am} m/s².", "v² = v₀² + 2 · a · L → a = (v² − v₀²) / (2 · L) = ({v}² − {v0}²) / (2 · {Lp}) = {am} m/s².") },
        { kind: "text", points: 2,
          text: L3("Aynı ivmeyle hedef sürat iki katına çıkarılsaydı gereken yol nasıl değişirdi? {if:v0k > 0|Başlangıç süratinin büyük olmasının gereken yola etkisini de açıklayınız.|Hareketli bir başlangıcın (v₀ > 0) gereken yola etkisini de açıklayınız.}", "How would the required distance change if the target speed were doubled with the same acceleration? {if:v0k > 0|Also explain how a larger starting speed affects the required distance.|Also explain how a moving start (v₀ > 0) would affect the required distance.}", "Wie würde sich die nötige Strecke ändern, wenn das Zieltempo bei gleicher Beschleunigung verdoppelt würde? {if:v0k > 0|Erkläre auch, wie ein größeres Anfangstempo die nötige Strecke beeinflusst.|Erkläre auch, wie ein fliegender Start (v₀ > 0) die nötige Strecke beeinflussen würde.}"),
          model: L3("Gereken yol (v² − v₀²) / (2 · a) ile bulunur; yol süratle doğru orantılı değil, süratin karesiyle artar. {if:v0k > 0|v₀ sabit kalırsa v'nin iki katına çıkması yolu dört katından biraz daha fazla artırır (v₀ = 0 olsaydı tam 4 kat olurdu).|Durgun başlangıçta v iki katına çıkarsa yol 4 katına çıkar.} Başlangıç sürati büyüdükçe v² − v₀² küçülür; aynı ivmeyle daha kısa yol yeter.",
            "The required distance is (v² − v₀²) / (2 · a); it is not proportional to the speed but grows with its square. {if:v0k > 0|With v₀ unchanged, doubling v makes the distance a little more than four times as long (with v₀ = 0 it would be exactly 4 times).|From rest, doubling v makes the distance 4 times as long.} The larger the starting speed, the smaller v² − v₀², so a shorter stretch is enough with the same acceleration.",
            "Die nötige Strecke ist (v² − v₀²) / (2 · a); sie wächst nicht proportional zum Tempo, sondern mit seinem Quadrat. {if:v0k > 0|Bei gleichem v₀ wird die Strecke bei doppeltem v etwas mehr als viermal so lang (mit v₀ = 0 genau viermal).|Aus dem Stand wird die Strecke bei doppeltem v viermal so lang.} Je größer das Anfangstempo, desto kleiner v² − v₀²; bei gleicher Beschleunigung reicht eine kürzere Strecke."),
          rubric: [
            { points: 1, text: L3("Yolun süratin karesiyle arttığını (yaklaşık 4 kat) söyler.", "States that the distance grows with the square of the speed (about 4 times).", "Sagt, dass die Strecke mit dem Quadrat des Tempos wächst (etwa viermal).") },
            { points: 1, text: L3("Büyük başlangıç süratinin gereken yolu kısalttığını açıklar.", "Explains that a larger starting speed shortens the required distance.", "Erklärt, dass ein größeres Anfangstempo die nötige Strecke verkürzt.") },
          ] },
      ],
      scenarios: [
        { // k1 otoyola bağlantı yolundan katılma
          vars: { v0k: { values: [36, 54] }, vk: { values: [90, 108] }, a: { values: [1.5, 2, 2.5] }, Lp: { values: [100, 120, 150, 200] }, ...HV },
          where: hk,
          figure: serit({ son: ["şerit sonu", "end of lane", "Spurende"], ust: -14,
            zemin: (s, f, x1, x2, y) => s.add(f.line(10, y - 36, 330, y - 36), f.line(10, y + 12, x2, y + 12), f.line(x2, y + 12, x2 + 30, y - 14), f.line(10, y - 14, 330, y - 14, "dash")),
            ciz: (s, f, x, y) => s.add(f.simge("car", x, y + 2)) }),
          text: X((w) => w("Bir otomobil, otoyola bağlanan yolun hızlanma şeridine {v0k} km/h süratle giriyor. Sürücü, otoyoldaki trafiğe güvenle katılabilmek için şeridin sonuna gelmeden {vk} km/h sürate ulaşmak istiyor. Otomobil, düz ve yatay şeritte {a} m/s² sabit ivmeyle hızlanıyor; hızlanma şeridinin uzunluğu {Lp} m'dir (şekil). Aşağıdaki soruları cevaplayınız.",
            "A car enters the acceleration lane of a motorway slip road at {v0k} km/h. To merge safely with the motorway traffic, the driver wants to reach {vk} km/h before the end of the lane. The car speeds up with a constant acceleration of {a} m/s² on the straight, level lane; the acceleration lane is {Lp} m long (figure). Answer the questions.",
            "Ein Auto fährt mit {v0k} km/h auf den Beschleunigungsstreifen einer Autobahnauffahrt. Um sich sicher in den Verkehr einzufädeln, will die Fahrerin vor dem Ende des Streifens {vk} km/h erreichen. Das Auto beschleunigt auf dem geraden, ebenen Streifen konstant mit {a} m/s²; der Beschleunigungsstreifen ist {Lp} m lang (Abbildung). Beantworte die Fragen.")),
        },
        { // k2 elektrikli scooter, kavşağa kadar
          vars: { v0k: { values: [0] }, vk: { values: [18, 21.6, 25.2] }, a: { values: [0.5, 0.8, 1] }, Lp: { values: [20, 25, 30, 40] }, ...HV },
          where: hk,
          figure: serit({ son: ["yaya geçidi", "crossing", "Überweg"],
            zemin: (s, f, x1, x2, y) => { s.add(f.ground(10, 330, y + 12)); for (let xx = x2 + 6; xx < 330; xx += 10) s.add(f.rect(xx, y + 8, 5, 4, "obj")); },
            ciz: (s, f, x, y) => s.add(f.line(x - 14, y + 4, x + 12, y + 4, "ln thick"), f.line(x + 10, y + 4, x + 14, y - 22, "ln"), f.line(x + 8, y - 22, x + 20, y - 22), f.circle(x - 12, y + 8, 4, "obj"), f.circle(x + 12, y + 8, 4, "obj")) }),
          text: X((w) => w("Bisiklet yolunda duran bir elektrikli scooter, yeşil ışık yanınca durgun hâlden {a} m/s² sabit ivmeyle hızlanmaya başlıyor. Sürücü, bir sonraki yaya geçidine gelmeden {vk} km/h sürate ulaşmayı planlıyor; yaya geçidine kadarki düz ve yatay yolun uzunluğu {Lp} m'dir (şekil). Aşağıdaki soruları cevaplayınız.",
            "An electric scooter standing on a bike lane starts from rest when the light turns green and speeds up with a constant acceleration of {a} m/s². The rider plans to reach {vk} km/h before the next pedestrian crossing; the straight, level path up to the crossing is {Lp} m long (figure). Answer the questions.",
            "Ein E-Scooter steht auf einem Radweg und fährt bei Grün aus dem Stand mit der konstanten Beschleunigung {a} m/s² an. Der Fahrer will vor dem nächsten Fußgängerüberweg {vk} km/h erreichen; der gerade, ebene Weg bis zum Überweg ist {Lp} m lang (Abbildung). Beantworte die Fragen.")),
        },
        { // k3 velodromda bisikletli (atak)
          vars: { v0k: { values: [18, 36] }, vk: { values: [54, 64.8] }, a: { values: [0.5, 0.8, 1] }, Lp: { values: [100, 120, 150, 200] }, ...HV },
          where: hk,
          figure: serit({ son: ["sprint çizgisi", "sprint line", "Sprintlinie"],
            zemin: (s, f, x1, x2, y) => s.add(f.line(10, y + 12, 330, y + 12, "ln thick"), f.line(10, y + 18, 330, y + 18, "thin")),
            ciz: (s, f, x, y) => s.add(f.simge("bike", x, y), f.circle(x - 2, y - 24, 4.5, "obj"), f.line(x - 2, y - 20, x - 2, y - 7)) }),
          text: X((w) => w("Velodromdaki bir yarışta bisikletli, pistin düz bölümüne {v0k} km/h süratle giriyor ve sprint çizgisine kadar {a} m/s² sabit ivmeyle hızlanarak {vk} km/h sürate ulaşmak istiyor. Düz bölümün sprint çizgisine kadarki uzunluğu {Lp} m'dir (şekil; pistin bu bölümünü düz ve yatay kabul ediniz). Aşağıdaki soruları cevaplayınız.",
            "In a velodrome race a cyclist enters the straight at {v0k} km/h and wants to reach {vk} km/h by the sprint line, speeding up with a constant acceleration of {a} m/s². The straight is {Lp} m long up to the sprint line (figure; treat this part of the track as straight and level). Answer the questions.",
            "Bei einem Bahnradrennen fährt eine Fahrerin mit {v0k} km/h auf die Gerade und will bis zur Sprintlinie mit der konstanten Beschleunigung {a} m/s² auf {vk} km/h kommen. Die Gerade ist bis zur Sprintlinie {Lp} m lang (Abbildung; diesen Teil der Bahn als gerade und eben betrachten). Beantworte die Fragen.")),
        },
        { // k4 yük treni ana hatta katılma
          vars: { v0k: { values: [18, 36] }, vk: { values: [72, 90] }, a: { values: [0.2, 0.25] }, Lp: { values: [1000, 1200, 1500] }, ...HV },
          where: hk,
          figure: serit({ son: ["makas", "switch", "Weiche"],
            zemin: (s, f, x1, x2, y) => { s.add(f.line(10, y + 12, 330, y + 12, "ln thick")); for (let xx = 14; xx < 330; xx += 12) s.add(f.rect(xx, y + 13, 7, 3, "obj")); },
            ciz: (s, f, x, y) => s.add(f.rect(x - 34, y - 12, 26, 18, "obj", 1), f.rect(x - 4, y - 16, 28, 22, "obj", 2), f.circle(x - 28, y + 8, 3.5, "obj"), f.circle(x - 14, y + 8, 3.5, "obj"), f.circle(x + 2, y + 8, 3.5, "obj"), f.circle(x + 18, y + 8, 3.5, "obj")) }),
          text: X((w) => w("Bir yük treni, istasyondaki yan hattan {v0k} km/h süratle çıkıyor. Ana hatta güvenle katılabilmesi için makasa gelmeden {vk} km/h sürate ulaşması gerekiyor. Tren, düz ve yatay hatta {a} m/s² sabit ivmeyle hızlanıyor; makasa kadarki hat {Lp} m uzunluğundadır (şekil). Aşağıdaki soruları cevaplayınız.",
            "A freight train leaves the siding of a station at {v0k} km/h. To join the main line safely it must reach {vk} km/h before the switch. The train speeds up with a constant acceleration of {a} m/s² on the straight, level track; the track up to the switch is {Lp} m long (figure). Answer the questions.",
            "Ein Güterzug verlässt das Nebengleis eines Bahnhofs mit {v0k} km/h. Um sicher auf die Hauptstrecke zu wechseln, muss er vor der Weiche {vk} km/h erreichen. Der Zug beschleunigt auf dem geraden, ebenen Gleis konstant mit {a} m/s²; bis zur Weiche sind es {Lp} m (Abbildung). Beantworte die Fragen.")),
        },
        { // k5 hızlı yolcu feribotu limandan çıkış
          vars: { v0k: { values: [0] }, vk: { values: [36, 54] }, a: { values: [0.4, 0.5] }, Lp: { values: [100, 120, 150, 200, 250] }, ...HV },
          where: hk,
          figure: serit({ son: ["liman ağzı", "harbour mouth", "Hafeneinfahrt"],
            zemin: (s, f, x1, x2, y) => s.add(f.rect(0, y + 4, 340, 12, "liq"), f.rect(0, y - 10, 14, 26, "obj"), f.rect(x2 + 6, y - 4, 40, 20, "obj")),
            ciz: (s, f, x, y) => s.add(f.poly([[x - 28, y - 6], [x + 26, y - 6], [x + 18, y + 8], [x - 22, y + 8]], "obj"), f.rect(x - 14, y - 16, 22, 10, "obj", 2)) }),
          text: X((w) => w("Hızlı bir yolcu feribotu, iskeleden ayrıldıktan sonra limanın içindeki düz rotada durgun hâlden {a} m/s² sabit ivmeyle hızlanıyor. Kaptan, liman ağzından çıkmadan servis sürati olan {vk} km/h'e ulaşmak istiyor; başlangıç noktasından liman ağzına kadarki uzaklık {Lp} m'dir (şekil). Aşağıdaki soruları cevaplayınız.",
            "After leaving the pier, a fast passenger ferry starts from rest on a straight course inside the harbour and speeds up with a constant acceleration of {a} m/s². The captain wants to reach the service speed of {vk} km/h before passing the harbour mouth; the distance from the starting point to the harbour mouth is {Lp} m (figure). Answer the questions.",
            "Eine schnelle Passagierfähre legt ab und beschleunigt im Hafen auf geradem Kurs aus der Ruhe konstant mit {a} m/s². Der Kapitän will vor der Hafeneinfahrt die Reisegeschwindigkeit von {vk} km/h erreichen; vom Startpunkt bis zur Hafeneinfahrt sind es {Lp} m (Abbildung). Beantworte die Fragen.")),
        },
      ],
    });
  }
  // ---------- 5) Konum–t² grafiğiyle sabit ivmenin bulunması (FİZ.10.1.3) ----------
  {
    // Üstte başlangıç sahnesi (t = 0'da durgun cisim, hareket yönü), altta ölçüm tablosu (t ve x; x birimi kurguya göre cm ya da m).
    // o: {zemin: (s, f, y), ciz: (s, f, x, y) cisim}
    const xt2 = (o) => (v, f) => {
      const s = f.svg(340, 150), y = 52, T = [1, 2, 3, 4].map((i) => i * v.dt), Xs = T.map((t) => (v.a * t * t * v.u) / 2);
      o.zemin(s, f, y);
      o.ciz(s, f, 70, y);
      s.add(f.line(70, y + 4, 70, y + 22, "dash"), f.text(70, y + 32, "x = 0", { cls: "mut", halo: true }), f.text(112, y - 30, FC(f, "t = 0: durgun", "t = 0: at rest", "t = 0: in Ruhe"), { cls: "mut", a: "start", halo: true }), f.arrow(250, y - 30, 300, y - 30, "thin", 6), f.text(304, y - 30, "+x", { cls: "mut", a: "start" }));
      s.add(f.table(15, 94, [70, 60, 60, 60, 60], 24, [["t (s)", ...T.map((t) => f.n(t))], [v.u > 1 ? "x (cm)" : "x (m)", ...Xs.map((x) => f.n(x, 2))]]));
      return s;
    };
    const XV = { k: "a / 2", v4: "a * 4 * dt", xP: "a * tP * tP / 2", x1: "a * dt * dt * u / 2", x4: "8 * a * dt * dt * u" };
    const xk = [isInt("100 * x1"), isInt("100 * v4"), isInt("100 * xP"), "tP > 4 * dt"];

    QB.add({
      id: "yazili-hareket-konum-t-kare-dogrusallastirma", subject: "fizik", topic: "hareket", grade: 10, level: 3,
      aile: "aile103", outcome: "FİZ.10.1.3",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "m/s²", answer: "k", decimals: 3,
          text: L3("Tablodaki verilerle konum–(zaman)² grafiği çizilirse grafiğin eğimi kaç m/s² olur?", "If a position–(time)² graph is drawn from the table, what is its slope in m/s²?", "Welche Steigung in m/s² hat der Ort-(Zeit)²-Graph, der aus der Tabelle gezeichnet wird?"),
          partial: [{ points: 1, text: L3("t² değerlerini hesaplayıp x'e karşı bir doğru elde eder.", "Computes the t² values and obtains a straight line against x.", "Berechnet die t²-Werte und erhält eine Gerade mit x.") }],
          solution: L3("{if:u > 1|Konumları metreye çeviririz (÷ 100). |}t² değerleri: {=dt*dt:4}; {=4*dt*dt:4}; {=9*dt*dt:4}; {=16*dt*dt:4} s². x / t² her sütunda aynıdır, yani noktalar başlangıçtan geçen bir doğru üzerindedir: eğim = Δx / Δ(t²) = {=x4/u:4} / {=16*dt*dt:4} = {k} m/s².",
            "{if:u > 1|Convert the positions to metres (÷ 100). |}t² values: {=dt*dt:4}; {=4*dt*dt:4}; {=9*dt*dt:4}; {=16*dt*dt:4} s². x / t² is the same in every column, so the points lie on a straight line through the origin: slope = Δx / Δ(t²) = {=x4/u:4} / {=16*dt*dt:4} = {k} m/s².",
            "{if:u > 1|Die Orte in Meter umrechnen (÷ 100). |}t²-Werte: {=dt*dt:4}; {=4*dt*dt:4}; {=9*dt*dt:4}; {=16*dt*dt:4} s². x / t² ist in jeder Spalte gleich, die Punkte liegen also auf einer Ursprungsgeraden: Steigung = Δx / Δ(t²) = {=x4/u:4} / {=16*dt*dt:4} = {k} m/s².") },
        { kind: "number", points: 2, unit: "m/s²", answer: "a", decimals: 2,
          text: L3("Cismin ivmesi kaç m/s²'dir?", "What is the acceleration of the body, in m/s²?", "Wie groß ist die Beschleunigung des Körpers in m/s²?"),
          solution: L3("Durgun başlayan sabit ivmeli harekette x = ½ · a · t²; x–t² grafiğinin eğimi ½ · a'dır: a = 2 · {k} = {a} m/s².", "For uniformly accelerated motion from rest x = ½ · a · t²; the slope of the x–t² graph is ½ · a: a = 2 · {k} = {a} m/s².", "Für gleichmäßig beschleunigte Bewegung aus der Ruhe gilt x = ½ · a · t²; die Steigung des x-t²-Graphen ist ½ · a: a = 2 · {k} = {a} m/s².") },
        { kind: "number", points: 1, unit: "m/s", answer: "v4", decimals: 2,
          text: L3("t = {=4*dt:2} s anında cismin sürati kaç m/s'dir?", "What is the speed of the body at t = {=4*dt:2} s, in m/s?", "Wie groß ist das Tempo des Körpers zur Zeit t = {=4*dt:2} s in m/s?"),
          solution: L3("v = a · t = {a} · {=4*dt:2} = {v4} m/s.", "v = a · t = {a} · {=4*dt:2} = {v4} m/s.", "v = a · t = {a} · {=4*dt:2} = {v4} m/s.") },
        { kind: "number", points: 2, unit: "m", answer: "xP", decimals: 2,
          text: L3("İvme değişmezse t = {tP} s anında cismin konumu kaç m olur?", "If the acceleration stays the same, what is the position of the body at t = {tP} s, in m?", "Wo ist der Körper zur Zeit t = {tP} s, wenn die Beschleunigung gleich bleibt, in m?"),
          solution: L3("Modelden: x = {k} · t² = {k} · {tP}² = {xP} m.", "From the model: x = {k} · t² = {k} · {tP}² = {xP} m.", "Aus dem Modell: x = {k} · t² = {k} · {tP}² = {xP} m.") },
        { kind: "text", points: 3,
          text: L3("Bu hareketin x–t grafiği neden doğru değildir de x–t² grafiği doğrudur? Tablodan, ivmenin sabit olduğunu grafik çizmeden nasıl anlayabilirsiniz?", "Why is the x–t graph of this motion not a straight line, while the x–t² graph is? How can you tell from the table, without drawing a graph, that the acceleration is constant?", "Warum ist der x-t-Graph dieser Bewegung keine Gerade, der x-t²-Graph aber schon? Wie erkennt man an der Tabelle ohne Graph, dass die Beschleunigung konstant ist?"),
          model: L3("Sürat sürekli arttığı için eşit sürelerde alınan yol artar; x–t grafiğinin eğimi (hız) büyür, grafik yukarı doğru kıvrılan bir eğridir. Model x = ½ · a · t² olduğundan x, t² ile doğru orantılıdır; x–t² grafiği başlangıçtan geçen ve eğimi ½ · a olan bir doğrudur. Tabloda süre 1, 2, 3, 4 katına çıktığında konum 1, 4, 9, 16 katına çıkıyor ({if:u > 1|{=x1:2} cm; {=4*x1:2} cm; {=9*x1:2} cm; {=x4:2} cm|{=x1:2} m; {=4*x1:2} m; {=9*x1:2} m; {=x4:2} m}); ya da ardışık aralıklarda alınan yollar 1 : 3 : 5 : 7 oranındadır. Bu, sabit ivmenin göstergesidir.",
            "Because the speed keeps increasing, the distance covered in equal times grows; the slope of the x–t graph (the velocity) increases, so the graph is an upward-curving curve. Since the model is x = ½ · a · t², x is proportional to t²; the x–t² graph is a straight line through the origin with slope ½ · a. In the table, when the time becomes 1, 2, 3, 4 times as large, the position becomes 1, 4, 9, 16 times as large ({if:u > 1|{=x1:2} cm; {=4*x1:2} cm; {=9*x1:2} cm; {=x4:2} cm|{=x1:2} m; {=4*x1:2} m; {=9*x1:2} m; {=x4:2} m}); equivalently, the distances in successive intervals are in the ratio 1 : 3 : 5 : 7. This shows the acceleration is constant.",
            "Da das Tempo ständig zunimmt, wächst die in gleichen Zeiten zurückgelegte Strecke; die Steigung des x-t-Graphen (die Geschwindigkeit) nimmt zu, der Graph ist eine nach oben gekrümmte Kurve. Da das Modell x = ½ · a · t² lautet, ist x proportional zu t²; der x-t²-Graph ist eine Ursprungsgerade mit der Steigung ½ · a. In der Tabelle wird der Ort beim 1-, 2-, 3-, 4-fachen der Zeit 1-, 4-, 9-, 16-mal so groß ({if:u > 1|{=x1:2} cm; {=4*x1:2} cm; {=9*x1:2} cm; {=x4:2} cm|{=x1:2} m; {=4*x1:2} m; {=9*x1:2} m; {=x4:2} m}); gleichwertig verhalten sich die Strecken aufeinanderfolgender Intervalle wie 1 : 3 : 5 : 7. Das zeigt die konstante Beschleunigung."),
          rubric: [
            { points: 1, text: L3("x–t grafiğinin eğri olmasını artan hıza bağlar.", "Links the curved x–t graph to the increasing velocity.", "Verknüpft den gekrümmten x-t-Graphen mit der zunehmenden Geschwindigkeit.") },
            { points: 1, text: L3("x = ½ · a · t² modelinden x–t²'nin doğru (eğim ½ · a) olduğunu açıklar.", "Explains from x = ½ · a · t² that x–t² is a straight line (slope ½ · a).", "Erklärt aus x = ½ · a · t², dass x-t² eine Gerade ist (Steigung ½ · a).") },
            { points: 1, text: L3("1 : 4 : 9 : 16 (ya da 1 : 3 : 5 : 7) oranını tablodan gösterir.", "Shows the 1 : 4 : 9 : 16 (or 1 : 3 : 5 : 7) pattern in the table.", "Zeigt das Muster 1 : 4 : 9 : 16 (oder 1 : 3 : 5 : 7) in der Tabelle.") },
          ] },
      ],
      scenarios: [
        { // k1 hava rayı + ip–makara
          vars: { u: { values: [100] }, a: { values: [0.2, 0.4, 0.6, 0.8] }, dt: { values: [0.5] }, tP: { values: [2.5, 3] }, ...XV },
          where: xk,
          figure: xt2({ zemin: (s, f, y) => s.add(f.rect(20, y + 2, 270, 8, "obj", 2), f.circle(300, y + 2, 8), f.line(300, y + 10, 300, y + 26), f.rect(294, y + 26, 12, 9, "obj")),
            ciz: (s, f, x, y) => s.add(f.poly([[x - 20, y + 2], [x + 20, y + 2], [x + 12, y - 12], [x - 12, y - 12]], "obj"), f.line(x + 20, y - 4, 292, y - 4, "thin")) }),
          text: X((w) => w("Yatay bir hava rayındaki kızak, makaradan geçen bir ipin ucuna asılı küçük bir ağırlıkla çekiliyor. Kızak t = 0 anında x = 0 konumundan durgun hâlden bırakılıyor; konumu, video analiziyle her {dt} s'de bir ölçülüp tabloya yazılıyor (şekil). Aşağıdaki soruları cevaplayınız.",
            "A glider on a horizontal air track is pulled by a small weight hanging from a string over a pulley. The glider is released from rest at x = 0 at t = 0; its position is measured every {dt} s by video analysis and written in the table (figure). Answer the questions.",
            "Ein Gleiter auf einer waagerechten Luftkissenbahn wird von einem kleinen Gewicht an einer Schnur über eine Rolle gezogen. Der Gleiter wird bei t = 0 an der Stelle x = 0 aus der Ruhe losgelassen; sein Ort wird per Videoanalyse alle {dt} s gemessen und in die Tabelle geschrieben (Abbildung). Beantworte die Fragen.")),
        },
        { // k2 otobüs durakta kalkış (video)
          vars: { u: { values: [1] }, a: { values: [1, 1.2, 1.5] }, dt: { values: [1] }, tP: { values: [6, 8] }, ...XV },
          where: xk,
          figure: xt2({ zemin: (s, f, y) => s.add(f.ground(16, 330, y + 12)),
            ciz: (s, f, x, y) => s.add(f.rect(x - 30, y - 16, 60, 22, "obj", 3), f.line(x - 24, y - 9, x + 24, y - 9, "thin"), f.circle(x - 18, y + 8, 4, "obj"), f.circle(x + 18, y + 8, 4, "obj")) }),
          text: X((w) => w("Bir şehir içi otobüsü, düz ve yatay bir caddedeki duraktan kalkıyor. Durağın kamerasından alınan görüntüde otobüsün konumu, kalkış anından (t = 0, x = 0) başlayarak her {dt} s'de bir okunmuş ve tabloya yazılmıştır (şekil). Aşağıdaki soruları cevaplayınız.",
            "A city bus pulls away from a stop on a straight, level street. In the stop's camera footage the position of the bus was read every {dt} s from the moment of departure (t = 0, x = 0) and written in the table (figure). Answer the questions.",
            "Ein Stadtbus fährt an einer Haltestelle auf einer geraden, ebenen Straße an. Auf den Bildern der Haltestellenkamera wurde der Ort des Busses ab dem Anfahren (t = 0, x = 0) alle {dt} s abgelesen und in die Tabelle geschrieben (Abbildung). Beantworte die Fragen.")),
        },
        { // k3 pilli oyuncak araba (cm)
          vars: { u: { values: [100] }, a: { values: [0.3, 0.4, 0.6] }, dt: { values: [0.5] }, tP: { values: [3, 4] }, ...XV },
          where: xk,
          figure: xt2({ zemin: (s, f, y) => s.add(f.line(16, y + 12, 330, y + 12), f.line(16, y + 16, 330, y + 16, "thin")),
            ciz: (s, f, x, y) => s.add(f.simge("car", x, y - 1)) }),
          text: X((w) => w("Pilli bir oyuncak araba, sınıftaki düz ve yatay bir masanın üzerinde durgun hâlden harekete başlıyor. Öğrenciler arabanın konumunu, harekete başladığı andan (t = 0, x = 0) itibaren her {dt} s'de bir telefon videosundan ölçüp tabloya yazıyor (şekil). Aşağıdaki soruları cevaplayınız.",
            "A battery-powered toy car starts from rest on a straight, level classroom table. The students measure its position from a phone video every {dt} s from the moment it starts (t = 0, x = 0) and write it in the table (figure). Answer the questions.",
            "Ein batteriebetriebenes Spielzeugauto fährt auf einem geraden, ebenen Tisch im Klassenzimmer aus der Ruhe an. Die Schülerinnen und Schüler messen seinen Ort ab dem Start (t = 0, x = 0) alle {dt} s aus einem Handyvideo und schreiben ihn in die Tabelle (Abbildung). Beantworte die Fragen.")),
        },
        { // k4 manevra yapan yük treni
          vars: { u: { values: [1] }, a: { values: [0.1, 0.12, 0.15] }, dt: { values: [5] }, tP: { values: [30, 40] }, ...XV },
          where: xk,
          figure: xt2({ zemin: (s, f, y) => { s.add(f.line(16, y + 12, 330, y + 12, "ln thick")); for (let xx = 20; xx < 330; xx += 12) s.add(f.rect(xx, y + 13, 7, 3, "obj")); },
            ciz: (s, f, x, y) => s.add(f.rect(x - 40, y - 12, 34, 18, "obj", 1), f.rect(x - 2, y - 16, 30, 22, "obj", 2), f.circle(x - 34, y + 8, 3.5, "obj"), f.circle(x - 12, y + 8, 3.5, "obj"), f.circle(x + 4, y + 8, 3.5, "obj"), f.circle(x + 22, y + 8, 3.5, "obj")) }),
          text: X((w) => w("Bir lojistik merkezinde manevra yapan yük treni, düz ve yatay bir hatta durgun hâlden harekete geçiyor. Hattın kenarındaki işaret direkleri yardımıyla lokomotifin konumu, harekete geçtiği andan (t = 0, x = 0) itibaren her {dt} s'de bir belirlenip tabloya yazılmıştır (şekil). Aşağıdaki soruları cevaplayınız.",
            "At a logistics centre a shunting freight train starts from rest on a straight, level track. Using marker posts beside the track, the position of the locomotive was found every {dt} s from the moment it started (t = 0, x = 0) and written in the table (figure). Answer the questions.",
            "In einem Logistikzentrum setzt sich ein rangierender Güterzug auf einem geraden, ebenen Gleis aus der Ruhe in Bewegung. Mithilfe von Markierungspfosten am Gleis wurde der Ort der Lok ab dem Anfahren (t = 0, x = 0) alle {dt} s bestimmt und in die Tabelle geschrieben (Abbildung). Beantworte die Fragen.")),
        },
        { // k5 kalkış koşusundaki uçak (video)
          vars: { u: { values: [1] }, a: { values: [2, 2.5, 3] }, dt: { values: [2] }, tP: { values: [12, 14] }, ...XV },
          where: xk,
          figure: xt2({ zemin: (s, f, y) => s.add(f.rect(16, y + 10, 314, 6, "obj"), f.line(30, y + 13, 320, y + 13, "dash")),
            ciz: (s, f, x, y) => s.add(f.poly([[x - 34, y - 4], [x + 26, y - 4], [x + 36, y + 2], [x + 26, y + 6], [x - 30, y + 6]], "obj"), f.poly([[x - 30, y - 4], [x - 38, y - 20], [x - 28, y - 20], [x - 18, y - 4]], "obj"), f.line(x - 4, y + 6, x - 4, y + 10), f.line(x + 20, y + 6, x + 20, y + 10)) }),
          text: X((w) => w("Bir yolcu uçağı, pistin başında durgun hâldeyken kalkış koşusuna başlıyor. Kontrol kulesinden çekilen videoda uçağın konumu, harekete başladığı andan (t = 0, x = 0) itibaren her {dt} s'de bir okunup tabloya yazılmıştır (şekil; pist düz ve yataydır). Aşağıdaki soruları cevaplayınız.",
            "An airliner standing at the start of the runway begins its take-off run. In a video taken from the control tower the position of the aircraft was read every {dt} s from the moment it started (t = 0, x = 0) and written in the table (figure; the runway is straight and level). Answer the questions.",
            "Ein Verkehrsflugzeug steht am Pistenanfang und beginnt seinen Startlauf. In einem Video vom Kontrollturm wurde der Ort des Flugzeugs ab dem Losrollen (t = 0, x = 0) alle {dt} s abgelesen und in die Tabelle geschrieben (Abbildung; die Piste ist gerade und eben). Beantworte die Fragen.")),
        },
      ],
    });
  }
})();
