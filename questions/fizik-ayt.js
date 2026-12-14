// FİZİK · 11. ve 12. sınıf (AYT) çoktan seçmeli sorular
// Tüm sorular ve çözümler bu proje için özgün olarak yazılmıştır.
// level: 1 = kolay, 2 = orta, 3 = zor.  g = 10 m/s².  Gerekli yerlerde π = 3 alınır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const SINCOS = T(
    "(sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8; g = 10 m/s²)",
    "(sin 37° = cos 53° = 0.6; sin 53° = cos 37° = 0.8; g = 10 m/s²)",
    "(sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8; g = 10 m/s²)",
  );
  const add = (t) => QB.add({ subject: "fizik", ...t });

  // ===================== 11. sınıf: Kuvvet ve hareket =====================

  add({
    id: "fiz11-vektor-bileske", topic: "vektor", grade: 11, level: 1,
    vars: { k: { min: 1, max: 4 }, s: { values: [1, 2] }, a: "k * pick(s, 3, 5)", b: "k * pick(s, 4, 12)", c: "k * pick(s, 5, 13)" },
    answer: "c", unit: "N",
    distractors: ["a + b", "b - a", "(a + b) / 2", "c + k"],
    text: T(
      "Aynı noktaya etki eden F<sub>1</sub> = {a} N ve F<sub>2</sub> = {b} N büyüklüğündeki iki kuvvet arasındaki açı 90°'dir. Bu kuvvetlerin bileşkesinin büyüklüğü kaç N'dir?",
      "Two forces F<sub>1</sub> = {a} N and F<sub>2</sub> = {b} N act on the same point at 90° to each other. What is the magnitude of their resultant in newtons?",
      "Zwei Kräfte F<sub>1</sub> = {a} N und F<sub>2</sub> = {b} N greifen im selben Punkt unter 90° zueinander an. Wie groß ist der Betrag der resultierenden Kraft in Newton?"),
    // Kurgular: dik iki vektörün bileşkesi (Pisagor üçlüleri); büyüklük türü (yer değiştirme, hız, kuvvet), istenen ve şekil değişir.
    scenarios: [
      {}, // 1: dik iki kuvvetin bileşkesi (ana şablon)
      { // 2: yürüyüşçünün yer değiştirmesi
        unit: "m",
        distractors: ["a + b", "b - a", "(a + b) / 2", "c + k", "a * b / c"],
        text: T(
          "Bir yürüyüşçü düz bir arazide önce {a} m kuzeye, sonra {b} m doğuya yürüyor. Yürüyüşçünün başlangıç noktasına göre yer değiştirmesinin büyüklüğü kaç m'dir?",
          "A hiker on flat ground walks {a} m north and then {b} m east. What is the magnitude of the hiker's displacement from the starting point, in metres?",
          "Eine Wanderin geht auf ebenem Gelände erst {a} m nach Norden, dann {b} m nach Osten. Wie groß ist der Betrag ihrer Verschiebung vom Startpunkt in Metern?"),
        figure: (v, f) => {
          const s = f.svg(260, 170);
          const k = 110 / Math.max(v.a, v.b);
          s.add(f.arrow(40, 150, 40, 150 - v.a * k, "acc"), f.arrow(40, 150 - v.a * k, 40 + v.b * k, 150 - v.a * k, "acc"), f.dashed(40, 150, 40 + v.b * k, 150 - v.a * k), f.dot(40, 150, 3));
          s.add(f.text(30, 150 - v.a * k / 2, f.$("a") + " m", { cls: "mut", size: 10, a: "end" }), f.text(40 + v.b * k / 2, 136 - v.a * k, f.$("b") + " m", { cls: "mut", size: 10 }), f.text(232, 20, "K ↑", { cls: "mut", size: 10 }));
          return s;
        },
        steps: {
          tr: ["Kuzey ve doğu yer değiştirmeleri birbirine diktir.", "|Δr| = √({a}² + {b}²) = √{=a*a+b*b}.", "= {c} m (yol {=a+b} m'dir, ama yer değiştirme değildir)."],
          en: ["The north and east displacements are perpendicular.", "|Δr| = √({a}² + {b}²) = √{=a*a+b*b}.", "= {c} m (the path length is {=a+b} m, but that is not the displacement)."],
          de: ["Die Verschiebungen nach Norden und Osten stehen senkrecht.", "|Δr| = √({a}² + {b}²) = √{=a*a+b*b}.", "= {c} m (der Weg ist {=a+b} m, aber das ist nicht die Verschiebung)."],
        },
      },
      { // 3: yan rüzgârda uçan uçak; yere göre sürat
        vars: { k: { min: 2, max: 6 }, s: { values: [1, 2] }, a: "10 * k * pick(s, 4, 12)", b: "10 * k * pick(s, 3, 5)", c: "10 * k * pick(s, 5, 13)" },
        unit: "km/h",
        distractors: ["a + b", "a - b", "(a + b) / 2", "a", "c + 10"],
        text: T(
          "Bir uçak, havaya göre {a} km/h süratle tam kuzeye doğru burnunu tutarak uçuyor. Bu sırada doğuya doğru {b} km/h süratle esen sabit bir rüzgâr vardır. Uçağın yere göre süratinin büyüklüğü kaç km/h'tir?",
          "An aeroplane points due north and flies at {a} km/h relative to the air. A steady wind blows towards the east at {b} km/h. What is the magnitude of the plane's velocity relative to the ground, in km/h?",
          "Ein Flugzeug fliegt mit {a} km/h relativ zur Luft, die Nase genau nach Norden. Ein gleichmäßiger Wind weht mit {b} km/h nach Osten. Wie groß ist der Betrag der Geschwindigkeit relativ zum Boden in km/h?"),
        figure: (v, f) => {
          const s = f.svg(260, 170);
          s.add(f.arrow(60, 150, 60, 40, "acc"), f.arrow(60, 40, 150, 40, "acc"), f.arrow(60, 150, 150, 40, "ln"), f.text(52, 96, f.$("a") + " km/h", { cls: "mut", size: 10, a: "end" }), f.text(105, 30, f.$("b") + " km/h", { cls: "mut", size: 10 }), f.text(200, 120, f.t({ tr: "rüzgâr →", en: "wind →", de: "Wind →" }), { cls: "mut", size: 10 }));
          return s;
        },
        steps: {
          tr: ["Yere göre hız = uçağın havaya göre hızı + rüzgârın hızı (vektörel).", "İki hız birbirine diktir: υ = √({a}² + {b}²).", "υ = {c} km/h."],
          en: ["Velocity relative to ground = velocity relative to air + wind velocity (vectors).", "The two are perpendicular: υ = √({a}² + {b}²).", "υ = {c} km/h."],
          de: ["Geschwindigkeit relativ zum Boden = Geschwindigkeit relativ zur Luft + Windgeschwindigkeit (vektoriell).", "Beide stehen senkrecht: υ = √({a}² + {b}²).", "υ = {c} km/h."],
        },
      },
      { // 4: oyuncak sandığını dik iplerle çeken iki çocuk; bileşkeden ikinci kuvvet
        answer: "b",
        distractors: ["c - a", "c + a", "(c + a) / 2", "a", "c"],
        text: T(
          "İki çocuk, yatay zemindeki bir oyuncak sandığını birbirine dik iki iple çekiyor. Birinci çocuğun ipteki kuvveti {a} N, iki kuvvetin bileşkesi {c} N olduğuna göre ikinci çocuğun ipteki kuvveti kaç N'dir?",
          "Two children pull a toy chest on level ground with two ropes perpendicular to each other. The first child pulls with {a} N and the resultant of the two forces is {c} N. With what force, in newtons, does the second child pull?",
          "Zwei Kinder ziehen eine Spielzeugkiste auf ebenem Boden mit zwei zueinander senkrechten Seilen. Das erste Kind zieht mit {a} N, die resultierende Kraft beträgt {c} N. Mit welcher Kraft in Newton zieht das zweite Kind?"),
        figure: (v, f) => {
          const s = f.svg(260, 200);
          s.add(f.rect(40, 140, 40, 30, "obj", 3), f.arrow(80, 155, 200, 155, "acc"), f.arrow(60, 140, 60, 54, "acc"), f.text(140, 145, f.$("a") + " N", { cls: "mut", size: 10 }), f.text(70, 96, "?", { cls: "b", a: "start" }), f.insan(220, 170, ""), f.insan(60, 50, ""));
          return s;
        },
        steps: {
          tr: ["Dik iki kuvvette: R² = F₁² + F₂².", "F₂² = {c}² − {a}² = {=c*c} − {=a*a} = {=b*b}.", "F₂ = {b} N."],
          en: ["For perpendicular forces: R² = F₁² + F₂².", "F₂² = {c}² − {a}² = {=c*c} − {=a*a} = {=b*b}.", "F₂ = {b} N."],
          de: ["Für senkrechte Kräfte: R² = F₁² + F₂².", "F₂² = {c}² − {a}² = {=c*c} − {=a*a} = {=b*b}.", "F₂ = {b} N."],
        },
      },
      { // 5: kızağı dik iplerle çeken iki köpek; bileşkenin açısının tanjantı
        answer: "b / a", unit: "", decimals: 2,
        vars: { k: { min: 1, max: 4 }, s: { values: [1, 2, 3, 4] }, a: "k * pick(s, 3, 5, 4, 12)", b: "k * pick(s, 4, 12, 3, 5)", c: "k * pick(s, 5, 13, 5, 13)" },
        distractors: ["a / b", "a / c", "b / c", "c / a", "(a + b) / c"],
        text: T(
          "Karla kaplı yatay zeminde bir kızak, birbirine dik iki iple iki köpek tarafından çekiliyor. K köpeğinin ipteki kuvveti {a} N, L köpeğininki {b} N'dir. Bileşke kuvvetin K'nin ipiyle yaptığı α açısının tanjantı (tan α) kaçtır?",
          "On level snow a sledge is pulled by two dogs with two ropes perpendicular to each other. Dog K pulls with {a} N and dog L with {b} N. What is the tangent of the angle α between the resultant force and K's rope (tan α)?",
          "Auf ebenem Schnee wird ein Schlitten von zwei Hunden mit zwei zueinander senkrechten Leinen gezogen. Hund K zieht mit {a} N, Hund L mit {b} N. Wie groß ist der Tangens des Winkels α zwischen resultierender Kraft und K's Leine (tan α)?"),
        figure: (v, f) => {
          const s = f.svg(260, 170);
          s.add(f.rect(30, 120, 44, 16, "obj", 4), f.arrow(74, 128, 210, 128, "acc"), f.arrow(52, 120, 52, 20, "acc"), f.arrow(74, 120, 190, 40, "ln"), f.text(214, 120, "K", { cls: "b", a: "start" }), f.text(58, 22, "L", { cls: "b", a: "start" }), f.text(110, 118, "α", { size: 11 }));
          return s;
        },
        steps: {
          tr: ["Bileşke, kenarları {a} N ve {b} N olan dikdörtgenin köşegenidir.", "K'nin ipiyle yaptığı açı için karşı / komşu: tan α = F_L / F_K.", "tan α = {b} / {a} = {=b/a:2}."],
          en: ["The resultant is the diagonal of the rectangle with sides {a} N and {b} N.", "For the angle with K's rope, opposite / adjacent: tan α = F_L / F_K.", "tan α = {b} / {a} = {=b/a:2}."],
          de: ["Die Resultierende ist die Diagonale des Rechtecks mit den Seiten {a} N und {b} N.", "Für den Winkel zu K's Leine Gegen- durch Ankathete: tan α = F_L / F_K.", "tan α = {b} / {a} = {=b/a:2}."],
        },
      },
    ],

  });

  add({
    id: "fiz11-bagil-hiz", topic: "vektor", grade: 11, level: 1,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { vK: { values: [10, 15, 20, 25] }, vL: { values: [5, 10, 15, 20, 30] }, same: { values: [0, 1] } },
    where: "vK != vL",
    answer: "if(same, abs(vL - vK), vL + vK)", unit: "m/s",
    distractors: ["if(same, vL + vK, abs(vL - vK))", "vL", "vK", "(vK + vL) / 2"],
    text: T(
      "Doğrusal bir yolda K aracı {vK} m/s, L aracı {vL} m/s sabit hızlarla {if:same|aynı yönde|zıt yönlerde} gidiyor. K aracındaki bir gözlemci, L aracının hızının büyüklüğünü kaç m/s olarak ölçer?",
      "On a straight road car K moves at {vK} m/s and car L at {vL} m/s, {if:same|in the same direction|in opposite directions}. What speed does an observer in K measure for L, in m/s?",
      "Auf einer geraden Straße fährt Auto K mit {vK} m/s und Auto L mit {vL} m/s {if:same|in dieselbe Richtung|in entgegengesetzte Richtungen}. Welchen Geschwindigkeitsbetrag misst ein Beobachter in K für L, in m/s?"),
    // Kurgular: doğrusal harekette bağıl hız; bağlam, istenen (bağıl sürat, geçiş süresi, aradaki uzaklık, diğerinin sürati) ve şekil değişir.
    scenarios: [
      {}, // 1: iki araç, bağıl sürat (ana şablon)
      { // 2: paralel raylarda iki tren; yolcunun gördüğü sürat (km/h)
        vars: { vK: { values: [60, 80, 90, 100] }, vL: { values: [40, 50, 70, 120] }, same: { values: [0, 1] } },
        unit: "km/h",
        text: T(
          "Paralel iki rayda K treni {vK} km/h, L treni {vL} km/h sabit süratlerle {if:same|aynı yönde|zıt yönlerde} gidiyor. K trenindeki bir yolcu, L treninin süratini kaç km/h olarak görür?",
          "On parallel tracks train K moves at {vK} km/h and train L at {vL} km/h, {if:same|in the same direction|in opposite directions}. What speed does a passenger in K see for train L, in km/h?",
          "Auf parallelen Gleisen fährt Zug K mit {vK} km/h und Zug L mit {vL} km/h {if:same|in dieselbe Richtung|in entgegengesetzte Richtungen}. Welche Geschwindigkeit sieht ein Fahrgast in K für Zug L, in km/h?"),
        figure: (v, f) => {
          const s = f.svg(300, 100);
          s.add(f.line(10, 40, 290, 40, "thin"), f.line(10, 84, 290, 84, "thin"), f.rect(40, 22, 90, 16, "obj", 3), f.text(85, 30, "K", { size: 10 }), f.arrow(140, 30, 176, 30, "acc"), f.rect(160, 66, 90, 16, "liq", 3), f.text(205, 74, "L", { size: 10 }), v.same ? f.arrow(256, 74, 290, 74, "acc") : f.arrow(154, 74, 120, 74, "acc"));
          return s;
        },
        steps: {
          tr: ["L'nin K'ye göre hızı: υ_LK = υ_L − υ_K (vektörel).", "{if:same|Aynı yönde: {=max(vL,vK)} − {=min(vL,vK)} = {=abs(vL-vK)}|Zıt yönde: {vL} + {vK} = {=vL+vK}} km/h.", "Yolcu L'yi {if:same|{=abs(vL-vK)}|{=vL+vK}} km/h ile hareket ediyor görür."],
          en: ["Velocity of L relative to K: υ_LK = υ_L − υ_K (vectors).", "{if:same|Same direction: {=max(vL,vK)} − {=min(vL,vK)} = {=abs(vL-vK)}|Opposite directions: {vL} + {vK} = {=vL+vK}} km/h.", "The passenger sees L moving at {if:same|{=abs(vL-vK)}|{=vL+vK}} km/h."],
          de: ["Geschwindigkeit von L relativ zu K: υ_LK = υ_L − υ_K (vektoriell).", "{if:same|Gleiche Richtung: {=max(vL,vK)} − {=min(vL,vK)} = {=abs(vL-vK)}|Entgegengesetzt: {vL} + {vK} = {=vL+vK}} km/h.", "Der Fahrgast sieht L mit {if:same|{=abs(vL-vK)}|{=vL+vK}} km/h."],
        },
      },
      { // 3: hızlı trenin yanından geçen yük treni; pencereden geçiş süresi
        vars: { vK: { values: [20, 25, 30] }, vL: { values: [10, 15, 40, 50] }, same: { values: [0, 1] }, Lb: { values: [150, 200, 300, 400] }, w: "if(same, abs(vL - vK), vL + vK)" },
        where: ["Lb % w == 0"],
        answer: "Lb / w", unit: "s",
        distractors: ["Lb / if(same, vL + vK, abs(vL - vK))", "Lb / vL", "Lb / vK", "2 * Lb / (vK + vL)", "Lb / w / 2"],
        text: T(
          "Paralel raylarda K treni {vK} m/s, {Lb} m uzunluğundaki L yük treni {vL} m/s sabit süratlerle {if:same|aynı yönde|zıt yönlerde} gidiyor. K trenindeki bir yolcunun penceresinin önünden L treninin tamamı kaç saniyede geçer?",
          "On parallel tracks train K moves at {vK} m/s and freight train L, {Lb} m long, at {vL} m/s, {if:same|in the same direction|in opposite directions}. How many seconds does it take the whole of train L to pass the window of a passenger in K?",
          "Auf parallelen Gleisen fährt Zug K mit {vK} m/s und der {Lb} m lange Güterzug L mit {vL} m/s {if:same|in dieselbe Richtung|in entgegengesetzte Richtungen}. In wie vielen Sekunden zieht der ganze Zug L am Fenster eines Fahrgasts in K vorbei?"),
        figure: (v, f) => {
          const s = f.svg(300, 110);
          s.add(f.line(10, 40, 290, 40, "thin"), f.line(10, 84, 290, 84, "thin"), f.rect(60, 22, 60, 16, "obj", 3), f.rect(96, 25, 8, 8, "thin"), f.arrow(130, 30, 166, 30, "acc"), f.rect(110, 66, 160, 16, "liq", 3), f.dimH(110, 270, 100, f.$("Lb") + " m", false), v.same ? f.arrow(276, 74, 296, 74, "acc") : f.arrow(104, 74, 80, 74, "acc"));
          return s;
        },
        steps: {
          tr: ["Yolcuya göre L'nin sürati: {if:same|{=max(vL,vK)} − {=min(vL,vK)} = {w}|{vL} + {vK} = {w}} m/s.", "Yolcuya göre L'nin tamamı {Lb} m yol alarak geçer.", "t = {Lb} / {w} = {=Lb/w} s."],
          en: ["Speed of L relative to the passenger: {if:same|{=max(vL,vK)} − {=min(vL,vK)} = {w}|{vL} + {vK} = {w}} m/s.", "Relative to the passenger the whole of L moves {Lb} m.", "t = {Lb} / {w} = {=Lb/w} s."],
          de: ["Geschwindigkeit von L relativ zum Fahrgast: {if:same|{=max(vL,vK)} − {=min(vL,vK)} = {w}|{vL} + {vK} = {w}} m/s.", "Relativ zum Fahrgast legt der ganze Zug {Lb} m zurück.", "t = {Lb} / {w} = {=Lb/w} s."],
        },
      },
      { // 4: kanalda iki tekne; belli süre sonra aradaki uzaklık
        vars: { vK: { values: [2, 3, 4] }, vL: { values: [1, 5, 6] }, same: { values: [0, 1] }, t: { values: [10, 20, 30] }, d: { values: [300, 400, 500] }, w: "if(same, abs(vL - vK), vL + vK)" },
        where: ["d - w * t > 0", "vK != vL"],
        answer: "d - w * t", unit: "m",
        distractors: ["d - if(same, vL + vK, abs(vL - vK)) * t", "d - vL * t", "d + w * t", "w * t", "d - vK * t"],
        text: T(
          "Düz bir kanalda aralarında {d} m uzaklık bulunan K ve L tekneleri, birbirlerine doğru yaklaşacak biçimde konumlanmıştır. K teknesi {vK} m/s, L teknesi {vL} m/s sabit süratlerle {if:same|aynı yönde (K, L'nin arkasından)|zıt yönlerde (birbirine doğru)} gidiyor. {t} s sonra tekneler arasındaki uzaklık kaç m olur? (Tekneler bu sürede yan yana gelmemektedir.)",
          "In a straight canal boats K and L are {d} m apart. K moves at {vK} m/s and L at {vL} m/s, {if:same|in the same direction (K behind L)|in opposite directions (towards each other)}. How far apart are the boats after {t} s, in metres? (They do not draw level in this time.)",
          "In einem geraden Kanal sind die Boote K und L {d} m voneinander entfernt. K fährt mit {vK} m/s, L mit {vL} m/s {if:same|in dieselbe Richtung (K hinter L)|aufeinander zu}. Wie viele Meter sind sie nach {t} s voneinander entfernt? (Sie treffen sich in dieser Zeit nicht.)"),
        figure: (v, f) => {
          const s = f.svg(300, 100);
          s.add(f.su(10, 290, 70), f.tekne(50, 66, "K"), f.tekne(250, 66, "L"), f.arrow(80, 40, 110, 40, "acc"), v.same ? f.arrow(270, 40, 296, 40, "acc") : f.arrow(220, 40, 190, 40, "acc"), f.dimH(50, 250, 92, f.$("d") + " m", false));
          return s;
        },
        steps: {
          tr: ["Aradaki uzaklığın değişim hızı bağıl sürattir: {if:same|{=max(vL,vK)} − {=min(vL,vK)} = {w}|{vL} + {vK} = {w}} m/s.", "{if:same|K, L'den hızlıysa aralık kapanır|Birbirlerine doğru gittikleri için aralık kapanır}: {t} s'de {=w*t} m.", "Kalan uzaklık: {d} − {=w*t} = {=d-w*t} m."],
          en: ["The gap changes at the relative speed: {if:same|{=max(vL,vK)} − {=min(vL,vK)} = {w}|{vL} + {vK} = {w}} m/s.", "The gap closes by {=w*t} m in {t} s.", "Remaining distance: {d} − {=w*t} = {=d-w*t} m."],
          de: ["Der Abstand ändert sich mit der Relativgeschwindigkeit: {if:same|{=max(vL,vK)} − {=min(vL,vK)} = {w}|{vL} + {vK} = {w}} m/s.", "In {t} s schließt sich die Lücke um {=w*t} m.", "Restabstand: {d} − {=w*t} = {=d-w*t} m."],
        },
      },
      { // 5: otoyolda polis radarı aracın içinden; ölçülen bağıl süratten öndeki aracın sürati
        vars: { vK: { values: [20, 25, 30] }, vL: { values: [10, 15, 35, 40] }, same: { values: [1] }, w: "abs(vL - vK)", faster: "if(vL > vK, 1, 0)" },
        answer: "vL", unit: "m/s",
        distractors: ["if(faster, vK - w, vK + w)", "w", "vK + 2 * w", "vK"],
        where: "vK != vL",
        text: T(
          "Otoyolda {vK} m/s sabit süratle giden bir polis aracındaki radar, aynı yönde giden öndeki bir otomobilin polis aracına göre {w} m/s süratle {if:faster|uzaklaştığını|yaklaştığını} ölçüyor. Otomobilin yere göre sürati kaç m/s'dir?",
          "On a motorway the radar in a police car moving at a constant {vK} m/s measures that a car ahead, moving in the same direction, is {if:faster|pulling away|getting closer} at {w} m/s relative to the police car. What is the car's speed relative to the ground, in m/s?",
          "Auf der Autobahn misst das Radar eines Polizeiwagens, der mit konstant {vK} m/s fährt, dass sich ein vorausfahrendes Auto in gleicher Richtung mit {w} m/s relativ zum Polizeiwagen {if:faster|entfernt|nähert}. Wie schnell fährt das Auto relativ zum Boden, in m/s?"),
        figure: (v, f) => {
          const s = f.svg(300, 90);
          s.add(f.ground(10, 290, 76), f.car(40, 74, 46, ""), f.text(63, 40, f.t({ tr: "polis", en: "police", de: "Polizei" }), { cls: "mut", size: 10 }), f.arrow(92, 54, 126, 54, "acc"), f.car(200, 74, 46, ""), f.text(223, 40, "?", { cls: "b" }));
          return s;
        },
        steps: {
          tr: ["Bağıl hız: υ_bağıl = υ_oto − υ_polis.", "{if:faster|Uzaklaşıyorsa otomobil daha hızlıdır: υ_oto = {vK} + {w}|Yaklaşıyorsa otomobil daha yavaştır: υ_oto = {vK} − {w}}.", "υ_oto = {vL} m/s."],
          en: ["Relative velocity: υ_rel = υ_car − υ_police.", "{if:faster|Pulling away means the car is faster: υ_car = {vK} + {w}|Getting closer means the car is slower: υ_car = {vK} − {w}}.", "υ_car = {vL} m/s."],
          de: ["Relativgeschwindigkeit: υ_rel = υ_Auto − υ_Polizei.", "{if:faster|Entfernt es sich, ist das Auto schneller: υ_Auto = {vK} + {w}|Nähert es sich, ist es langsamer: υ_Auto = {vK} − {w}}.", "υ_Auto = {vL} m/s."],
        },
      },
    ],

  });

  add({
    id: "fiz11-bagil-nehir", topic: "vektor", grade: 11, level: 2,
    vars: { vb: { values: [1, 1.5, 2] }, va: { values: [0.5, 1] }, L: { values: [60, 120, 180, 240] }, x: "va * L / vb" },
    where: "x == round(x)",
    answer: "x", unit: "m",
    distractors: ["L", "vb * L / va", "(va + vb) * L / vb", "x / 2"],
    text: T(
      "Genişliği {L} m olan bir nehirde akıntının hızı {va} m/s'dir. Suya göre hızı {vb} m/s olan bir yüzücü, kıyıya dik doğrultuda yüzmeye başlıyor. Yüzücü karşı kıyıya, tam karşısındaki noktadan kaç m uzağa çıkar?",
      "A river is {L} m wide and its current flows at {va} m/s. A swimmer whose speed relative to the water is {vb} m/s heads straight across, perpendicular to the bank. How far downstream from the point directly opposite does the swimmer land, in metres?",
      "Ein Fluss ist {L} m breit, die Strömung hat {va} m/s. Ein Schwimmer mit {vb} m/s relativ zum Wasser schwimmt senkrecht zum Ufer los. Wie viele Meter flussabwärts vom gegenüberliegenden Punkt kommt er an?"),
    // Kurgular: akıntıda karşıya geçiş (hızların vektörel toplamı); geçiş süresi, sürüklenme, yere göre yol, akıntıya karşı yön ve havada yan rüzgâr.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      vars: { vb: { values: [2, 3, 4, 5] }, va: { values: [1, 2, 3] }, L: { values: [60, 120, 180, 240] }, x: "va * L / vb" },
    },
    scenarios: [
      {}, // 1: yüzücü, sürüklenme (ana şablon)
      { // 2: feribot; karşıya geçiş süresi
        vars: { vb: { values: [2, 3, 4, 5] }, va: { values: [1, 2, 3] }, L: { values: [60, 120, 180, 240] }, x: "va * L / vb" },
        where: "L % vb == 0",
        answer: "L / vb", unit: "s",
        distractors: ["L / (vb + va)", "(L + x) / vb", "L / va", "L / sqrt(vb * vb + va * va)", "x / va / 2"],
        text: T(
          "Genişliği {L} m olan bir nehirde akıntının hızı {va} m/s'dir. Suya göre {vb} m/s süratle giden bir feribot, burnunu kıyıya dik doğrultuda tutarak karşıya geçiyor. Feribot karşı kıyıya kaç saniyede ulaşır?",
          "A river is {L} m wide and the current flows at {va} m/s. A ferry moving at {vb} m/s relative to the water crosses with its bow pointing perpendicular to the bank. How many seconds does it take to reach the other bank?",
          "Ein Fluss ist {L} m breit, die Strömung hat {va} m/s. Eine Fähre mit {vb} m/s relativ zum Wasser überquert ihn mit dem Bug senkrecht zum Ufer. In wie vielen Sekunden erreicht sie das andere Ufer?"),
        figure: (v, f) => {
          const s = f.svg(300, 160);
          s.add(f.line(10, 20, 290, 20, "ln thick"), f.line(10, 140, 290, 140, "ln thick"), f.tekne(80, 136, "", 40), f.arrow(80, 120, 80, 70, "acc"), f.arrow(200, 80, 250, 80, "acc"), f.text(225, 70, f.$("va") + " m/s", { cls: "mut", size: 10 }), f.text(88, 96, f.$("vb") + " m/s", { cls: "mut", size: 10, a: "start" }), f.dimV(30, 20, 140, f.$("L") + " m", false));
          return s;
        },
        steps: {
          tr: ["Kıyıya dik hız bileşeni yalnız feribotun suya göre hızıdır: {vb} m/s.", "Akıntı karşıya geçiş süresini değiştirmez; yalnız feribotu sürükler.", "t = {L} / {vb} = {=L/vb} s."],
          en: ["The velocity component perpendicular to the bank is just the ferry's own: {vb} m/s.", "The current does not change the crossing time; it only carries the ferry downstream.", "t = {L} / {vb} = {=L/vb} s."],
          de: ["Die Geschwindigkeitskomponente senkrecht zum Ufer ist nur die der Fähre: {vb} m/s.", "Die Strömung ändert die Überfahrtszeit nicht, sie versetzt nur.", "t = {L} / {vb} = {=L/vb} s."],
        },
      },
      { // 3: kano; yere göre alınan yol (yer değiştirme)
        vars: { p: { values: [1, 2, 3, 4] }, vb: "pick(p, 4, 3, 12, 8)", va: "pick(p, 3, 4, 5, 6)", L: "pick(p, 80, 60, 120, 160)", x: "va * L / vb", D: "sqrt(L * L + x * x)" },
        answer: "D", unit: "m",
        distractors: ["L + x", "L", "x", "L * (vb + va) / vb", "sqrt(L * L - x * x)"],
        where: "D == round(D)",
        text: T(
          "Genişliği {L} m olan bir nehirde akıntının hızı {va} m/s'dir. Suya göre {vb} m/s süratle kürek çeken bir kanocu, kanonun burnunu kıyıya dik tutarak karşı kıyıya geçiyor. Kanonun başlangıç noktasına göre yer değiştirmesinin büyüklüğü kaç m'dir?",
          "A river is {L} m wide and the current flows at {va} m/s. A canoeist paddling at {vb} m/s relative to the water crosses with the bow pointing perpendicular to the bank. What is the magnitude of the canoe's displacement from its starting point, in metres?",
          "Ein Fluss ist {L} m breit, die Strömung hat {va} m/s. Ein Kanute paddelt mit {vb} m/s relativ zum Wasser, den Bug senkrecht zum Ufer. Wie groß ist der Betrag der Verschiebung des Kanus vom Startpunkt in Metern?"),
        figure: (v, f) => {
          const s = f.svg(300, 160);
          s.add(f.line(10, 20, 290, 20, "ln thick"), f.line(10, 140, 290, 140, "ln thick"), f.dot(60, 140, 3), f.dashed(60, 140, 60, 20), f.arrow(60, 140, 180, 22, "ln"), f.arrow(220, 80, 270, 80, "acc"), f.text(245, 70, f.$("va") + " m/s", { cls: "mut", size: 10 }), f.dimV(30, 20, 140, f.$("L") + " m", false));
          return s;
        },
        steps: {
          tr: ["Geçiş süresi t = {L} / {vb} = {=L/vb} s; sürüklenme x = {va} · {=L/vb} = {x} m.", "Yer değiştirme, dik kenarları {L} m ve {x} m olan üçgenin hipotenüsüdür.", "√({L}² + {x}²) = {D} m."],
          en: ["Crossing time t = {L} / {vb} = {=L/vb} s; drift x = {va} · {=L/vb} = {x} m.", "The displacement is the hypotenuse of the right triangle with legs {L} m and {x} m.", "√({L}² + {x}²) = {D} m."],
          de: ["Überfahrtszeit t = {L} / {vb} = {=L/vb} s; Versatz x = {va} · {=L/vb} = {x} m.", "Die Verschiebung ist die Hypotenuse mit den Katheten {L} m und {x} m.", "√({L}² + {x}²) = {D} m."],
        },
      },
      { // 4: yüzme yarışı; tam karşıya çıkmak için akıntıya karşı yönelme, geçiş süresi
        vars: { p: { values: [1, 2, 3, 4] }, vb: "pick(p, 2.5, 2.5, 2, 1.3)", va: "pick(p, 1.5, 2, 1.6, 0.5)", u: "sqrt(vb * vb - va * va)", L: { values: [120, 240, 360] }, T: "L / u" },
        where: "abs(T - round(T)) < 0.000001",
        answer: "T", unit: "s",
        distractors: ["L / vb", "L / (vb - va)", "L / (vb + va)", "L / va", "L / sqrt(vb * vb + va * va)"],
        text: T(
          "Genişliği {L} m olan bir nehirde akıntının hızı {va} m/s'dir. Suya göre {vb} m/s süratle yüzebilen bir yüzücü, karşı kıyıda tam karşısındaki noktaya çıkabilmek için akıntıya karşı uygun bir açıyla yüzüyor. Yüzücü karşı kıyıya kaç saniyede ulaşır?",
          "A river is {L} m wide and the current flows at {va} m/s. A swimmer who can swim at {vb} m/s relative to the water aims upstream at a suitable angle so as to land at the point directly opposite. How many seconds does the crossing take?",
          "Ein Fluss ist {L} m breit, die Strömung hat {va} m/s. Eine Schwimmerin mit {vb} m/s relativ zum Wasser schwimmt schräg gegen die Strömung, um genau gegenüber anzukommen. Wie viele Sekunden dauert die Überquerung?"),
        figure: (v, f) => {
          const s = f.svg(300, 160);
          s.add(f.line(10, 20, 290, 20, "ln thick"), f.line(10, 140, 290, 140, "ln thick"), f.dot(150, 140, 3), f.dot(150, 20, 3), f.arrow(150, 140, 110, 60, "acc"), f.arrow(150, 140, 150, 60, "ln"), f.arrow(210, 100, 260, 100, "acc"), f.text(235, 90, f.$("va") + " m/s", { cls: "mut", size: 10 }), f.dimV(30, 20, 140, f.$("L") + " m", false));
          return s;
        },
        steps: {
          tr: ["Tam karşıya çıkmak için yüzücünün hızının akıntıya paralel bileşeni akıntıyı dengelemelidir: {va} m/s.", "Kıyıya dik bileşen: √({vb}² − {va}²) = {u} m/s.", "t = {L} / {u} = {T} s."],
          en: ["To land directly opposite, the swimmer's velocity component along the river must cancel the current: {va} m/s.", "Component across: √({vb}² − {va}²) = {u} m/s.", "t = {L} / {u} = {T} s."],
          de: ["Um genau gegenüber anzukommen, muss die Komponente längs des Flusses die Strömung ausgleichen: {va} m/s.", "Komponente quer: √({vb}² − {va}²) = {u} m/s.", "t = {L} / {u} = {T} s."],
        },
      },
      { // 5: yan rüzgârda kuzeye yönelen planör; sürüklenme
        vars: { vb: { values: [20, 25, 30, 40] }, va: { values: [5, 8, 10] }, L: { values: [2000, 3000, 4000, 6000] }, x: "va * L / vb" },
        where: "x == round(x)",
        answer: "x", unit: "m",
        distractors: ["L", "vb * L / va", "(va + vb) * L / vb", "x / 2", "va * L / (vb + va)"],
        text: T(
          "Bir planör, havaya göre {vb} m/s süratle burnunu tam kuzeye tutarak uçuyor; bu sırada doğuya doğru {va} m/s süratle esen sabit bir rüzgâr vardır. Planör kuzey doğrultusunda {L} m ilerlediğinde, başlangıçtaki kuzey çizgisinden doğuya doğru kaç m sürüklenmiş olur?",
          "A glider points due north and flies at {vb} m/s relative to the air; a steady wind blows towards the east at {va} m/s. When the glider has advanced {L} m northwards, how far east of its original north line has it drifted, in metres?",
          "Ein Segelflugzeug fliegt mit {vb} m/s relativ zur Luft, die Nase genau nach Norden; ein gleichmäßiger Wind weht mit {va} m/s nach Osten. Wie viele Meter ist es nach Osten abgetrieben, wenn es {L} m nach Norden vorangekommen ist?"),
        figure: (v, f) => {
          const s = f.svg(260, 170);
          s.add(f.dashed(60, 150, 60, 20), f.arrow(60, 150, 60, 70, "acc"), f.arrow(60, 150, 120, 30, "ln"), f.path("M 52 150 l 8 -14 l 8 14 z", "obj"), f.arrow(160, 100, 210, 100, "acc"), f.text(185, 90, f.t({ tr: "rüzgâr", en: "wind", de: "Wind" }) + " " + f.$("va") + " m/s", { cls: "mut", size: 10 }), f.text(220, 20, "K ↑", { cls: "mut", size: 10 }));
          return s;
        },
        steps: {
          tr: ["Kuzeye ilerleme yalnız planörün kendi hızıyla olur: t = {L} / {vb} = {=L/vb} s.", "Bu sürede rüzgâr planörü doğuya taşır: x = {va} · t.", "x = {va} · {=L/vb} = {x} m."],
          en: ["Progress northwards comes only from the glider's own velocity: t = {L} / {vb} = {=L/vb} s.", "In that time the wind carries it east: x = {va} · t.", "x = {va} · {=L/vb} = {x} m."],
          de: ["Der Fortschritt nach Norden kommt nur von der Eigengeschwindigkeit: t = {L} / {vb} = {=L/vb} s.", "In dieser Zeit treibt der Wind nach Osten: x = {va} · t.", "x = {va} · {=L/vb} = {x} m."],
        },
      },
    ],

  });

  add({
    id: "fiz11-egik-duzlem", topic: "kuvvet", grade: 11, level: 3,
    vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)", k: { values: [0.1, 0.2, 0.25, 0.5] }, a: "10 * (sn - k * cs)" },
    where: ["a > 0", "abs(a * 10 - round(a * 10)) < 0.000001"],
    answer: "a", unit: "m/s²",
    distractors: ["10 * sn", "10 * (sn + k * cs)", "10 * (cs - k * sn)", "10 * k * cs"],
    text: T(
      "Eğim açısı {ang}° olan bir eğik düzlemin üzerinde serbest bırakılan blok aşağı doğru kayıyor. Blok ile düzlem arasındaki kinetik sürtünme katsayısı {k} olduğuna göre bloğun ivmesi kaç m/s²'dir? " + SINCOS.tr,
      "A block released on an incline of {ang}° slides down. The coefficient of kinetic friction between block and incline is {k}. What is the block's acceleration in m/s²? " + SINCOS.en,
      "Ein auf einer schiefen Ebene mit {ang}° Neigung losgelassener Klotz gleitet hinab. Die Gleitreibungszahl beträgt {k}. Wie groß ist seine Beschleunigung in m/s²? " + SINCOS.de),
    // Kurgular: sürtünmeli eğik düzlemde aşağı kayma (a = g·(sin − k·cos)); kızağın hızı, rampadaki kolide sürtünme kuvveti, çatıdan kayan kar, oyun parkı kaydırağı.
    scenarios: [
      {}, // 1: bloğun ivmesi (ana şablon)
      { // 2: yamaçta kızak; L m sonra sürat
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)", k: { values: [0.1, 0.2, 0.25, 0.5] }, a: "10 * (sn - k * cs)", L: { values: [5, 10, 20, 40] }, v: "sqrt(2 * a * L)" },
        answer: "v", unit: "m/s", decimals: 1, distractors: ["sqrt(2 * 10 * sn * L)", "a * L", "sqrt(a * L)", "sqrt(2 * 10 * L)"],
        text: T(
          "Eğim açısı {ang}° olan karla kaplı bir yamaçta durgun hâlden bırakılan bir kızak, yamaç boyunca {L} m kayıyor. Kızak ile kar arasındaki kinetik sürtünme katsayısı {k} olduğuna göre kızağın bu noktadaki sürati kaç m/s'dir? " + SINCOS.tr,
          "A sledge released from rest on a snowy slope inclined at {ang}° slides {L} m along the slope. The coefficient of kinetic friction between sledge and snow is {k}. What is the sledge's speed at that point, in m/s? " + SINCOS.en,
          "Ein Schlitten wird auf einem verschneiten Hang mit {ang}° Neigung aus der Ruhe losgelassen und gleitet {L} m hangabwärts. Die Gleitreibungszahl zwischen Schlitten und Schnee beträgt {k}. Wie schnell ist der Schlitten dort in m/s? " + SINCOS.de),
        steps: {
          tr: ["Yamaç boyunca ivme: a = g·(sin {ang}° − k·cos {ang}°) = 10·({sn} − {k}·{cs}) = {a} m/s².", "Durgun başlayan sabit ivmeli harekette υ² = 2·a·L.", "υ = √(2 · {a} · {L}) ≈ {v:1} m/s."],
          en: ["Acceleration along the slope: a = g·(sin {ang}° − μ·cos {ang}°) = 10·({sn} − {k}·{cs}) = {a} m/s².", "Starting from rest with constant acceleration: υ² = 2·a·L.", "υ = √(2 · {a} · {L}) ≈ {v:1} m/s."],
          de: ["Beschleunigung längs des Hangs: a = g·(sin {ang}° − μ·cos {ang}°) = 10·({sn} − {k}·{cs}) = {a} m/s².", "Aus der Ruhe mit konstanter Beschleunigung: υ² = 2·a·L.", "υ = √(2 · {a} · {L}) ≈ {v:1} m/s."],
        },
      },
      { // 3: yükleme rampasında kayan koli; sürtünme kuvveti
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)", k: { values: [0.1, 0.2, 0.25, 0.5] }, a: "10 * (sn - k * cs)", m: { values: [2, 4, 5, 10, 20] } },
        answer: "k * m * 10 * cs", unit: "N", distractors: ["k * m * 10", "k * m * 10 * sn", "m * 10 * sn", "m * a"],
        text: T(
          "Eğim açısı {ang}° olan bir yükleme rampasında {m} kg kütleli bir koli aşağı doğru kayıyor. Koli ile rampa arasındaki kinetik sürtünme katsayısı {k} olduğuna göre koliye etki eden sürtünme kuvveti kaç N'dir? " + SINCOS.tr,
          "A {m} kg parcel slides down a loading ramp inclined at {ang}°. The coefficient of kinetic friction between parcel and ramp is {k}. What is the friction force on the parcel, in N? " + SINCOS.en,
          "Ein Paket mit {m} kg rutscht eine Laderampe mit {ang}° Neigung hinab. Die Gleitreibungszahl zwischen Paket und Rampe beträgt {k}. Wie groß ist die Reibungskraft auf das Paket in N? " + SINCOS.de),
        steps: {
          tr: ["Rampaya dik doğrultuda denge: N = m·g·cos {ang}° = {m} · 10 · {cs} = {=m*10*cs} N.", "Kinetik sürtünme: f<sub>s</sub> = k·N (rampa boyunca yukarı, harekete zıt).", "f<sub>s</sub> = {k} · {=m*10*cs} = {=k*m*10*cs} N."],
          en: ["Equilibrium perpendicular to the ramp: N = m·g·cos {ang}° = {m} · 10 · {cs} = {=m*10*cs} N.", "Kinetic friction: f<sub>k</sub> = μ·N (up the ramp, opposing the motion).", "f<sub>k</sub> = {k} · {=m*10*cs} = {=k*m*10*cs} N."],
          de: ["Gleichgewicht senkrecht zur Rampe: F<sub>N</sub> = m·g·cos {ang}° = {m} · 10 · {cs} = {=m*10*cs} N.", "Gleitreibung: F<sub>R</sub> = μ·F<sub>N</sub> (rampenaufwärts, gegen die Bewegung).", "F<sub>R</sub> = {k} · {=m*10*cs} = {=k*m*10*cs} N."],
        },
      },
      { // 4: eğik çatıdan kayan kar kütlesi; t s sonra sürat
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)", k: { values: [0.1, 0.2, 0.25, 0.5] }, a: "10 * (sn - k * cs)", t: { values: [1, 1.5, 2] } },
        answer: "a * t", unit: "m/s", distractors: ["10 * sn * t", "a * t / 2", "10 * t", "a * t * t / 2"],
        text: T(
          "Eğim açısı {ang}° olan bir çatıda biriken kar kütlesi durgun hâlden kaymaya başlıyor. Kar ile çatı arasındaki kinetik sürtünme katsayısı {k} olduğuna göre kar kütlesinin {t} s sonraki sürati kaç m/s olur? (Kar bu sürede çatının üzerindedir.) " + SINCOS.tr,
          "A mass of snow on a roof inclined at {ang}° starts sliding from rest. The coefficient of kinetic friction between snow and roof is {k}. What is the speed of the snow after {t} s, in m/s? (It is still on the roof.) " + SINCOS.en,
          "Eine Schneemasse auf einem Dach mit {ang}° Neigung beginnt aus der Ruhe zu rutschen. Die Gleitreibungszahl zwischen Schnee und Dach beträgt {k}. Wie schnell ist der Schnee nach {t} s in m/s? (Er ist noch auf dem Dach.) " + SINCOS.de),
        steps: {
          tr: ["İvme: a = 10·(sin {ang}° − {k}·cos {ang}°) = {a} m/s².", "Durgun başladığı için υ = a·t.", "υ = {a} · {t} = {=a*t} m/s."],
          en: ["Acceleration: a = 10·(sin {ang}° − {k}·cos {ang}°) = {a} m/s².", "Starting from rest: υ = a·t.", "υ = {a} · {t} = {=a*t} m/s."],
          de: ["Beschleunigung: a = 10·(sin {ang}° − {k}·cos {ang}°) = {a} m/s².", "Aus der Ruhe: υ = a·t.", "υ = {a} · {t} = {=a*t} m/s."],
        },
      },
      { // 5: oyun parkı kaydırağı
        text: T(
          "Bir oyun parkındaki kaydırağın eğim açısı {ang}°'dir. Kaydırağın tepesinde oturan bir çocuk kendini bırakınca aşağı doğru kaymaya başlıyor. Çocuğun pantolonu ile kaydırak arasındaki kinetik sürtünme katsayısı {k} olduğuna göre çocuğun ivmesi kaç m/s²'dir? " + SINCOS.tr,
          "A playground slide is inclined at {ang}°. A child sitting at the top lets go and starts sliding down. The coefficient of kinetic friction between the child's trousers and the slide is {k}. What is the child's acceleration, in m/s²? " + SINCOS.en,
          "Eine Spielplatzrutsche hat {ang}° Neigung. Ein Kind oben lässt los und beginnt hinabzurutschen. Die Gleitreibungszahl zwischen Hose und Rutsche beträgt {k}. Wie groß ist die Beschleunigung des Kindes in m/s²? " + SINCOS.de),
        figure: (v, f) => {
          const s = f.svg(260, 150), t = (v.ang * Math.PI) / 180, H = 150, x0 = 30, y0 = 135, x2 = x0 + H * Math.cos(t), y2 = y0 - H * Math.sin(t);
          s.add(f.ground(10, 250, y0), f.line(x0, y0, x2, y2, "ln thick"), f.line(x2, y2, x2, y0), f.line(x2 + 14, y2 - 6, x2 + 14, y0), f.circle(x0 + 0.75 * (x2 - x0), y0 - 0.75 * (y0 - y2) - 12, 8),
            f.text(x0 + 36, y0 - 13, f.$("ang") + "°", { size: 10 }));
          return s;
        },
        steps: {
          tr: ["Kaydırak boyunca: ağırlığın bileşeni m·g·sin {ang}° (aşağı), sürtünme k·m·g·cos {ang}° (yukarı).", "Kütle sadeleşir: a = g·(sin {ang}° − k·cos {ang}°).", "a = 10 · ({sn} − {k} · {cs}) = {a} m/s²."],
          en: ["Along the slide: weight component m·g·sin {ang}° (down), friction μ·m·g·cos {ang}° (up).", "The mass cancels: a = g·(sin {ang}° − μ·cos {ang}°).", "a = 10 · ({sn} − {k} · {cs}) = {a} m/s²."],
          de: ["Längs der Rutsche: Hangabtrieb m·g·sin {ang}° (abwärts), Reibung μ·m·g·cos {ang}° (aufwärts).", "Die Masse kürzt sich: a = g·(sin {ang}° − μ·cos {ang}°).", "a = 10 · ({sn} − {k} · {cs}) = {a} m/s²."],
        },
      },
    ],
  });

  add({
    id: "fiz11-atwood", topic: "kuvvet", grade: 11, level: 2,
    vars: { m1: { min: 2, max: 8 }, m2: { min: 1, max: 7 }, a: "10 * (m1 - m2) / (m1 + m2)" },
    where: ["m1 > m2", "abs(a * 10 - round(a * 10)) < 0.000001"],
    answer: "a", unit: "m/s²",
    distractors: ["10 * (m1 - m2) / m1", "10 * (m1 - m2) / m2", "10 * m2 / (m1 + m2)", "10"],
    text: T(
      "Ağırlığı ve sürtünmesi önemsiz bir makaradan geçen ipin uçlarına {m1} kg ve {m2} kg kütleli cisimler asılıp serbest bırakılıyor. Cisimlerin ivmesinin büyüklüğü kaç m/s²'dir? (g = 10 m/s²)",
      "Masses of {m1} kg and {m2} kg hang from the ends of a string over a light, frictionless pulley and are released. What is the magnitude of their acceleration in m/s²? (g = 10 m/s²)",
      "An den Enden eines Fadens über einer leichten, reibungsfreien Rolle hängen Massen von {m1} kg und {m2} kg und werden losgelassen. Wie groß ist der Betrag ihrer Beschleunigung in m/s²? (g = 10 m/s²)"),
    // Kurgular: Atwood düzeneği (a = g·(m1 − m2)/(m1 + m2)); asansör modelinde ip gerilmesi, kovaların hızı, alınan yol, makarayı tavana bağlayan ip.
    scenarios: [
      {}, // 1: iki kütlenin ivmesi (ana şablon)
      { // 2: yük asansörü modeli; kabin ve karşı ağırlık, ip gerilmesi
        answer: "m2 * (10 + a)", unit: "N", distractors: ["m2 * 10", "m1 * 10", "m1 * (10 + a)", "(m1 + m2) * 10 / 2"],
        text: T(
          "Bir yük asansörü modelinde, ağırlığı ve sürtünmesi önemsiz bir makaradan geçen ipin bir ucunda {m1} kg kütleli yüklü kabin, diğer ucunda {m2} kg kütleli karşı ağırlık asılıdır. Düzenek serbest bırakıldığında ipteki gerilme kuvveti kaç N olur? (g = 10 m/s²)",
          "In a model goods lift a loaded cabin of {m1} kg hangs from one end of a string over a light, frictionless pulley and a counterweight of {m2} kg from the other. What is the tension in the string once the system is released, in N? (g = 10 m/s²)",
          "In einem Lastenaufzugsmodell hängen an einem Faden über einer leichten, reibungsfreien Rolle an einem Ende die beladene Kabine ({m1} kg), am anderen das Gegengewicht ({m2} kg). Wie groß ist die Fadenkraft, nachdem das System losgelassen wurde, in N? (g = 10 m/s²)"),
        steps: {
          tr: ["İvme: a = g·(m<sub>1</sub> − m<sub>2</sub>) / (m<sub>1</sub> + m<sub>2</sub>) = 10 · {=m1-m2} / {=m1+m2} = {a} m/s²; karşı ağırlık yukarı hızlanır.", "Karşı ağırlık için: T − m<sub>2</sub>·g = m<sub>2</sub>·a → T = m<sub>2</sub>·(g + a).", "T = {m2} · (10 + {a}) = {=m2*(10+a)} N (iki ağırlığın arasında bir değer)."],
          en: ["Acceleration: a = g·(m<sub>1</sub> − m<sub>2</sub>) / (m<sub>1</sub> + m<sub>2</sub>) = 10 · {=m1-m2} / {=m1+m2} = {a} m/s²; the counterweight speeds up upwards.", "For the counterweight: T − m<sub>2</sub>·g = m<sub>2</sub>·a → T = m<sub>2</sub>·(g + a).", "T = {m2} · (10 + {a}) = {=m2*(10+a)} N (between the two weights)."],
          de: ["Beschleunigung: a = g·(m<sub>1</sub> − m<sub>2</sub>) / (m<sub>1</sub> + m<sub>2</sub>) = 10 · {=m1-m2} / {=m1+m2} = {a} m/s²; das Gegengewicht wird nach oben beschleunigt.", "Für das Gegengewicht: F<sub>S</sub> − m<sub>2</sub>·g = m<sub>2</sub>·a → F<sub>S</sub> = m<sub>2</sub>·(g + a).", "F<sub>S</sub> = {m2} · (10 + {a}) = {=m2*(10+a)} N (zwischen den beiden Gewichtskräften)."],
        },
      },
      { // 3: makaradan sarkan iki kova; t s sonraki sürat
        vars: { m1: { min: 2, max: 8 }, m2: { min: 1, max: 7 }, a: "10 * (m1 - m2) / (m1 + m2)", t: { values: [1, 2, 3] } },
        answer: "a * t", unit: "m/s", distractors: ["10 * t", "a * t / 2", "10 * (m1 - m2) / m1 * t", "a * t * t / 2"],
        text: T(
          "Bir kuyunun üstündeki ağırlığı ve sürtünmesi önemsiz makaradan geçen ipin uçlarında {m1} kg ve {m2} kg kütleli iki kova asılıdır. Kovalar durgun hâlden serbest bırakılıyor. {t} s sonra kovaların sürati kaç m/s olur? (Kovalar bu sürede bir yere çarpmıyor; g = 10 m/s²)",
          "Two buckets of {m1} kg and {m2} kg hang from the ends of a rope over a light, frictionless pulley above a well. They are released from rest. What is their speed after {t} s, in m/s? (They hit nothing in this time; g = 10 m/s²)",
          "Über einer leichten, reibungsfreien Rolle über einem Brunnen hängen an den Seilenden zwei Eimer mit {m1} kg und {m2} kg. Sie werden aus der Ruhe losgelassen. Wie schnell sind sie nach {t} s in m/s? (Sie stoßen in dieser Zeit nirgends an; g = 10 m/s²)"),
        steps: {
          tr: ["İvme: a = 10 · ({m1} − {m2}) / ({m1} + {m2}) = {a} m/s².", "Durgun başladıkları için υ = a·t.", "υ = {a} · {t} = {=a*t} m/s (iki kova aynı süratle, zıt yönlerde)."],
          en: ["Acceleration: a = 10 · ({m1} − {m2}) / ({m1} + {m2}) = {a} m/s².", "They start from rest: υ = a·t.", "υ = {a} · {t} = {=a*t} m/s (same speed, opposite directions)."],
          de: ["Beschleunigung: a = 10 · ({m1} − {m2}) / ({m1} + {m2}) = {a} m/s².", "Sie starten aus der Ruhe: υ = a·t.", "υ = {a} · {t} = {=a*t} m/s (gleich schnell, entgegengesetzt)."],
        },
      },
      { // 4: tiyatro dekoru ve karşı ağırlık; t s'de alınan yol
        vars: { m1: { min: 2, max: 8 }, m2: { min: 1, max: 7 }, a: "10 * (m1 - m2) / (m1 + m2)", t: { values: [1, 2] } },
        answer: "a * t * t / 2", unit: "m", distractors: ["a * t", "10 * t * t / 2", "a * t * t", "5 * (m1 - m2) * t * t / m1"],
        text: T(
          "Bir tiyatro sahnesinde {m1} kg kütleli bir dekor parçası, ağırlığı ve sürtünmesi önemsiz bir makaradan geçen iple {m2} kg kütleli bir karşı ağırlığa bağlıdır. Düzenek durgun hâlden serbest bırakılınca dekor parçası {t} s'de kaç m alçalır? (g = 10 m/s²)",
          "On a theatre stage a {m1} kg piece of scenery is tied by a rope over a light, frictionless pulley to a counterweight of {m2} kg. The system is released from rest. How far does the scenery descend in {t} s, in metres? (g = 10 m/s²)",
          "Auf einer Theaterbühne ist ein Kulissenteil mit {m1} kg über ein Seil und eine leichte, reibungsfreie Rolle mit einem Gegengewicht von {m2} kg verbunden. Das System wird aus der Ruhe losgelassen. Wie viele Meter sinkt das Kulissenteil in {t} s? (g = 10 m/s²)"),
        steps: {
          tr: ["İvme: a = 10 · ({m1} − {m2}) / ({m1} + {m2}) = {a} m/s².", "Durgun başlayan sabit ivmeli harekette yol: x = ½·a·t².", "x = ½ · {a} · {t}² = {=a*t*t/2} m."],
          en: ["Acceleration: a = 10 · ({m1} − {m2}) / ({m1} + {m2}) = {a} m/s².", "Distance from rest with constant acceleration: x = ½·a·t².", "x = ½ · {a} · {t}² = {=a*t*t/2} m."],
          de: ["Beschleunigung: a = 10 · ({m1} − {m2}) / ({m1} + {m2}) = {a} m/s².", "Weg aus der Ruhe bei konstanter Beschleunigung: s = ½·a·t².", "s = ½ · {a} · {t}² = {=a*t*t/2} m."],
        },
      },
      { // 5: makarayı tavana bağlayan ipteki kuvvet
        answer: "2 * m2 * (10 + a)", unit: "N", distractors: ["(m1 + m2) * 10", "m2 * (10 + a)", "2 * m1 * 10", "(m1 - m2) * 10"],
        text: T(
          "Bir spor salonunda tavana bir iple asılı, ağırlığı ve sürtünmesi önemsiz bir makaradan geçen ipin uçlarında {m1} kg ve {m2} kg kütleli iki ağırlık asılıdır. Ağırlıklar serbest bırakılıp hareket ederken makarayı tavana bağlayan ipteki gerilme kuvveti kaç N'dir? (g = 10 m/s²)",
          "In a gym a light, frictionless pulley hangs from the ceiling on a rope. Weights of {m1} kg and {m2} kg hang from the ends of a cord over the pulley. While the released weights are moving, what is the tension in the rope holding the pulley to the ceiling, in N? (g = 10 m/s²)",
          "In einer Turnhalle hängt eine leichte, reibungsfreie Rolle an einem Seil an der Decke. Über die Rolle läuft eine Schnur mit Gewichten von {m1} kg und {m2} kg an den Enden. Wie groß ist die Kraft im Deckenseil der Rolle, während sich die losgelassenen Gewichte bewegen, in N? (g = 10 m/s²)"),
        steps: {
          tr: ["İvme a = {a} m/s²; ipteki gerilme T = m<sub>2</sub>·(g + a) = {=m2*(10+a)} N.", "Makaraya ipin iki ucu da aşağı doğru T ile çeker; makara durgun olduğundan tavan ipi 2T taşır.", "2T = {=2*m2*(10+a)} N. (Bu, iki ağırlığın toplamı {=(m1+m2)*10} N'dan küçüktür; sistemin ağırlık merkezi aşağı ivmelenir.)"],
          en: ["Acceleration a = {a} m/s²; cord tension T = m<sub>2</sub>·(g + a) = {=m2*(10+a)} N.", "Both ends of the cord pull the pulley down with T; the pulley is at rest, so the ceiling rope carries 2T.", "2T = {=2*m2*(10+a)} N. (This is less than the total weight {=(m1+m2)*10} N, because the centre of mass accelerates downwards.)"],
          de: ["Beschleunigung a = {a} m/s²; Schnurkraft F<sub>S</sub> = m<sub>2</sub>·(g + a) = {=m2*(10+a)} N.", "Beide Schnurenden ziehen die Rolle mit F<sub>S</sub> nach unten; die Rolle ruht, also trägt das Deckenseil 2F<sub>S</sub>.", "2F<sub>S</sub> = {=2*m2*(10+a)} N. (Weniger als die Gesamtgewichtskraft {=(m1+m2)*10} N, weil der Schwerpunkt nach unten beschleunigt.)"],
        },
      },
    ],
  });

  add({
    id: "fiz11-yatay-atis", topic: "atis", grade: 11, level: 2,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { t: { values: [1, 2, 3, 4] }, h: "5 * t * t", v0: { values: [5, 10, 15, 20, 25] } },
    answer: "v0 * t", unit: "m",
    distractors: ["v0 * t + 5", "v0 * (t + 1)", "2 * v0 * t", "v0 * t / 2", "v0 * t + h"],
    text: T(
      "Yerden {h} m yükseklikten {v0} m/s hızla yatay olarak atılan bir cisim, atıldığı noktanın tam altındaki yer noktasından kaç m uzağa düşer? (Hava direnci önemsiz, g = 10 m/s²)",
      "An object is thrown horizontally at {v0} m/s from a height of {h} m. How far from the point directly below the launch point does it land, in metres? (Air resistance negligible, g = 10 m/s²)",
      "Ein Körper wird aus {h} m Höhe mit {v0} m/s waagerecht geworfen. Wie weit vom Fußpunkt unter der Abwurfstelle landet er, in Metern? (Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
    // Kurgular: yatay atış; bilinen ve istenen büyüklükler (menzil, ilk hız, düşey sapma, çarpma hızı, 45° koşulu) ve bağlam değişir.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      distractors: ["v0 * h / 10", "2 * v0 * t", "h", "v0 * t / 2"],
    },
    scenarios: [
      {}, // 1: yüksekten yatay atılan cisim, menzil (ana şablon)
      { // 2: kıyı kayalığından denize taş; menzilden ilk hız
        vars: { t: { values: [1, 2, 3, 4] }, h: "5 * t * t", v0: { values: [4, 6, 8, 12, 15] }, x: "v0 * t" },
        where: "x != h",
        answer: "v0", unit: "m/s",
        distractors: ["x / (2 * t)", "x / h", "2 * x / t", "x / (t + 2)", "x + t"],
        text: T(
          "Deniz yüzeyinden {h} m yükseklikteki bir kayalığın ucundan yatay olarak fırlatılan bir taş, kayalığın dibinden {x} m uzakta suya düşüyor. Taş kaç m/s hızla fırlatılmıştır? (Hava direnci önemsiz, g = 10 m/s²)",
          "A stone thrown horizontally from the edge of a rock {h} m above the sea lands in the water {x} m from the foot of the rock. At what speed was it thrown, in m/s? (Air resistance negligible, g = 10 m/s²)",
          "Ein Stein wird vom Rand eines {h} m über dem Meer liegenden Felsens waagerecht geworfen und trifft {x} m vom Fuß des Felsens auf das Wasser. Mit welcher Geschwindigkeit in m/s wurde er geworfen? (Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        figure: (v, f) => {
          const s = f.svg(320, 176);
          s.add(f.path("M 10 50 L 90 50 L 96 150", "ln"), f.su(96, 310, 150), f.insan(70, 50, ""), f.path("M 92 46 Q 190 50 250 148", "dash"));
          s.add(f.dimV(110, 50, 150, f.$("h") + " m", false), f.dimH(96, 250, 158, f.$("x") + " m", true));
          return s;
        },
        steps: {
          tr: ["Düşme süresi düşey hareketten: {h} = 5 · t² → t = {t} s.", "Yatayda hız sabittir: x = υ₀ · t.", "υ₀ = {x} / {t} = {v0} m/s."],
          en: ["Fall time from the vertical motion: {h} = 5 · t² → t = {t} s.", "The horizontal velocity is constant: x = υ₀ · t.", "υ₀ = {x} / {t} = {v0} m/s."],
          de: ["Fallzeit aus der senkrechten Bewegung: {h} = 5 · t² → t = {t} s.", "Waagerecht ist die Geschwindigkeit konstant: x = υ₀ · t.", "υ₀ = {x} / {t} = {v0} m/s."],
        },
      },
      { // 3: pencereden karşı binanın duvarına çarpan top; düşey sapma
        vars: { d: { values: [6, 8, 10, 12, 15, 20] }, v0: { values: [5, 10, 15, 20] }, t: "d / v0", y: "5 * t * t" },
        where: ["t <= 3", "(d * 10) % v0 == 0", "t != 0.2", "t != 0.5", "t != 1", "t != 2"],
        answer: "y", unit: "m", decimals: 2,
        distractors: ["10 * t * t", "2.5 * t * t", "5 * t", "10 * t", "d / v0"],
        text: T(
          "Aralarında {d} m uzaklık bulunan iki binadan birinin penceresinden bir top, karşı binaya doğru {v0} m/s hızla yatay olarak atılıyor. Top, karşı binanın duvarına atıldığı yükseklikten kaç m aşağıda çarpar? (Hava direnci önemsiz, g = 10 m/s²)",
          "Two buildings are {d} m apart. A ball is thrown horizontally at {v0} m/s from a window of one towards the other. How far below the launch height, in metres, does it hit the wall of the other building? (Air resistance negligible, g = 10 m/s²)",
          "Zwei Gebäude stehen {d} m voneinander entfernt. Aus einem Fenster wird ein Ball waagerecht mit {v0} m/s zum anderen Gebäude geworfen. Wie viele Meter unterhalb der Abwurfhöhe trifft er dessen Wand? (Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        figure: (v, f) => {
          const s = f.svg(320, 170);
          s.add(f.rect(20, 20, 70, 140, "thin"), f.rect(230, 10, 70, 150, "thin"), f.ground(10, 310, 160), f.rect(76, 50, 14, 18, "obj"));
          s.add(f.dot(90, 58, 4), f.dashed(90, 58, 230, 58), f.path("M 92 58 Q 170 62 230 110", "dash"), f.dot(230, 110, 3), f.dimV(244, 58, 110, "?", false), f.dimH(90, 230, 150, f.$("d") + " m", false));
          return s;
        },
        steps: {
          tr: ["Top yatayda {d} m'yi sabit hızla alır: t = {d} / {v0} = {=t:2} s.", "Bu sürede düşeyde serbest düşer: y = ½ · g · t² = 5 · {=t:2}².", "y = {=y:2} m."],
          en: ["Horizontally the ball covers {d} m at constant speed: t = {d} / {v0} = {=t:2} s.", "Meanwhile it falls freely: y = ½ · g · t² = 5 · {=t:2}².", "y = {=y:2} m."],
          de: ["Waagerecht legt der Ball {d} m gleichförmig zurück: t = {d} / {v0} = {=t:2} s.", "In dieser Zeit fällt er frei: y = ½ · g · t² = 5 · {=t:2}².", "y = {=y:2} m."],
        },
      },
      { // 4: dalış platformundan koşarak atlayan dalgıç; suya giriş hızı
        vars: { t: { values: [1, 2] }, h: "5 * t * t", v0: { values: [3, 4, 5, 6] }, vy: "10 * t" },
        answer: "sqrt(v0 * v0 + vy * vy)", unit: "m/s", decimals: 1,
        distractors: ["v0 + vy", "vy", "sqrt(vy * vy - v0 * v0)", "vy - v0", "sqrt(v0 * v0 + 10 * h)"],
        text: T(
          "Bir dalgıç, su yüzeyinden {h} m yükseklikteki dalış platformunun ucundan {v0} m/s hızla yatay olarak ayrılıyor. Dalgıcın suya girdiği andaki hızının büyüklüğü kaç m/s'dir? (Dalgıcı nokta cisim kabul ediniz; hava direnci önemsiz, g = 10 m/s²)",
          "A diver leaves the end of a diving platform {h} m above the water horizontally at {v0} m/s. What is the magnitude of the diver's velocity on entering the water, in m/s? (Treat the diver as a point; air resistance negligible, g = 10 m/s²)",
          "Ein Turmspringer verlässt das Ende einer {h} m über dem Wasser liegenden Plattform waagerecht mit {v0} m/s. Wie groß ist der Betrag seiner Geschwindigkeit beim Eintauchen in m/s? (Als Massenpunkt betrachten; Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        figure: (v, f) => {
          const s = f.svg(300, 176);
          s.add(f.rect(10, 46, 30, 110, "thin"), f.line(40, 46, 100, 46, "ln thick"), f.kosucu(92, 44, ""), f.su(40, 290, 156));
          s.add(f.path("M 100 40 Q 170 44 210 154", "dash"), f.arrow(104, 30, 134, 30, "acc"), f.text(150, 34, f.$("v0") + " m/s", { cls: "mut", size: 10, a: "start" }), f.dimV(250, 46, 156, f.$("h") + " m", false));
          return s;
        },
        steps: {
          tr: ["Düşme süresi: {h} = 5 · t² → t = {t} s; düşey hız υy = 10 · {t} = {vy} m/s.", "Yatay hız değişmez: υx = {v0} m/s.", "υ = √({v0}² + {vy}²) = {=sqrt(v0*v0+vy*vy):1} m/s."],
          en: ["Fall time: {h} = 5 · t² → t = {t} s; vertical velocity υy = 10 · {t} = {vy} m/s.", "The horizontal velocity is unchanged: υx = {v0} m/s.", "υ = √({v0}² + {vy}²) = {=sqrt(v0*v0+vy*vy):1} m/s."],
          de: ["Fallzeit: {h} = 5 · t² → t = {t} s; senkrechte Geschwindigkeit υy = 10 · {t} = {vy} m/s.", "Die waagerechte bleibt: υx = {v0} m/s.", "υ = √({v0}² + {vy}²) = {=sqrt(v0*v0+vy*vy):1} m/s."],
        },
      },
      { // 5: çatıdan atılan kar topu yere 45° ile çarpıyor; yükseklik
        vars: { v0: { values: [5, 10, 15, 20] }, t: "v0 / 10", h: "v0 * v0 / 20" },
        answer: "h", unit: "m", decimals: 2,
        distractors: ["v0 * v0 / 10", "v0 * v0 / 40", "v0 * v0 / 5", "v0 * v0 / 30", "3 * v0 * v0 / 20"],
        text: T(
          "Bir evin düz çatısının kenarından {v0} m/s hızla yatay olarak atılan bir kar topu, yere çarptığı anda hızı yatayla 45° açı yapacak biçimde düşüyor. Çatı yerden kaç m yüksektedir? (Hava direnci önemsiz, g = 10 m/s²)",
          "A snowball is thrown horizontally at {v0} m/s from the edge of a flat roof and hits the ground with its velocity at 45° to the horizontal. How high is the roof above the ground, in metres? (Air resistance negligible, g = 10 m/s²)",
          "Ein Schneeball wird vom Rand eines Flachdachs waagerecht mit {v0} m/s geworfen und trifft unter 45° zur Waagerechten auf den Boden. Wie hoch ist das Dach in Metern? (Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        figure: (v, f) => {
          const s = f.svg(300, 160);
          s.add(f.poly([[20, 50], [70, 20], [120, 50]], "thin"), f.rect(26, 50, 88, 90, "thin"), f.ground(10, 290, 140), f.circle(124, 46, 5, "obj"));
          s.add(f.path("M 126 46 Q 200 50 236 138", "dash"), f.arrow(236, 138, 256, 158, "acc"), f.line(236, 138, 280, 138, "thin"), f.text(262, 128, "45°", { size: 10 }), f.dimV(140, 50, 140, "?", false));
          return s;
        },
        steps: {
          tr: ["45° ile çarpma: hızın düşey bileşeni yatay bileşene eşittir, υy = {v0} m/s.", "υy = g · t → t = {v0} / 10 = {=t:1} s.", "h = 5 · t² = 5 · {=t:1}² = {=h:2} m (ya da h = υy² / 2g)."],
          en: ["Impact at 45°: the vertical component equals the horizontal one, υy = {v0} m/s.", "υy = g · t → t = {v0} / 10 = {=t:1} s.", "h = 5 · t² = 5 · {=t:1}² = {=h:2} m (or h = υy² / 2g)."],
          de: ["Aufprall unter 45°: senkrechte gleich waagerechte Komponente, υy = {v0} m/s.", "υy = g · t → t = {v0} / 10 = {=t:1} s.", "h = 5 · t² = 5 · {=t:1}² = {=h:2} m (oder h = υy² / 2g)."],
        },
      },
    ],

  });

  add({
    id: "fiz11-dusey-atis", topic: "atis", grade: 11, level: 1,
    vars: { v0: { values: [10, 15, 20, 25, 30, 40] } },
    answer: "2 * v0 / 10", unit: "s", decimals: 1,
    distractors: ["v0 / 10", "v0 / 20", "v0 * v0 / 20", "4 * v0 / 10"],
    text: T(
      "Yerden düşey yukarı doğru {v0} m/s hızla atılan bir top kaç saniye sonra yere geri düşer? (Hava direnci önemsiz, g = 10 m/s²)",
      "A ball is thrown vertically upwards from the ground at {v0} m/s. After how many seconds does it land again? (Air resistance negligible, g = 10 m/s²)",
      "Ein Ball wird vom Boden mit {v0} m/s senkrecht nach oben geworfen. Nach wie vielen Sekunden landet er wieder? (Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
    // Kurgular: düşey yukarı atış; uçuş süresi, en büyük yükseklik, balkondan atışta belli andaki konum, belli andaki hız ve gereken ilk hız.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      decimals: undefined,
    },
    scenarios: [
      {}, // 1: yerden atılan top, yere dönüş süresi (ana şablon)
      { // 2: süs havuzundaki fıskiye; suyun çıkabildiği yükseklik
        vars: { v0: { values: [4, 5, 6, 8, 10, 12] } },
        answer: "v0 * v0 / 20", unit: "m", decimals: 2,
        distractors: ["v0 * v0 / 10", "v0 / 10", "v0 * v0 / 40", "v0 * v0 / 30", "2 * v0"],
        text: T(
          "Bir süs havuzundaki fıskiyeden su, düşey yukarı doğru {v0} m/s hızla çıkıyor. Su, fıskiyenin ağzından en fazla kaç m yükseğe çıkar? (Hava direnci önemsiz, g = 10 m/s²)",
          "Water leaves a fountain nozzle vertically upwards at {v0} m/s. What is the greatest height above the nozzle the water reaches, in metres? (Air resistance negligible, g = 10 m/s²)",
          "Aus einer Springbrunnendüse tritt Wasser mit {v0} m/s senkrecht nach oben aus. Wie hoch über der Düse steigt es höchstens, in Metern? (Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        figure: (v, f) => {
          const s = f.svg(240, 170);
          s.add(f.vessel(50, 120, 140, 40, 26), f.rect(112, 106, 16, 14, "obj"), f.path("M 120 104 L 120 30", "dash"), f.dot(120, 30, 3), f.arrow(140, 100, 140, 70, "acc"), f.text(148, 88, f.$("v0") + " m/s", { cls: "mut", size: 10, a: "start" }), f.dimV(80, 30, 104, "?", true));
          return s;
        },
        steps: {
          tr: ["Tepe noktasında hız sıfırdır: 0 = υ₀² − 2·g·h.", "h = υ₀² / 2g = {v0}² / 20.", "h = {=v0*v0/20:2} m."],
          en: ["At the top the velocity is zero: 0 = υ₀² − 2·g·h.", "h = υ₀² / 2g = {v0}² / 20.", "h = {=v0*v0/20:2} m."],
          de: ["Im höchsten Punkt ist die Geschwindigkeit null: 0 = υ₀² − 2·g·h.", "h = υ₀² / 2g = {v0}² / 20.", "h = {=v0*v0/20:2} m."],
        },
      },
      { // 3: balkondan yukarı atılan anahtarlık; belli bir andaki konumu (balkon hizasının altında)
        vars: { v0: { values: [5, 10, 15, 20] }, t: { values: [2, 3, 4, 5] }, H: { values: [30, 40, 50, 60] }, d: "5 * t * t - v0 * t" },
        where: ["d > 0", "d <= H - 5", "v0 * t != d"],
        answer: "d", unit: "m",
        distractors: ["5 * t * t", "5 * t * t + v0 * t", "v0 * t", "H - d", "d / 2"],
        text: T(
          "Yerden {H} m yükseklikteki bir balkondan bir anahtarlık düşey yukarı doğru {v0} m/s hızla atılıyor; anahtarlık yakalanamıyor ve balkonun yanından geçerek aşağı iniyor. Atıldıktan {t} s sonra (henüz yere çarpmamışken) anahtarlık, balkon hizasının kaç m altındadır? (Hava direnci önemsiz, g = 10 m/s²)",
          "A key ring is thrown vertically upwards at {v0} m/s from a balcony {H} m above the ground; nobody catches it and it falls past the balcony. How many metres below the balcony level is it {t} s after the throw (before it hits the ground)? (Air resistance negligible, g = 10 m/s²)",
          "Von einem {H} m hohen Balkon wird ein Schlüsselbund mit {v0} m/s senkrecht nach oben geworfen; er wird nicht gefangen und fällt am Balkon vorbei. Wie viele Meter unterhalb der Balkonhöhe befindet er sich {t} s nach dem Wurf (bevor er auf den Boden trifft)? (Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        figure: (v, f) => {
          const s = f.svg(260, 180);
          s.add(f.rect(20, 20, 80, 150, "thin"), f.line(100, 60, 140, 60, "ln thick"), f.line(140, 60, 140, 46), f.ground(10, 250, 170));
          s.add(f.dot(150, 54, 4), f.arrow(150, 48, 150, 20, "acc"), f.text(158, 30, f.$("v0") + " m/s", { cls: "mut", size: 10, a: "start" }), f.dashed(140, 60, 200, 60), f.dot(178, 112, 4), f.text(170, 116, "t = " + f.$("t") + " s", { cls: "mut", size: 10, a: "end" }), f.dimV(220, 60, 170, f.$("H") + " m", false));
          return s;
        },
        steps: {
          tr: ["Yukarı yön +, başlangıç balkon: y(t) = υ₀·t − ½·g·t² = {v0} · {t} − 5 · {=t*t}.", "y = {=v0*t} − {=5*t*t} = −{d} m; eksi işaret, anahtarlığın balkon hizasının altında olduğunu gösterir.", "Anahtarlık balkon hizasının {d} m altındadır (yerden {=H-d} m yukarıda, henüz yere çarpmamış)."],
          en: ["Upwards +, origin at the balcony: y(t) = υ₀·t − ½·g·t² = {v0} · {t} − 5 · {=t*t}.", "y = {=v0*t} − {=5*t*t} = −{d} m; the minus sign means the key ring is below the balcony level.", "It is {d} m below the balcony ({=H-d} m above the ground, not yet landed)."],
          de: ["Nach oben +, Ursprung am Balkon: y(t) = υ₀·t − ½·g·t² = {v0} · {t} − 5 · {=t*t}.", "y = {=v0*t} − {=5*t*t} = −{d} m; das Minuszeichen bedeutet: unterhalb der Balkonhöhe.", "Er ist {d} m unter der Balkonhöhe ({=H-d} m über dem Boden, noch nicht gelandet)."],
        },
      },
      { // 4: hokkabazın topu; belli bir andaki hızın büyüklüğü (inişte)
        vars: { v0: { values: [4, 5, 6, 8] }, t: { values: [0.8, 1, 1.2, 1.4] }, v: "10 * t - v0" },
        where: ["v > 0", "10 * t < 2 * v0", "v != v0 / 2", "15 * t != 2 * v0"],
        answer: "v", unit: "m/s", decimals: 1,
        distractors: ["v0 + 10 * t", "10 * t", "v0", "v0 - 5 * t", "v0 / 2"],
        text: T(
          "Bir hokkabaz, elinden bir topu düşey yukarı doğru {v0} m/s hızla atıyor. Top atıldıktan {t} s sonra (henüz hokkabazın eline geri dönmemişken) hızının büyüklüğü kaç m/s'dir? (Hava direnci önemsiz, g = 10 m/s²)",
          "A juggler throws a ball vertically upwards at {v0} m/s. What is the magnitude of the ball's velocity {t} s after the throw (before it is back in the juggler's hand), in m/s? (Air resistance negligible, g = 10 m/s²)",
          "Ein Jongleur wirft einen Ball mit {v0} m/s senkrecht nach oben. Wie groß ist der Betrag der Geschwindigkeit {t} s nach dem Wurf (bevor der Ball zurück in der Hand ist), in m/s? (Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        figure: (v, f) => {
          const s = f.svg(220, 170);
          s.add(f.insan(90, 160, ""), f.line(90, 132, 108, 118), f.circle(112, 112, 5, "obj"), f.dashed(112, 104, 112, 24), f.arrow(130, 100, 130, 70, "acc"), f.text(138, 88, f.$("v0") + " m/s", { cls: "mut", size: 10, a: "start" }));
          return s;
        },
        steps: {
          tr: ["Yukarı yön +: υ(t) = υ₀ − g·t = {v0} − 10 · {t}.", "υ = {=v0-10*t:1} m/s; işaret negatif, yani top tepe noktasını geçmiş ve aşağı iniyor.", "Hızın büyüklüğü {=v:1} m/s."],
          en: ["Upwards +: υ(t) = υ₀ − g·t = {v0} − 10 · {t}.", "υ = {=v0-10*t:1} m/s; negative, so the ball has passed the top and is coming down.", "The magnitude is {=v:1} m/s."],
          de: ["Nach oben +: υ(t) = υ₀ − g·t = {v0} − 10 · {t}.", "υ = {=v0-10*t:1} m/s; negativ, der Ball ist am höchsten Punkt vorbei und fällt.", "Der Betrag ist {=v:1} m/s."],
        },
      },
      { // 5: sudan dikey sıçrayan yunus; gereken çıkış hızı
        vars: { v0: { values: [5, 6, 7, 8, 10] }, h: "v0 * v0 / 20" },
        answer: "v0", unit: "m/s",
        distractors: ["10 * h", "sqrt(10 * h)", "h / 2", "h * h", "sqrt(40 * h)"],
        decimals: 1,
        text: T(
          "Bir yunus sudan düşey olarak sıçrıyor ve su yüzeyinden en fazla {=h:2} m yükseğe çıkıyor. Yunus sudan kaç m/s hızla çıkmıştır? (Yunusu nokta cisim kabul ediniz; hava direnci önemsiz, g = 10 m/s²)",
          "A dolphin jumps vertically out of the water and rises at most {=h:2} m above the surface. At what speed did it leave the water, in m/s? (Treat the dolphin as a point; air resistance negligible, g = 10 m/s²)",
          "Ein Delfin springt senkrecht aus dem Wasser und steigt höchstens {=h:2} m über die Oberfläche. Mit welcher Geschwindigkeit in m/s hat er das Wasser verlassen? (Als Massenpunkt betrachten; Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        figure: (v, f) => {
          const s = f.svg(240, 160);
          s.add(f.su(10, 230, 130), f.path("M 112 70 q 14 22 0 56 q -14 -22 0 -56 z", "obj"), f.poly([[112, 124], [102, 136], [122, 136]], "obj"), f.poly([[118, 94], [128, 100], [118, 102]], "obj"), f.dashed(140, 40, 140, 128), f.dimV(170, 40, 130, f.n(v.h, 2) + " m", false));
          return s;
        },
        steps: {
          tr: ["Tepe noktasında hız sıfırdır: υ₀² = 2·g·h.", "υ₀² = 2 · 10 · {=h:2} = {=v0*v0}.", "υ₀ = {v0} m/s."],
          en: ["At the top the velocity is zero: υ₀² = 2·g·h.", "υ₀² = 2 · 10 · {=h:2} = {=v0*v0}.", "υ₀ = {v0} m/s."],
          de: ["Im höchsten Punkt ist die Geschwindigkeit null: υ₀² = 2·g·h.", "υ₀² = 2 · 10 · {=h:2} = {=v0*v0}.", "υ₀ = {v0} m/s."],
        },
      },
    ],

  });

  add({
    id: "fiz11-egik-atis-hmax", topic: "atis", grade: 11, level: 2,
    vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)", v0: { values: [10, 20, 30, 40, 50] }, vy: "v0 * sn", h: "vy * vy / 20" },
    answer: "h", unit: "m",
    distractors: ["v0 * v0 / 20", "vy * vy / 10", "(v0 * cs) ^ 2 / 20", "vy * vy / 40"],
    text: T(
      "Yerden, yatayla {ang}° açı yapacak biçimde {v0} m/s hızla atılan bir cisim en fazla kaç m yüksekliğe çıkar? (Hava direnci önemsiz) " + SINCOS.tr,
      "An object is launched from the ground at {v0} m/s at {ang}° above the horizontal. What is its maximum height in metres? (Air resistance negligible) " + SINCOS.en,
      "Ein Körper wird vom Boden mit {v0} m/s unter {ang}° zur Waagerechten abgeworfen. Welche maximale Höhe in Metern erreicht er? (Luftwiderstand vernachlässigbar) " + SINCOS.de),
    // Kurgular: eğik atışta bileşenler; tepeye kadarki yatay uzaklıktan yükseklik, tepeye çıkış süresi, gereken ilk hız ve iki açının yükseklik farkı.
    scenarios: [
      {}, // 1: yerden eğik atılan cisim, en büyük yükseklik (ana şablon)
      { // 2: futbolcunun uzun pası; tepeye kadarki yatay uzaklıktan en büyük yükseklik (h = d · tan α / 2)
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)", v0: { values: [10, 15, 20, 25, 30] }, vx: "v0 * cs", vy: "v0 * sn", d: "vx * vy / 10", h: "vy * vy / 20" },
        answer: "h", unit: "m", decimals: 2,
        distractors: ["2 * h", "h / 2", "d * sn", "d / 2", "d * cs / sn / 2"],
        text: T(
          "Bir futbolcu, yerdeki topa vurarak topu yatayla {ang}° açı yapacak biçimde havaya gönderiyor. Top, yörüngesinin en yüksek noktasına, vurulduğu noktadan yatayda {=d:1} m uzakta ulaşıyor. Top yerden en fazla kaç m yükseğe çıkar? (Hava direnci önemsiz) " + SINCOS.tr,
          "A footballer kicks a ball off the ground at {ang}° above the horizontal. The ball reaches the highest point of its path {=d:1} m horizontally from where it was kicked. What is the ball's maximum height above the ground, in metres? (Air resistance negligible) " + SINCOS.en,
          "Ein Fußballer schießt den Ball vom Boden unter {ang}° zur Waagerechten. Der Ball erreicht den höchsten Punkt seiner Bahn {=d:1} m waagerecht vom Abschusspunkt entfernt. Welche maximale Höhe über dem Boden in Metern erreicht er? (Luftwiderstand vernachlässigbar) " + SINCOS.de),
        figure: (v, f) => {
          const s = f.svg(320, 160);
          s.add(f.ground(10, 310, 130), f.circle(40, 124, 6, "obj"), f.path("M 40 130 Q 160 -70 280 130", "dash"), f.arrow(40, 130, 74, 100, "acc"), f.text(86, 118, f.$("ang") + "°", { size: 10 }), f.dot(160, 30, 3),
            f.dashed(160, 30, 160, 130), f.dimH(40, 160, 144, f.n(v.d, 1) + " m", true, true), f.text(176, 84, "h = ?", { cls: "b", a: "start", halo: true }));
          return s;
        },
        steps: {
          tr: ["Tepeye kadar geçen t sürede yatayda d = υx · t yol alınır; düşey hız υy'den 0'a düzgün azaldığı için yükseklik h = (υy / 2) · t olur.", "Oranlanırsa h / d = υy / (2 · υx) = tan{ang}° / 2 = {sn} / (2 · {cs}).", "h = {=d:1} · {sn} / (2 · {cs}) = {=h:2} m."],
          en: ["In the time t to the top the ball moves d = υx · t horizontally; the vertical speed falls evenly from υy to 0, so the height is h = (υy / 2) · t.", "Dividing: h / d = υy / (2 · υx) = tan{ang}° / 2 = {sn} / (2 · {cs}).", "h = {=d:1} · {sn} / (2 · {cs}) = {=h:2} m."],
          de: ["In der Zeit t bis zum Scheitel legt der Ball waagerecht d = υx · t zurück; die senkrechte Geschwindigkeit sinkt gleichmäßig von υy auf 0, also h = (υy / 2) · t.", "Division: h / d = υy / (2 · υx) = tan{ang}° / 2 = {sn} / (2 · {cs}).", "h = {=d:1} · {sn} / (2 · {cs}) = {=h:2} m."],
        },
      },
      { // 3: golf topu; tepeye çıkış süresi
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)", v0: { values: [20, 25, 30, 40, 50] }, vy: "v0 * sn" },
        answer: "vy / 10", unit: "s", decimals: 1,
        distractors: ["2 * vy / 10", "v0 / 10", "v0 * cs / 10", "vy / 20", "2 * v0 / 10"],
        text: T(
          "Bir golfçü, çimdeki topa vurarak topu yatayla {ang}° açıyla {v0} m/s hızla fırlatıyor. Top vurulduktan kaç saniye sonra yörüngesinin en yüksek noktasına ulaşır? (Hava direnci önemsiz) " + SINCOS.tr,
          "A golfer hits a ball off the grass at {v0} m/s at {ang}° above the horizontal. How many seconds after the hit does the ball reach the top of its path? (Air resistance negligible) " + SINCOS.en,
          "Ein Golfer schlägt den Ball vom Rasen mit {v0} m/s unter {ang}° zur Waagerechten. Nach wie vielen Sekunden erreicht der Ball den höchsten Punkt? (Luftwiderstand vernachlässigbar) " + SINCOS.de),
        figure: (v, f) => {
          const s = f.svg(320, 140);
          s.add(f.ground(10, 310, 120), f.bayrak(290, 120), f.circle(30, 116, 4, "obj"), f.path("M 30 116 Q 150 -6 270 120", "dash"), f.arrow(30, 116, 64, 88, "acc"), f.text(76, 104, f.$("ang") + "°", { size: 10 }), f.dashed(150, 54, 150, 120));
          return s;
        },
        steps: {
          tr: ["Düşey bileşen: υy = {v0} · {sn} = {=vy} m/s.", "Tepe noktasında υy sıfırlanır: 0 = υy − g·t.", "t = {=vy} / 10 = {=vy/10:1} s."],
          en: ["Vertical component: υy = {v0} · {sn} = {=vy} m/s.", "At the top υy becomes zero: 0 = υy − g·t.", "t = {=vy} / 10 = {=vy/10:1} s."],
          de: ["Senkrechte Komponente: υy = {v0} · {sn} = {=vy} m/s.", "Im höchsten Punkt wird υy null: 0 = υy − g·t.", "t = {=vy} / 10 = {=vy/10:1} s."],
        },
      },
      { // 4: eğik tutulan su tabancası; istenen tepe yüksekliği için ilk hız
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)", v0: { values: [5, 10, 15, 20] }, h: "(v0 * sn) ^ 2 / 20" },
        answer: "v0", unit: "m/s",
        distractors: ["sqrt(20 * h)", "v0 * sn", "v0 * cs", "2 * v0", "sqrt(10 * h)"],
        decimals: 1,
        text: T(
          "Bir çocuk, su tabancasını yatayla {ang}° açı yapacak biçimde tutuyor; su, tabancanın ağzından en fazla {=h:2} m yükseğe çıkıyor. Suyun tabancadan çıkış hızı kaç m/s'dir? (Hava direnci önemsiz) " + SINCOS.tr,
          "A child holds a water pistol at {ang}° above the horizontal; the water rises at most {=h:2} m above the nozzle. At what speed does the water leave the pistol, in m/s? (Air resistance negligible) " + SINCOS.en,
          "Ein Kind hält eine Wasserpistole unter {ang}° zur Waagerechten; das Wasser steigt höchstens {=h:2} m über die Düse. Mit welcher Geschwindigkeit in m/s tritt es aus? (Luftwiderstand vernachlässigbar) " + SINCOS.de),
        figure: (v, f) => {
          const s = f.svg(320, 150);
          s.add(f.ground(10, 310, 140), f.insan(40, 140, ""), f.line(40, 112, 62, 98, "ln thick"), f.path("M 62 98 Q 160 0 270 130", "dash"), f.dashed(62, 98, 290, 98), f.dimV(166, 49, 98, f.n(v.h, 2) + " m", false));
          return s;
        },
        steps: {
          tr: ["Tepe yüksekliğini düşey bileşen belirler: h = υy² / 2g → υy = √(20 · {=h:2}) = {=v0*sn} m/s.", "υy = υ₀ · sin{ang}° → υ₀ = {=v0*sn} / {sn}.", "υ₀ = {v0} m/s."],
          en: ["The vertical component sets the height: h = υy² / 2g → υy = √(20 · {=h:2}) = {=v0*sn} m/s.", "υy = υ₀ · sin{ang}° → υ₀ = {=v0*sn} / {sn}.", "υ₀ = {v0} m/s."],
          de: ["Die senkrechte Komponente bestimmt die Höhe: h = υy² / 2g → υy = √(20 · {=h:2}) = {=v0*sn} m/s.", "υy = υ₀ · sin{ang}° → υ₀ = {=v0*sn} / {sn}.", "υ₀ = {v0} m/s."],
        },
      },
      { // 5: fıskiyenin iki farklı açılı jeti; tepe yükseklikleri farkı
        vars: { v0: { values: [5, 10, 15, 20] }, h1: "(v0 * 0.6) ^ 2 / 20", h2: "(v0 * 0.8) ^ 2 / 20" },
        answer: "h2 - h1", unit: "m", decimals: 2,
        distractors: ["h2", "h1", "h2 + h1", "v0 * v0 / 20", "(h2 - h1) / 2"],
        text: T(
          "Bir fıskiyenin iki ağzından su, aynı {v0} m/s hızla ama biri yatayla 37°, diğeri 53° açı yapacak biçimde çıkıyor. İki su jetinin çıkabildiği en büyük yükseklikler arasındaki fark kaç m'dir? (Hava direnci önemsiz) " + SINCOS.tr,
          "Water leaves two nozzles of a fountain at the same speed of {v0} m/s, one at 37° and the other at 53° above the horizontal. What is the difference between the maximum heights of the two jets, in metres? (Air resistance negligible) " + SINCOS.en,
          "Aus zwei Düsen eines Springbrunnens tritt Wasser mit gleicher Geschwindigkeit {v0} m/s aus, unter 37° bzw. 53° zur Waagerechten. Wie groß ist der Unterschied der maximalen Höhen der beiden Strahlen in Metern? (Luftwiderstand vernachlässigbar) " + SINCOS.de),
        figure: (v, f) => {
          const s = f.svg(320, 150);
          s.add(f.ground(10, 310, 130), f.rect(140, 118, 40, 12, "obj"), f.path("M 160 118 Q 230 10 300 130", "dash"), f.path("M 160 118 Q 250 50 310 110", "ln"), f.text(240, 40, "53°", { size: 10 }), f.text(284, 66, "37°", { size: 10 }));
          return s;
        },
        steps: {
          tr: ["h = (υ₀ · sin α)² / 2g.", "53° için: ({v0} · 0,8)² / 20 = {=h2:2} m; 37° için: ({v0} · 0,6)² / 20 = {=h1:2} m.", "Fark: {=h2:2} − {=h1:2} = {=h2-h1:2} m."],
          en: ["h = (υ₀ · sin α)² / 2g.", "For 53°: ({v0} · 0.8)² / 20 = {=h2:2} m; for 37°: ({v0} · 0.6)² / 20 = {=h1:2} m.", "Difference: {=h2:2} − {=h1:2} = {=h2-h1:2} m."],
          de: ["h = (υ₀ · sin α)² / 2g.", "Für 53°: ({v0} · 0,8)² / 20 = {=h2:2} m; für 37°: ({v0} · 0,6)² / 20 = {=h1:2} m.", "Differenz: {=h2:2} − {=h1:2} = {=h2-h1:2} m."],
        },
      },
    ],

  });

  add({
    id: "fiz11-egik-atis-menzil", topic: "atis", grade: 11, level: 3,
    vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)", v0: { values: [10, 20, 25, 30, 40, 50] }, vx: "v0 * cs", vy: "v0 * sn", R: "2 * vx * vy / 10" },
    answer: "R", unit: "m",
    distractors: ["vx * vy / 10", "v0 * v0 / 10", "4 * vx * vy / 10", "2 * vy * vy / 10"],
    text: T(
      "Yatay zeminden, yatayla {ang}° açı yapacak biçimde {v0} m/s hızla atılan bir cisim, atıldığı noktadan kaç m uzağa düşer? (Hava direnci önemsiz) " + SINCOS.tr,
      "An object is launched from level ground at {v0} m/s at {ang}° above the horizontal. How far from the launch point does it land, in metres? (Air resistance negligible) " + SINCOS.en,
      "Ein Körper wird vom ebenen Boden mit {v0} m/s unter {ang}° zur Waagerechten abgeworfen. In welcher Entfernung in Metern landet er? (Luftwiderstand vernachlässigbar) " + SINCOS.de),
    // Kurgular: düz zeminde eğik atış; uçuş süresi, menzilden ilk hız, tepe anındaki yatay uzaklık ve belli andaki yükseklik.
    scenarios: [
      {}, // 1: menzil (ana şablon)
      { // 2: gülle atıcı (düz zemin modeli); uçuş süresi
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)", v0: { values: [10, 15, 20, 25] }, vy: "v0 * sn" },
        answer: "2 * vy / 10", unit: "s", decimals: 1,
        distractors: ["vy / 10", "2 * v0 / 10", "2 * v0 * cs / 10", "v0 / 10", "4 * vy / 10"],
        text: T(
          "Bir sporcu, zemin hizasından bıraktığı kabul edilen bir külçeyi yatayla {ang}° açıyla {v0} m/s hızla fırlatıyor. Külçe atıldıktan kaç saniye sonra yere düşer? (Hava direnci önemsiz) " + SINCOS.tr,
          "An athlete throws a weight, assumed to be released at ground level, at {v0} m/s at {ang}° above the horizontal. How many seconds after the throw does it land? (Air resistance negligible) " + SINCOS.en,
          "Eine Sportlerin wirft eine Kugel, die als in Bodenhöhe abgeworfen gilt, mit {v0} m/s unter {ang}° zur Waagerechten. Nach wie vielen Sekunden landet sie? (Luftwiderstand vernachlässigbar) " + SINCOS.de),
        figure: (v, f) => {
          const s = f.svg(320, 140);
          s.add(f.ground(10, 310, 120), f.kosucu(30, 120, ""), f.circle(42, 112, 6, "obj"), f.path("M 42 112 Q 160 -6 280 120", "dash"), f.arrow(42, 112, 76, 86, "acc"), f.text(88, 102, f.$("ang") + "°", { size: 10 }));
          return s;
        },
        steps: {
          tr: ["Düşey bileşen: υy = {v0} · {sn} = {=vy} m/s.", "Çıkış süresi υy / g = {=vy/10:1} s; düz zeminde iniş süresi de aynıdır.", "Uçuş süresi: 2 · {=vy/10:1} = {=2*vy/10:1} s."],
          en: ["Vertical component: υy = {v0} · {sn} = {=vy} m/s.", "Rise time υy / g = {=vy/10:1} s; on level ground the fall takes the same time.", "Flight time: 2 · {=vy/10:1} = {=2*vy/10:1} s."],
          de: ["Senkrechte Komponente: υy = {v0} · {sn} = {=vy} m/s.", "Steigzeit υy / g = {=vy/10:1} s; auf ebenem Boden ist die Fallzeit gleich.", "Flugzeit: 2 · {=vy/10:1} = {=2*vy/10:1} s."],
        },
      },
      { // 3: kale vuruşu (yerde düşen top); menzilden ilk hız
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)", v0: { values: [10, 15, 20, 25, 30] }, R: "2 * v0 * v0 * sn * cs / 10" },
        answer: "v0", unit: "m/s",
        distractors: ["sqrt(10 * R)", "R / 2", "sqrt(5 * R)", "R / (2 * cs)", "2 * v0"],
        decimals: 1,
        text: T(
          "Bir kaleci, yerdeki topa vurarak topu yatayla {ang}° açıyla gönderiyor; top {R} m ötede yere düşüyor. Top kaç m/s hızla vurulmuştur? (Zemin düz; hava direnci önemsiz) " + SINCOS.tr,
          "A goalkeeper kicks a ball off the ground at {ang}° above the horizontal; it lands {R} m away. At what speed was it kicked, in m/s? (Level ground; air resistance negligible) " + SINCOS.en,
          "Ein Torwart schießt den Ball vom Boden unter {ang}° zur Waagerechten; er landet {R} m entfernt. Mit welcher Geschwindigkeit in m/s wurde er geschossen? (Ebener Boden; Luftwiderstand vernachlässigbar) " + SINCOS.de),
        figure: (v, f) => {
          const s = f.svg(320, 150);
          s.add(f.ground(10, 310, 120), f.circle(30, 114, 6, "obj"), f.path("M 30 114 Q 155 -6 280 120", "dash"), f.text(70, 104, f.$("ang") + "°", { size: 10 }), f.dimH(30, 280, 138, f.$("R") + " m", false));
          return s;
        },
        steps: {
          tr: ["Menzil: R = 2 · υ₀² · sin α · cos α / g = υ₀² · 2 · {sn} · {cs} / 10 = υ₀² · {=2*sn*cs/10:3}.", "υ₀² = {R} / {=2*sn*cs/10:3} = {=v0*v0}.", "υ₀ = {v0} m/s."],
          en: ["Range: R = 2 · υ₀² · sin α · cos α / g = υ₀² · 2 · {sn} · {cs} / 10 = υ₀² · {=2*sn*cs/10:3}.", "υ₀² = {R} / {=2*sn*cs/10:3} = {=v0*v0}.", "υ₀ = {v0} m/s."],
          de: ["Wurfweite: R = 2 · υ₀² · sin α · cos α / g = υ₀² · 2 · {sn} · {cs} / 10 = υ₀² · {=2*sn*cs/10:3}.", "υ₀² = {R} / {=2*sn*cs/10:3} = {=v0*v0}.", "υ₀ = {v0} m/s."],
        },
      },
      { // 4: sıçrayan kurbağa; tepe noktasındayken yatay uzaklık
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)", v0: { values: [2, 2.5, 3, 4, 5] }, vx: "v0 * cs", vy: "v0 * sn" },
        answer: "vx * vy / 10", unit: "m", decimals: 2,
        distractors: ["2 * vx * vy / 10", "vy * vy / 20", "v0 * v0 / 20", "vx * vx / 10", "vx * vy / 20"],
        text: T(
          "Bir kurbağa düz zeminde yatayla {ang}° açıyla {v0} m/s hızla sıçrıyor. Kurbağa sıçramasının en yüksek noktasındayken sıçradığı noktadan yatayda kaç m uzaktadır? (Kurbağayı nokta cisim kabul ediniz; hava direnci önemsiz) " + SINCOS.tr,
          "A frog jumps on level ground at {v0} m/s at {ang}° above the horizontal. When it is at the highest point of the jump, how far horizontally is it from the take-off point, in metres? (Treat the frog as a point; air resistance negligible) " + SINCOS.en,
          "Ein Frosch springt auf ebenem Boden mit {v0} m/s unter {ang}° zur Waagerechten. Wie weit (waagerecht) ist er im höchsten Punkt vom Absprungpunkt entfernt, in Metern? (Als Massenpunkt betrachten; Luftwiderstand vernachlässigbar) " + SINCOS.de),
        figure: (v, f) => {
          const s = f.svg(300, 156);
          s.add(f.ground(10, 290, 120), f.path("M 30 118 q 6 -14 18 -6 q 4 -6 8 0 l 4 6 z", "obj"), f.path("M 44 112 Q 150 -4 256 120", "dash"), f.dot(150, 54, 3), f.dashed(150, 54, 150, 120), f.dimH(44, 150, 142, "?", false));
          return s;
        },
        steps: {
          tr: ["Bileşenler: υx = {v0} · {cs} = {=vx:2} m/s, υy = {v0} · {sn} = {=vy:2} m/s.", "Tepeye çıkış süresi: t = υy / g = {=vy/10:3} s.", "Yatay uzaklık: x = υx · t = {=vx:2} · {=vy/10:3} = {=vx*vy/10:2} m (menzilin yarısı)."],
          en: ["Components: υx = {v0} · {cs} = {=vx:2} m/s, υy = {v0} · {sn} = {=vy:2} m/s.", "Time to the top: t = υy / g = {=vy/10:3} s.", "Horizontal distance: x = υx · t = {=vx:2} · {=vy/10:3} = {=vx*vy/10:2} m (half the range)."],
          de: ["Komponenten: υx = {v0} · {cs} = {=vx:2} m/s, υy = {v0} · {sn} = {=vy:2} m/s.", "Steigzeit: t = υy / g = {=vy/10:3} s.", "Waagerechter Abstand: x = υx · t = {=vx:2} · {=vy/10:3} = {=vx*vy/10:2} m (halbe Wurfweite)."],
        },
      },
      { // 5: oyuncak roketatar; belli bir andaki yükseklik
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)", v0: { values: [20, 25, 30, 40, 50] }, t: { values: [1, 2, 3] }, vy: "v0 * sn", y: "vy * t - 5 * t * t" },
        where: ["y > 0", "t != vy / 10", "y != v0 * cs * t", "y != vy * vy / 20"],
        answer: "y", unit: "m", decimals: 2,
        distractors: ["vy * t", "vy * t + 5 * t * t", "v0 * t - 5 * t * t", "vy * vy / 20", "v0 * cs * t"],
        text: T(
          "Bir oyuncak fırlatıcı, köpük bir topu yerden yatayla {ang}° açıyla {v0} m/s hızla fırlatıyor. Top fırlatıldıktan {t} s sonra yerden kaç m yüksektedir? (Hava direnci önemsiz) " + SINCOS.tr,
          "A toy launcher fires a foam ball from the ground at {v0} m/s at {ang}° above the horizontal. How high above the ground is the ball {t} s after launch, in metres? (Air resistance negligible) " + SINCOS.en,
          "Ein Spielzeugwerfer schießt einen Schaumstoffball vom Boden mit {v0} m/s unter {ang}° zur Waagerechten. Wie hoch über dem Boden ist der Ball {t} s nach dem Abschuss, in Metern? (Luftwiderstand vernachlässigbar) " + SINCOS.de),
        figure: (v, f) => {
          const s = f.svg(320, 140);
          s.add(f.ground(10, 310, 120), f.poly([[20, 120], [50, 120], [56, 104], [40, 100]], "obj"), f.path("M 50 104 Q 165 -10 290 120", "dash"), f.arrow(50, 104, 80, 80, "acc"), f.text(92, 96, f.$("ang") + "°", { size: 10 }), f.dot(120, 50, 3), f.text(130, 46, "t = " + f.$("t") + " s", { cls: "mut", size: 10, a: "start" }));
          return s;
        },
        steps: {
          tr: ["Düşey bileşen: υy = {v0} · {sn} = {=vy} m/s.", "Düşeyde: y = υy · t − ½ · g · t² = {=vy} · {t} − 5 · {t}².", "y = {=vy*t} − {=5*t*t} = {y} m."],
          en: ["Vertical component: υy = {v0} · {sn} = {=vy} m/s.", "Vertically: y = υy · t − ½ · g · t² = {=vy} · {t} − 5 · {t}².", "y = {=vy*t} − {=5*t*t} = {y} m."],
          de: ["Senkrechte Komponente: υy = {v0} · {sn} = {=vy} m/s.", "Senkrecht: y = υy · t − ½ · g · t² = {=vy} · {t} − 5 · {t}².", "y = {=vy*t} − {=5*t*t} = {y} m."],
        },
      },
    ],

  });

  add({
    id: "fiz11-surtunme-durma", topic: "enerji", grade: 11, level: 2,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { v0: { values: [4, 6, 8, 10, 12] }, k: { values: [0.2, 0.25, 0.4, 0.5] }, x: "v0 * v0 / (20 * k)" },
    where: "abs(x * 10 - round(x * 10)) < 0.000001",
    answer: "x", unit: "m",
    distractors: ["v0 * v0 / (10 * k)", "v0 / (10 * k)", "v0 * v0 * k / 20", "v0 * v0 / 20"],
    text: T(
      "Yatay zeminde {v0} m/s hızla kaymakta olan bir kutu ile zemin arasındaki kinetik sürtünme katsayısı {k} olduğuna göre kutu durana kadar kaç m yol alır? (g = 10 m/s²)",
      "A box slides across a horizontal floor at {v0} m/s; the coefficient of kinetic friction is {k}. How far does it slide before stopping, in metres? (g = 10 m/s²)",
      "Eine Kiste gleitet mit {v0} m/s über einen waagerechten Boden; die Gleitreibungszahl beträgt {k}. Welche Strecke in Metern legt sie bis zum Stillstand zurück? (g = 10 m/s²)"),
    // Kurgular: aynı model (−k·m·g·x = −½mv₀²); farklı bilinen/istenen (k, süre, ilk hız, ısıya dönüşen enerji).
    scenarios: [
      {}, // 1: kutu, durma yolu (ana şablon)
      { // 2: buz — sürtünme katsayısı bilinmiyor
        answer: "k", decimals: 2, unit: "",
        distractors: ["v0 * v0 / (10 * x)", "v0 / (20 * x)", "v0 * v0 * x / 20", "20 * x / (v0 * v0)"],
        text: T(
          "Düz bir buz pistinde {v0} m/s hızla kaymaya başlayan bir kutu, tam {x:1} m yol alıp duruyor. Kutu ile buz arasındaki kinetik sürtünme katsayısı kaçtır? (g = 10 m/s²)",
          "A box starts sliding at {v0} m/s on a level ice rink and stops after exactly {x:1} m. What is the coefficient of kinetic friction between box and ice? (g = 10 m/s²)",
          "Eine Kiste beginnt mit {v0} m/s auf einer ebenen Eisfläche zu gleiten und bleibt nach genau {x:1} m stehen. Wie groß ist die Gleitreibungszahl zwischen Kiste und Eis? (g = 10 m/s²)",
        ),
        steps: {
          tr: ["İş–enerji teoremi: −k·m·g·x = −½·m·v₀² → k = v₀² / (2·g·x).", "k = {=v0*v0} / (2 · 10 · {x:1}) = {k:2}."],
          en: ["Work–energy theorem: −k·m·g·x = −½·m·v₀² → k = v₀² / (2·g·x).", "k = {=v0*v0} / (2 · 10 · {x:1}) = {k:2}."],
          de: ["Arbeits-Energie-Satz: −k·m·g·x = −½·m·v₀² → k = v₀² / (2·g·x).", "k = {=v0*v0} / (2 · 10 · {x:1}) = {k:2}."],
        },
      },
      { // 3: depo — durma süresi
        vars: { v0: { values: [4, 6, 8, 10, 12] }, k: { values: [0.2, 0.25, 0.4, 0.5] }, t: "v0 / (10 * k)" },
        where: "abs(t * 10 - round(t * 10)) < 0.000001",
        answer: "t", decimals: 1, unit: "s",
        distractors: ["v0 / (20 * k)", "v0 * k / 10", "10 * k / v0", "v0 * v0 / (20 * k)"],
        text: T(
          "Bir depoda beton zeminde {v0} m/s hızla kaymaya başlayan bir koli ile zemin arasındaki kinetik sürtünme katsayısı {k} olarak veriliyor. Koli kaç saniye sonra durur? (g = 10 m/s²)",
          "A parcel starts sliding at {v0} m/s on a concrete warehouse floor; the coefficient of kinetic friction is {k}. After how many seconds does it stop? (g = 10 m/s²)",
          "Ein Paket beginnt mit {v0} m/s auf einem Betonboden im Lager zu gleiten; die Gleitreibungszahl beträgt {k}. Nach wie vielen Sekunden bleibt es stehen? (g = 10 m/s²)",
        ),
        steps: {
          tr: ["Sürtünme kuvveti k·m·g sabittir; yavaşlama a = k·g = {=k*10} m/s².", "t = v₀ / a = {v0} / {=k*10} = {t:1} s."],
          en: ["The friction force k·m·g is constant; the deceleration is a = k·g = {=k*10} m/s².", "t = v₀ / a = {v0} / {=k*10} = {t:1} s."],
          de: ["Die Reibungskraft k·m·g ist konstant; die Verzögerung beträgt a = k·g = {=k*10} m/s².", "t = v₀ / a = {v0} / {=k*10} = {t:1} s."],
        },
      },
      { // 4: market tezgâhı — ilk hız bilinmiyor
        answer: "v0", decimals: 0, unit: "m/s",
        distractors: ["x * k * 20", "x * k * 10", "sqrt(10 * k * x)", "sqrt(40 * k * x)", "2 * k * x"],
        text: T(
          "Bir market tezgâhında kayan bir kutu, tezgâh ile arasındaki kinetik sürtünme katsayısı {k} iken {x:1} m yol alıp duruyor. Kutunun ilk sürati kaç m/s'ydi? (g = 10 m/s²)",
          "A box slides along a supermarket counter with a coefficient of kinetic friction {k} and stops after {x:1} m. What was its initial speed, in m/s? (g = 10 m/s²)",
          "Eine Kiste rutscht über eine Supermarktkasse (Gleitreibungszahl {k}) und bleibt nach {x:1} m stehen. Wie groß war ihre Anfangsgeschwindigkeit in m/s? (g = 10 m/s²)",
        ),
        steps: {
          tr: ["−k·m·g·x = −½·m·v₀² → v₀² = 2·k·g·x.", "v₀² = 2 · {k} · 10 · {x:1} = {=v0*v0} → v₀ = {v0} m/s."],
          en: ["−k·m·g·x = −½·m·v₀² → v₀² = 2·k·g·x.", "v₀² = 2 · {k} · 10 · {x:1} = {=v0*v0} → v₀ = {v0} m/s."],
          de: ["−k·m·g·x = −½·m·v₀² → v₀² = 2·k·g·x.", "v₀² = 2 · {k} · 10 · {x:1} = {=v0*v0} → v₀ = {v0} m/s."],
        },
      },
      { // 5: kargo bandı — ısıya dönüşen enerji
        vars: { v0: { values: [4, 6, 8, 10, 12] }, k: { values: [0.2, 0.25, 0.4, 0.5] }, m: { values: [2, 5, 10, 20] }, x: "v0 * v0 / (20 * k)", Q: "0.5 * m * v0 * v0" },
        where: "abs(x * 10 - round(x * 10)) < 0.000001",
        answer: "Q", decimals: 0, unit: "J",
        distractors: ["m * v0 * v0", "0.5 * m * v0", "k * m * 10", "0.25 * m * v0 * v0"],
        text: T(
          "Bir kargo bandından çıkan {m} kg kütleli koli ahşap zeminde {v0} m/s hızla kaymaya başlıyor ve sürtünme yüzünden duruyor. Kolinin durana kadar sürtünmeyle ısıya dönüşen kinetik enerjisi kaç J'dür? (g = 10 m/s²)",
          "A {m} kg parcel leaving a cargo conveyor starts sliding at {v0} m/s on a wooden floor and comes to rest because of friction. How much kinetic energy does friction turn into heat before it stops, in J? (g = 10 m/s²)",
          "Ein Paket von {m} kg verlässt ein Förderband, beginnt mit {v0} m/s auf einem Holzboden zu gleiten und kommt durch Reibung zum Stehen. Wie viel kinetische Energie wandelt die Reibung bis dahin in Wärme um, in J? (g = 10 m/s²)",
        ),
        steps: {
          tr: ["Koli durana kadar bütün kinetik enerjisini sürtünmeyle kaybeder: Q = ½·m·v₀².", "Q = ½ · {m} · {v0}² = {Q} J. (Sürtünme katsayısı yalnız yolu belirler; yol {x:1} m.)"],
          en: ["The parcel loses all its kinetic energy to friction: Q = ½·m·v₀².", "Q = ½ · {m} · {v0}² = {Q} J. (The coefficient only fixes the distance, here {x:1} m.)"],
          de: ["Das Paket verliert seine gesamte kinetische Energie durch Reibung: Q = ½·m·v₀².", "Q = ½ · {m} · {v0}² = {Q} J. (Die Reibungszahl bestimmt nur die Strecke, hier {x:1} m.)"],
        },
      },
    ],
  });

  add({
    id: "fiz11-yay-hiz", topic: "enerji", grade: 11, level: 2,
    vars: { m: { values: [0.5, 1, 2] }, v: { values: [2, 3, 4, 5, 6, 8] }, x: { values: [0.1, 0.2, 0.4] }, k: "m * v * v / (x * x)" },
    where: "k == round(k)",
    answer: "v", unit: "m/s",
    distractors: ["v * v", "v / 2", "2 * v", "x * k / (10 * m)"],
    text: T(
      "Yay sabiti {k} N/m olan bir yay {x} m sıkıştırılıyor ve önüne {m} kg kütleli bir cisim konup serbest bırakılıyor. Sürtünmeler önemsiz olduğuna göre cisim yaydan kaç m/s hızla ayrılır?",
      "A spring with spring constant {k} N/m is compressed by {x} m, a {m} kg object is placed in front of it and released. Ignoring friction, with what speed does the object leave the spring, in m/s?",
      "Eine Feder mit der Federkonstante {k} N/m wird um {x} m zusammengedrückt; davor liegt ein Körper der Masse {m} kg, der losgelassen wird. Mit welcher Geschwindigkeit in m/s verlässt er die Feder (ohne Reibung)?"),
    // Kurgular: aynı model (½kx² = ½mv²); farklı düzenek.
    scenarios: [
      {}, // 1: ana şablon
      { // 2: yaylı top
        text: T(
          "Yay sabiti {k} N/m olan bir top atma yayı {x} m sıkıştırılıyor ve önüne {m} kg kütleli bir top konup serbest bırakılıyor. Sürtünmeler önemsiz olduğuna göre top yaydan kaç m/s hızla ayrılır?",
          "A launcher spring of spring constant {k} N/m is compressed by {x} m and a ball of mass {m} kg is placed in front of it and released. Friction is negligible. At what speed in m/s does the ball leave the spring?",
          "Eine Abschussfeder mit der Federkonstante {k} N/m wird um {x} m zusammengedrückt, davor wird eine Kugel der Masse {m} kg gelegt und losgelassen. Reibung ist vernachlässigbar. Mit welcher Geschwindigkeit in m/s verlässt die Kugel die Feder?",
        ),
      },
      { // 3: flipper
        vars: { m: { values: [0.1, 0.2, 0.4, 0.5] }, v: { values: [2, 3, 4, 5, 6, 8] }, x: { values: [0.1, 0.2, 0.4] }, k: "m * v * v / (x * x)" },
        text: T(
          "Yay sabiti {k} N/m olan bir langırt yayı {x} m sıkıştırılıyor ve önüne {m} kg kütleli bir bilye konup serbest bırakılıyor. Sürtünmeler önemsiz olduğuna göre bilye yaydan kaç m/s hızla ayrılır?",
          "A pinball plunger spring of spring constant {k} N/m is compressed by {x} m and a ball of mass {m} kg is placed in front of it and released. Friction is negligible. At what speed in m/s does the ball leave the spring?",
          "Eine Flipper-Feder mit der Federkonstante {k} N/m wird um {x} m zusammengedrückt, davor wird eine Kugel der Masse {m} kg gelegt und losgelassen. Reibung ist vernachlässigbar. Mit welcher Geschwindigkeit in m/s verlässt die Kugel die Feder?",
        ),
      },
      { // 4: laboratuvar arabası
        text: T(
          "Yay sabiti {k} N/m olan bir laboratuvar yayı {x} m sıkıştırılıyor ve önüne {m} kg kütleli bir araba konup serbest bırakılıyor. Sürtünmeler önemsiz olduğuna göre araba yaydan kaç m/s hızla ayrılır?",
          "A laboratory spring of spring constant {k} N/m is compressed by {x} m and a cart of mass {m} kg is placed in front of it and released. Friction is negligible. At what speed in m/s does the cart leave the spring?",
          "Eine Laborfeder mit der Federkonstante {k} N/m wird um {x} m zusammengedrückt, davor wird ein Wagen der Masse {m} kg gestellt und losgelassen. Reibung ist vernachlässigbar. Mit welcher Geschwindigkeit in m/s verlässt der Wagen die Feder?",
        ),
      },
      { // 5: oyuncak tabanca
        text: T(
          "Yay sabiti {k} N/m olan bir oyuncak tabancanın yayı {x} m sıkıştırılıyor ve önüne {m} kg kütleli bir mermi konup serbest bırakılıyor. Sürtünmeler önemsiz olduğuna göre mermi yaydan kaç m/s hızla ayrılır?",
          "The spring of a toy gun, of spring constant {k} N/m, is compressed by {x} m and a dart of mass {m} kg is placed in front of it and released. Friction is negligible. At what speed in m/s does the dart leave the spring?",
          "Die Feder einer Spielzeugpistole mit der Federkonstante {k} N/m wird um {x} m zusammengedrückt, davor wird ein Pfeil der Masse {m} kg gelegt und losgelassen. Reibung ist vernachlässigbar. Mit welcher Geschwindigkeit in m/s verlässt der Pfeil die Feder?",
        ),
      },
    ],
  });

  add({
    id: "fiz11-momentum-yapisma", topic: "momentum", grade: 11, level: 2,
    vars: { m1: { min: 1, max: 6 }, m2: { min: 1, max: 6 }, v1: { values: [4, 6, 8, 10, 12] }, v: "m1 * v1 / (m1 + m2)" },
    where: "abs(v * 10 - round(v * 10)) < 0.000001",
    answer: "v", unit: "m/s",
    distractors: ["v1 / 2", "m2 * v1 / (m1 + m2)", "v1", "m1 * v1 / m2"],
    text: T(
      "Sürtünmesiz yatay düzlemde {v1} m/s hızla giden {m1} kg kütleli K cismi, durmakta olan {m2} kg kütleli L cismine çarpıp ona yapışıyor. Çarpışmadan sonra cisimlerin ortak hızı kaç m/s olur?",
      "On a frictionless horizontal surface, object K ({m1} kg) moving at {v1} m/s hits object L ({m2} kg) at rest and sticks to it. What is their common speed after the collision, in m/s?",
      "Auf einer reibungsfreien waagerechten Fläche stößt Körper K ({m1} kg) mit {v1} m/s auf den ruhenden Körper L ({m2} kg) und bleibt an ihm haften. Wie groß ist ihre gemeinsame Geschwindigkeit danach in m/s?"),
    // Kurgular: aynı model (momentum korunumu, esnek olmayan çarpışma); farklı nesneler ve ortamlar.
    scenarios: [
      {}, // 1: K ve L cisimleri (ana şablon)
      { // 2: buzda iki kızak
        text: T(
          "Sürtünmesiz yatay buzda {v1} m/s hızla giden {m1} kg kütleli K kızağı, durmakta olan {m2} kg kütleli L kızağına çarpıp ona kenetleniyor. Çarpışmadan sonra kızakların ortak hızı kaç m/s olur?",
          "On frictionless horizontal ice, sled K ({m1} kg) moving at {v1} m/s hits sled L ({m2} kg), which is at rest, and they lock together. What is the common velocity of the sleds after the collision, in m/s?",
          "Auf reibungsfreiem waagerechtem Eis stößt der Schlitten K ({m1} kg) mit {v1} m/s gegen den ruhenden Schlitten L ({m2} kg) und beide koppeln aneinander. Wie groß ist die gemeinsame Geschwindigkeit der Schlitten nach dem Stoß in m/s?",
        ),
      },
      { // 3: hava yastıklı ray
        text: T(
          "Sürtünmesiz sayılan yatay bir hava rayında {v1} m/s hızla giden {m1} kg kütleli K arabası, durmakta olan {m2} kg kütleli L arabasına çarpıp ona yapışıyor. Çarpışmadan sonra arabaların ortak hızı kaç m/s olur?",
          "On a horizontal air track, taken as frictionless, cart K ({m1} kg) moving at {v1} m/s hits cart L ({m2} kg), which is at rest, and sticks to it. What is the common velocity of the carts after the collision, in m/s?",
          "Auf einer waagerechten, als reibungsfrei angenommenen Luftkissenbahn stößt der Wagen K ({m1} kg) mit {v1} m/s gegen den ruhenden Wagen L ({m2} kg) und bleibt an ihm haften. Wie groß ist die gemeinsame Geschwindigkeit der Wagen nach dem Stoß in m/s?",
        ),
      },
      { // 4: oyuncak vagonlar
        text: T(
          "Sürtünmesiz düz bir rayda {v1} m/s hızla giden {m1} kg kütleli K vagonu, rayda durmakta olan {m2} kg kütleli L vagonuna çarpıp kenetleniyor. Çarpışmadan sonra vagonların ortak hızı kaç m/s olur?",
          "On a straight frictionless track, wagon K ({m1} kg) moving at {v1} m/s hits wagon L ({m2} kg), which stands still on the track, and they couple. What is the common velocity of the wagons after the collision, in m/s?",
          "Auf einem geraden reibungsfreien Gleis stößt der Wagen K ({m1} kg) mit {v1} m/s gegen den stehenden Wagen L ({m2} kg) und beide kuppeln. Wie groß ist die gemeinsame Geschwindigkeit der Wagen nach dem Stoß in m/s?",
        ),
      },
      { // 5: kil toplar
        text: T(
          "Sürtünmesiz yatay bir masada {v1} m/s hızla yuvarlanan {m1} kg kütleli K kil topu, durmakta olan {m2} kg kütleli L kil topuna çarpıp ona yapışıyor. Çarpışmadan sonra topların ortak hızı kaç m/s olur?",
          "On a frictionless horizontal table, a clay ball K ({m1} kg) moving at {v1} m/s hits a clay ball L ({m2} kg), which is at rest, and sticks to it. What is the common velocity of the balls after the collision, in m/s?",
          "Auf einem reibungsfreien waagerechten Tisch trifft die Tonkugel K ({m1} kg) mit {v1} m/s auf die ruhende Tonkugel L ({m2} kg) und bleibt an ihr haften. Wie groß ist die gemeinsame Geschwindigkeit der Kugeln nach dem Stoß in m/s?",
        ),
      },
    ],
  });

  add({
    id: "fiz11-itme-kuvvet", topic: "momentum", grade: 11, level: 3,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { m: { values: [0.2, 0.4, 0.5] }, v1: { values: [10, 15, 20] }, v2: { values: [5, 10, 15] }, dt: { values: [0.01, 0.02, 0.05, 0.1] }, F: "m * (v1 + v2) / dt" },
    where: "F == round(F)",
    answer: "F", unit: "N",
    distractors: ["m * abs(v1 - v2) / dt", "m * v1 / dt", "m * (v1 + v2) / (2 * dt)", "2 * m * (v1 + v2) / dt"],
    text: T(
      "Kütlesi {m} kg olan bir top duvara {v1} m/s hızla dik olarak çarpıyor ve {v2} m/s hızla geri dönüyor. Top duvara {dt} s değdiğine göre duvarın topa uyguladığı ortalama kuvvetin büyüklüğü kaç N'dir?",
      "A {m} kg ball hits a wall head-on at {v1} m/s and bounces back at {v2} m/s. The contact lasts {dt} s. What is the magnitude of the average force of the wall on the ball, in newtons?",
      "Ein Ball der Masse {m} kg trifft senkrecht mit {v1} m/s auf eine Wand und prallt mit {v2} m/s zurück. Die Berührung dauert {dt} s. Wie groß ist der Betrag der mittleren Kraft der Wand auf den Ball in Newton?"),
    // Kurgular: aynı model (F_ort·Δt = |Δp|, hız yönü değişir); farklı top ve duvar.
    scenarios: [
      {}, // 1: duvara çarpan top (ana şablon)
      { // 2: squash
        text: T(
          "Squash oyuncusu {m} kg kütleli topu kort duvarına doğru vuruyor. Top duvara dik gelip {v1} m/s hızla çarpıyor, {v2} m/s hızla geri sekiyor; temas {dt} s sürüyor. Duvarın topa uyguladığı ortalama kuvvet kaç N'dir?",
          "A squash player hits a ball of mass {m} kg towards the court wall. It arrives perpendicular to the wall at {v1} m/s and bounces back at {v2} m/s, with contact lasting {dt} s. What is the average force the wall exerts on the ball, in N?",
          "Ein Squashspieler schlägt einen Ball der Masse {m} kg gegen die Courtwand. Er trifft senkrecht mit {v1} m/s auf, springt mit {v2} m/s zurück, die Berührung dauert {dt} s. Wie groß ist die mittlere Kraft der Wand auf den Ball in N?",
        ),
      },
      { // 3: hentbol antrenman
        text: T(
          "Antrenmanda kütlesi {m} kg olan bir hentbol topu, salon duvarına {v1} m/s hızla dik olarak çarpıp {v2} m/s hızla geri dönüyor. Top duvara {dt} s değdiğine göre duvarın topa uyguladığı ortalama kuvvetin büyüklüğü kaç N'dir?",
          "In training, a handball of mass {m} kg hits the hall wall perpendicularly at {v1} m/s and rebounds at {v2} m/s. The ball is in contact with the wall for {dt} s. What is the magnitude of the average force the wall exerts on the ball, in N?",
          "Im Training trifft ein Handball der Masse {m} kg mit {v1} m/s senkrecht auf die Hallenwand und springt mit {v2} m/s zurück. Der Ball berührt die Wand {dt} s lang. Wie groß ist der Betrag der mittleren Kraft der Wand auf den Ball in N?",
        ),
      },
      { // 4: tenis duvarı
        text: T(
          "Bir tenisçi, kütlesi {m} kg olan topu antrenman duvarına {v1} m/s hızla dik olarak vuruyor; top {v2} m/s hızla geri dönüyor. Top duvarla {dt} s temas ettiğine göre duvarın topa uyguladığı ortalama kuvvetin büyüklüğü kaç N'dir?",
          "A tennis player hits a ball of mass {m} kg perpendicularly against a practice wall at {v1} m/s; the ball returns at {v2} m/s. The ball is in contact with the wall for {dt} s. What is the magnitude of the average force the wall exerts on the ball, in N?",
          "Eine Tennisspielerin schlägt einen Ball der Masse {m} kg mit {v1} m/s senkrecht gegen eine Trainingswand; der Ball kommt mit {v2} m/s zurück. Der Ball berührt die Wand {dt} s lang. Wie groß ist der Betrag der mittleren Kraft der Wand auf den Ball in N?",
        ),
      },
      { // 5: lastik top, laboratuvar
        text: T(
          "Fizik laboratuvarında kütlesi {m} kg olan bir lastik top, sert bir duvara {v1} m/s hızla dik olarak çarpıyor ve {v2} m/s hızla geri sekiyor. Temas süresi {dt} s olduğuna göre duvarın topa uyguladığı ortalama kuvvetin büyüklüğü kaç N'dir?",
          "In the physics lab a rubber ball of mass {m} kg hits a rigid wall perpendicularly at {v1} m/s and bounces back at {v2} m/s. The contact time is {dt} s. What is the magnitude of the average force the wall exerts on the ball, in N?",
          "Im Physiklabor trifft ein Gummiball der Masse {m} kg mit {v1} m/s senkrecht auf eine feste Wand und springt mit {v2} m/s zurück. Die Berührungszeit beträgt {dt} s. Wie groß ist der Betrag der mittleren Kraft der Wand auf den Ball in N?",
        ),
      },
    ],
  });

  add({
    id: "fiz11-tork-tahterevalli", topic: "tork", grade: 11, level: 2,
    vars: { G1: { values: [200, 300, 400, 600] }, d1: { values: [1, 1.5, 2, 3] }, G2: { values: [200, 300, 400, 600] }, d2: "G1 * d1 / G2" },
    where: ["G1 != G2", "d2 <= 6", "abs(d2 * 100 - round(d2 * 100)) < 0.000001"],
    answer: "d2", decimals: 2, unit: "m",
    distractors: ["G2 * d1 / G1", "d1", "2 * d1", "(G1 + G2) * d1 / G2"],
    text: T(
      "Ağırlığı önemsiz bir tahterevallide, destek noktasının solunda ve desteğe {d1} m uzakta {G1} N ağırlığında bir çocuk oturuyor. {G2} N ağırlığındaki ikinci çocuk, tahterevallinin yatay dengede kalması için desteğin sağında, desteğe kaç m uzağa oturmalıdır?",
      "On a seesaw of negligible weight, a child weighing {G1} N sits {d1} m to the left of the pivot. How far to the right of the pivot must a second child weighing {G2} N sit for the seesaw to balance horizontally, in metres?",
      "Auf einer Wippe mit vernachlässigbarem Gewicht sitzt ein Kind mit {G1} N Gewichtskraft {d1} m links vom Drehpunkt. Wie weit rechts vom Drehpunkt in Metern muss ein zweites Kind mit {G2} N sitzen, damit die Wippe waagerecht im Gleichgewicht ist?"),
    // Kurgular: aynı denge ilkesi (Στ = 0), farklı düzenek ve bilinmeyen.
    scenarios: [
      {}, // 1: park tahterevallisi, sağdaki çocuğun konumu (ana şablon)
      { // 2: ters soru — sağdaki çocuğun ağırlığı
        answer: "G2", decimals: 0, unit: "N",
        distractors: ["G1", "G1 * d2 / d1", "G1 + d2", "G1 * d1"],
        text: T(
          "Okul bahçesindeki ağırlığı önemsiz bir tahterevalli yatay dengededir. Soldaki çocuğun ağırlığı {G1} N ve desteğe uzaklığı {d1} m; sağdaki arkadaşı desteğe {d2} m uzakta oturmaktadır. Sağdaki çocuğun ağırlığı kaç N'dur?",
          "A seesaw of negligible weight in a schoolyard is in horizontal equilibrium. The child on the left weighs {G1} N and sits {d1} m from the pivot; the friend on the right sits {d2} m from it. What is the weight of the child on the right, in N?",
          "Eine Wippe vernachlässigbarer Masse auf einem Schulhof ist waagerecht im Gleichgewicht. Das Kind links wiegt {G1} N und sitzt {d1} m vom Drehpunkt entfernt; der Freund rechts sitzt {d2} m entfernt. Wie groß ist die Gewichtskraft des rechten Kindes in N?"),
        steps: {
          tr: ["Destek noktasına göre torkların toplamı sıfırdır: {G1} · {d1} = G<sub>2</sub> · {d2}.", "G<sub>2</sub> = {=G1*d1} / {d2} = {G2} N."],
          en: ["The torques about the pivot add to zero: {G1} · {d1} = G<sub>2</sub> · {d2}.", "G<sub>2</sub> = {=G1*d1} / {d2} = {G2} N."],
          de: ["Die Drehmomente um den Drehpunkt summieren sich zu null: {G1} · {d1} = G<sub>2</sub> · {d2}.", "G<sub>2</sub> = {=G1*d1} / {d2} = {G2} N."],
        },
      },
      { // 3: destek noktasının tepkisi (ΣF = 0)
        answer: "G1 + G2", decimals: 0, unit: "N",
        distractors: ["G1", "G2", "abs(G1 - G2)", "2 * (G1 + G2)"],
        text: T(
          "Ağırlığı önemsiz bir tahterevalli sahilde tek bir desteğin üzerinde yatay dengededir. Desteğin solunda {d1} m uzakta {G1} N, sağında {d2} m uzakta {G2} N ağırlığında birer çocuk oturmaktadır. Destek tahterevalliye kaç N'luk kuvvet uygular?",
          "A seesaw of negligible weight balances horizontally on a single pivot at the beach. Children weighing {G1} N and {G2} N sit {d1} m left and {d2} m right of the pivot. What force does the pivot exert on the seesaw, in N?",
          "Eine Wippe vernachlässigbarer Masse liegt am Strand auf einem einzigen Drehpunkt waagerecht im Gleichgewicht. Kinder mit {G1} N und {G2} N sitzen {d1} m links bzw. {d2} m rechts vom Drehpunkt. Welche Kraft übt der Drehpunkt auf die Wippe aus, in N?"),
        steps: {
          tr: ["Tahterevalli ötelenmediği için düşey kuvvetlerin toplamı sıfırdır (ağırlığı önemsiz).", "Destek kuvveti iki ağırlığın toplamına eşittir: {G1} + {G2} = {=G1+G2} N."],
          en: ["The seesaw does not accelerate, so the vertical forces add to zero (weight negligible).", "The pivot force equals the sum of the two weights: {G1} + {G2} = {=G1+G2} N."],
          de: ["Die Wippe beschleunigt nicht, daher ist die Summe der senkrechten Kräfte null (Eigengewicht vernachlässigbar).", "Die Stützkraft ist gleich der Summe beider Gewichtskräfte: {G1} + {G2} = {=G1+G2} N."],
        },
      },
      { // 4: bilim merkezi — sağ uçta dinamometre (çocuk yok)
        answer: "G1 * d1 / d2", decimals: 0, unit: "N",
        distractors: ["G1", "G1 * d2 / d1", "G1 * d1", "G1 + d1"],
        text: T(
          "Bir bilim merkezindeki deney düzeneğinde ağırlığı önemsiz bir çubuk, ortadaki desteğin üzerinde yataydır. Çubuğun sol tarafında desteğe {d1} m uzakta {G1} N'luk bir ağırlık asılıdır. Sağ tarafta desteğe {d2} m uzaklıktaki bir dinamometre çubuğu aşağı çekerek yatay dengeyi sağlamaktadır. Dinamometre kaç N gösterir?",
          "In a science-centre set-up a rod of negligible weight lies horizontally on a central pivot. A {G1} N weight hangs {d1} m left of the pivot. On the right, a spring balance {d2} m from the pivot pulls the rod down to keep it horizontal. What does the spring balance read, in N?",
          "In einem Science-Center-Versuch liegt ein Stab vernachlässigbarer Masse waagerecht auf einem mittigen Drehpunkt. Links hängt {d1} m vom Drehpunkt ein Gewicht von {G1} N. Rechts zieht ein Federkraftmesser {d2} m vom Drehpunkt den Stab nach unten und hält ihn waagerecht. Was zeigt der Kraftmesser an, in N?"),
        steps: {
          tr: ["Destek noktasına göre tork dengesi: {G1} · {d1} = F · {d2}.", "F = {=G1*d1} / {d2} = {=G1*d1/d2} N (dinamometrenin gösterdiği değer)."],
          en: ["Torque balance about the pivot: {G1} · {d1} = F · {d2}.", "F = {=G1*d1} / {d2} = {=G1*d1/d2} N (the balance reading)."],
          de: ["Drehmomentgleichgewicht um den Drehpunkt: {G1} · {d1} = F · {d2}.", "F = {=G1*d1} / {d2} = {=G1*d1/d2} N (Anzeige des Kraftmessers)."],
        },
      },
      { // 5: levye — soldaki yükün konumu (ters soru)
        answer: "d1", decimals: 2, unit: "m",
        distractors: ["d2", "G1 * d2 / G2", "G2 * d2 / (G1 + G2)", "d2 + G2 / G1"],
        text: T(
          "Bir inşaat işçisi ağırlığı önemsiz bir levyeyi destek noktasına göre döndürerek {G1} N'luk bir yükü kaldırmak istiyor. İşçi, desteğe {d2} m uzaklıktan levyeye {G2} N'luk kuvveti aşağı doğru uygulayarak levyeyi yatay dengede tutuyor. Yük, desteğe kaç m uzaklıktadır?",
          "A construction worker uses a lever of negligible weight to lift a {G1} N load. Pushing down with {G2} N at {d2} m from the fulcrum, the worker holds the lever in horizontal equilibrium. How far is the load from the fulcrum, in m?",
          "Ein Bauarbeiter hebt mit einem Hebel vernachlässigbarer Masse eine Last von {G1} N. Mit einer nach unten gerichteten Kraft von {G2} N im Abstand {d2} m vom Drehpunkt hält er den Hebel waagerecht im Gleichgewicht. Wie weit ist die Last vom Drehpunkt entfernt, in m?"),
        steps: {
          tr: ["Destek noktasına göre torkların toplamı sıfırdır: {G1} · d<sub>1</sub> = {G2} · {d2}.", "d<sub>1</sub> = {=G2*d2} / {G1} = {d1:2} m."],
          en: ["The torques about the fulcrum add to zero: {G1} · d<sub>1</sub> = {G2} · {d2}.", "d<sub>1</sub> = {=G2*d2} / {G1} = {d1:2} m."],
          de: ["Die Drehmomente um den Drehpunkt summieren sich zu null: {G1} · d<sub>1</sub> = {G2} · {d2}.", "d<sub>1</sub> = {=G2*d2} / {G1} = {d1:2} m."],
        },
      },
    ],
  });

  add({
    id: "fiz11-tork-anahtar", topic: "tork", grade: 11, level: 1,
    vars: { F: { values: [20, 40, 50, 80, 100] }, d: { values: [0.2, 0.25, 0.3, 0.4, 0.5] }, s: { values: [0, 1] }, ang: "if(s, 30, 90)", tau: "F * d * if(s, 0.5, 1)" },
    answer: "tau", unit: "N·m",
    distractors: ["F * d * if(s, 1, 0.5)", "F / d", "F * d / 4", "2 * F * d"],
    text: T(
      "Bir somun anahtarına, somunun merkezinden {d} m uzaktaki bir noktada, anahtarla {ang}° açı yapan {F} N büyüklüğünde bir kuvvet uygulanıyor. Kuvvetin somunun merkezine göre torkunun büyüklüğü kaç N·m'dir? (sin 30° = 0,5)",
      "A force of {F} N is applied to a spanner at a point {d} m from the centre of the nut, at {ang}° to the spanner. What is the magnitude of the torque about the centre of the nut, in N·m? (sin 30° = 0.5)",
      "Auf einen Schraubenschlüssel wirkt {d} m von der Mutternmitte entfernt eine Kraft von {F} N unter {ang}° zum Schlüssel. Wie groß ist der Betrag des Drehmoments bezüglich der Mutternmitte in N·m? (sin 30° = 0,5)"),
    // Kurgular: aynı model (τ = F·d·sinθ); farklı alet. s=1 → 90°, değilse 30° ({if:s|30|90} ana adımlarda).
    scenarios: [
      {}, // 1: somun anahtarı (ana şablon)
      { // 2: bisiklet pedalı
        text: T(
          "Bir bisiklet pedal kolunda, pedal eksenine göre dönme merkezinden {d} m uzaktaki bir noktada, kolla {ang}° açı yapan {F} N büyüklüğünde bir kuvvet uygulanıyor. Kuvvetin dönme merkezine göre torkunun büyüklüğü kaç N·m'dir? (sin 30° = 0,5)",
          "A force of {F} N making an angle of {ang}° with the crank is applied to a bicycle pedal crank at a point {d} m from the centre of rotation. What is the magnitude of the torque of the force about the centre of rotation, in N·m? (sin 30° = 0.5)",
          "Auf eine Fahrradkurbel wirkt in einem Punkt, der {d} m vom Drehpunkt entfernt ist, eine Kraft von {F} N, die mit der Kurbel einen Winkel von {ang}° bildet. Wie groß ist der Betrag des Drehmoments der Kraft bezüglich des Drehpunkts in N·m? (sin 30° = 0,5)",
        ),
      },
      { // 3: lokma/tork anahtarı, oto lastik
        text: T(
          "Bir oto lastik değişiminde, bijon somununun merkezinden {d} m uzaktaki bir noktada, bijon anahtarıyla {ang}° açı yapan {F} N büyüklüğünde bir kuvvet uygulanıyor. Kuvvetin somunun merkezine göre torkunun büyüklüğü kaç N·m'dir? (sin 30° = 0,5)",
          "When changing a car tyre, a force of {F} N making an angle of {ang}° with the wheel wrench is applied at a point {d} m from the centre of the wheel nut. What is the magnitude of the torque of the force about the centre of the nut, in N·m? (sin 30° = 0.5)",
          "Beim Reifenwechsel wirkt in einem Punkt, der {d} m vom Mittelpunkt der Radmutter entfernt ist, eine Kraft von {F} N, die mit dem Radschlüssel einen Winkel von {ang}° bildet. Wie groß ist der Betrag des Drehmoments der Kraft bezüglich des Mittelpunkts der Mutter in N·m? (sin 30° = 0,5)",
        ),
      },
      { // 4: vana
        text: T(
          "Bir su tesisatçısı, bir vananın dönme ekseninden {d} m uzaktaki bir noktadan, boru anahtarıyla {ang}° açı yapan {F} N büyüklüğünde bir kuvvet uyguluyor. Kuvvetin vananın dönme eksenine göre torkunun büyüklüğü kaç N·m'dir? (sin 30° = 0,5)",
          "A plumber applies a force of {F} N, making an angle of {ang}° with the pipe wrench, at a point {d} m from the rotation axis of a valve. What is the magnitude of the torque of the force about the valve's axis, in N·m? (sin 30° = 0.5)",
          "Ein Installateur übt in einem Punkt, der {d} m von der Drehachse eines Ventils entfernt ist, mit dem Rohrschlüssel eine Kraft von {F} N aus, die mit dem Schlüssel einen Winkel von {ang}° bildet. Wie groß ist der Betrag des Drehmoments der Kraft bezüglich der Ventilachse in N·m? (sin 30° = 0,5)",
        ),
      },
      { // 5: kriko/direksiyon (cıvata sökme)
        text: T(
          "Bir bakım teknisyeni, bir cıvatanın merkezinden {d} m uzaktaki bir noktada, lokma kolu ile {ang}° açı yapan {F} N büyüklüğünde bir kuvvet uyguluyor. Kuvvetin cıvatanın merkezine göre torkunun büyüklüğü kaç N·m'dir? (sin 30° = 0,5)",
          "A maintenance technician applies a force of {F} N, making an angle of {ang}° with the socket handle, at a point {d} m from the centre of a bolt. What is the magnitude of the torque of the force about the centre of the bolt, in N·m? (sin 30° = 0.5)",
          "Ein Wartungstechniker übt in einem Punkt, der {d} m vom Mittelpunkt einer Schraube entfernt ist, mit dem Steckschlüsselgriff eine Kraft von {F} N aus, die mit dem Griff einen Winkel von {ang}° bildet. Wie groß ist der Betrag des Drehmoments der Kraft bezüglich des Schraubenmittelpunkts in N·m? (sin 30° = 0,5)",
        ),
      },
    ],
  });

  // ===================== 11. sınıf: Elektrik ve manyetizma =====================

  // Coulomb oranı: kurgular kuvveti N yerine nesneye uygun birimde (mN, μN, pN) sorar; çözüm adımları birime göre kurulur.
  const COU = (u) => ({
    tr: ["Coulomb yasası: F = k · q₁ · q₂ / r². Kuvvet yüklerin çarpımıyla doğru, uzaklığın karesiyle ters orantılıdır.", "Yükler {a} ve {b} katına çıkınca kuvvet {a} · {b} = {=a*b} katına çıkar.", "Uzaklık {n} katına çıkınca kuvvet {n}² = {=n*n} katına iner.", "F' = {F} · {=a*b} / {=n*n} = {F2} " + u + "."],
    en: ["Coulomb's law: F = k · q₁ · q₂ / r². The force is proportional to the product of the charges and inversely proportional to the square of the distance.", "Multiplying the charges by {a} and {b} multiplies the force by {a} · {b} = {=a*b}.", "Multiplying the distance by {n} divides the force by {n}² = {=n*n}.", "F' = {F} · {=a*b} / {=n*n} = {F2} " + u + "."],
    de: ["Coulomb-Gesetz: F = k · q₁ · q₂ / r². Die Kraft ist proportional zum Produkt der Ladungen und umgekehrt proportional zum Quadrat des Abstands.", "Faktoren {a} und {b} bei den Ladungen vervielfachen die Kraft mit {a} · {b} = {=a*b}.", "Der {n}-fache Abstand teilt die Kraft durch {n}² = {=n*n}.", "F' = {F} · {=a*b} / {=n*n} = {F2} " + u + "."],
  });
  add({
    id: "fiz11-coulomb-oran", topic: "elektrikalan", grade: 11, level: 2,
    vars: { F: { values: [8, 12, 16, 24, 36, 48] }, a: { values: [2, 3] }, b: { values: [2, 4] }, n: { values: [2, 3, 4] }, F2: "F * a * b / (n * n)" },
    where: "abs(F2 * 10 - round(F2 * 10)) < 0.000001",
    answer: "F2", unit: "N",
    distractors: ["F * a * b / n", "F * a * b", "F * (a + b) / (n * n)", "F * a * b * n * n"],
    text: T(
      "Aralarında r uzaklığı bulunan q<sub>1</sub> ve q<sub>2</sub> noktasal yükleri birbirine {F} N büyüklüğünde elektriksel kuvvet uyguluyor. q<sub>1</sub> yükü {a} katına, q<sub>2</sub> yükü {b} katına ve aradaki uzaklık {n} katına çıkarılırsa yükler arasındaki kuvvetin büyüklüğü kaç N olur?",
      "Point charges q<sub>1</sub> and q<sub>2</sub> a distance r apart exert an electric force of {F} N on each other. If q<sub>1</sub> is multiplied by {a}, q<sub>2</sub> by {b} and the distance by {n}, what is the new force in newtons?",
      "Zwei Punktladungen q<sub>1</sub> und q<sub>2</sub> im Abstand r üben aufeinander eine Kraft von {F} N aus. Wie groß ist die Kraft in Newton, wenn q<sub>1</sub> mit {a}, q<sub>2</sub> mit {b} und der Abstand mit {n} multipliziert werden?"),
    // Kurgular: noktasal yükler, asılı mantar toplar (mN), Coulomb burulma terazisi (μN), iyon tuzağı (nN), boya damlacıkları (μN)
    scenarios: [
      {},
      { unit: "mN", steps: COU("mN"), text: T(
        "Bir fizik laboratuvarında yalıtkan ipliklerle asılmış, yüklü iki küçük mantar top (q<sub>1</sub> ve q<sub>2</sub>) birbirini {F} mN büyüklüğünde bir kuvvetle itiyor. Öğretmen toplardan birinin yükünü {a} katına, ötekinin yükünü {b} katına çıkarıp toplar arasındaki uzaklığı {n} katına açıyor. Toplar arasındaki itme kuvveti kaç mN olur?",
        "In a physics lab, two small charged cork balls (q<sub>1</sub> and q<sub>2</sub>) hanging from insulating threads repel each other with a force of {F} mN. The teacher multiplies one ball's charge by {a}, the other's by {b} and moves the balls apart to {n} times the distance. What is the repulsive force now, in mN?",
        "In einem Physiklabor stoßen sich zwei an Isolierfäden hängende, geladene kleine Korkkugeln (q<sub>1</sub> und q<sub>2</sub>) mit einer Kraft von {F} mN ab. Die Lehrkraft vervielfacht die Ladung der einen Kugel mit {a}, die der anderen mit {b} und vergrößert den Abstand auf das {n}-Fache. Wie groß ist die Abstoßungskraft jetzt in mN?") },
      { unit: "μN", steps: COU("μN"), text: T(
        "Coulomb'un burulma terazisi benzeri bir düzenekte, çubuğun ucundaki q<sub>1</sub> yüklü küre ile sabit q<sub>2</sub> yüklü küre birbirini {F} μN büyüklüğünde çekiyor. Deneyde q<sub>1</sub> yükü {a} katına, q<sub>2</sub> yükü {b} katına çıkarılıp küreler arasındaki uzaklık {n} katına çıkarılırsa çekim kuvveti kaç μN olur?",
        "In a torsion-balance set-up like Coulomb's, the sphere of charge q<sub>1</sub> at the end of the rod and the fixed sphere of charge q<sub>2</sub> attract each other with a force of {F} μN. If q<sub>1</sub> is multiplied by {a}, q<sub>2</sub> by {b} and the distance between the spheres by {n}, what is the attractive force in μN?",
        "In einer Drehwaage wie der von Coulomb ziehen sich die Kugel mit der Ladung q<sub>1</sub> am Stabende und die feste Kugel mit der Ladung q<sub>2</sub> mit {F} μN an. Wird q<sub>1</sub> mit {a}, q<sub>2</sub> mit {b} und der Abstand der Kugeln mit {n} multipliziert, wie groß ist die Anziehungskraft in μN?") },
      { unit: "nN", steps: COU("nN"), text: T(
        "Bir iyon tuzağında aralarında r uzaklığı bulunan iki iyon (q<sub>1</sub> ve q<sub>2</sub>) birbirini {F} nN büyüklüğünde bir kuvvetle itiyor. Lazerle birinci iyonun yükü {a} katına, ikincinin yükü {b} katına çıkarılıyor (yeni elektronlar koparılıyor) ve tuzağın elektrotları iyonlar arasındaki uzaklığı {n} katına çıkarıyor. İyonların birbirine uyguladığı kuvvet kaç nN olur?",
        "In an ion trap, two ions (q<sub>1</sub> and q<sub>2</sub>) a distance r apart repel each other with a force of {F} nN. A laser multiplies the charge of the first ion by {a} and that of the second by {b} (more electrons are knocked off), and the trap electrodes increase the distance between the ions to {n} times its value. What is the force between the ions now, in nN?",
        "In einer Ionenfalle stoßen sich zwei Ionen (q<sub>1</sub> und q<sub>2</sub>) im Abstand r mit {F} nN ab. Ein Laser vervielfacht die Ladung des ersten Ions mit {a} und die des zweiten mit {b} (weitere Elektronen werden abgelöst), und die Elektroden der Falle vergrößern den Abstand auf das {n}-Fache. Wie groß ist die Kraft zwischen den Ionen jetzt in nN?") },
      { unit: "μN", steps: COU("μN"), text: T(
        "Bir elektrostatik boya tabancasından çıkan, zıt yüklü iki damlacık (q<sub>1</sub> ve q<sub>2</sub>) birbirini {F} μN büyüklüğünde bir kuvvetle çekiyor. Damlacıklar havada ilerlerken birinci damlacık yük kazanarak yükünü {a} katına, ikincisi yükünü {b} katına çıkarıyor; aynı sırada aralarındaki uzaklık {n} katına çıkıyor. Damlacıklar arasındaki kuvvet kaç μN olur?",
        "Two oppositely charged droplets (q<sub>1</sub> and q<sub>2</sub>) leaving an electrostatic paint gun attract each other with a force of {F} μN. While flying, the first droplet gains charge and multiplies its charge by {a}, the second multiplies its charge by {b}; at the same time the distance between them becomes {n} times as large. What is the force between the droplets, in μN?",
        "Zwei entgegengesetzt geladene Tröpfchen (q<sub>1</sub> und q<sub>2</sub>) aus einer elektrostatischen Lackierpistole ziehen sich mit {F} μN an. Im Flug vervielfacht das erste Tröpfchen seine Ladung mit {a}, das zweite mit {b}; gleichzeitig wird der Abstand {n}-mal so groß. Wie groß ist die Kraft zwischen den Tröpfchen in μN?") },
    ],
  });

  add({
    id: "fiz11-elektrik-alan", topic: "elektrikalan", grade: 11, level: 2,
    vars: { q: { values: [1, 2, 3, 4, 5, 6] }, r: { values: [1, 2, 3] }, E: "9000 * q / (r * r)" },
    where: "E == round(E)",
    answer: "E", unit: "N/C",
    // #128: r = 1 iken ilk iki çeldirici cevaba eşitleniyordu; v1 eski listeyi korur
    distractors: ["9000 * q / r", "4500 * q / (r * r)", "9000 * q / (2 * r)", "900 * q / (r * r)", "18000 * q / (r * r)", "9000 * q"],
    v1: { distractors: ["9000 * q / r", "9000 * q", "4500 * q / (r * r)", "9000 * q / (2 * r)"] },
    text: T(
      "{q} μC'lük noktasal bir yükün kendisinden {r} m uzaktaki bir noktada oluşturduğu elektrik alanın büyüklüğü kaç N/C'dir? (k = 9·10<sup>9</sup> N·m²/C²)",
      "What is the magnitude of the electric field produced by a {q} μC point charge at a distance of {r} m, in N/C? (k = 9·10<sup>9</sup> N·m²/C²)",
      "Wie groß ist der Betrag des elektrischen Feldes einer Punktladung von {q} μC im Abstand {r} m, in N/C? (k = 9·10<sup>9</sup> N·m²/C²)"),
    // Kurgular: noktasal yük, yalıtkan ayaklı küre + alan ölçer, tavandan asılı yüklü top, bilim merkezi kubbesi, deneme yükü
    scenarios: [
      {},
      { text: T(
        "Bir gösteri deneyinde yalıtkan ayak üzerine oturtulmuş küçük bir metal küre {q} μC yükle yükleniyor. Öğrenci, elektrik alan ölçerinin algılayıcısını kürenin merkezinden {r} m uzağa tutuyor; küre bu uzaklıktan noktasal yük gibi davranıyor. Ölçerin göstermesi gereken alan büyüklüğü kaç N/C'dir? (k = 9·10<sup>9</sup> N·m²/C²)",
        "In a demonstration, a small metal sphere on an insulating stand is charged with {q} μC. A student holds the probe of an electric field meter {r} m from the sphere's centre; from that distance the sphere acts as a point charge. What field magnitude should the meter read, in N/C? (k = 9·10<sup>9</sup> N·m²/C²)",
        "In einem Demonstrationsversuch wird eine kleine Metallkugel auf einem Isolierfuß mit {q} μC geladen. Ein Schüler hält die Sonde eines Feldmessgeräts {r} m vom Kugelmittelpunkt entfernt; aus dieser Entfernung wirkt die Kugel wie eine Punktladung. Welchen Feldbetrag muss das Gerät anzeigen, in N/C? (k = 9·10<sup>9</sup> N·m²/C²)") },
      { text: T(
        "Yalıtkan bir iple tavandan sarkıtılmış küçük bir metal top {q} μC yükle yüklenmiştir. Topun tam altında, merkezinden {r} m aşağıdaki bir noktaya yerleştirilen küçük bir kâğıt parçasının bulunduğu yerde elektrik alanın büyüklüğü kaç N/C'dir? (Top noktasal yük sayılır; k = 9·10<sup>9</sup> N·m²/C²)",
        "A small metal ball hanging from the ceiling on an insulating string carries a charge of {q} μC. What is the magnitude of the electric field where a small scrap of paper lies, {r} m directly below the centre of the ball, in N/C? (Treat the ball as a point charge; k = 9·10<sup>9</sup> N·m²/C²)",
        "Eine kleine Metallkugel, die an einem Isolierfaden von der Decke hängt, trägt die Ladung {q} μC. Wie groß ist der Betrag des elektrischen Feldes dort, wo ein kleines Papierstück {r} m senkrecht unter dem Kugelmittelpunkt liegt, in N/C? (Kugel als Punktladung; k = 9·10<sup>9</sup> N·m²/C²)") },
      { text: T(
        "Bir bilim merkezinde yüklü küçük bir Van de Graaff kubbesinin yükü {q} μC'tur. Merkezden {r} m uzakta durup elektrometre sondasını kubbeye doğru tutan görevli, o noktadaki elektrik alanın büyüklüğünü hesaplıyor. Sonuç kaç N/C'dir? (Kubbe noktasal yük sayılır; k = 9·10<sup>9</sup> N·m²/C²)",
        "At a science centre the charge of a small Van de Graaff dome is {q} μC. A guide stands {r} m from its centre holding an electrometer probe towards the dome and calculates the field there. What is the magnitude in N/C? (Treat the dome as a point charge; k = 9·10<sup>9</sup> N·m²/C²)",
        "In einem Wissenschaftszentrum trägt eine kleine Van-de-Graaff-Kuppel die Ladung {q} μC. Eine Betreuerin steht {r} m vom Mittelpunkt entfernt und berechnet das Feld an dieser Stelle. Wie groß ist sein Betrag in N/C? (Kuppel als Punktladung; k = 9·10<sup>9</sup> N·m²/C²)") },
      { text: T(
        "Bir deneme yükü, {q} μC'lük bir yükün {r} m yakınına getiriliyor. Deneme yükü kaldırılsa bile o noktada var olan elektrik alanın büyüklüğü kaç N/C'dir? (Yük noktasal sayılır; k = 9·10<sup>9</sup> N·m²/C²)",
        "A test charge is brought {r} m from a {q} μC charge. What is the magnitude of the electric field that exists at that point even if the test charge is removed, in N/C? (Treat the charge as a point charge; k = 9·10<sup>9</sup> N·m²/C²)",
        "Eine Probeladung wird {r} m an eine Ladung von {q} μC herangebracht. Wie groß ist der Betrag des elektrischen Feldes, das an dieser Stelle auch ohne die Probeladung vorhanden ist, in N/C? (Punktladung; k = 9·10<sup>9</sup> N·m²/C²)") },
    ],
  });

  add({
    id: "fiz11-potansiyel-is", topic: "elektrikalan", grade: 11, level: 2,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { q: { values: [2, 3, 4, 5, 6] }, VA: { values: [10, 20, 30, 40, 50] }, VB: { values: [-10, 0, 5, 15, 60] }, W: "q * (VA - VB)" },
    where: "VA != VB",
    answer: "W", unit: "μJ",
    // #128: işaret süzgeci ters işaretli çeldiricileri attığı için çoğu seçenek rastgele dolguydu; v1 eski listeyi korur
    distractors: ["q * (VA + VB)", "q * VA", "(VA - VB) / q", "q * VB", "q * (VA - VB) / 2", "2 * q * (VA - VB)"],
    v1: { distractors: ["q * (VB - VA)", "q * (VA + VB)", "q * VA", "q * VB"] },
    text: T(
      "Bir elektrik alanda A noktasının potansiyeli {VA} V, B noktasının potansiyeli {VB} V'tur. +{q} μC'lük yük A'dan B'ye götürülürken elektriksel kuvvetin yaptığı iş kaç μJ'dür?",
      "In an electric field, point A is at {VA} V and point B at {VB} V. How much work in μJ does the electric force do when a +{q} μC charge moves from A to B?",
      "In einem elektrischen Feld hat Punkt A das Potenzial {VA} V und Punkt B {VB} V. Welche Arbeit in μJ verrichtet die elektrische Kraft, wenn eine Ladung von +{q} μC von A nach B gebracht wird?"),
    // Kurgular: elektrik alan, iki levha arasında yağ damlası, tarama elektrodu (iyon), yüklü kürenin çevresinde deneme yükü, bulut–yer modeli
    scenarios: [
      {},
      { text: T(
        "Bir fizik deneyinde iki levha arasındaki alanda, levhalara yakın A noktasının potansiyeli {VA} V, B noktasının potansiyeli {VB} V ölçülüyor. Bir öğrenci, +{q} μC yüklü küçük bir metal topu yalıtkan bir sapla A'dan B'ye getiriyor. Bu sırada elektriksel kuvvetin topa yaptığı iş kaç μJ'dür?",
        "In an experiment, the potential at point A near one plate in the field between two plates is measured as {VA} V and at point B as {VB} V. A student carries a small metal ball of charge +{q} μC from A to B on an insulating handle. How much work in μJ does the electric force do on the ball?",
        "In einem Versuch misst man im Feld zwischen zwei Platten am Punkt A, nahe einer Platte, das Potenzial {VA} V und am Punkt B {VB} V. Ein Schüler trägt eine kleine Metallkugel der Ladung +{q} μC an einem Isoliergriff von A nach B. Welche Arbeit in μJ verrichtet die elektrische Kraft dabei an der Kugel?") },
      { text: T(
        "Bir elektron mikroskobunun iyon kaynağında A noktasının potansiyeli {VA} V, B noktasınınki {VB} V'tur. +{q} μC'lük toplam yük taşıyan bir iyon demeti A'dan B'ye gidiyor. Elektriksel kuvvetin demete yaptığı iş kaç μJ'dür?",
        "In the ion source of an electron microscope, point A is at {VA} V and point B at {VB} V. An ion beam carrying a total charge of +{q} μC travels from A to B. How much work in μJ does the electric force do on the beam?",
        "In der Ionenquelle eines Elektronenmikroskops liegt Punkt A auf {VA} V und Punkt B auf {VB} V. Ein Ionenstrahl mit der Gesamtladung +{q} μC läuft von A nach B. Welche Arbeit in μJ verrichtet die elektrische Kraft am Strahl?") },
      { text: T(
        "Yüklü büyük bir metal kürenin çevresinde A noktasının potansiyeli {VA} V, B noktasının potansiyeli {VB} V'tur. Bir öğrenci +{q} μC'lük küçük deneme yükünü A'dan B'ye taşıyor. Alan, deneme yükü üzerine kaç μJ iş yapar? (Negatif sonuç, işin dışarıdan yapılması gerektiğini gösterir.)",
        "Around a large charged metal sphere, point A is at {VA} V and point B at {VB} V. A student moves a small +{q} μC test charge from A to B. How much work in μJ does the field do on the test charge? (A negative result means the work must be done externally.)",
        "Um eine große geladene Metallkugel liegt Punkt A auf {VA} V und Punkt B auf {VB} V. Ein Schüler bringt eine kleine Probeladung von +{q} μC von A nach B. Welche Arbeit in μJ verrichtet das Feld an der Probeladung? (Ein negatives Ergebnis bedeutet, dass die Arbeit von außen verrichtet werden muss.)") },
      { text: T(
        "Bir bulut–yer modelinde bulutun altındaki hava sütununda A noktasının potansiyeli {VA} V, B noktasının potansiyeli {VB} V olarak alınıyor (gerçek değerlere kıyasla çok küçük, ölçekli bir model). Bu iki nokta arasında +{q} μC'lük bir yük A'dan B'ye taşınıyor. Elektriksel kuvvetin yaptığı iş kaç μJ'dür?",
        "In a cloud-to-ground model, point A in the air column beneath the cloud is taken to be at {VA} V and point B at {VB} V (a scaled-down model, far smaller than real values). A +{q} μC charge is moved from A to B. How much work in μJ does the electric force do?",
        "In einem Wolke-Erde-Modell liegt Punkt A in der Luftsäule unter der Wolke auf {VA} V und Punkt B auf {VB} V (ein verkleinertes Modell, weit unter den echten Werten). Eine Ladung von +{q} μC wird von A nach B gebracht. Welche Arbeit in μJ verrichtet die elektrische Kraft?") },
    ],
  });

  add({
    id: "fiz11-sigac-enerji", topic: "elektrikalan", grade: 11, level: 2,
    vars: { C: { values: [2, 4, 5, 10] }, V: { values: [6, 10, 12, 20] } },
    answer: "C * V * V / 2", unit: "μJ",
    distractors: ["C * V * V", "C * V", "C * V / 2", "C * C * V / 2"],
    text: T(
      "Sığası {C} μF olan bir sığaç (kondansatör), {V} V'luk bir üretece bağlanarak tamamen yükleniyor. Sığaçta depolanan enerji kaç μJ'dür?",
      "A {C} μF capacitor is fully charged by connecting it to a {V} V source. How much energy is stored in it, in μJ?",
      "Ein Kondensator mit der Kapazität {C} μF wird an einer Spannungsquelle von {V} V vollständig geladen. Wie viel Energie in μJ ist darin gespeichert?"),
    // Kurgular: sığaç + üreteç, fotoğraf flaşı, güç kaynağı sığacı, robot LED boşalması, dokunmatik ekran
    scenarios: [
      {},
      { text: T(
        "Bir fotoğraf makinesinin flaş devresinde sığası {C} μF olan bir sığaç, {V} V'luk bir kaynakla tamamen dolduruluyor. Flaş patladığında sığaçtaki enerjinin tamamı boşalıyorsa açığa çıkan enerji kaç μJ'dür?",
        "In a camera flash circuit, a {C} μF capacitor is charged fully from a {V} V supply. If the flash discharges all the stored energy, how much energy is released, in μJ?",
        "In der Blitzschaltung einer Kamera wird ein Kondensator mit {C} μF an einer {V}-V-Quelle vollständig geladen. Wie viel Energie in μJ wird frei, wenn der Blitz die gesamte gespeicherte Energie entlädt?") },
      { text: T(
        "Bir öğrenci, bilgisayar güç kaynağından söktüğü {C} μF'lık bir sığacı {V} V'luk bir pille tam olarak yükleyip gerilimini multimetreyle kontrol ediyor. Sığaçta depolanan elektriksel potansiyel enerji kaç μJ'dür?",
        "A student takes a {C} μF capacitor from a computer power supply and charges it fully with a {V} V battery and checks its voltage with a multimeter. How much electric potential energy is stored in the capacitor, in μJ?",
        "Eine Schülerin nimmt einen {C}-μF-Kondensator aus einem Computernetzteil, lädt ihn mit einer {V}-V-Batterie vollständig auf und prüft seine Spannung mit einem Multimeter. Wie viel elektrische potenzielle Energie in μJ ist im Kondensator gespeichert?") },
      { text: T(
        "Bir robot yarışmasında takım, {C} μF'lık bir sığacı {V} V'luk bataryaya bağlayarak tamamen şarj ediyor ve sığacı bir LED üzerinden boşaltıyor. LED'e aktarılabilecek en fazla enerji kaç μJ'dür? (Kayıplar yok sayılır.)",
        "In a robot contest, a team charges a {C} μF capacitor completely from a {V} V battery and discharges it through an LED. What is the maximum energy that can be delivered to the LED, in μJ? (Ignore losses.)",
        "Bei einem Roboterwettbewerb lädt ein Team einen {C}-μF-Kondensator an einer {V}-V-Batterie vollständig auf und entlädt ihn über eine LED. Wie viel Energie in μJ kann höchstens an die LED abgegeben werden? (Verluste werden vernachlässigt.)") },
      { text: T(
        "Dokunmatik bir ekranın algılama devresinde sığası {C} μF olan bir sığaç, {V} V'luk bir gerilimle sürekli dolup boşalıyor. Her dolumda sığaçta depolanan enerji kaç μJ'dür?",
        "In the sensing circuit of a touch screen, a {C} μF capacitor repeatedly charges and discharges with a {V} V supply. How much energy is stored in the capacitor each time it is fully charged, in μJ?",
        "In der Sensorschaltung eines Touchscreens wird ein Kondensator mit {C} μF mit {V} V immer wieder geladen und entladen. Wie viel Energie in μJ ist bei jeder vollständigen Ladung im Kondensator gespeichert?") },
    ],
  });

  add({
    id: "fiz11-manyetik-kuvvet", topic: "manyetizma", grade: 11, level: 1,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { B: { values: [0.2, 0.4, 0.5, 0.8] }, I: { values: [2, 4, 5, 10] }, L: { values: [0.5, 1, 2] } },
    answer: "B * I * L", unit: "N",
    distractors: ["B * I / L", "I * L / B", "B * L", "2 * B * I * L"],
    text: T(
      "Büyüklüğü {B} T olan düzgün bir manyetik alana dik olarak yerleştirilmiş {L} m uzunluğundaki düz bir telden {I} A akım geçiyor. Tele etki eden manyetik kuvvetin büyüklüğü kaç N'dir?",
      "A straight wire {L} m long, perpendicular to a uniform magnetic field of {B} T, carries a current of {I} A. What is the magnitude of the magnetic force on the wire, in newtons?",
      "Ein gerader Draht der Länge {L} m liegt senkrecht in einem homogenen Magnetfeld von {B} T und führt einen Strom von {I} A. Wie groß ist der Betrag der magnetischen Kraft auf den Draht in Newton?"),
    scenarios: [
      {}, // 1: ana kalıp
      { text: T(
        "Bir elektrik motorunda büyüklüğü {B} T olan düzgün manyetik alana dik yerleştirilmiş {L} m uzunluğundaki bir rotor telinden {I} A akım geçiyor. Tele etki eden manyetik kuvvetin büyüklüğü kaç N'dir?",
        "In an electric motor a rotor wire {L} m long, perpendicular to a uniform magnetic field of {B} T, carries a current of {I} A. What is the magnitude of the magnetic force on the wire, in newtons?",
        "In einem Elektromotor liegt ein {L} m langer Rotordraht senkrecht in einem homogenen Magnetfeld von {B} T und führt einen Strom von {I} A. Wie groß ist der Betrag der magnetischen Kraft auf den Draht in Newton?") },
      { vars: { B: { values: [0.2, 0.4, 0.5, 0.8] }, I: { values: [2, 4, 5, 10] }, L: { values: [0.5, 1, 2] }, F: "B * I * L" },
        answer: "I", unit: "A", decimals: 1,
        where: ["F * 10 == round(F * 10)", "abs(F * 10 - round(F * 10)) < 0.000001"],
        distractors: ["F * B * L", "F / B", "F / L", "F * L / B"],
        text: T(
          "Bir hoparlörün {L} m uzunluğundaki bobin teli, büyüklüğü {B} T olan düzgün radyal manyetik alana dik yerleştirilmiştir. Tele etki eden manyetik kuvvet {F} N olduğuna göre telden geçen akım kaç A'dir?",
          "The {L} m long voice-coil wire of a loudspeaker lies perpendicular to a uniform radial magnetic field of {B} T. If the magnetic force on the wire is {F} N, what current flows through the wire, in A?",
          "Der {L} m lange Schwingspulendraht eines Lautsprechers liegt senkrecht in einem radialen Magnetfeld von {B} T. Die magnetische Kraft auf den Draht beträgt {F} N. Welcher Strom in A fließt durch den Draht?"),
        steps: {
          tr: ["Dik telde F = B·I·L olduğundan akım I = F / (B·L) bulunur.", "F = {F} N, B = {B} T, L = {L} m.", "I = {F} / ({B} · {L}) = {I} A. (Sık hata: L'yi paydaya yazmayı unutmak.)"],
          en: ["For a perpendicular wire F = B·I·L, so I = F / (B·L).", "F = {F} N, B = {B} T, L = {L} m.", "I = {F} / ({B} · {L}) = {I} A. (Common mistake: forgetting L in the denominator.)"],
          de: ["Für einen senkrechten Draht gilt F = B·I·L, also I = F / (B·L).", "F = {F} N, B = {B} T, L = {L} m.", "I = {F} / ({B} · {L}) = {I} A. (Häufiger Fehler: L im Nenner vergessen.)"],
        } },
      { vars: { B: { values: [0.2, 0.4, 0.5, 0.8] }, I: { values: [2, 4, 5, 10] }, L: { values: [0.5, 1, 2] }, F: "B * I * L" },
        answer: "B", unit: "T", decimals: 1,
        where: ["abs(F * 10 - round(F * 10)) < 0.000001"],
        distractors: ["F * I * L", "F / I", "F * L / I", "F * I / L"],
        text: T(
          "Bir akım terazisi deneyinde {L} m uzunluğundaki yatay bir telden {I} A akım geçirildiğinde, tel düzgün bir manyetik alana dik olduğundan {F} N'luk bir kuvvet ölçülüyor. Buna göre manyetik alanın büyüklüğü kaç T'dır?",
          "In a current-balance experiment a {I} A current flows through a horizontal wire {L} m long; the wire is perpendicular to a uniform magnetic field and a force of {F} N is measured. What is the magnitude of the magnetic field, in T?",
          "In einem Stromwaagen-Versuch fließen {I} A durch einen waagerechten, {L} m langen Draht, der senkrecht zu einem homogenen Magnetfeld liegt; gemessen wird eine Kraft von {F} N. Wie groß ist das Magnetfeld in T?"),
        steps: {
          tr: ["Dik telde F = B·I·L olduğundan B = F / (I·L) bulunur.", "F = {F} N, I = {I} A, L = {L} m.", "B = {F} / ({I} · {L}) = {B} T. (Sık hata: L'yi katmamak.)"],
          en: ["For a perpendicular wire F = B·I·L, so B = F / (I·L).", "F = {F} N, I = {I} A, L = {L} m.", "B = {F} / ({I} · {L}) = {B} T. (Common mistake: leaving out L.)"],
          de: ["Für einen senkrechten Draht gilt F = B·I·L, also B = F / (I·L).", "F = {F} N, I = {I} A, L = {L} m.", "B = {F} / ({I} · {L}) = {B} T. (Häufiger Fehler: L weglassen.)"],
        } },
      { vars: { B: { values: [0.2, 0.4, 0.5, 0.8] }, I: { values: [2, 4, 5, 10] }, L: { values: [0.5, 1, 2] }, Fa: "B * I * L / 2" },
        answer: "Fa", unit: "N", decimals: 2,
        where: ["abs(Fa * 100 - round(Fa * 100)) < 0.000001"],
        distractors: ["B * I * L", "B * I * L * 0.87", "B * I * L / 4", "2 * B * I * L"],
        text: T(
          "Bir rayda yatan {L} m uzunluğundaki iletken çubuktan {I} A akım geçiyor. Büyüklüğü {B} T olan düzgün manyetik alanın çizgileri çubukla 30° açı yaptığına göre çubuğa etki eden manyetik kuvvetin büyüklüğü kaç N'dir? (sin 30° = 0,5)",
          "A current of {I} A flows through a conducting rod {L} m long lying on a rail. The lines of the uniform magnetic field of {B} T make an angle of 30° with the rod. What is the magnitude of the magnetic force on the rod, in newtons? (sin 30° = 0.5)",
          "Durch einen {L} m langen, auf einer Schiene liegenden Leiterstab fließt ein Strom von {I} A. Die Feldlinien des homogenen Magnetfeldes von {B} T bilden mit dem Stab einen Winkel von 30°. Wie groß ist die magnetische Kraft auf den Stab in Newton? (sin 30° = 0,5)"),
        steps: {
          tr: ["Alan çizgileri tele dik değilse F = B·I·L·sinθ kullanılır; θ, tel ile alan çizgileri arasındaki açıdır.", "θ = 30° → sin 30° = 0,5; B = {B} T, I = {I} A, L = {L} m.", "F = {B} · {I} · {L} · 0,5 = {Fa:2} N. (Sık hata: sinθ'yı hiç katmamak ya da cos kullanmak.)"],
          en: ["If the field lines are not perpendicular to the wire, F = B·I·L·sinθ, where θ is the angle between the wire and the field lines.", "θ = 30° → sin 30° = 0.5; B = {B} T, I = {I} A, L = {L} m.", "F = {B} · {I} · {L} · 0.5 = {Fa:2} N. (Common mistake: leaving out sinθ or using cosine.)"],
          de: ["Stehen die Feldlinien nicht senkrecht zum Draht, gilt F = B·I·L·sinθ; θ ist der Winkel zwischen Draht und Feldlinien.", "θ = 30° → sin 30° = 0,5; B = {B} T, I = {I} A, L = {L} m.", "F = {B} · {I} · {L} · 0,5 = {Fa:2} N. (Häufiger Fehler: sinθ weglassen oder den Kosinus nehmen.)"],
        } },
    ],
  });

  add({
    id: "fiz11-induksiyon", topic: "manyetizma", grade: 11, level: 3,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { B: { values: [0.2, 0.5, 1] }, L: { values: [0.5, 1, 2] }, v: { values: [2, 4, 5, 10] }, R: { values: [1, 2, 4, 5] }, I: "B * L * v / R" },
    where: "abs(I * 100 - round(I * 100)) < 0.000001",
    answer: "I", unit: "A",
    distractors: ["B * L * v", "B * L * v * R", "B * v / R", "B * L / R"],
    text: T(
      "Büyüklüğü {B} T olan düzgün manyetik alana dik konumdaki raylar üzerinde, {L} m uzunluğundaki iletken bir çubuk {v} m/s sabit hızla kaydırılıyor. Rayların uçları {R} Ω'luk bir dirençle birleştirildiğine göre devreden geçen akım kaç A'dir? (Çubuğun ve rayların direnci önemsiz)",
      "A conducting rod {L} m long slides at a constant {v} m/s on rails perpendicular to a uniform magnetic field of {B} T. The rails are connected by a {R} Ω resistor. What current flows in the circuit, in amperes? (Rod and rails have negligible resistance)",
      "Ein leitender Stab der Länge {L} m gleitet mit konstant {v} m/s auf Schienen senkrecht zu einem homogenen Magnetfeld von {B} T. Die Schienen sind über einen Widerstand von {R} Ω verbunden. Welcher Strom in Ampere fließt? (Widerstand von Stab und Schienen vernachlässigbar)"),
    scenarios: [
      {}, // 1: ana kalıp
      { text: T(
        "Elektromanyetik indüksiyon demosunda, {B} T'lık düzgün alana dik uzanan iki paralel rayın arasına {R} Ω'luk bir lamba bağlanmıştır. Raylar üzerinde duran {L} m boyundaki metal çubuk {v} m/s'lik sabit sürate sahip olacak biçimde itildiğinde lambadan geçen akım kaç A olur? (Çubuk ve raylar ideal iletken)",
        "In an induction demonstration a lamp of {R} Ω is connected between two parallel rails lying in a uniform field of {B} T, perpendicular to it. A metal bar {L} m long resting on the rails is pushed so that it moves at a steady {v} m/s. What current flows through the lamp, in amperes? (Bar and rails are ideal conductors)",
        "In einem Induktionsversuch ist zwischen zwei parallelen Schienen, die senkrecht in einem homogenen Feld von {B} T liegen, eine Lampe mit {R} Ω angeschlossen. Ein {L} m langer Metallstab auf den Schienen wird so geschoben, dass er sich mit gleichbleibenden {v} m/s bewegt. Welcher Strom in Ampere fließt durch die Lampe? (Stab und Schienen sind ideale Leiter)") },
      { answer: "B * L * v", unit: "V", decimals: 2,
        where: ["abs(B * L * v * 100 - round(B * L * v * 100)) < 0.000001", "B * L * v != B * L * v / R"],
        distractors: ["B * L * v / R", "B * v / L", "B * L / v", "2 * B * L * v"],
        text: T(
          "Büyüklüğü {B} T olan düzgün manyetik alana dik konumdaki iki ray üzerinde, {L} m uzunluğundaki iletken bir çubuk {v} m/s sabit hızla kaydırılıyor. Çubuğun uçları arasında oluşan indüksiyon emk'sı kaç V'tur?",
          "A conducting rod {L} m long slides at a constant {v} m/s on two rails perpendicular to a uniform magnetic field of {B} T. What is the induced emf between the ends of the rod, in volts?",
          "Ein {L} m langer Leiterstab gleitet mit konstant {v} m/s auf zwei Schienen senkrecht zu einem homogenen Magnetfeld von {B} T. Wie groß ist die induzierte Spannung zwischen den Stabenden in Volt?"),
        steps: {
          tr: ["Alana dik hareket eden çubukta hareket emk'sı ε = B·L·v ile bulunur; direnç emk'yı etkilemez.", "B = {B} T, L = {L} m, v = {v} m/s.", "ε = {B} · {L} · {v} = {=B*L*v:2} V. (Sık hata: emk'yı dirence bölüp akımı vermek.)"],
          en: ["For a rod moving perpendicular to the field the motional emf is ε = B·L·v; the resistance does not affect the emf.", "B = {B} T, L = {L} m, v = {v} m/s.", "ε = {B} · {L} · {v} = {=B*L*v:2} V. (Common mistake: dividing by a resistance and giving a current.)"],
          de: ["Für einen senkrecht zum Feld bewegten Stab gilt für die Bewegungsspannung ε = B·L·v; ein Widerstand beeinflusst sie nicht.", "B = {B} T, L = {L} m, v = {v} m/s.", "ε = {B} · {L} · {v} = {=B*L*v:2} V. (Häufiger Fehler: durch einen Widerstand teilen und einen Strom angeben.)"],
        } },
      { vars: { B: { values: [0.2, 0.5, 1] }, L: { values: [0.5, 1, 2] }, v: { values: [2, 4, 5, 10] }, R: { values: [1, 2, 4, 5] }, I: "B * L * v / R" },
        answer: "v", unit: "m/s", decimals: 1,
        where: ["abs(I * 100 - round(I * 100)) < 0.000001"],
        distractors: ["I * R", "I * R * L / B", "I / (B * L * R)", "I * R / L"],
        text: T(
          "Büyüklüğü {B} T olan düzgün manyetik alana dik konumdaki raylar üzerinde {L} m uzunluğundaki iletken bir çubuk sabit hızla kaydırılıyor. Rayların uçları {R} Ω'luk bir dirençle birleştirilmiştir ve devreden {I} A akım geçmektedir. Buna göre çubuğun sürati kaç m/s'dir? (Çubuğun ve rayların direnci önemsiz)",
          "A conducting rod {L} m long slides at constant speed on rails perpendicular to a uniform magnetic field of {B} T. The rails are joined by a {R} Ω resistor and a current of {I} A flows in the circuit. What is the speed of the rod, in m/s? (Rod and rails have negligible resistance)",
          "Ein {L} m langer Leiterstab gleitet mit konstanter Geschwindigkeit auf Schienen senkrecht zu einem homogenen Magnetfeld von {B} T. Die Schienen sind über einen Widerstand von {R} Ω verbunden und im Kreis fließen {I} A. Wie groß ist die Geschwindigkeit des Stabes in m/s? (Widerstand von Stab und Schienen vernachlässigbar)"),
        steps: {
          tr: ["Emk ε = B·L·v ve akım I = ε / R olduğundan v = I·R / (B·L) bulunur.", "I = {I} A, R = {R} Ω → ε = I·R = {=I*R} V.", "v = {=I*R} / ({B} · {L}) = {v} m/s. (Sık hata: B·L çarpımına bölmeyi unutmak.)"],
          en: ["The emf is ε = B·L·v and the current I = ε / R, so v = I·R / (B·L).", "I = {I} A, R = {R} Ω → ε = I·R = {=I*R} V.", "v = {=I*R} / ({B} · {L}) = {v} m/s. (Common mistake: forgetting to divide by B·L.)"],
          de: ["Die Spannung ist ε = B·L·v und der Strom I = ε / R, also v = I·R / (B·L).", "I = {I} A, R = {R} Ω → ε = I·R = {=I*R} V.", "v = {=I*R} / ({B} · {L}) = {v} m/s. (Häufiger Fehler: nicht durch B·L teilen.)"],
        } },
      { answer: "B * I * L", unit: "N", decimals: 3,
        where: ["abs(I * 100 - round(I * 100)) < 0.000001", "abs(B * I * L * 1000 - round(B * I * L * 1000)) < 0.000001"],
        distractors: ["B * I", "I * L", "B * L * v", "2 * B * I * L"],
        text: T(
          "Büyüklüğü {B} T olan düzgün manyetik alana dik konumdaki raylar üzerinde, {L} m uzunluğundaki iletken bir çubuk {v} m/s sabit hızla çekiliyor. Rayların uçları {R} Ω'luk bir dirençle birleştirilmiştir (çubuk ve raylarda direnç ve sürtünme önemsiz). Çubuğu sabit hızla çekmek için uygulanması gereken kuvvet kaç N'dir?",
          "A conducting rod {L} m long is pulled at a constant {v} m/s along rails perpendicular to a uniform magnetic field of {B} T. The rails are joined by a {R} Ω resistor (rod and rails have negligible resistance and friction). What force must be applied to pull the rod at constant speed, in newtons?",
          "Ein {L} m langer Leiterstab wird mit konstant {v} m/s auf Schienen senkrecht zu einem homogenen Magnetfeld von {B} T gezogen. Die Schienen sind über einen Widerstand von {R} Ω verbunden (Widerstand und Reibung von Stab und Schienen vernachlässigbar). Welche Kraft in Newton ist nötig, um den Stab mit konstanter Geschwindigkeit zu ziehen?"),
        steps: {
          tr: ["Sabit hızda uygulanan kuvvet, çubuğa etki eden manyetik kuvveti dengeler: F = B·I·L.", "Önce akım: I = B·L·v / R = {B} · {L} · {v} / {R} = {I} A.", "F = {B} · {I} · {L} = {=B*I*L:3} N. (Sık hata: emk'yı kuvvet sanmak.)"],
          en: ["At constant speed the applied force balances the magnetic force on the rod: F = B·I·L.", "First the current: I = B·L·v / R = {B} · {L} · {v} / {R} = {I} A.", "F = {B} · {I} · {L} = {=B*I*L:3} N. (Common mistake: taking the emf for the force.)"],
          de: ["Bei konstanter Geschwindigkeit hält die aufgebrachte Kraft der magnetischen Kraft auf den Stab das Gleichgewicht: F = B·I·L.", "Zuerst der Strom: I = B·L·v / R = {B} · {L} · {v} / {R} = {I} A.", "F = {B} · {I} · {L} = {=B*I*L:3} N. (Häufiger Fehler: die Spannung mit der Kraft verwechseln.)"],
        } },
    ],
  });

  // ===================== 12. sınıf (yalnız AYT) =====================

  add({
    id: "fiz12-cembersel-kuvvet", topic: "cembersel", grade: 12, level: 1,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { m: { values: [0.5, 1, 2, 4] }, v: { values: [2, 3, 4, 6] }, r: { values: [0.5, 1, 2] } },
    answer: "m * v * v / r", unit: "N",
    distractors: ["m * v / r", "m * v * v * r", "m * v * v / (2 * r)", "m * v * v"],
    text: T(
      "Kütlesi {m} kg olan bir cisim, yarıçapı {r} m olan yatay bir çembersel yörüngede {v} m/s sabit süratle dolanıyor. Cisme etki eden merkezcil kuvvetin büyüklüğü kaç N'dir?",
      "A {m} kg object moves at a constant speed of {v} m/s on a horizontal circle of radius {r} m. What is the magnitude of the centripetal force on it, in newtons?",
      "Ein Körper der Masse {m} kg bewegt sich mit konstant {v} m/s auf einer waagerechten Kreisbahn mit dem Radius {r} m. Wie groß ist der Betrag der Zentripetalkraft in Newton?"),
    scenarios: [
      {}, // 1: yatay çemberde cisim
      { // 2: ipli taş, periyottan merkezcil kuvvet
        vars: { m: { values: [0.2, 0.5, 1, 2] }, r: { values: [0.5, 1, 1.5, 2] }, Tp: { values: [1, 2, 3] }, F: "m * 36 * r / (Tp * Tp)" },
        where: ["abs(F * 100 - round(F * 100)) < 0.000001", "F >= 1"],
        answer: "F", unit: "N", decimals: 2,
        distractors: ["m * 6 * r / Tp", "m * 36 * r / Tp", "m * 6 * r / (Tp * Tp)", "m * 36 * r * r / (Tp * Tp)"],
        text: T("Bir çocuk, ucuna {m} kg kütleli bir taş bağladığı {r} m uzunluğundaki ipi yatay düzlemde döndürüyor. Taş bir turu {Tp} saniyede tamamlıyor. İpteki gerilme merkezcil kuvvete eşit olduğuna göre gerilme kuvveti kaç N'dir? (π = 3; ağırlığın etkisi önemsizdir.)",
          "A child whirls a stone of mass {m} kg tied to a {r} m string in a horizontal plane. The stone makes one revolution in {Tp} seconds. If the tension equals the centripetal force, what is the tension in N? (π = 3; ignore the effect of weight.)",
          "Ein Kind schwingt einen Stein der Masse {m} kg an einer {r} m langen Schnur in einer waagerechten Ebene. Der Stein braucht für einen Umlauf {Tp} Sekunden. Die Fadenkraft ist gleich der Zentripetalkraft. Wie groß ist sie in N? (π = 3; Gewichtskraft vernachlässigen.)"),
        steps: { tr: ["Çizgisel sürat: v = 2πr / T = 2 · 3 · {r} / {Tp} = {=6*r/Tp:2} m/s.", "Gerilme merkezcil kuvvettir: F = m·v²/r = m·4π²·r / T².", "F = {m} · 36 · {r} / {Tp}² = {F:2} N."],
          en: ["Linear speed: v = 2πr / T = 2 · 3 · {r} / {Tp} = {=6*r/Tp:2} m/s.", "The tension is the centripetal force: F = m·v²/r = m·4π²·r / T².", "F = {m} · 36 · {r} / {Tp}² = {F:2} N."],
          de: ["Bahngeschwindigkeit: v = 2πr / T = 2 · 3 · {r} / {Tp} = {=6*r/Tp:2} m/s.", "Die Fadenkraft ist die Zentripetalkraft: F = m·v²/r = m·4π²·r / T².", "F = {m} · 36 · {r} / {Tp}² = {F:2} N."] } },
      { // 3: viraj alan araç, km/h → sürtünme kuvveti
        vars: { m: { values: [800, 1000, 1200, 1500] }, kmh: { values: [36, 54, 72] }, r: { values: [50, 100, 150, 200] }, v: "kmh / 3.6", F: "m * v * v / r" },
        where: ["abs(F - round(F)) < 0.000001", "F >= 500"],
        answer: "F", unit: "N", decimals: 0,
        distractors: ["m * kmh * kmh / r", "m * v / r", "m * v * v", "m * v * v / (2 * r)"],
        text: T("Kütlesi {m} kg olan bir otomobil, yarıçapı {r} m olan yatay ve düz bir virajı {kmh} km/h sabit süratle dönüyor. Yolun lastiklere uyguladığı yatay sürtünme kuvveti kaç N'dir?",
          "A car of mass {m} kg takes a flat, horizontal bend of radius {r} m at a constant {kmh} km/h. What is the horizontal friction force of the road on the tyres, in N?",
          "Ein Auto der Masse {m} kg fährt mit konstant {kmh} km/h durch eine ebene, waagerechte Kurve mit dem Radius {r} m. Wie groß ist die waagerechte Reibungskraft der Straße auf die Reifen in N?"),
        steps: { tr: ["Sürati çevir: v = {kmh} / 3,6 = {v} m/s.", "Merkezcil kuvveti yatay sürtünme sağlar: f = m·v²/r.", "f = {m} · {=v*v} / {r} = {F} N."],
          en: ["Convert: v = {kmh} / 3.6 = {v} m/s.", "Horizontal friction provides the centripetal force: f = m·v²/r.", "f = {m} · {=v*v} / {r} = {F} N."],
          de: ["Umrechnen: v = {kmh} / 3,6 = {v} m/s.", "Die waagerechte Reibung liefert die Zentripetalkraft: f = m·v²/r.", "f = {m} · {=v*v} / {r} = {F} N."] } },
      { // 4: ters: merkezcil kuvvetten süratı bul (dönme dolap sepeti)
        vars: { m: { values: [20, 40, 50, 80] }, r: { values: [5, 10, 20] }, v: { values: [2, 3, 4, 5, 6] }, F: "m * v * v / r" },
        where: ["abs(F - round(F)) < 0.000001"],
        answer: "v", unit: "m/s", decimals: 0,
        distractors: ["F / m", "sqrt(F * r)", "F * r / m", "sqrt(F / m)"],
        text: T("Yatay bir döner platformun kenarında, merkezden {r} m uzakta duran {m} kg kütleli bir çocuğa platform {F} N'luk merkezcil kuvvet uyguluyor. Çocuğun çizgisel sürati kaç m/s'dir?",
          "A rotating horizontal platform exerts a centripetal force of {F} N on a child of mass {m} kg standing {r} m from the centre. What is the child's linear speed in m/s?",
          "Eine waagerechte Drehplattform übt auf ein Kind der Masse {m} kg, das {r} m vom Mittelpunkt entfernt steht, eine Zentripetalkraft von {F} N aus. Wie groß ist die Bahngeschwindigkeit des Kindes in m/s?"),
        steps: { tr: ["F = m·v²/r olduğundan v² = F·r / m.", "v² = {F} · {r} / {m} = {=v*v} m²/s².", "v = {v} m/s."],
          en: ["Since F = m·v²/r, v² = F·r / m.", "v² = {F} · {r} / {m} = {=v*v} m²/s².", "v = {v} m/s."],
          de: ["Aus F = m·v²/r folgt v² = F·r / m.", "v² = {F} · {r} / {m} = {=v*v} m²/s².", "v = {v} m/s."] } },
      { // 5: uydu: sürat ve yarıçap bilinir, merkezcil kuvvet = çekim kuvveti
        vars: { m: { values: [100, 200, 500, 1000] }, v: { values: [2, 4, 5, 8] }, R: { values: [2, 4, 5, 10] }, F: "m * v * v / R" },
        where: ["abs(F - round(F)) < 0.000001"],
        answer: "F", unit: "N", decimals: 0,
        distractors: ["m * v * 1000 / R", "m * v * v * R", "m * v * v / (2 * R)", "m * v * v * 1000 / R"],
        text: T("Kütlesi {m} kg olan bir yapay uydu, yarıçapı {R} · 10³ km olan dairesel bir yörüngede {v} km/s süratle dolanıyor. Uyduya etki eden merkezcil (çekim) kuvvetinin büyüklüğü kaç N'dir?",
          "An artificial satellite of mass {m} kg orbits on a circle of radius {R} · 10³ km at {v} km/s. What is the magnitude of the centripetal (gravitational) force on it, in N?",
          "Ein Satellit der Masse {m} kg umkreist auf einer Kreisbahn mit dem Radius {R} · 10³ km mit {v} km/s. Wie groß ist die Zentripetal- (Gravitations-)kraft auf ihn in N?"),
        steps: { tr: ["Birimler: v = {v} km/s = {=v*1000} m/s; R = {R} · 10³ km = {=R*1e6} m.", "F = m·v²/R.", "F = {m} · {=v*v*1e6} / {=R*1e6} = {F} N."],
          en: ["Units: v = {v} km/s = {=v*1000} m/s; R = {R} · 10³ km = {=R*1e6} m.", "F = m·v²/R.", "F = {m} · {=v*v*1e6} / {=R*1e6} = {F} N."],
          de: ["Einheiten: v = {v} km/s = {=v*1000} m/s; R = {R} · 10³ km = {=R*1e6} m.", "F = m·v²/R.", "F = {m} · {=v*v*1e6} / {=R*1e6} = {F} N."] } },
    ],
  });

  add({
    id: "fiz12-cembersel-ivme", topic: "cembersel", grade: 12, level: 2,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { r: { values: [0.5, 1, 2, 3] }, T: { values: [1, 2, 3, 4] }, a: "36 * r / (T * T)" },
    where: "abs(a * 100 - round(a * 100)) < 0.000001",
    answer: "a", unit: "m/s²",
    distractors: ["6 * r / T", "36 * r / T", "6 * r / (T * T)", "36 * r * r / (T * T)"],
    text: T(
      "Yarıçapı {r} m olan çembersel yörüngede düzgün çembersel hareket yapan bir cismin periyodu {T} s'dir. Cismin merkezcil ivmesinin büyüklüğü kaç m/s²'dir? (π = 3)",
      "An object in uniform circular motion on a circle of radius {r} m has a period of {T} s. What is the magnitude of its centripetal acceleration in m/s²? (π = 3)",
      "Ein Körper bewegt sich gleichförmig auf einem Kreis mit dem Radius {r} m; die Umlaufdauer beträgt {T} s. Wie groß ist der Betrag seiner Zentripetalbeschleunigung in m/s²? (π = 3)"),
    scenarios: [
      {}, // 1: periyottan merkezcil ivme
      { // 2: dönme dolap: dakikada tur → ivme
        vars: { r: { values: [5, 10, 15, 20] }, n: { values: [5, 10, 15, 20, 30] }, w: "n / 10", a: "w * w * r" },
        where: ["abs(a * 100 - round(a * 100)) < 0.000001", "a >= 0.2"],
        answer: "a", unit: "m/s²", decimals: 2,
        distractors: ["w * r", "w * w * r * r", "n * n * r", "w * w / r"],
        text: T("Yarıçapı {r} m olan bir dönme dolap, dakikada {n} tur atacak biçimde sabit hızla dönüyor. Dolabın kenarındaki kabinin merkezcil ivmesi kaç m/s²'dir? (π = 3)",
          "A Ferris wheel of radius {r} m turns at a constant rate of {n} revolutions per minute. What is the centripetal acceleration of a cabin on the rim, in m/s²? (π = 3)",
          "Ein Riesenrad mit dem Radius {r} m dreht sich gleichmäßig mit {n} Umdrehungen pro Minute. Wie groß ist die Zentripetalbeschleunigung einer Gondel am Rand in m/s²? (π = 3)"),
        steps: { tr: ["Açısal hız: ω = 2π·n / 60 = 2 · 3 · {n} / 60 = {w} rad/s.", "a = ω²·r.", "a = {w}² · {r} = {a:2} m/s²."],
          en: ["Angular speed: ω = 2π·n / 60 = 2 · 3 · {n} / 60 = {w} rad/s.", "a = ω²·r.", "a = {w}² · {r} = {a:2} m/s²."],
          de: ["Winkelgeschwindigkeit: ω = 2π·n / 60 = 2 · 3 · {n} / 60 = {w} rad/s.", "a = ω²·r.", "a = {w}² · {r} = {a:2} m/s²."] } },
      { // 3: tren virajı: km/h ve yarıçap
        vars: { kmh: { values: [36, 54, 72, 90] }, r: { values: [100, 250, 400, 500] }, v: "kmh / 3.6", a: "v * v / r" },
        where: ["abs(a * 100 - round(a * 100)) < 0.000001", "a >= 0.2"],
        answer: "a", unit: "m/s²", decimals: 2,
        distractors: ["kmh * kmh / r", "v / r", "v * v * r", "v * v / (2 * r)"],
        text: T("Bir tren, yarıçapı {r} m olan yatay bir ray virajından {kmh} km/h sabit süratle geçiyor. Trenin merkezcil ivmesinin büyüklüğü kaç m/s²'dir?",
          "A train runs through a horizontal track curve of radius {r} m at a constant {kmh} km/h. What is the magnitude of its centripetal acceleration, in m/s²?",
          "Ein Zug durchfährt eine waagerechte Gleiskurve mit dem Radius {r} m mit konstant {kmh} km/h. Wie groß ist der Betrag seiner Zentripetalbeschleunigung in m/s²?"),
        steps: { tr: ["Sürat: v = {kmh} / 3,6 = {v} m/s.", "a = v² / r.", "a = {=v*v} / {r} = {a:2} m/s²."],
          en: ["Speed: v = {kmh} / 3.6 = {v} m/s.", "a = v² / r.", "a = {=v*v} / {r} = {a:2} m/s²."],
          de: ["Geschwindigkeit: v = {kmh} / 3,6 = {v} m/s.", "a = v² / r.", "a = {=v*v} / {r} = {a:2} m/s²."] } },
      { // 4: CD/disk üzerindeki nokta: frekans (Hz) ve yarıçap (cm)
        vars: { f: { values: [2, 4, 5, 10] }, rc: { values: [5, 10, 15, 20, 25] }, a: "36 * f * f * rc / 100" },
        where: ["abs(a * 100 - round(a * 100)) < 0.000001"],
        answer: "a", unit: "m/s²", decimals: 2,
        distractors: ["36 * f * f * rc", "6 * f * rc / 100", "36 * f * rc / 100", "6 * f * f * rc / 100"],
        text: T("Bir çamaşır makinesinin tamburu saniyede {f} tur yapacak biçimde dönüyor. Tamburun kenarında, eksenden {rc} cm uzaktaki bir noktanın merkezcil ivmesi kaç m/s²'dir? (π = 3)",
          "A washing-machine drum turns {f} times per second. What is the centripetal acceleration of a point on the drum {rc} cm from the axis, in m/s²? (π = 3)",
          "Die Trommel einer Waschmaschine dreht sich {f} Mal pro Sekunde. Wie groß ist die Zentripetalbeschleunigung eines Punktes, der {rc} cm von der Achse entfernt liegt, in m/s²? (π = 3)"),
        steps: { tr: ["Açısal hız: ω = 2π·f = 2 · 3 · {f} = {=6*f} rad/s; r = {rc} cm = {=rc/100} m.", "a = ω²·r.", "a = {=6*f}² · {=rc/100} = {a:2} m/s²."],
          en: ["Angular speed: ω = 2π·f = 2 · 3 · {f} = {=6*f} rad/s; r = {rc} cm = {=rc/100} m.", "a = ω²·r.", "a = {=6*f}² · {=rc/100} = {a:2} m/s²."],
          de: ["Winkelgeschwindigkeit: ω = 2π·f = 2 · 3 · {f} = {=6*f} rad/s; r = {rc} cm = {=rc/100} m.", "a = ω²·r.", "a = {=6*f}² · {=rc/100} = {a:2} m/s²."] } },
      { // 5: ters: ivme ve yarıçaptan sürat (uçak dönüşü)
        vars: { v: { values: [50, 60, 80, 100, 120] }, r: { values: [250, 500, 800, 1000, 1200] }, a: "v * v / r" },
        where: ["abs(a * 100 - round(a * 100)) < 0.000001", "a >= 2", "a <= 30"],
        answer: "v", unit: "m/s", decimals: 0,
        distractors: ["a * r", "sqrt(a / r)", "a / r", "sqrt(a * r) / 2"],
        text: T("Yatay düzlemde yarıçapı {r} m olan dairesel bir dönüş yapan bir uçağın merkezcil ivmesi {a} m/s²'dir. Uçağın sürati kaç m/s'dir?",
          "An aircraft flying a horizontal circular turn of radius {r} m has a centripetal acceleration of {a} m/s². What is its speed, in m/s?",
          "Ein Flugzeug fliegt in der Waagerechten eine Kreiskurve mit dem Radius {r} m und hat die Zentripetalbeschleunigung {a} m/s². Wie groß ist seine Geschwindigkeit in m/s?"),
        steps: { tr: ["a = v²/r olduğundan v² = a·r.", "v² = {a} · {r} = {=a*r} m²/s².", "v = {v} m/s."],
          en: ["Since a = v²/r, v² = a·r.", "v² = {a} · {r} = {=a*r} m²/s².", "v = {v} m/s."],
          de: ["Aus a = v²/r folgt v² = a·r.", "v² = {a} · {r} = {=a*r} m²/s².", "v = {v} m/s."] } },
    ],
  });

  add({
    id: "fiz12-bhh-yay", topic: "bhh", grade: 12, level: 2,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { q: { values: [1, 2, 3, 4, 5] }, k: { values: [10, 20, 40, 100] }, m: "k * q * q / 100" },
    where: "m <= 10",
    answer: "6 * q / 10", unit: "s",
    distractors: ["3 * q / 10", "12 * q / 10", "6 * q * q / 100", "q / 10"],
    text: T(
      "Yay sabiti {k} N/m olan bir yayın ucuna {m} kg kütleli bir cisim bağlanıyor ve cisme sürtünmesiz yatay düzlemde basit harmonik hareket yaptırılıyor. Hareketin periyodu kaç s'dir? (π = 3)",
      "A {m} kg object attached to a spring with spring constant {k} N/m performs simple harmonic motion on a frictionless horizontal surface. What is the period in seconds? (π = 3)",
      "Ein Körper der Masse {m} kg schwingt an einer Feder mit der Federkonstante {k} N/m harmonisch auf einer reibungsfreien waagerechten Fläche. Wie groß ist die Periodendauer in Sekunden? (π = 3)"),
    scenarios: [
      {},
      { // 2: ters soru — periyot ve kütleden yay sabiti
        vars: { m: { values: [0.25, 0.5, 1, 2, 4] }, T: { values: [0.3, 0.6, 1.2, 1.5] }, k: "36 * m / (T * T)" },
        where: ["abs(round(k) - k) < 0.000001", "k <= 500"],
        answer: "k", unit: "N/m",
        distractors: ["36 * m / T", "9 * m / (T * T)", "6 * m / (T * T)", "36 * T * T / m"],
        text: T(
          "Sürtünmesiz yatay düzlemde {m} kg kütleli bir cisim, bir yaya bağlanıp basit harmonik hareket yaptırıldığında periyodu {T} s ölçülüyor. Yayın yay sabiti kaç N/m'dir? (π = 3)",
          "When an object of mass {m} kg attached to a spring performs simple harmonic motion on a frictionless horizontal surface, its period is measured as {T} s. What is the spring constant in N/m? (π = 3)",
          "Ein Körper der Masse {m} kg an einer Feder schwingt auf einer reibungsfreien waagerechten Fläche harmonisch; die Periodendauer beträgt {T} s. Wie groß ist die Federkonstante in N/m? (π = 3)",
        ),
        steps: {
          tr: ["T = 2π·√(m / k) bağıntısının iki tarafının karesini alıp k'yı çekelim: k = 4π²·m / T².", "π = 3 için 4π² = 36 olur: k = 36 · {m} / {T}².", "k = {k:2} N/m."],
          en: ["Squaring T = 2π·√(m / k) and solving for k gives k = 4π²·m / T².", "With π = 3, 4π² = 36: k = 36 · {m} / {T}².", "k = {k:2} N/m."],
          de: ["Quadrieren von T = 2π·√(m / k) und Auflösen nach k ergibt k = 4π²·m / T².", "Mit π = 3 ist 4π² = 36: k = 36 · {m} / {T}².", "k = {k:2} N/m."],
        },
      },
      { // 3: sisteme ek kütle konuyor
        vars: { q: { values: [1, 2, 3, 4, 5] }, k: { values: [10, 20, 40, 100] }, m: "k * q * q / 100", e: { values: [3, 8, 1.25, 0.44] }, dm: "m * e", T2: "6 * q * sqrt(1 + e) / 10" },
        where: ["m <= 10", "abs(round(1000 * dm) - 1000 * dm) < 0.000001", "dm >= 0.05"],
        answer: "T2", decimals: 2, unit: "s",
        distractors: ["6 * q * (1 + e) / 10", "6 * q / 10", "6 * q * e / 10", "6 * q * sqrt(e) / 10"],
        text: T(
          "Yay sabiti {k} N/m olan bir yayın ucundaki {m} kg kütleli cisim sürtünmesiz yatay düzlemde titreşiyor. Cismin üzerine {dm} kg kütleli bir plastilin yapıştırılıp yeniden titreştirilirse periyot kaç s olur? (π = 3)",
          "An object of mass {m} kg at the end of a spring with spring constant {k} N/m oscillates on a frictionless horizontal surface. A {dm} kg lump of putty is stuck onto the object and the system is set oscillating again. What is the new period in s? (π = 3)",
          "Ein Körper der Masse {m} kg an einer Feder mit {k} N/m schwingt auf einer reibungsfreien waagerechten Fläche. Auf den Körper wird ein Stück Knete von {dm} kg geklebt, und das System schwingt erneut. Wie groß ist die neue Periodendauer in s? (π = 3)",
        ),
        steps: {
          tr: ["Toplam kütle M = m + Δm = {m} + {dm} = {=m+dm:3} kg olur; yay sabiti değişmez.", "T = 2π·√(M / k) = 2 · 3 · √({=m+dm:3} / {k}).", "T = {T2:2} s. (Önceki periyot {=6*q/10:2} s idi; kütle artınca periyot uzar.)"],
          en: ["The total mass becomes M = m + Δm = {m} + {dm} = {=m+dm:3} kg; the spring constant does not change.", "T = 2π·√(M / k) = 2 · 3 · √({=m+dm:3} / {k}).", "T = {T2:2} s. (The old period was {=6*q/10:2} s; more mass means a longer period.)"],
          de: ["Die Gesamtmasse ist M = m + Δm = {m} + {dm} = {=m+dm:3} kg; die Federkonstante bleibt gleich.", "T = 2π·√(M / k) = 2 · 3 · √({=m+dm:3} / {k}).", "T = {T2:2} s. (Vorher war die Periodendauer {=6*q/10:2} s; mehr Masse bedeutet längere Periodendauer.)"],
        },
      },
      { // 4: frekans sorusu
        vars: { f: { values: [1, 1.5, 2, 2.5, 5] }, m: { values: [0.1, 0.2, 0.5, 1, 2] }, k: "36 * f * f * m" },
        where: ["abs(round(k) - k) < 0.000001", "k <= 600"],
        answer: "f", unit: "Hz",
        distractors: ["6 * f", "2 * f", "1 / (2 * f)", "f / 2"],
        text: T(
          "Yay sabiti {k} N/m olan bir yayın ucundaki {m} kg kütleli cisim, sürtünmesiz yatay düzlemde basit harmonik hareket yapıyor. Hareketin frekansı kaç Hz'dir? (π = 3)",
          "An object of mass {m} kg at the end of a spring with spring constant {k} N/m performs simple harmonic motion on a frictionless horizontal surface. What is the frequency of the motion in Hz? (π = 3)",
          "Ein Körper der Masse {m} kg an einer Feder mit {k} N/m schwingt auf einer reibungsfreien waagerechten Fläche harmonisch. Wie groß ist die Frequenz in Hz? (π = 3)",
        ),
        steps: {
          tr: ["Frekans f = 1 / T ve periyot T = 2π·√(m / k) olduğundan f = (1 / 2π)·√(k / m).", "√(k / m) = √({k} / {m}) = {=6*f:2} rad/s; 2π = 6.", "f = {=6*f:2} / 6 = {f} Hz."],
          en: ["Frequency f = 1 / T and T = 2π·√(m / k), so f = (1 / 2π)·√(k / m).", "√(k / m) = √({k} / {m}) = {=6*f:2} rad/s; 2π = 6.", "f = {=6*f:2} / 6 = {f} Hz."],
          de: ["Frequenz f = 1 / T und T = 2π·√(m / k), also f = (1 / 2π)·√(k / m).", "√(k / m) = √({k} / {m}) = {=6*f:2} rad/s; 2π = 6.", "f = {=6*f:2} / 6 = {f} Hz."],
        },
      },
      { // 5: kütle ve yay sabiti bilinmiyor, yalnız denge uzaması
        vars: { x0: { values: [2.5, 10, 22.5, 40, 62.5, 90] }, T: "6 * sqrt(x0 / 1000)" },
        where: [],
        answer: "T", decimals: 2, unit: "s",
        distractors: ["6 * sqrt(x0 / 100)", "3 * sqrt(x0 / 1000)", "6 * x0 / 1000", "6 * sqrt(x0 / 10000)"],
        text: T(
          "Tavana asılı hafif bir yayın ucuna bir cisim bağlandığında yay dengede {x0} cm uzuyor. Cisim dengeden biraz aşağı çekilip bırakılırsa düşey doğrultuda basit harmonik hareket yapar. Hareketin periyodu kaç s'dir? (g = 10 m/s², π = 3)",
          "When an object is hung from a light spring attached to the ceiling, the spring stretches by {x0} cm at equilibrium. If the object is pulled slightly down and released, it performs simple harmonic motion vertically. What is the period of the motion in s? (g = 10 m/s², π = 3)",
          "Wird an eine leichte, an der Decke befestigte Feder ein Körper gehängt, dehnt sie sich im Gleichgewicht um {x0} cm. Zieht man den Körper etwas nach unten und lässt los, schwingt er senkrecht harmonisch. Wie groß ist die Periodendauer in s? (g = 10 m/s², π = 3)",
        ),
        steps: {
          tr: ["Dengede yay kuvveti ağırlığa eşittir: k·x<sub>0</sub> = m·g → m / k = x<sub>0</sub> / g.", "Periyot: T = 2π·√(m / k) = 2π·√(x<sub>0</sub> / g); kütle ve yay sabiti ayrı ayrı gerekmez. x<sub>0</sub> = {x0} cm = {=x0/100:3} m.", "T = 2 · 3 · √({=x0/100:3} / 10) = {T:2} s."],
          en: ["At equilibrium the spring force equals the weight: k·x<sub>0</sub> = m·g → m / k = x<sub>0</sub> / g.", "Period: T = 2π·√(m / k) = 2π·√(x<sub>0</sub> / g); mass and spring constant are not needed separately. x<sub>0</sub> = {x0} cm = {=x0/100:3} m.", "T = 2 · 3 · √({=x0/100:3} / 10) = {T:2} s."],
          de: ["Im Gleichgewicht ist die Federkraft gleich dem Gewicht: k·x<sub>0</sub> = m·g → m / k = x<sub>0</sub> / g.", "Periodendauer: T = 2π·√(m / k) = 2π·√(x<sub>0</sub> / g); Masse und Federkonstante werden nicht einzeln gebraucht. x<sub>0</sub> = {x0} cm = {=x0/100:3} m.", "T = 2 · 3 · √({=x0/100:3} / 10) = {T:2} s."],
        },
      },
    ],
  });

  add({
    id: "fiz12-sarkac", topic: "bhh", grade: 12, level: 2,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { q: { values: [1, 2, 3, 4, 5] }, L: "q * q / 10" },
    answer: "6 * q / 10", unit: "s",
    distractors: ["3 * q / 10", "12 * q / 10", "6 * q * q / 100", "6 * q / 100"],
    text: T(
      "Boyu {L} m olan basit bir sarkaç küçük açılarla salınıyor. Sarkacın periyodu kaç s'dir? (g = 10 m/s², π = 3)",
      "A simple pendulum of length {L} m swings through small angles. What is its period in seconds? (g = 10 m/s², π = 3)",
      "Ein Fadenpendel der Länge {L} m schwingt mit kleinen Auslenkungen. Wie groß ist seine Periodendauer in Sekunden? (g = 10 m/s², π = 3)"),
    scenarios: [
      {},
      { // 2: ters soru — periyottan boy
        vars: { q: { values: [1, 2, 3, 4, 5] }, T: "6 * q / 10", L: "q * q / 10" },
        answer: "L", unit: "m",
        distractors: ["q * q / 100", "q * q / 5", "6 * q * q / 10", "q * q / 20"],
        text: T(
          "Periyodu {T} s olan bir basit sarkaç, küçük açılarla salınıyor. Sarkacın ip boyu kaç m'dir? (g = 10 m/s², π = 3)",
          "A simple pendulum swinging through small angles has a period of {T} s. What is the length of its string in m? (g = 10 m/s², π = 3)",
          "Ein Fadenpendel schwingt mit kleinen Auslenkungen und hat die Periodendauer {T} s. Wie lang ist der Faden in m? (g = 10 m/s², π = 3)",
        ),
        steps: {
          tr: ["T = 2π·√(L / g) bağıntısından L = g·T² / (4π²) = g·T² / 36 bulunur (π = 3).", "L = 10 · {T}² / 36.", "L = {L:2} m."],
          en: ["From T = 2π·√(L / g): L = g·T² / (4π²) = g·T² / 36 (π = 3).", "L = 10 · {T}² / 36.", "L = {L:2} m."],
          de: ["Aus T = 2π·√(L / g) folgt L = g·T² / (4π²) = g·T² / 36 (π = 3).", "L = 10 · {T}² / 36.", "L = {L:2} m."],
        },
      },
      { // 3: dakikadaki tam salınım sayısı
        vars: { q: { values: [2, 4, 5] }, L: "q * q / 10", T: "6 * q / 10", N: "60 / T" },
        answer: "N", decimals: 0, unit: "",
        distractors: ["100 * q", "50 / q", "200 / q", "10 / q"],
        text: T(
          "Boyu {L} m olan bir basit sarkaç küçük açılarla salınıyor. Sarkaç 1 dakikada kaç tam salınım yapar? (g = 10 m/s², π = 3)",
          "A simple pendulum of length {L} m swings through small angles. How many complete oscillations does it make in one minute? (g = 10 m/s², π = 3)",
          "Ein Fadenpendel der Länge {L} m schwingt mit kleinen Auslenkungen. Wie viele volle Schwingungen führt es in einer Minute aus? (g = 10 m/s², π = 3)",
        ),
        steps: {
          tr: ["Periyot: T = 2π·√(L / g) = 2 · 3 · √({L} / 10) = {T:2} s.", "1 dakika = 60 s içindeki tam salınım sayısı N = 60 / T.", "N = 60 / {T:2} = {N:0} salınım."],
          en: ["Period: T = 2π·√(L / g) = 2 · 3 · √({L} / 10) = {T:2} s.", "The number of complete oscillations in 1 minute = 60 s is N = 60 / T.", "N = 60 / {T:2} = {N:0} oscillations."],
          de: ["Periodendauer: T = 2π·√(L / g) = 2 · 3 · √({L} / 10) = {T:2} s.", "Die Anzahl der vollen Schwingungen in einer Minute = 60 s ist N = 60 / T.", "N = 60 / {T:2} = {N:0} Schwingungen."],
        },
      },
      { // 4: ip kısaltılıyor
        vars: { q: { values: [2, 3, 4, 5] }, p: { values: [1, 2, 3, 4] }, L: "q * q / 10", dL: "(q * q - p * p) / 10", T2: "6 * p / 10" },
        where: ["p < q"],
        answer: "T2", decimals: 2, unit: "s",
        distractors: ["6 * q / 10", "6 * sqrt(q * q - p * p) / 10", "6 * p * p / 100", "3 * p / 10"],
        text: T(
          "Boyu {L} m olan bir basit sarkacın ipi {dL} m kısaltılıyor. Sarkaç yeniden küçük açılarla salındırılırsa periyodu kaç s olur? (g = 10 m/s², π = 3)",
          "The string of a simple pendulum of length {L} m is shortened by {dL} m. If the pendulum is set swinging again through small angles, what is its period in s? (g = 10 m/s², π = 3)",
          "Der Faden eines Fadenpendels der Länge {L} m wird um {dL} m gekürzt. Wie groß ist die Periodendauer in s, wenn es wieder mit kleinen Auslenkungen schwingt? (g = 10 m/s², π = 3)",
        ),
        steps: {
          tr: ["Yeni boy L' = L − ΔL = {L} − {dL} = {=L-dL:2} m.", "T' = 2π·√(L' / g) = 2 · 3 · √({=L-dL:2} / 10).", "T' = {T2:2} s. (ΔL'yi boy diye almamaya dikkat: yeni boy kalan kısımdır.)"],
          en: ["New length L' = L − ΔL = {L} − {dL} = {=L-dL:2} m.", "T' = 2π·√(L' / g) = 2 · 3 · √({=L-dL:2} / 10).", "T' = {T2:2} s. (Do not use ΔL as the length: the new length is what remains.)"],
          de: ["Neue Länge L' = L − ΔL = {L} − {dL} = {=L-dL:2} m.", "T' = 2π·√(L' / g) = 2 · 3 · √({=L-dL:2} / 10).", "T' = {T2:2} s. (ΔL nicht als Länge verwenden: Die neue Länge ist das, was übrig bleibt.)"],
        },
      },
      { // 5: askı noktasının altında çivi (yarım salınım L, yarım salınım L − d)
        vars: { q: { values: [2, 3, 4, 5] }, p: { values: [1, 2, 3, 4] }, L: "q * q / 10", d: "(q * q - p * p) / 10", T: "3 * (q + p) / 10" },
        where: ["p < q"],
        answer: "T", decimals: 2, unit: "s",
        distractors: ["6 * q / 10", "6 * p / 10", "6 * (q + p) / 10", "3 * (q - p) / 10"],
        text: T(
          "Boyu {L} m olan bir basit sarkacın askı noktasının {d} m altına sarkacın ipine çarpacak biçimde bir çivi çakılıyor. Sarkaç çivinin bir yanında {L} m'lik ip boyuyla, öbür yanında çivi ile cisim arasındaki kısa ip boyuyla küçük açılarla salınıyor. Tam bir salınımın periyodu kaç s'dir? (g = 10 m/s², π = 3)",
          "A nail is driven {d} m below the suspension point of a simple pendulum of length {L} m, so that the string catches on it. On one side of the nail the pendulum swings with the full length {L} m, on the other side with the short length between nail and bob, always through small angles. What is the period of one complete oscillation in s? (g = 10 m/s², π = 3)",
          "{d} m unterhalb des Aufhängepunkts eines Fadenpendels der Länge {L} m wird ein Nagel so eingeschlagen, dass sich der Faden daran fängt. Auf der einen Seite des Nagels schwingt das Pendel mit der vollen Länge {L} m, auf der anderen mit der kurzen Länge zwischen Nagel und Pendelkörper, jeweils mit kleinen Auslenkungen. Wie groß ist die Periodendauer einer vollen Schwingung in s? (g = 10 m/s², π = 3)",
        ),
        steps: {
          tr: ["Bir tam salınımın yarısı uzun ({L} m), yarısı kısa ip boyuyla geçer. Kısa boy L' = {L} − {d} = {=L-d:2} m.", "T<sub>1</sub> = 2π·√(L / g) = {=6*q/10:2} s; T<sub>2</sub> = 2π·√(L' / g) = {=6*p/10:2} s.", "T = ½·T<sub>1</sub> + ½·T<sub>2</sub> = ½ · {=6*q/10:2} + ½ · {=6*p/10:2} = {T:2} s."],
          en: ["Half of a complete oscillation takes place with the long length ({L} m), half with the short one. Short length L' = {L} − {d} = {=L-d:2} m.", "T<sub>1</sub> = 2π·√(L / g) = {=6*q/10:2} s; T<sub>2</sub> = 2π·√(L' / g) = {=6*p/10:2} s.", "T = ½·T<sub>1</sub> + ½·T<sub>2</sub> = ½ · {=6*q/10:2} + ½ · {=6*p/10:2} = {T:2} s."],
          de: ["Eine halbe volle Schwingung läuft mit der langen Länge ({L} m) ab, die andere Hälfte mit der kurzen. Kurze Länge L' = {L} − {d} = {=L-d:2} m.", "T<sub>1</sub> = 2π·√(L / g) = {=6*q/10:2} s; T<sub>2</sub> = 2π·√(L' / g) = {=6*p/10:2} s.", "T = ½·T<sub>1</sub> + ½·T<sub>2</sub> = ½ · {=6*q/10:2} + ½ · {=6*p/10:2} = {T:2} s."],
        },
      },
    ],
  });

  add({
    id: "fiz12-fotoelektrik", topic: "modern", grade: 12, level: 2,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { Ef: { values: [4, 5, 6, 8, 10] }, W0: { values: [2, 2.5, 3, 3.5, 4.5] } },
    where: "Ef > W0",
    answer: "Ef - W0", decimals: 1, unit: "V",
    distractors: ["Ef + W0", "Ef", "W0", "(Ef - W0) / 2"],
    text: T(
      "Bağlanma enerjisi (eşik enerjisi) {W0} eV olan bir metal yüzeye, enerjisi {Ef} eV olan fotonlar düşürülüyor. Sökülen elektronları durdurmak için gereken kesme (durdurma) potansiyeli kaç V'tur?",
      "Photons of energy {Ef} eV fall on a metal surface whose work function is {W0} eV. What stopping potential, in volts, is needed to stop the emitted electrons?",
      "Photonen mit der Energie {Ef} eV treffen auf eine Metalloberfläche mit der Austrittsarbeit {W0} eV. Welche Gegenspannung in Volt ist nötig, um die herausgelösten Elektronen abzubremsen?"),
    // Kurgular: 1 ana (E ve W₀ → durdurma potansiyeli); 2 ters soru (V₀ ve W₀ → foton enerjisi); 3 en büyük sürat;
    // 4 eşik frekansı; 5 fotoakım (kuantum verimi).
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: durdurma potansiyelinden foton enerjisi
        vars: { Vd: { values: [0.5, 1, 1.5, 2, 3] }, W0: { values: [2, 2.3, 2.5, 3, 4.3] }, Ef: "Vd + W0" },
        where: [],
        answer: "Ef", decimals: 1, unit: "eV",
        distractors: ["Vd + W0 / 2", "Vd", "W0", "Vd * W0", "(Vd + W0) / 2"],
        text: T(
          "Bağlanma enerjisi {W0} eV olan bir metal yüzeye tek renkli ışık düşürüldüğünde sökülen elektronların kesme (durdurma) potansiyeli {Vd} V olarak ölçülüyor. Işığın bir fotonunun enerjisi kaç eV'tur?",
          "When monochromatic light falls on a metal surface with a work function of {W0} eV, the stopping potential of the ejected electrons is measured as {Vd} V. What is the energy of one photon of the light, in eV?",
          "Fällt monochromatisches Licht auf eine Metalloberfläche mit der Austrittsarbeit {W0} eV, wird für die herausgelösten Elektronen eine Gegenspannung von {Vd} V gemessen. Welche Energie in eV hat ein Photon des Lichts?"),
        steps: {
          tr: ["Kesme potansiyeli, elektronların en büyük kinetik enerjisini verir: E<sub>k,maks</sub> = e·V<sub>0</sub> = {Vd} eV.", "Einstein bağıntısı: E = W + E<sub>k,maks</sub>.", "E = {W0} + {Vd} = {Ef:1} eV. (Sık hata: bağlanma enerjisini çıkarmak.)"],
          en: ["The stopping potential gives the maximum kinetic energy of the electrons: E<sub>k,max</sub> = e·V<sub>0</sub> = {Vd} eV.", "Einstein's equation: E = W + E<sub>k,max</sub>.", "E = {W0} + {Vd} = {Ef:1} eV. (Common mistake: subtracting the work function.)"],
          de: ["Die Gegenspannung liefert die maximale kinetische Energie der Elektronen: E<sub>k,max</sub> = e·V<sub>0</sub> = {Vd} eV.", "Einstein-Gleichung: E = W + E<sub>k,max</sub>.", "E = {W0} + {Vd} = {Ef:1} eV. (Häufiger Fehler: die Austrittsarbeit abziehen.)"],
        } },
      { // 3: en büyük sürat
        vars: { Ef: { values: [3, 3.5, 4, 5, 6, 8] }, W0: { values: [2.1, 2.3, 2.5, 3, 3.5] }, Ek: "Ef - W0", v: "sqrt(2 * Ek * 1.6 / 9.1 * 1000000000000) / 100000" },
        where: "Ef > W0 + 0.4",
        answer: "v", decimals: 2, unit: "× 10⁵ m/s",
        distractors: ["sqrt(Ek * 1.6 / 9.1 * 1000000000000) / 100000", "2 * sqrt(2 * Ek * 1.6 / 9.1 * 1000000000000) / 100000", "Ek * 1.6 / 9.1 * 100000", "sqrt(2 * Ef * 1.6 / 9.1 * 1000000000000) / 100000", "sqrt(2 * Ek * 1.6 / 9.1 * 10000000000) / 100000"],
        text: T(
          "Bağlanma enerjisi {W0} eV olan bir metal yüzeye enerjisi {Ef} eV olan fotonlar düşürülüyor. Sökülen elektronların sahip olabileceği en büyük sürat kaç × 10⁵ m/s'dir? (m<sub>e</sub> = 9,1·10⁻³¹ kg; 1 eV = 1,6·10⁻¹⁹ J)",
          "Photons of energy {Ef} eV fall on a metal surface with a work function of {W0} eV. What is the greatest speed the ejected electrons can have, in × 10⁵ m/s? (m<sub>e</sub> = 9.1·10⁻³¹ kg; 1 eV = 1.6·10⁻¹⁹ J)",
          "Photonen der Energie {Ef} eV treffen auf eine Metalloberfläche mit der Austrittsarbeit {W0} eV. Welche größte Geschwindigkeit in × 10⁵ m/s können die herausgelösten Elektronen haben? (m<sub>e</sub> = 9,1·10⁻³¹ kg; 1 eV = 1,6·10⁻¹⁹ J)"),
        steps: {
          tr: ["En büyük kinetik enerji: E<sub>k,maks</sub> = E − W = {Ef} − {W0} = {Ek:1} eV = {=Ek*1.6:2}·10⁻¹⁹ J.", "E<sub>k,maks</sub> = ½·m<sub>e</sub>·υ² olduğundan υ = √(2·E<sub>k,maks</sub> / m<sub>e</sub>).", "υ = √(2 · {=Ek*1.6:2}·10⁻¹⁹ / 9,1·10⁻³¹) = {v:2}·10⁵ m/s. (Sık hata: ½ çarpanını unutmak.)"],
          en: ["Maximum kinetic energy: E<sub>k,max</sub> = E − W = {Ef} − {W0} = {Ek:1} eV = {=Ek*1.6:2}·10⁻¹⁹ J.", "Since E<sub>k,max</sub> = ½·m<sub>e</sub>·υ², υ = √(2·E<sub>k,max</sub> / m<sub>e</sub>).", "υ = √(2 · {=Ek*1.6:2}·10⁻¹⁹ / 9.1·10⁻³¹) = {v:2}·10⁵ m/s. (Common mistake: forgetting the factor ½.)"],
          de: ["Maximale kinetische Energie: E<sub>k,max</sub> = E − W = {Ef} − {W0} = {Ek:1} eV = {=Ek*1.6:2}·10⁻¹⁹ J.", "Wegen E<sub>k,max</sub> = ½·m<sub>e</sub>·υ² ist υ = √(2·E<sub>k,max</sub> / m<sub>e</sub>).", "υ = √(2 · {=Ek*1.6:2}·10⁻¹⁹ / 9,1·10⁻³¹) = {v:2}·10⁵ m/s. (Häufiger Fehler: den Faktor ½ vergessen.)"],
        } },
      { // 4: eşik frekansı
        vars: { W0: { values: [1.656, 2.07, 2.484, 3.312, 4.14] }, f0: "W0 / 4.14 * 10" },
        where: [],
        answer: "f0", decimals: 1, unit: "× 10¹⁴ Hz",
        distractors: ["W0 * 4.14 / 10", "W0 / 4.14", "W0 * 4.14", "W0 / 4.14 * 100", "W0 / 6.63 * 10"],
        text: T(
          "Bağlanma enerjisi {W0} eV olan bir metalden fotoelektron sökebilecek ışığın en küçük frekansı (eşik frekansı) kaç × 10¹⁴ Hz'dir? (h = 4,14·10⁻¹⁵ eV·s)",
          "What is the lowest frequency of light (threshold frequency), in × 10¹⁴ Hz, that can eject photoelectrons from a metal with a work function of {W0} eV? (h = 4.14·10⁻¹⁵ eV·s)",
          "Welche kleinste Frequenz (Grenzfrequenz) in × 10¹⁴ Hz muss Licht haben, um aus einem Metall mit der Austrittsarbeit {W0} eV Photoelektronen auszulösen? (h = 4,14·10⁻¹⁵ eV·s)"),
        steps: {
          tr: ["Eşikte foton enerjisi bağlanma enerjisine eşittir: h·f<sub>0</sub> = W.", "f<sub>0</sub> = W / h = {W0} / (4,14·10⁻¹⁵) Hz.", "f<sub>0</sub> = {f0:1}·10¹⁴ Hz. (Sık hata: W ile h'yi çarpmak.)"],
          en: ["At threshold the photon energy equals the work function: h·f<sub>0</sub> = W.", "f<sub>0</sub> = W / h = {W0} / (4.14·10⁻¹⁵) Hz.", "f<sub>0</sub> = {f0:1}·10¹⁴ Hz. (Common mistake: multiplying W by h.)"],
          de: ["An der Schwelle ist die Photonenenergie gleich der Austrittsarbeit: h·f<sub>0</sub> = W.", "f<sub>0</sub> = W / h = {W0} / (4,14·10⁻¹⁵) Hz.", "f<sub>0</sub> = {f0:1}·10¹⁴ Hz. (Häufiger Fehler: W mit h multiplizieren.)"],
        } },
      { // 5: fotoakım
        vars: { P: { values: [1, 2, 4, 5] }, lam: { values: [400, 496, 620] }, eta: { values: [1, 2, 5, 10] }, E: "1240 / lam", I: "eta / 100 * P / E * 1000" },
        where: [],
        answer: "I", decimals: 2, unit: "μA",
        distractors: ["eta / 100 * P / E", "eta * P / E * 1000", "P / E * 1000", "eta / 100 * P * E * 1000", "eta / 100 * P / E * 10"],
        text: T(
          "Bir fotosele gücü {P} mW ve dalga boyu {lam} nm olan ışık düşüyor. Düşen her 100 fotondan {eta} tanesi bir fotoelektron söküyor ve sökülen elektronların tümü anota ulaşıyor. Devreden geçen fotoakım kaç μA'dir? (h·c = 1240 eV·nm; e = 1,6·10⁻¹⁹ C)",
          "Light of power {P} mW and wavelength {lam} nm falls on a photocell. Of every 100 photons that arrive, {eta} eject a photoelectron, and all the ejected electrons reach the anode. What is the photocurrent through the circuit, in μA? (h·c = 1240 eV·nm; e = 1.6·10⁻¹⁹ C)",
          "Licht der Leistung {P} mW und der Wellenlänge {lam} nm fällt auf eine Fotozelle. Von je 100 ankommenden Photonen löst {eta} eines ein Photoelektron aus, und alle ausgelösten Elektronen erreichen die Anode. Wie groß ist der Fotostrom im Stromkreis in μA? (h·c = 1240 eV·nm; e = 1,6·10⁻¹⁹ C)"),
        steps: {
          tr: ["Bir fotonun enerjisi E = 1240 / {lam} = {E:2} eV. Saniyede gelen foton sayısı N = P / E = {P}·10⁻³ / ({E:2}·1,6·10⁻¹⁹).", "Elektron sayısı = N · {eta} / 100; akım I = (elektron sayısı)·e.", "e sadeleşir: I = ({eta} / 100) · {P}·10⁻³ W / {E:2} V = {I:2}·10⁻⁶ A = {I:2} μA."],
          en: ["The energy of one photon is E = 1240 / {lam} = {E:2} eV. The number of photons per second is N = P / E = {P}·10⁻³ / ({E:2}·1.6·10⁻¹⁹).", "Number of electrons = N · {eta} / 100; current I = (number of electrons)·e.", "e cancels: I = ({eta} / 100) · {P}·10⁻³ W / {E:2} V = {I:2}·10⁻⁶ A = {I:2} μA."],
          de: ["Die Energie eines Photons ist E = 1240 / {lam} = {E:2} eV. Die Photonenzahl pro Sekunde ist N = P / E = {P}·10⁻³ / ({E:2}·1,6·10⁻¹⁹).", "Zahl der Elektronen = N · {eta} / 100; Stromstärke I = (Zahl der Elektronen)·e.", "e kürzt sich: I = ({eta} / 100) · {P}·10⁻³ W / {E:2} V = {I:2}·10⁻⁶ A = {I:2} μA."],
        } },
    ],
  });

  add({
    id: "fiz12-foton-enerji", topic: "modern", grade: 12, level: 1,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { lam: { values: [124, 155, 248, 310, 620] } },
    answer: "1240 / lam", unit: "eV",
    distractors: ["620 / lam", "2480 / lam", "1240 / lam + 1", "lam / 124"],
    text: T(
      "Dalga boyu {lam} nm olan bir fotonun enerjisi kaç eV'tur? (h·c = 1240 eV·nm)",
      "What is the energy, in eV, of a photon with a wavelength of {lam} nm? (h·c = 1240 eV·nm)",
      "Welche Energie in eV hat ein Photon mit der Wellenlänge {lam} nm? (h·c = 1240 eV·nm)"),
    // Kurgular: 1 ana (λ → E, eV); 2 ters soru (E → λ); 3 frekanstan enerji (h = 4,14·10⁻¹⁵ eV·s); 4 enerjiyi joule cinsinden;
    // 5 iki ışığın foton enerjisi oranı.
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: enerjiden dalga boyu
        vars: { E: { values: [1.55, 2, 2.48, 3.1, 4.96] }, lam: "1240 / E" },
        answer: "lam", unit: "nm",
        distractors: ["1240 * E", "620 / E", "2480 / E", "12400 / E", "E / 1240"],
        text: T(
          "Bir LED'in yaydığı ışığın bir fotonunun enerjisi {E} eV'tur. Bu ışığın dalga boyu kaç nm'dir? (h·c = 1240 eV·nm)",
          "One photon of the light emitted by an LED has an energy of {E} eV. What is the wavelength of this light, in nm? (h·c = 1240 eV·nm)",
          "Ein Photon des von einer LED ausgesandten Lichts hat die Energie {E} eV. Welche Wellenlänge in nm hat dieses Licht? (h·c = 1240 eV·nm)"),
        steps: {
          tr: ["Foton enerjisi E = h·c / λ olduğundan λ = h·c / E.", "λ = 1240 / {E} eV·nm / eV.", "λ = {lam:0} nm. (Sık hata: enerji ile dalga boyunu doğru orantılı sanmak.)"],
          en: ["Photon energy E = h·c / λ, so λ = h·c / E.", "λ = 1240 / {E} eV·nm / eV.", "λ = {lam:0} nm. (Common mistake: taking energy and wavelength as directly proportional.)"],
          de: ["Photonenenergie E = h·c / λ, also λ = h·c / E.", "λ = 1240 / {E} eV·nm / eV.", "λ = {lam:0} nm. (Häufiger Fehler: Energie und Wellenlänge als direkt proportional ansehen.)"],
        } },
      { // 3: frekanstan enerji
        vars: { f: { values: [4, 5, 6, 7.5, 9] }, E: "4.14e-15 * f * 1e14" },
        answer: "E", decimals: 2, unit: "eV",
        distractors: ["4.14 * f", "4.14e-15 * f", "f / 4.14", "6.63 * f / 10", "4.14 * f / 100"],
        text: T(
          "Frekansı {f}·10¹⁴ Hz olan bir ışığın bir fotonunun enerjisi kaç eV'tur? (h = 4,14·10⁻¹⁵ eV·s)",
          "What is the energy, in eV, of one photon of light with a frequency of {f}·10¹⁴ Hz? (h = 4.14·10⁻¹⁵ eV·s)",
          "Welche Energie in eV hat ein Photon von Licht der Frequenz {f}·10¹⁴ Hz? (h = 4,14·10⁻¹⁵ eV·s)"),
        steps: {
          tr: ["Foton enerjisi E = h·f.", "E = 4,14·10⁻¹⁵ eV·s · {f}·10¹⁴ s⁻¹ = 4,14·{f}·10⁻¹ eV.", "E = {E:2} eV. (Sık hata: 10'un kuvvetlerini yanlış toplamak.)"],
          en: ["Photon energy E = h·f.", "E = 4.14·10⁻¹⁵ eV·s · {f}·10¹⁴ s⁻¹ = 4.14·{f}·10⁻¹ eV.", "E = {E:2} eV. (Common mistake: adding the powers of ten incorrectly.)"],
          de: ["Photonenenergie E = h·f.", "E = 4,14·10⁻¹⁵ eV·s · {f}·10¹⁴ s⁻¹ = 4,14·{f}·10⁻¹ eV.", "E = {E:2} eV. (Häufiger Fehler: die Zehnerpotenzen falsch addieren.)"],
        } },
      { // 4: joule cinsinden
        vars: { lam: { values: [248, 310, 400, 496, 620, 775] }, EJ: "1240 / lam * 1.6" },
        answer: "EJ", decimals: 2, unit: "× 10⁻¹⁹ J",
        distractors: ["1240 / lam", "1240 / lam / 1.6", "1240 / lam * 16", "1240 / lam * 1.6 / 10", "620 / lam * 1.6"],
        text: T(
          "Bir lazer işaretleyicinin ışığının dalga boyu {lam} nm'dir. Bu ışığın bir fotonunun enerjisi kaç × 10⁻¹⁹ J'dür? (h·c = 1240 eV·nm; 1 eV = 1,6·10⁻¹⁹ J)",
          "The light of a laser pointer has a wavelength of {lam} nm. What is the energy of one photon of this light, in × 10⁻¹⁹ J? (h·c = 1240 eV·nm; 1 eV = 1.6·10⁻¹⁹ J)",
          "Das Licht eines Laserpointers hat die Wellenlänge {lam} nm. Welche Energie in × 10⁻¹⁹ J hat ein Photon dieses Lichts? (h·c = 1240 eV·nm; 1 eV = 1,6·10⁻¹⁹ J)"),
        steps: {
          tr: ["Önce eV cinsinden: E = 1240 / {lam} = {=1240/lam:2} eV.", "1 eV = 1,6·10⁻¹⁹ J olduğundan joule'e çevirmek için 1,6 ile çarpılır.", "E = {=1240/lam:2} · 1,6·10⁻¹⁹ = {EJ:2}·10⁻¹⁹ J."],
          en: ["First in eV: E = 1240 / {lam} = {=1240/lam:2} eV.", "Since 1 eV = 1.6·10⁻¹⁹ J, multiply by 1.6 to convert to joules.", "E = {=1240/lam:2} · 1.6·10⁻¹⁹ = {EJ:2}·10⁻¹⁹ J."],
          de: ["Zuerst in eV: E = 1240 / {lam} = {=1240/lam:2} eV.", "Wegen 1 eV = 1,6·10⁻¹⁹ J multipliziert man zur Umrechnung in Joule mit 1,6.", "E = {=1240/lam:2} · 1,6·10⁻¹⁹ = {EJ:2}·10⁻¹⁹ J."],
        } },
      { // 5: iki ışığın foton enerjisi oranı
        vars: { lb: { values: [400, 450, 480] }, lk: { values: [600, 720, 750] }, r: "lk / lb" },
        where: "lk > lb",
        answer: "r", decimals: 2, unit: "",
        distractors: ["lb / lk", "(lk / lb) ^ 2", "lk - lb", "lk / lb - 1", "lk * lb / 100000"],
        text: T(
          "Bir ışık demetinin mavi bileşeninin dalga boyu {lb} nm, kırmızı bileşeninin dalga boyu {lk} nm'dir. Mavi ışığın bir fotonunun enerjisi, kırmızı ışığın bir fotonunun enerjisinin kaç katıdır?",
          "The blue component of a light beam has a wavelength of {lb} nm and the red component has a wavelength of {lk} nm. How many times the energy of one red photon is the energy of one blue photon?",
          "Die blaue Komponente eines Lichtbündels hat die Wellenlänge {lb} nm, die rote Komponente {lk} nm. Das Wievielfache der Energie eines roten Photons hat ein blaues Photon?"),
        steps: {
          tr: ["Foton enerjisi E = h·c / λ olduğundan E ∝ 1 / λ.", "E<sub>mavi</sub> / E<sub>kırmızı</sub> = λ<sub>kırmızı</sub> / λ<sub>mavi</sub> = {lk} / {lb}.", "Oran = {r:2}. (Sık hata: oranı ters yazmak.)"],
          en: ["Photon energy E = h·c / λ, so E ∝ 1 / λ.", "E<sub>blue</sub> / E<sub>red</sub> = λ<sub>red</sub> / λ<sub>blue</sub> = {lk} / {lb}.", "Ratio = {r:2}. (Common mistake: writing the ratio upside down.)"],
          de: ["Photonenenergie E = h·c / λ, also E ∝ 1 / λ.", "E<sub>blau</sub> / E<sub>rot</sub> = λ<sub>rot</sub> / λ<sub>blau</sub> = {lk} / {lb}.", "Verhältnis = {r:2}. (Häufiger Fehler: das Verhältnis umgekehrt schreiben.)"],
        } },
    ],
  });

  // ===================== Adım adım çözümler =====================
  QB.solve({
    "fiz11-vektor-bileske": {
      tr: ["Aralarındaki açı 90° olan iki vektörün bileşkesi Pisagor bağıntısıyla bulunur: R = √(F₁² + F₂²).", "R = √({a}² + {b}²) = √({=a*a} + {=b*b}) = √{=a*a+b*b}.", "R = {c} N.", "Dikkat: kuvvetler aynı yönde olsaydı {=a+b} N, zıt yönde olsaydı {=b-a} N olurdu; dik kuvvetlerde bileşke bu ikisinin arasındadır."],
      en: ["Two vectors at 90° add by Pythagoras: R = √(F₁² + F₂²).", "R = √({a}² + {b}²) = √({=a*a} + {=b*b}) = √{=a*a+b*b}.", "R = {c} N.", "Note: in the same direction it would be {=a+b} N, opposite {=b-a} N; perpendicular forces give a value in between."],
      de: ["Zwei Vektoren unter 90° addiert man mit dem Satz des Pythagoras: R = √(F₁² + F₂²).", "R = √({a}² + {b}²) = √({=a*a} + {=b*b}) = √{=a*a+b*b}.", "R = {c} N.", "Hinweis: Gleichgerichtet wären es {=a+b} N, entgegengesetzt {=b-a} N; senkrechte Kräfte liegen dazwischen."],
    },
    "fiz11-bagil-hiz": {
      tr: ["Bağıl hız: K'ye göre L'nin hızı v<sub>KL</sub> = v<sub>L</sub> − v<sub>K</sub> (vektörel çıkarma).", "{if:same|Araçlar aynı yönde gittiği için hızlar aynı işaretlidir; büyüklük {vL} ile {vK} farkıdır: {=abs(vL-vK)} m/s.|Araçlar zıt yönlerde gittiği için hızlar zıt işaretlidir: {vL} − (−{vK}) = {vL} + {vK} = {=vL+vK} m/s.}", "Gözlemcinin ölçtüğü hızın büyüklüğü {=if(same, abs(vL - vK), vL + vK)} m/s'dir."],
      en: ["Relative velocity: the velocity of L relative to K is v<sub>KL</sub> = v<sub>L</sub> − v<sub>K</sub> (vector subtraction).", "{if:same|They move in the same direction, so the velocities have the same sign; the magnitude is the difference of {vL} and {vK}: {=abs(vL-vK)} m/s.|They move in opposite directions, so the velocities have opposite signs: {vL} − (−{vK}) = {vL} + {vK} = {=vL+vK} m/s.}", "The observer measures a speed of {=if(same, abs(vL - vK), vL + vK)} m/s."],
      de: ["Relativgeschwindigkeit: Geschwindigkeit von L relativ zu K ist v<sub>KL</sub> = v<sub>L</sub> − v<sub>K</sub> (vektorielle Subtraktion).", "{if:same|Gleiche Richtung, also gleiche Vorzeichen; der Betrag ist die Differenz von {vL} und {vK}: {=abs(vL-vK)} m/s.|Entgegengesetzte Richtungen, also entgegengesetzte Vorzeichen: {vL} − (−{vK}) = {vL} + {vK} = {=vL+vK} m/s.}", "Der Beobachter misst {=if(same, abs(vL - vK), vL + vK)} m/s."],
    },
    "fiz11-bagil-nehir": {
      tr: ["Yüzücünün hareketi iki bağımsız hareketin birleşimidir: kıyıya dik {vb} m/s (suya göre) ve akıntı yönünde {va} m/s.", "Karşıya geçme süresi yalnız dik bileşene bağlıdır: t = {L} / {vb} = {=L/vb} s.", "Bu sürede akıntı yüzücüyü sürükler: x = v<sub>akıntı</sub> · t = {va} · {=L/vb} = {x} m."],
      en: ["The motion combines two independent motions: {vb} m/s across (relative to the water) and {va} m/s downstream.", "The crossing time depends only on the perpendicular component: t = {L} / {vb} = {=L/vb} s.", "Meanwhile the current carries the swimmer: x = v<sub>current</sub> · t = {va} · {=L/vb} = {x} m."],
      de: ["Die Bewegung setzt sich aus zwei unabhängigen Bewegungen zusammen: {vb} m/s quer (relativ zum Wasser) und {va} m/s flussabwärts.", "Die Überquerungszeit hängt nur von der Querkomponente ab: t = {L} / {vb} = {=L/vb} s.", "In dieser Zeit treibt die Strömung den Schwimmer ab: x = v<sub>Strömung</sub> · t = {va} · {=L/vb} = {x} m."],
    },
    "fiz11-egik-duzlem": {
      tr: ["Ağırlığı bileşenlerine ayıralım: düzleme paralel m·g·sin{ang}° (aşağı), düzleme dik m·g·cos{ang}°.", "Normal kuvvet N = m·g·cos{ang}° olduğundan sürtünme f<sub>s</sub> = k·m·g·cos{ang}° (yukarı, harekete zıt).", "Newton'un 2. yasası: m·a = m·g·sin{ang}° − k·m·g·cos{ang}° → a = g·(sin{ang}° − k·cos{ang}°) (kütle sadeleşir).", "a = 10 · ({sn} − {k} · {cs}) = 10 · {=sn-k*cs:3} = {a} m/s²."],
      en: ["Resolve the weight: parallel to the incline m·g·sin{ang}° (down the slope), perpendicular m·g·cos{ang}°.", "Normal force N = m·g·cos{ang}°, so friction f<sub>k</sub> = μ·m·g·cos{ang}° (up the slope, opposing motion).", "Newton's second law: m·a = m·g·sin{ang}° − μ·m·g·cos{ang}° → a = g·(sin{ang}° − μ·cos{ang}°) (mass cancels).", "a = 10 · ({sn} − {k} · {cs}) = 10 · {=sn-k*cs:3} = {a} m/s²."],
      de: ["Gewichtskraft zerlegen: hangabwärts m·g·sin{ang}°, senkrecht zur Ebene m·g·cos{ang}°.", "Normalkraft F<sub>N</sub> = m·g·cos{ang}°, also Reibung F<sub>R</sub> = μ·m·g·cos{ang}° (hangaufwärts, gegen die Bewegung).", "Zweites newtonsches Gesetz: m·a = m·g·sin{ang}° − μ·m·g·cos{ang}° → a = g·(sin{ang}° − μ·cos{ang}°) (Masse kürzt sich).", "a = 10 · ({sn} − {k} · {cs}) = 10 · {=sn-k*cs:3} = {a} m/s²."],
    },
    "fiz11-atwood": {
      tr: ["Sistemi hareket ettiren net kuvvet, ağırlıklar farkıdır: F<sub>net</sub> = ({m1} − {m2}) · 10 = {=(m1-m2)*10} N.", "Bu kuvvet iki kütleyi birlikte hızlandırır: toplam kütle {m1} + {m2} = {=m1+m2} kg.", "a = F<sub>net</sub> / m<sub>toplam</sub> = {=(m1-m2)*10} / {=m1+m2} = {a} m/s².", "Ek bilgi: ipteki gerilme T = {m2} · (10 + {a}) = {=m2*(10+a):2} N olur."],
      en: ["The net driving force is the difference of the weights: F<sub>net</sub> = ({m1} − {m2}) · 10 = {=(m1-m2)*10} N.", "It accelerates both masses together: total mass {m1} + {m2} = {=m1+m2} kg.", "a = F<sub>net</sub> / m<sub>total</sub> = {=(m1-m2)*10} / {=m1+m2} = {a} m/s².", "Extra: the string tension is T = {m2} · (10 + {a}) = {=m2*(10+a):2} N."],
      de: ["Die antreibende resultierende Kraft ist die Differenz der Gewichtskräfte: F<sub>res</sub> = ({m1} − {m2}) · 10 = {=(m1-m2)*10} N.", "Sie beschleunigt beide Massen gemeinsam: Gesamtmasse {m1} + {m2} = {=m1+m2} kg.", "a = F<sub>res</sub> / m<sub>ges</sub> = {=(m1-m2)*10} / {=m1+m2} = {a} m/s².", "Zusatz: Fadenkraft F<sub>S</sub> = {m2} · (10 + {a}) = {=m2*(10+a):2} N."],
    },
    "fiz11-yatay-atis": {
      tr: ["Yatay atışta düşey hareket serbest düşmedir, yatay hareket sabit hızlıdır; ikisi aynı sürede olur.", "Düşme süresi: h = ½·g·t² → t = √(2h/g) = √(2 · {h} / 10) = √{=h/5} = {t} s.", "Yatay uzaklık: x = v<sub>0</sub> · t = {v0} · {t} = {=v0*t} m."],
      en: ["In horizontal projection the vertical motion is free fall and the horizontal motion has constant velocity; both last the same time.", "Fall time: h = ½·g·t² → t = √(2h/g) = √(2 · {h} / 10) = √{=h/5} = {t} s.", "Horizontal distance: x = v<sub>0</sub> · t = {v0} · {t} = {=v0*t} m."],
      de: ["Beim waagerechten Wurf ist die senkrechte Bewegung ein freier Fall, die waagerechte gleichförmig; beide dauern gleich lang.", "Fallzeit: h = ½·g·t² → t = √(2h/g) = √(2 · {h} / 10) = √{=h/5} = {t} s.", "Wurfweite: x = v<sub>0</sub> · t = {v0} · {t} = {=v0*t} m."],
    },
    "fiz11-dusey-atis": {
      tr: ["Yukarı çıkarken hız her saniye 10 m/s azalır: v = v<sub>0</sub> − g·t.", "Tepe noktasında v = 0: t<sub>çıkış</sub> = {v0} / 10 = {=v0/10} s.", "Hava direnci yokken iniş süresi çıkış süresine eşittir; toplam süre t = 2 · {=v0/10} = {=2*v0/10} s.", "Ek bilgi: çıkabileceği en büyük yükseklik h = v<sub>0</sub>² / 2g = {=v0*v0/20} m."],
      en: ["Going up, the speed drops by 10 m/s every second: v = v<sub>0</sub> − g·t.", "At the top v = 0: t<sub>up</sub> = {v0} / 10 = {=v0/10} s.", "Without air resistance the fall takes as long as the rise; total time t = 2 · {=v0/10} = {=2*v0/10} s.", "Extra: maximum height h = v<sub>0</sub>² / 2g = {=v0*v0/20} m."],
      de: ["Beim Steigen nimmt die Geschwindigkeit pro Sekunde um 10 m/s ab: v = v<sub>0</sub> − g·t.", "Im höchsten Punkt v = 0: t<sub>Steig</sub> = {v0} / 10 = {=v0/10} s.", "Ohne Luftwiderstand dauert der Fall so lange wie der Aufstieg; Gesamtzeit t = 2 · {=v0/10} = {=2*v0/10} s.", "Zusatz: maximale Höhe h = v<sub>0</sub>² / 2g = {=v0*v0/20} m."],
    },
    "fiz11-egik-atis-hmax": {
      tr: ["İlk hızı bileşenlerine ayıralım: düşey v<sub>y</sub> = v<sub>0</sub>·sin{ang}° = {v0} · {sn} = {vy} m/s, yatay v<sub>x</sub> = {v0} · {cs} = {=v0*cs} m/s.", "Yüksekliği yalnız düşey bileşen belirler; tepe noktasında v<sub>y</sub> = 0 olur.", "h<sub>max</sub> = v<sub>y</sub>² / 2g = {vy}² / 20 = {=vy*vy} / 20 = {h} m."],
      en: ["Resolve the initial velocity: vertical v<sub>y</sub> = v<sub>0</sub>·sin{ang}° = {v0} · {sn} = {vy} m/s, horizontal v<sub>x</sub> = {v0} · {cs} = {=v0*cs} m/s.", "Only the vertical component determines the height; at the top v<sub>y</sub> = 0.", "h<sub>max</sub> = v<sub>y</sub>² / 2g = {vy}² / 20 = {=vy*vy} / 20 = {h} m."],
      de: ["Anfangsgeschwindigkeit zerlegen: senkrecht v<sub>y</sub> = v<sub>0</sub>·sin{ang}° = {v0} · {sn} = {vy} m/s, waagerecht v<sub>x</sub> = {v0} · {cs} = {=v0*cs} m/s.", "Die Höhe hängt nur von der senkrechten Komponente ab; im Scheitel ist v<sub>y</sub> = 0.", "h<sub>max</sub> = v<sub>y</sub>² / 2g = {vy}² / 20 = {=vy*vy} / 20 = {h} m."],
    },
    "fiz11-egik-atis-menzil": {
      tr: ["Bileşenler: v<sub>x</sub> = {v0} · {cs} = {vx} m/s, v<sub>y</sub> = {v0} · {sn} = {vy} m/s.", "Uçuş süresi (çıkış + iniş): t = 2·v<sub>y</sub> / g = 2 · {vy} / 10 = {=2*vy/10} s.", "Yatayda hız sabittir: menzil R = v<sub>x</sub> · t = {vx} · {=2*vy/10} = {R} m."],
      en: ["Components: v<sub>x</sub> = {v0} · {cs} = {vx} m/s, v<sub>y</sub> = {v0} · {sn} = {vy} m/s.", "Flight time (up + down): t = 2·v<sub>y</sub> / g = 2 · {vy} / 10 = {=2*vy/10} s.", "Horizontal velocity is constant: range R = v<sub>x</sub> · t = {vx} · {=2*vy/10} = {R} m."],
      de: ["Komponenten: v<sub>x</sub> = {v0} · {cs} = {vx} m/s, v<sub>y</sub> = {v0} · {sn} = {vy} m/s.", "Flugzeit (Steigen + Fallen): t = 2·v<sub>y</sub> / g = 2 · {vy} / 10 = {=2*vy/10} s.", "Waagerecht ist die Geschwindigkeit konstant: Wurfweite R = v<sub>x</sub> · t = {vx} · {=2*vy/10} = {R} m."],
    },
    "fiz11-surtunme-durma": {
      tr: ["İş–enerji teoremi: sürtünme kuvvetinin yaptığı iş, kinetik enerjideki değişime eşittir.", "Sürtünme kuvveti f = k·m·g; durana kadar yaptığı iş −f·x, kinetik enerji ½·m·v<sub>0</sub>²'den 0'a iner.", "k·m·g·x = ½·m·v<sub>0</sub>² → x = v<sub>0</sub>² / (2·k·g) (kütle sadeleşir).", "x = {v0}² / (2 · {k} · 10) = {=v0*v0} / {=20*k} = {x} m."],
      en: ["Work–energy theorem: the work done by friction equals the change in kinetic energy.", "Friction f = μ·m·g does work −f·x until the box stops; kinetic energy goes from ½·m·v<sub>0</sub>² to 0.", "μ·m·g·x = ½·m·v<sub>0</sub>² → x = v<sub>0</sub>² / (2·μ·g) (mass cancels).", "x = {v0}² / (2 · {k} · 10) = {=v0*v0} / {=20*k} = {x} m."],
      de: ["Arbeitssatz: Die Arbeit der Reibung ist gleich der Änderung der kinetischen Energie.", "Die Reibung F<sub>R</sub> = μ·m·g verrichtet bis zum Stillstand die Arbeit −F<sub>R</sub>·x; E<sub>kin</sub> sinkt von ½·m·v<sub>0</sub>² auf 0.", "μ·m·g·x = ½·m·v<sub>0</sub>² → x = v<sub>0</sub>² / (2·μ·g) (Masse kürzt sich).", "x = {v0}² / (2 · {k} · 10) = {=v0*v0} / {=20*k} = {x} m."],
    },
    "fiz11-yay-hiz": {
      tr: ["Sürtünme olmadığı için yayın esneklik potansiyel enerjisi tamamen kinetik enerjiye dönüşür.", "½·k·x² = ½·m·v² → v = x·√(k/m).", "Yay enerjisi: ½ · {k} · {x}² = {=k*x*x/2} J.", "v = {x} · √({k} / {m}) = {x} · √{=k/m} = {v} m/s."],
      en: ["Without friction the elastic potential energy of the spring turns completely into kinetic energy.", "½·k·x² = ½·m·v² → v = x·√(k/m).", "Spring energy: ½ · {k} · {x}² = {=k*x*x/2} J.", "v = {x} · √({k} / {m}) = {x} · √{=k/m} = {v} m/s."],
      de: ["Ohne Reibung wird die Spannenergie der Feder vollständig zu Bewegungsenergie.", "½·k·x² = ½·m·v² → v = x·√(k/m).", "Spannenergie: ½ · {k} · {x}² = {=k*x*x/2} J.", "v = {x} · √({k} / {m}) = {x} · √{=k/m} = {v} m/s."],
    },
    "fiz11-momentum-yapisma": {
      tr: ["Dış kuvvet olmadığı için çarpışmada çizgisel momentum korunur.", "Önce: p = {m1} · {v1} + {m2} · 0 = {=m1*v1} kg·m/s.", "Sonra cisimler yapışık hareket eder: p = ({m1} + {m2}) · v.", "v = {=m1*v1} / {=m1+m2} = {v} m/s.", "Not: Bu esnek olmayan bir çarpışmadır; kinetik enerji {=m1*v1*v1/2} J'den {=(m1+m2)*v*v/2:2} J'e düşer, momentum ise korunur."],
      en: ["No external force acts, so linear momentum is conserved in the collision.", "Before: p = {m1} · {v1} + {m2} · 0 = {=m1*v1} kg·m/s.", "After, the objects move together: p = ({m1} + {m2}) · v.", "v = {=m1*v1} / {=m1+m2} = {v} m/s.", "Note: this collision is inelastic; kinetic energy drops from {=m1*v1*v1/2} J to {=(m1+m2)*v*v/2:2} J, while momentum is conserved."],
      de: ["Es wirkt keine äußere Kraft, also bleibt der Impuls erhalten.", "Vorher: p = {m1} · {v1} + {m2} · 0 = {=m1*v1} kg·m/s.", "Nachher bewegen sich die Körper gemeinsam: p = ({m1} + {m2}) · v.", "v = {=m1*v1} / {=m1+m2} = {v} m/s.", "Hinweis: Der Stoß ist unelastisch; die kinetische Energie sinkt von {=m1*v1*v1/2} J auf {=(m1+m2)*v*v/2:2} J, der Impuls bleibt erhalten."],
    },
    "fiz11-itme-kuvvet": {
      tr: ["Duvara doğru yönü pozitif alalım: ilk hız +{v1} m/s, son hız −{v2} m/s (yön değişti!).", "Momentum değişimi: Δp = m·(v<sub>son</sub> − v<sub>ilk</sub>) = {m} · (−{v2} − {v1}) = −{=m*(v1+v2)} kg·m/s; büyüklüğü {=m*(v1+v2)} kg·m/s.", "İtme = momentum değişimi: F<sub>ort</sub> · Δt = |Δp|.", "F<sub>ort</sub> = {=m*(v1+v2)} / {dt} = {F} N.", "Sık hata: hızları çıkarmak ({=abs(v1-v2)}) yanlıştır; top geri döndüğü için hızların büyüklükleri toplanır."],
      en: ["Take the direction towards the wall as positive: initial velocity +{v1} m/s, final −{v2} m/s (the direction reversed!).", "Change in momentum: Δp = m·(v<sub>final</sub> − v<sub>initial</sub>) = {m} · (−{v2} − {v1}) = −{=m*(v1+v2)} kg·m/s; magnitude {=m*(v1+v2)} kg·m/s.", "Impulse = change in momentum: F<sub>avg</sub> · Δt = |Δp|.", "F<sub>avg</sub> = {=m*(v1+v2)} / {dt} = {F} N.", "Common mistake: subtracting the speeds ({=abs(v1-v2)}) is wrong; the ball reverses, so the magnitudes add."],
      de: ["Richtung zur Wand positiv: Anfangsgeschwindigkeit +{v1} m/s, Endgeschwindigkeit −{v2} m/s (Richtungsumkehr!).", "Impulsänderung: Δp = m·(v<sub>end</sub> − v<sub>anf</sub>) = {m} · (−{v2} − {v1}) = −{=m*(v1+v2)} kg·m/s; Betrag {=m*(v1+v2)} kg·m/s.", "Kraftstoß = Impulsänderung: F<sub>m</sub> · Δt = |Δp|.", "F<sub>m</sub> = {=m*(v1+v2)} / {dt} = {F} N.", "Typischer Fehler: Die Geschwindigkeiten zu subtrahieren ({=abs(v1-v2)}) ist falsch; der Ball kehrt um, die Beträge addieren sich."],
    },
    "fiz11-tork-tahterevalli": {
      tr: ["Dönme dengesi için destek noktasına göre torkların toplamı sıfır olmalıdır.", "Soldaki çocuğun torku: {G1} · {d1} = {=G1*d1} N·m (bir yönde); sağdaki: {G2} · d<sub>2</sub> (öbür yönde).", "{G1} · {d1} = {G2} · d<sub>2</sub> → d<sub>2</sub> = {=G1*d1} / {G2} = {d2:2} m.", "Yorum: ağır olan çocuk desteğe daha yakın oturur."],
      en: ["For rotational equilibrium the torques about the pivot must add to zero.", "Left child's torque: {G1} · {d1} = {=G1*d1} N·m (one way); right child's: {G2} · d<sub>2</sub> (the other way).", "{G1} · {d1} = {G2} · d<sub>2</sub> → d<sub>2</sub> = {=G1*d1} / {G2} = {d2:2} m.", "Interpretation: the heavier child sits closer to the pivot."],
      de: ["Für das Drehgleichgewicht muss die Summe der Drehmomente um den Drehpunkt null sein.", "Linkes Kind: {G1} · {d1} = {=G1*d1} N·m (eine Richtung); rechtes Kind: {G2} · d<sub>2</sub> (andere Richtung).", "{G1} · {d1} = {G2} · d<sub>2</sub> → d<sub>2</sub> = {=G1*d1} / {G2} = {d2:2} m.", "Deutung: Das schwerere Kind sitzt näher am Drehpunkt."],
    },
    "fiz11-tork-anahtar": {
      tr: ["Tork, kuvvetin döndürme etkisidir: τ = F · d · sinθ (θ: kuvvet ile kol arasındaki açı).", "{if:s|θ = 30° → sin 30° = 0,5.|θ = 90° → sin 90° = 1 (kuvvet kola dik; tork en büyük).}", "τ = {F} · {d} · {=if(s, 0.5, 1)} = {tau} N·m."],
      en: ["Torque is the turning effect of a force: τ = F · d · sinθ (θ: angle between force and lever arm).", "{if:s|θ = 30° → sin 30° = 0.5.|θ = 90° → sin 90° = 1 (force perpendicular to the arm; maximum torque).}", "τ = {F} · {d} · {=if(s, 0.5, 1)} = {tau} N·m."],
      de: ["Das Drehmoment ist die Drehwirkung einer Kraft: M = F · d · sinθ (θ: Winkel zwischen Kraft und Hebelarm).", "{if:s|θ = 30° → sin 30° = 0,5.|θ = 90° → sin 90° = 1 (Kraft senkrecht zum Hebel; größtes Drehmoment).}", "M = {F} · {d} · {=if(s, 0.5, 1)} = {tau} N·m."],
    },
    "fiz11-coulomb-oran": {
      tr: ["Coulomb yasası: F = k · q₁ · q₂ / r². Kuvvet yüklerin çarpımıyla doğru, uzaklığın karesiyle ters orantılıdır.", "Yükler {a} ve {b} katına çıkınca kuvvet {a} · {b} = {=a*b} katına çıkar.", "Uzaklık {n} katına çıkınca kuvvet {n}² = {=n*n} katına iner.", "F' = {F} · {=a*b} / {=n*n} = {F2} N."],
      en: ["Coulomb's law: F = k · q₁ · q₂ / r². The force is proportional to the product of the charges and inversely proportional to the square of the distance.", "Multiplying the charges by {a} and {b} multiplies the force by {a} · {b} = {=a*b}.", "Multiplying the distance by {n} divides the force by {n}² = {=n*n}.", "F' = {F} · {=a*b} / {=n*n} = {F2} N."],
      de: ["Coulomb-Gesetz: F = k · q₁ · q₂ / r². Die Kraft ist proportional zum Produkt der Ladungen und umgekehrt proportional zum Quadrat des Abstands.", "Faktoren {a} und {b} bei den Ladungen vervielfachen die Kraft mit {a} · {b} = {=a*b}.", "Der {n}-fache Abstand teilt die Kraft durch {n}² = {=n*n}.", "F' = {F} · {=a*b} / {=n*n} = {F2} N."],
    },
    "fiz11-elektrik-alan": {
      tr: ["Noktasal yükün elektrik alanı: E = k · q / r².", "q = {q} μC = {q}·10<sup>−6</sup> C.", "E = 9·10<sup>9</sup> · {q}·10<sup>−6</sup> / {r}² = {=9000*q} / {=r*r} = {E} N/C.", "Not: Uzaklık iki katına çıksaydı alan dörtte birine düşerdi (1/r²)."],
      en: ["Field of a point charge: E = k · q / r².", "q = {q} μC = {q}·10<sup>−6</sup> C.", "E = 9·10<sup>9</sup> · {q}·10<sup>−6</sup> / {r}² = {=9000*q} / {=r*r} = {E} N/C.", "Note: doubling the distance would reduce the field to a quarter (1/r²)."],
      de: ["Feld einer Punktladung: E = k · q / r².", "q = {q} μC = {q}·10<sup>−6</sup> C.", "E = 9·10<sup>9</sup> · {q}·10<sup>−6</sup> / {r}² = {=9000*q} / {=r*r} = {E} N/C.", "Hinweis: Bei doppeltem Abstand sänke das Feld auf ein Viertel (1/r²)."],
    },
    "fiz11-potansiyel-is": {
      tr: ["Elektriksel kuvvetin yaptığı iş: W = q · (V<sub>A</sub> − V<sub>B</sub>) (yük A'dan B'ye giderken).", "Potansiyel farkı: {VA} − ({VB}) = {=VA-VB} V.", "W = {q} μC · {=VA-VB} V = {W} μJ.", "{if:W > 0|İş pozitiftir: pozitif yük yüksek potansiyelden düşük potansiyele kendiliğinden gider.|İş negatiftir: pozitif yükü düşük potansiyelden yüksek potansiyele götürmek için dışarıdan iş yapmak gerekir.}"],
      en: ["Work done by the electric force: W = q · (V<sub>A</sub> − V<sub>B</sub>) (charge moving from A to B).", "Potential difference: {VA} − ({VB}) = {=VA-VB} V.", "W = {q} μC · {=VA-VB} V = {W} μJ.", "{if:W > 0|The work is positive: a positive charge moves by itself from high to low potential.|The work is negative: external work is needed to move a positive charge from low to high potential.}"],
      de: ["Arbeit der elektrischen Kraft: W = q · (φ<sub>A</sub> − φ<sub>B</sub>) (Ladung von A nach B).", "Potenzialdifferenz: {VA} − ({VB}) = {=VA-VB} V.", "W = {q} μC · {=VA-VB} V = {W} μJ.", "{if:W > 0|Die Arbeit ist positiv: Eine positive Ladung bewegt sich von selbst vom höheren zum niedrigeren Potenzial.|Die Arbeit ist negativ: Um eine positive Ladung zum höheren Potenzial zu bringen, muss von außen Arbeit verrichtet werden.}"],
    },
    "fiz11-sigac-enerji": {
      tr: ["Sığaçtaki yük: Q = C · V = {C} μF · {V} V = {=C*V} μC.", "Depolanan enerji: E = ½ · C · V² (ya da ½ · Q · V).", "E = ½ · {C} · {V}² = ½ · {C} · {=V*V} = {=C*V*V/2} μJ."],
      en: ["Charge on the capacitor: Q = C · V = {C} μF · {V} V = {=C*V} μC.", "Stored energy: E = ½ · C · V² (or ½ · Q · V).", "E = ½ · {C} · {V}² = ½ · {C} · {=V*V} = {=C*V*V/2} μJ."],
      de: ["Ladung des Kondensators: Q = C · U = {C} μF · {V} V = {=C*V} μC.", "Gespeicherte Energie: E = ½ · C · U² (oder ½ · Q · U).", "E = ½ · {C} · {V}² = ½ · {C} · {=V*V} = {=C*V*V/2} μJ."],
    },
    "fiz11-manyetik-kuvvet": {
      tr: ["Manyetik alandaki akım taşıyan tele etki eden kuvvet: F = B · I · L · sinθ.", "Tel alana dik olduğundan θ = 90°, sinθ = 1.", "F = {B} · {I} · {L} = {=B*I*L} N.", "Kuvvetin yönü sağ el kuralıyla bulunur; hem alana hem akıma diktir."],
      en: ["Force on a current-carrying wire in a magnetic field: F = B · I · L · sinθ.", "The wire is perpendicular to the field, so θ = 90° and sinθ = 1.", "F = {B} · {I} · {L} = {=B*I*L} N.", "The direction follows from the right-hand rule; it is perpendicular to both field and current."],
      de: ["Kraft auf einen stromdurchflossenen Leiter im Magnetfeld: F = B · I · L · sinθ.", "Der Draht steht senkrecht zum Feld, also θ = 90°, sinθ = 1.", "F = {B} · {I} · {L} = {=B*I*L} N.", "Die Richtung ergibt sich aus der Rechte-Hand-Regel; sie steht senkrecht auf Feld und Strom."],
    },
    "fiz11-induksiyon": {
      tr: ["Manyetik alanda hareket eden çubukta indüksiyon emk'sı oluşur: ε = B · L · v.", "ε = {B} · {L} · {v} = {=B*L*v} V.", "Devre akımı Ohm yasasıyla: I = ε / R = {=B*L*v} / {R} = {I} A."],
      en: ["A rod moving through a magnetic field has an induced emf: ε = B · L · v.", "ε = {B} · {L} · {v} = {=B*L*v} V.", "Current from Ohm's law: I = ε / R = {=B*L*v} / {R} = {I} A."],
      de: ["In einem bewegten Stab im Magnetfeld wird eine Spannung induziert: U<sub>ind</sub> = B · L · v.", "U<sub>ind</sub> = {B} · {L} · {v} = {=B*L*v} V.", "Strom nach dem ohmschen Gesetz: I = U<sub>ind</sub> / R = {=B*L*v} / {R} = {I} A."],
    },
    "fiz12-cembersel-kuvvet": {
      tr: ["Düzgün çembersel harekette hızın yönü sürekli değişir; bunu sağlayan merkeze doğru kuvvet F<sub>m</sub> = m · v² / r'dir.", "v² = {v}² = {=v*v} m²/s².", "F<sub>m</sub> = {m} · {=v*v} / {r} = {=m*v*v/r} N."],
      en: ["In uniform circular motion the direction of the velocity keeps changing; the inward force causing this is F<sub>c</sub> = m · v² / r.", "v² = {v}² = {=v*v} m²/s².", "F<sub>c</sub> = {m} · {=v*v} / {r} = {=m*v*v/r} N."],
      de: ["Bei gleichförmiger Kreisbewegung ändert sich ständig die Richtung der Geschwindigkeit; die dazu nötige Kraft zum Mittelpunkt ist F<sub>Z</sub> = m · v² / r.", "v² = {v}² = {=v*v} m²/s².", "F<sub>Z</sub> = {m} · {=v*v} / {r} = {=m*v*v/r} N."],
    },
    "fiz12-cembersel-ivme": {
      tr: ["Çizgisel hız: v = 2πr / T = 2 · 3 · {r} / {T} = {=6*r/T:2} m/s.", "Merkezcil ivme: a<sub>m</sub> = v² / r (ya da 4π²r / T²).", "a<sub>m</sub> = 4 · 9 · {r} / {T}² = {=36*r} / {=T*T} = {a} m/s²."],
      en: ["Linear speed: v = 2πr / T = 2 · 3 · {r} / {T} = {=6*r/T:2} m/s.", "Centripetal acceleration: a<sub>c</sub> = v² / r (or 4π²r / T²).", "a<sub>c</sub> = 4 · 9 · {r} / {T}² = {=36*r} / {=T*T} = {a} m/s²."],
      de: ["Bahngeschwindigkeit: v = 2πr / T = 2 · 3 · {r} / {T} = {=6*r/T:2} m/s.", "Zentripetalbeschleunigung: a<sub>Z</sub> = v² / r (oder 4π²r / T²).", "a<sub>Z</sub> = 4 · 9 · {r} / {T}² = {=36*r} / {=T*T} = {a} m/s²."],
    },
    "fiz12-bhh-yay": {
      tr: ["Yay–kütle sisteminin periyodu: T = 2π · √(m / k); genliğe bağlı değildir.", "m / k = {m} / {k} = {=m/k:4}; √{=m/k:4} = {=q/10}.", "T = 2 · 3 · {=q/10} = {=6*q/10} s."],
      en: ["Period of a mass–spring system: T = 2π · √(m / k); it does not depend on the amplitude.", "m / k = {m} / {k} = {=m/k:4}; √{=m/k:4} = {=q/10}.", "T = 2 · 3 · {=q/10} = {=6*q/10} s."],
      de: ["Periodendauer eines Federpendels: T = 2π · √(m / k); sie hängt nicht von der Amplitude ab.", "m / k = {m} / {k} = {=m/k:4}; √{=m/k:4} = {=q/10}.", "T = 2 · 3 · {=q/10} = {=6*q/10} s."],
    },
    "fiz12-sarkac": {
      tr: ["Basit sarkacın periyodu (küçük açılarda): T = 2π · √(L / g); kütleye ve genliğe bağlı değildir.", "L / g = {L} / 10 = {=L/10:4}; √{=L/10:4} = {=q/10}.", "T = 2 · 3 · {=q/10} = {=6*q/10} s."],
      en: ["Period of a simple pendulum (small angles): T = 2π · √(L / g); it does not depend on the mass or amplitude.", "L / g = {L} / 10 = {=L/10:4}; √{=L/10:4} = {=q/10}.", "T = 2 · 3 · {=q/10} = {=6*q/10} s."],
      de: ["Periodendauer eines Fadenpendels (kleine Winkel): T = 2π · √(L / g); unabhängig von Masse und Amplitude.", "L / g = {L} / 10 = {=L/10:4}; √{=L/10:4} = {=q/10}.", "T = 2 · 3 · {=q/10} = {=6*q/10} s."],
    },
    "fiz12-fotoelektrik": {
      tr: ["Einstein'ın fotoelektrik denklemi: E<sub>foton</sub> = W<sub>0</sub> + E<sub>k,max</sub>.", "E<sub>k,max</sub> = {Ef} − {W0} = {=Ef-W0} eV.", "Kesme potansiyeli elektronların en büyük kinetik enerjisini sıfırlar: e · V<sub>k</sub> = E<sub>k,max</sub> → V<sub>k</sub> = {=Ef-W0} V."],
      en: ["Einstein's photoelectric equation: E<sub>photon</sub> = W<sub>0</sub> + E<sub>k,max</sub>.", "E<sub>k,max</sub> = {Ef} − {W0} = {=Ef-W0} eV.", "The stopping potential removes the maximum kinetic energy: e · V<sub>s</sub> = E<sub>k,max</sub> → V<sub>s</sub> = {=Ef-W0} V."],
      de: ["Einsteins Gleichung des Photoeffekts: E<sub>Photon</sub> = W<sub>A</sub> + E<sub>kin,max</sub>.", "E<sub>kin,max</sub> = {Ef} − {W0} = {=Ef-W0} eV.", "Die Gegenspannung bremst die schnellsten Elektronen ab: e · U = E<sub>kin,max</sub> → U = {=Ef-W0} V."],
    },
    "fiz12-foton-enerji": {
      tr: ["Fotonun enerjisi: E = h · f = h · c / λ.", "h · c = 1240 eV·nm verildiğinden λ'yı nm cinsinden yazmak yeterlidir.", "E = 1240 / {lam} = {=1240/lam:2} eV.", "Yorum: dalga boyu kısaldıkça foton enerjisi artar."],
      en: ["Photon energy: E = h · f = h · c / λ.", "Since h · c = 1240 eV·nm, use λ in nm.", "E = 1240 / {lam} = {=1240/lam:2} eV.", "Interpretation: the shorter the wavelength, the higher the photon energy."],
      de: ["Photonenenergie: E = h · f = h · c / λ.", "Da h · c = 1240 eV·nm, setzt man λ in nm ein.", "E = 1240 / {lam} = {=1240/lam:2} eV.", "Deutung: Je kürzer die Wellenlänge, desto größer die Photonenenergie."],
    },
  });
})();
