// FİZİK · Mekanik ek şablonlar (Maarif 2026)
//   11. sınıf: limit hız (FİZ.11.1.8), statik/kinetik sürtünme (11.1.6–7), Newton yasaları (11.1.4–5),
//              atışlar (11.1.3), düzgün çembersel hareket (11.1.9–10)
//   10. sınıf: iş, güç ve mekanik enerji (FİZ.10.2.1–10.2.4)
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM sorularından
// alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bunların çoğunu bağımsız olarak
// yeniden hesaplar. Adım adım çözümler bu dosyanın sonundaki QB.solve bloğundadır.  g = 10 m/s².
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", ...t });
  const V = (q, right, wrong, why) => ({ q, right, wrong, why });
  // pairwise farklılık koşulları (ekranda yuvarlanmış değerler birbirinden en az e kadar ayrılsın)
  const dsAyri = (exprs, e) => { const out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`abs((${exprs[i]}) - (${exprs[j]})) > ${e}`); return out; };
  const TRIG = T(
    "(sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8; g = 10 m/s²)",
    "(sin 37° = cos 53° = 0.6; sin 53° = cos 37° = 0.8; g = 10 m/s²)",
    "(sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8; g = 10 m/s²)",
  );
  const withTrig = (t) => ({ tr: t.tr + " " + TRIG.tr, en: t.en + " " + TRIG.en, de: t.de + " " + TRIG.de });

  // ===================== 11. SINIF · LİMİT HIZ =====================

  add({
    id: "fiz11-limit-hiz-kutle", topic: "kuvvet", grade: 11, level: 2,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: {
      vK: { values: [6, 8, 10, 12, 15, 20] },
      s: { values: [1, 2, 3] },
      n: "pick(s, 4, 9, 16)",
      r: "pick(s, 2, 3, 4)",
    },
    answer: "vK * r",
    unit: "m/s",
    distractors: ["vK * n", "vK / r", "vK", "vK / n"],
    text: T(
      "Biçimleri ve büyüklükleri aynı olan K ve L topları çok yüksekten bırakılıyor. Toplara etki eden hava direnci kuvveti F = k·v² bağıntısıyla veriliyor (k iki top için aynı). K topunun limit hızı {vK} m/s, L topunun kütlesi ise K'nin kütlesinin {n} katıdır. L topunun limit hızı kaç m/s'dir?",
      "Balls K and L have the same shape and size and are dropped from a great height. The air resistance on them is F = k·v², with the same k for both balls. The terminal velocity of K is {vK} m/s, and the mass of L is {n} times the mass of K. What is the terminal velocity of L in m/s?",
      "Die Kugeln K und L haben dieselbe Form und Größe und werden aus großer Höhe fallen gelassen. Für den Luftwiderstand gilt F = k·v² (k ist für beide Kugeln gleich). Die Grenzgeschwindigkeit von K beträgt {vK} m/s, die Masse von L ist {n}-mal so groß wie die von K. Wie groß ist die Grenzgeschwindigkeit von L in m/s?",
    ),
    // Kurgular: limit hızda k·v² = m·g (v ∝ √(m/k)); yardım paketleri, ters yönden hesap, büyük paraşüt (k değişir), üst üste kahve filtreleri.
    scenarios: [
      {}, // 1: aynı biçimli iki top (ana şablon)
      { // 2: özdeş paraşütlerle atılan yardım paketleri
        text: T(
          "Bir uçaktan özdeş paraşütlerle K ve L yardım paketleri atılıyor. Paraşütlere etki eden hava direnci F = k·v² bağıntısına uyuyor ve k iki paraşüt için aynıdır. K paketinin limit hızı {vK} m/s'dir; L paketinin kütlesi K'ninkinin {n} katıdır. L paketinin limit hızı kaç m/s'dir? (Paraşütlerin kütlesi önemsiz)",
          "Aid packages K and L are dropped from an aircraft on identical parachutes. The air resistance on the parachutes follows F = k·v² with the same k for both. Package K has a terminal velocity of {vK} m/s; the mass of L is {n} times that of K. What is the terminal velocity of L, in m/s? (Ignore the parachutes' mass)",
          "Aus einem Flugzeug werden die Hilfspakete K und L an gleichen Fallschirmen abgeworfen. Für den Luftwiderstand gilt F = k·v² mit gleichem k. Paket K hat die Grenzgeschwindigkeit {vK} m/s; L ist {n}-mal so schwer wie K. Wie groß ist die Grenzgeschwindigkeit von L in m/s? (Masse der Fallschirme vernachlässigbar)"),
        steps: {
          tr: ["Limit hızda hava direnci ağırlığı dengeler: k·v² = m·g → v = √(m·g / k).", "k aynı olduğundan v ∝ √m: v<sub>L</sub> / v<sub>K</sub> = √{n} = {r}.", "v<sub>L</sub> = {vK} · {r} = {=vK*r} m/s."],
          en: ["At terminal velocity air resistance balances the weight: k·v² = m·g → v = √(m·g / k).", "With equal k, v ∝ √m: v<sub>L</sub> / v<sub>K</sub> = √{n} = {r}.", "v<sub>L</sub> = {vK} · {r} = {=vK*r} m/s."],
          de: ["Bei der Grenzgeschwindigkeit gleicht der Luftwiderstand die Gewichtskraft aus: k·v² = m·g → v = √(m·g / k).", "Bei gleichem k gilt v ∝ √m: v<sub>L</sub> / v<sub>K</sub> = √{n} = {r}.", "v<sub>L</sub> = {vK} · {r} = {=vK*r} m/s."],
        },
      },
      { // 3: ağır topun limit hızından hafif topunkini bulma
        answer: "vK", distractors: ["vK * r * n", "vK * r / n", "vK * r * r", "vK * r - vK"],
        text: T(
          "Biçimleri ve büyüklükleri aynı olan iki plastik toptan L'nin içi kumla doldurulmuştur; L'nin kütlesi K'ninkinin {n} katıdır. Toplar yüksek bir binadan bırakılıyor ve hava direnci F = k·v² bağıntısına uyuyor (k iki top için aynı). L'nin limit hızı {=vK*r} m/s olduğuna göre K'nin limit hızı kaç m/s'dir?",
          "Two plastic balls have the same shape and size; L is filled with sand, so its mass is {n} times that of K. They are dropped from a tall building and the air resistance follows F = k·v² (same k for both). L's terminal velocity is {=vK*r} m/s. What is K's terminal velocity, in m/s?",
          "Zwei Kunststoffbälle haben dieselbe Form und Größe; L ist mit Sand gefüllt und {n}-mal so schwer wie K. Sie werden von einem hohen Gebäude fallen gelassen, für den Luftwiderstand gilt F = k·v² (gleiches k). Die Grenzgeschwindigkeit von L beträgt {=vK*r} m/s. Wie groß ist die von K in m/s?"),
        steps: {
          tr: ["k·v² = m·g → v ∝ √m (k aynı).", "v<sub>K</sub> / v<sub>L</sub> = √(1/{n}) = 1/{r}.", "v<sub>K</sub> = {=vK*r} / {r} = {vK} m/s."],
          en: ["k·v² = m·g → v ∝ √m (same k).", "v<sub>K</sub> / v<sub>L</sub> = √(1/{n}) = 1/{r}.", "v<sub>K</sub> = {=vK*r} / {r} = {vK} m/s."],
          de: ["k·v² = m·g → v ∝ √m (gleiches k).", "v<sub>K</sub> / v<sub>L</sub> = √(1/{n}) = 1/{r}.", "v<sub>K</sub> = {=vK*r} / {r} = {vK} m/s."],
        },
      },
      { // 4: aynı paraşütçü, daha büyük paraşüt (k değişir)
        answer: "vK / r", decimals: 1, distractors: ["vK * r", "vK / n", "vK", "vK * n"],
        text: T(
          "Bir paraşütçü eğitim paraşütüyle {vK} m/s limit hızla iniyor. Aynı paraşütçü, hava direnci katsayısı (F = k·v² bağıntısındaki k) eğitim paraşütününkinin {n} katı olan daha büyük bir paraşütle atlarsa limit hızı kaç m/s olur? (Paraşütlerin kütleleri eşit kabul ediliyor.)",
          "A skydiver descends on a training parachute with a terminal velocity of {vK} m/s. If the same skydiver jumps with a larger parachute whose drag constant (k in F = k·v²) is {n} times that of the training parachute, what will the terminal velocity be, in m/s? (Assume the parachutes have equal mass.)",
          "Ein Fallschirmspringer sinkt mit einem Übungsschirm mit {vK} m/s Grenzgeschwindigkeit. Mit welcher Grenzgeschwindigkeit in m/s sinkt er mit einem größeren Schirm, dessen Widerstandskonstante (k in F = k·v²) {n}-mal so groß ist? (Gleiche Schirmmasse angenommen.)"),
        steps: {
          tr: ["k·v² = m·g → v = √(m·g / k); kütle aynı, k {n} kat.", "v ∝ 1/√k: v' / v = 1 / √{n} = 1/{r}.", "v' = {vK} / {r} ≈ {=vK/r:1} m/s."],
          en: ["k·v² = m·g → v = √(m·g / k); same mass, k is {n} times larger.", "v ∝ 1/√k: v' / v = 1 / √{n} = 1/{r}.", "v' = {vK} / {r} ≈ {=vK/r:1} m/s."],
          de: ["k·v² = m·g → v = √(m·g / k); gleiche Masse, k {n}-mal so groß.", "v ∝ 1/√k: v' / v = 1 / √{n} = 1/{r}.", "v' = {vK} / {r} ≈ {=vK/r:1} m/s."],
        },
      },
      { // 5: üst üste konan özdeş kahve filtreleri
        vars: { vK: { values: [0.8, 1, 1.2, 1.5, 2] }, s: { values: [1, 2, 3] }, n: "pick(s, 4, 9, 16)", r: "pick(s, 2, 3, 4)" },
        decimals: 1,
        text: T(
          "Bir okul deneyinde tek bir kâğıt kahve filtresi bırakıldığında kısa sürede {vK} m/s limit hıza ulaşıyor. Aynı biçimdeki {n} özdeş filtre iç içe geçirilip birlikte bırakılırsa limit hız kaç m/s olur? (Hava direnci F = k·v²; iç içe filtrelerin biçimi tek filtreyle aynıdır.)",
          "In a school experiment a single paper coffee filter quickly reaches a terminal velocity of {vK} m/s. If {n} identical filters are nested inside each other and dropped together, what is the terminal velocity, in m/s? (Air resistance F = k·v²; the nested stack has the same shape as one filter.)",
          "In einem Schulversuch erreicht ein einzelner Papierkaffeefilter schnell die Grenzgeschwindigkeit {vK} m/s. Welche Grenzgeschwindigkeit in m/s haben {n} ineinandergesteckte gleiche Filter? (Luftwiderstand F = k·v²; der Stapel hat dieselbe Form wie ein Filter.)"),
        steps: {
          tr: ["Biçim aynı → k aynı; kütle {n} katına çıkar.", "k·v² = m·g → v ∝ √m: v' = v · √{n} = v · {r}.", "v' = {vK} · {r} = {=vK*r} m/s."],
          en: ["Same shape → same k; the mass becomes {n} times larger.", "k·v² = m·g → v ∝ √m: v' = v · √{n} = v · {r}.", "v' = {vK} · {r} = {=vK*r} m/s."],
          de: ["Gleiche Form → gleiches k; die Masse wird {n}-mal so groß.", "k·v² = m·g → v ∝ √m: v' = v · √{n} = v · {r}.", "v' = {vK} · {r} = {=vK*r} m/s."],
        },
      },
    ],
  });

  add({
    id: "fiz11-limit-hiz-ivme", topic: "kuvvet", grade: 11, level: 3,
    vars: {
      vL: { values: [40, 50, 60] },
      s: { values: [1, 2, 3, 4, 5] },
      q: "pick(s, 0.5, 0.2, 0.4, 0.6, 0.8)",
      v: "q * vL",
      a: "10 * (1 - q * q)",
    },
    answer: "a",
    unit: "m/s²",
    distractors: ["10 * (1 - q)", "10 * q * q", "10", "10 * (1 - q) * (1 - q)"],
    text: T(
      "Paraşütünü henüz açmamış bir paraşütçü düşey doğrultuda aşağı doğru hızlanarak düşüyor. Paraşütçüye etki eden hava direnci kuvveti süratinin karesiyle orantılıdır (F = k·v²) ve paraşütçünün limit hızı {vL} m/s'dir. Paraşütçünün sürati {v} m/s olduğu anda ivmesinin büyüklüğü kaç m/s²'dir? (g = 10 m/s²)",
      "A skydiver who has not yet opened the parachute is falling vertically and speeding up. The air resistance is proportional to the square of the speed (F = k·v²), and the skydiver's terminal velocity is {vL} m/s. What is the magnitude of the skydiver's acceleration at the moment the speed is {v} m/s? (g = 10 m/s²)",
      "Ein Fallschirmspringer mit noch geschlossenem Schirm fällt senkrecht nach unten und wird schneller. Der Luftwiderstand ist proportional zum Quadrat der Geschwindigkeit (F = k·v²); die Grenzgeschwindigkeit beträgt {vL} m/s. Wie groß ist seine Beschleunigung in dem Moment, in dem er {v} m/s schnell ist? (g = 10 m/s²)",
    ),
    // Kurgular: F = k·v² ile düşüş (a = g·(1 − v²/v_L²)); yağmur damlası, ivmeden sürat, hava direnci kuvveti, paraşüt açılınca yavaşlama.
    scenarios: [
      {}, // 1: paraşütsüz düşüşte ivme (ana şablon)
      { // 2: düşen yağmur damlası
        vars: { vL: { values: [6, 8, 9] }, s: { values: [1, 2, 3, 4, 5] }, q: "pick(s, 0.5, 0.2, 0.4, 0.6, 0.8)", v: "q * vL", a: "10 * (1 - q * q)" },
        text: T(
          "Bir bulutun içinden düşmeye başlayan bir yağmur damlasına etki eden hava direnci kuvveti süratinin karesiyle orantılıdır (F = k·v²) ve damlanın limit hızı {vL} m/s'dir. Damlanın sürati {v} m/s olduğu anda ivmesinin büyüklüğü kaç m/s²'dir? (g = 10 m/s²)",
          "A raindrop starts to fall out of a cloud. The air resistance on it is proportional to the square of its speed (F = k·v²) and its terminal velocity is {vL} m/s. What is the magnitude of its acceleration at the moment its speed is {v} m/s? (g = 10 m/s²)",
          "Ein Regentropfen beginnt aus einer Wolke zu fallen. Der Luftwiderstand ist proportional zum Quadrat der Geschwindigkeit (F = k·v²), die Grenzgeschwindigkeit beträgt {vL} m/s. Wie groß ist seine Beschleunigung, wenn er {v} m/s schnell ist? (g = 10 m/s²)"),
        steps: limitSteps(),
      },
      { // 3: ölçülen ivmeden sürat
        answer: "v", unit: "m/s", decimals: 1, distractors: ["vL * (1 - q * q)", "vL * a / 10", "vL / 2", "vL * q * q"],
        text: T(
          "Bir rüzgâr tünelinde dikey düşen bir maket paraşütçüye etki eden hava direnci F = k·v² bağıntısına uyuyor ve maketin limit hızı {vL} m/s'dir. Maketin ivmesinin büyüklüğü {a} m/s² olduğu anda sürati kaç m/s'dir? (g = 10 m/s²)",
          "In a vertical wind-tunnel test a model skydiver falls with air resistance F = k·v², and its terminal velocity is {vL} m/s. What is its speed, in m/s, at the moment the magnitude of its acceleration is {a} m/s²? (g = 10 m/s²)",
          "Bei einem Windkanaltest fällt ein Modell-Fallschirmspringer senkrecht; für den Luftwiderstand gilt F = k·v², die Grenzgeschwindigkeit beträgt {vL} m/s. Wie schnell ist das Modell in m/s, wenn seine Beschleunigung {a} m/s² beträgt? (g = 10 m/s²)"),
        steps: {
          tr: ["Limit hızda k·v<sub>L</sub>² = m·g; herhangi bir anda a = g − k·v²/m = g·(1 − v²/v<sub>L</sub>²).", "1 − v²/v<sub>L</sub>² = {a} / 10 → v²/v<sub>L</sub>² = {=q*q:2}.", "v = {vL} · √{=q*q:2} = {v:1} m/s."],
          en: ["At terminal velocity k·v<sub>L</sub>² = m·g; at any moment a = g − k·v²/m = g·(1 − v²/v<sub>L</sub>²).", "1 − v²/v<sub>L</sub>² = {a} / 10 → v²/v<sub>L</sub>² = {=q*q:2}.", "v = {vL} · √{=q*q:2} = {v:1} m/s."],
          de: ["Bei der Grenzgeschwindigkeit k·v<sub>L</sub>² = m·g; allgemein a = g − k·v²/m = g·(1 − v²/v<sub>L</sub>²).", "1 − v²/v<sub>L</sub>² = {a} / 10 → v²/v<sub>L</sub>² = {=q*q:2}.", "v = {vL} · √{=q*q:2} = {v:1} m/s."],
        },
      },
      { // 4: belli süratte hava direnci kuvveti
        vars: { vL: { values: [40, 50, 60] }, s: { values: [1, 2, 3, 4, 5] }, q: "pick(s, 0.5, 0.2, 0.4, 0.6, 0.8)", v: "q * vL", a: "10 * (1 - q * q)", m: { values: [50, 60, 75, 80, 100] } },
        answer: "m * 10 * q * q", unit: "N", decimals: 0, distractors: ["m * 10 * q", "m * 10", "m * a", "m * 10 * (1 - q)"],
        text: T(
          "Donanımıyla birlikte kütlesi {m} kg olan bir paraşütçü, paraşütünü açmadan düşerken limit hızı {vL} m/s'dir. Hava direnci süratinin karesiyle orantılı olduğuna göre (F = k·v²), sürati {v} m/s olduğu anda paraşütçüye etki eden hava direnci kuvveti kaç N'dir? (g = 10 m/s²)",
          "A skydiver with a total mass of {m} kg including equipment has a terminal velocity of {vL} m/s before opening the parachute. Air resistance is proportional to the square of the speed (F = k·v²). What is the air-resistance force on the skydiver, in N, at the moment the speed is {v} m/s? (g = 10 m/s²)",
          "Ein Fallschirmspringer mit Ausrüstung ({m} kg) hat vor dem Öffnen des Schirms die Grenzgeschwindigkeit {vL} m/s. Der Luftwiderstand ist proportional zum Quadrat der Geschwindigkeit (F = k·v²). Wie groß ist die Luftwiderstandskraft in N, wenn er {v} m/s schnell ist? (g = 10 m/s²)"),
        steps: {
          tr: ["Limit hızda F = ağırlık: k·{vL}² = {m} · 10 = {=m*10} N.", "F ∝ v²: F = {=m*10} · ({v} / {vL})² = {=m*10} · {=q*q:2}.", "F = {=m*10*q*q} N."],
          en: ["At terminal velocity F = weight: k·{vL}² = {m} · 10 = {=m*10} N.", "F ∝ v²: F = {=m*10} · ({v} / {vL})² = {=m*10} · {=q*q:2}.", "F = {=m*10*q*q} N."],
          de: ["Bei der Grenzgeschwindigkeit F = Gewichtskraft: k·{vL}² = {m} · 10 = {=m*10} N.", "F ∝ v²: F = {=m*10} · ({v} / {vL})² = {=m*10} · {=q*q:2}.", "F = {=m*10*q*q} N."],
        },
      },
      { // 5: paraşüt açıldıktan hemen sonra yavaşlama ivmesi
        vars: { vL: { values: [4, 5, 6] }, s: { values: [1, 2, 3] }, q: "pick(s, 1.5, 2, 2.5)", v: "q * vL", a: "10 * (q * q - 1)" },
        decimals: 1, distractors: ["10 * (q - 1)", "10 * q * q", "10", "10 * (q * q + 1)"],
        text: T(
          "Bir paraşütçü paraşütünü açtığı anda {v} m/s süratle aşağı doğru düşmektedir. Açık paraşütle limit hızı {vL} m/s'dir ve hava direnci F = k·v² bağıntısına uyar. Paraşüt açıldıktan hemen sonra paraşütçünün ivmesinin büyüklüğü kaç m/s²'dir? (g = 10 m/s²)",
          "At the moment a skydiver opens the parachute, the skydiver is falling at {v} m/s. With the open parachute the terminal velocity is {vL} m/s and the air resistance follows F = k·v². What is the magnitude of the skydiver's acceleration just after the parachute opens, in m/s²? (g = 10 m/s²)",
          "Im Moment des Öffnens fällt ein Fallschirmspringer mit {v} m/s nach unten. Mit offenem Schirm beträgt die Grenzgeschwindigkeit {vL} m/s, für den Luftwiderstand gilt F = k·v². Wie groß ist die Beschleunigung direkt nach dem Öffnen in m/s²? (g = 10 m/s²)"),
        steps: {
          tr: ["Açık paraşütle k·v<sub>L</sub>² = m·g. Sürat limit hızdan büyük olduğundan hava direnci ağırlıktan büyüktür; net kuvvet yukarıdır.", "a = (k·v² − m·g)/m = g·(v²/v<sub>L</sub>² − 1) = 10 · (({v} / {vL})² − 1).", "a = 10 · ({=q*q:2} − 1) = {a:1} m/s² (yukarı doğru; paraşütçü yavaşlar)."],
          en: ["With the open parachute k·v<sub>L</sub>² = m·g. The speed is above the terminal velocity, so air resistance exceeds the weight; the net force points up.", "a = (k·v² − m·g)/m = g·(v²/v<sub>L</sub>² − 1) = 10 · (({v} / {vL})² − 1).", "a = 10 · ({=q*q:2} − 1) = {a:1} m/s² (upwards; the skydiver slows down)."],
          de: ["Mit offenem Schirm k·v<sub>L</sub>² = m·g. Die Geschwindigkeit liegt über der Grenzgeschwindigkeit, der Luftwiderstand übertrifft die Gewichtskraft; die resultierende Kraft zeigt nach oben.", "a = (k·v² − m·g)/m = g·(v²/v<sub>L</sub>² − 1) = 10 · (({v} / {vL})² − 1).", "a = 10 · ({=q*q:2} − 1) = {a:1} m/s² (nach oben; er wird langsamer)."],
        },
      },
    ],
  });
  function limitSteps() {
    return {
      tr: ["Limit hızda hava direnci ağırlığa eşittir: k·v<sub>L</sub>² = m·g.", "Herhangi bir anda a = (m·g − k·v²)/m = g·(1 − v²/v<sub>L</sub>²) = 10 · (1 − ({v} / {vL})²).", "a = 10 · (1 − {=q*q:2}) = {a} m/s²."],
      en: ["At terminal velocity air resistance equals the weight: k·v<sub>L</sub>² = m·g.", "At any moment a = (m·g − k·v²)/m = g·(1 − v²/v<sub>L</sub>²) = 10 · (1 − ({v} / {vL})²).", "a = 10 · (1 − {=q*q:2}) = {a} m/s²."],
      de: ["Bei der Grenzgeschwindigkeit ist der Luftwiderstand gleich der Gewichtskraft: k·v<sub>L</sub>² = m·g.", "Allgemein a = (m·g − k·v²)/m = g·(1 − v²/v<sub>L</sub>²) = 10 · (1 − ({v} / {vL})²).", "a = 10 · (1 − {=q*q:2}) = {a} m/s²."],
    };
  }

  add({
    id: "fiz11-kavram-limit-hiz", topic: "kuvvet", grade: 11, level: 2,
    bank: [
      V(T("Havada düşen bir cisim limit hıza ulaştığında aşağıdakilerden hangisi doğrudur?", "When an object falling through air reaches its terminal velocity, which statement is true?", "Was gilt, wenn ein in Luft fallender Körper seine Grenzgeschwindigkeit erreicht hat?"),
        T("Cisme etki eden net kuvvet sıfırdır ve sürati sabit kalır", "The net force on it is zero and its speed stays constant", "Die resultierende Kraft ist null, die Geschwindigkeit bleibt konstant"),
        [T("Cismin ivmesi g'ye eşittir", "Its acceleration equals g", "Seine Beschleunigung ist g"), T("Hava direnci kuvveti sıfırdır", "The air resistance is zero", "Der Luftwiderstand ist null"), T("Hava direnci ağırlıktan büyüktür ve cisim yavaşlar", "The air resistance is larger than the weight and it slows down", "Der Luftwiderstand ist größer als die Gewichtskraft, der Körper wird langsamer"), T("Cismin sürati artmaya devam eder", "Its speed keeps increasing", "Seine Geschwindigkeit nimmt weiter zu"), T("Cismin ağırlığı sıfır olur", "Its weight becomes zero", "Seine Gewichtskraft wird null")],
        T("Sürat arttıkça hava direnci de artar. Hava direnci ağırlığa eşit olduğunda net kuvvet, dolayısıyla ivme sıfır olur; cisim bu andan sonra sabit süratle (limit hızla) düşer. Ağırlık ve hava direnci sıfır değildir, birbirini dengeler.",
          "As the speed increases, so does the air resistance. When the air resistance equals the weight, the net force and therefore the acceleration are zero; from then on the object falls at constant speed (terminal velocity). Weight and air resistance are not zero; they balance each other.",
          "Mit wachsender Geschwindigkeit wächst der Luftwiderstand. Ist er so groß wie die Gewichtskraft, sind resultierende Kraft und Beschleunigung null; der Körper fällt dann mit konstanter Geschwindigkeit (Grenzgeschwindigkeit). Gewichtskraft und Luftwiderstand sind nicht null, sie heben sich auf.")),
      V(T("Aynı maddeden yapılmış, biri diğerinden büyük iki dolu küre çok yüksekten bırakılıyor. Hava direnci önemli olduğuna göre aşağıdakilerden hangisi doğrudur?", "Two solid spheres made of the same material, one larger than the other, are dropped from a great height. Air resistance is important. Which statement is true?", "Zwei Vollkugeln aus demselben Material, eine größer als die andere, werden aus großer Höhe fallen gelassen. Der Luftwiderstand ist nicht vernachlässigbar. Was gilt?"),
        T("Büyük kürenin limit hızı daha büyüktür", "The larger sphere has the larger terminal velocity", "Die größere Kugel hat die größere Grenzgeschwindigkeit"),
        [T("İki kürenin limit hızı eşittir", "Both spheres have the same terminal velocity", "Beide Kugeln haben dieselbe Grenzgeschwindigkeit"), T("Küçük kürenin limit hızı daha büyüktür", "The smaller sphere has the larger terminal velocity", "Die kleinere Kugel hat die größere Grenzgeschwindigkeit"), T("Limit hız yalnızca bırakılma yüksekliğine bağlıdır", "The terminal velocity depends only on the drop height", "Die Grenzgeschwindigkeit hängt nur von der Fallhöhe ab"), T("Kürelerin hiçbiri limit hıza ulaşamaz", "Neither sphere can reach a terminal velocity", "Keine der Kugeln erreicht eine Grenzgeschwindigkeit"), T("Büyük küreye etki eden hava direnci daha küçüktür", "The air resistance on the larger sphere is smaller", "Der Luftwiderstand auf die größere Kugel ist kleiner")],
        T("Hava direnci kesit alanıyla (r² ile), ağırlık ise hacimle (r³ ile) artar. Limit hızda k·A·v² = m·g olduğundan v² ∝ m / A ∝ r³ / r² = r bulunur: büyük kürenin limit hızı daha büyüktür. Büyük yağmur damlalarının küçüklerden hızlı düşmesi de bu yüzdendir.",
          "Air resistance grows with the cross-sectional area (with r²), the weight with the volume (with r³). At terminal velocity k·A·v² = m·g, so v² ∝ m / A ∝ r³ / r² = r: the larger sphere has the larger terminal velocity. This is also why big raindrops fall faster than small ones.",
          "Der Luftwiderstand wächst mit der Querschnittsfläche (mit r²), die Gewichtskraft mit dem Volumen (mit r³). Bei der Grenzgeschwindigkeit gilt k·A·v² = m·g, also v² ∝ m / A ∝ r³ / r² = r: Die größere Kugel ist schneller. Deshalb fallen große Regentropfen schneller als kleine.")),
      V(T("Paraşütçü paraşütünü açtığında limit hızı küçülür. Bunun temel nedeni aşağıdakilerden hangisidir?", "When a skydiver opens the parachute, the terminal velocity becomes smaller. What is the main reason?", "Öffnet ein Fallschirmspringer den Schirm, wird die Grenzgeschwindigkeit kleiner. Was ist der Hauptgrund?"),
        Object.assign(T("Havaya dik kesit alanı büyür, aynı süratte hava direnci artar", "The cross-sectional area facing the air grows, so the air resistance at the same speed increases", "Die Querschnittsfläche wird größer, der Luftwiderstand bei gleicher Geschwindigkeit steigt"), { v2: T("Havaya dik kesit alanı büyür, aynı süratte hava direnci artar", "The area facing the air grows, so air resistance at a given speed increases", "Die Fläche wird größer, der Luftwiderstand bei gleicher Geschwindigkeit steigt") }),
        [Object.assign(T("Paraşütçünün kütlesi azalır", "The skydiver's mass decreases", "Die Masse des Springers nimmt ab"), { v2: T("Paraşütçünün kütlesi azalır, bu yüzden ağırlığı küçülür", "The skydiver's mass decreases, so the weight and the pull become smaller", "Die Masse des Springers nimmt ab, deshalb wird auch die Gewichtskraft kleiner") }), Object.assign(T("Yer çekimi ivmesi küçülür", "The gravitational acceleration decreases", "Die Fallbeschleunigung wird kleiner"), { v2: T("Yer çekimi ivmesi, paraşüt açılınca belirgin biçimde küçülür", "The gravitational acceleration decreases once the parachute opens", "Die Fallbeschleunigung wird kleiner, sobald der Schirm offen ist") }), Object.assign(T("Paraşütçünün ağırlığı artar", "The skydiver's weight increases", "Die Gewichtskraft des Springers nimmt zu"), { v2: T("Paraşütçünün ağırlığı paraşütün kütlesi kadar artar", "The skydiver's weight increases by the full mass of the parachute", "Die Gewichtskraft des Springers nimmt um die Masse des Schirms zu") }), T("Havanın kaldırma kuvveti ağırlıktan büyük olur", "The buoyant force of the air becomes larger than the weight", "Der Auftrieb der Luft wird größer als die Gewichtskraft"), Object.assign(T("Hava direnci artık süratten bağımsız olur", "The air resistance no longer depends on speed", "Der Luftwiderstand hängt nicht mehr von der Geschwindigkeit ab"), { v2: T("Hava direnci artık süratten bağımsız, sabit bir kuvvet olur", "The air resistance no longer depends on speed and stays constant", "Der Luftwiderstand hängt nicht mehr von der Geschwindigkeit ab") })],
        T("Hava direnci F = k·A·v² biçimindedir; A havaya dik kesit alanıdır. Paraşüt açılınca A çok büyür. Ağırlığı dengeleyen sürat, yani limit hız v<sub>L</sub> = √(m·g / (k·A)) küçülür; kütle ve g değişmez.",
          "Air resistance has the form F = k·A·v², where A is the cross-sectional area facing the air. Opening the parachute makes A much larger. The speed at which the air resistance balances the weight, the terminal velocity v<sub>L</sub> = √(m·g / (k·A)), becomes smaller; mass and g do not change.",
          "Der Luftwiderstand hat die Form F = k·A·v² mit der Querschnittsfläche A. Mit geöffnetem Schirm wird A viel größer. Die Geschwindigkeit, bei der der Luftwiderstand die Gewichtskraft ausgleicht, also v<sub>L</sub> = √(m·g / (k·A)), wird kleiner; Masse und g ändern sich nicht.")),
      V(T("Havada serbest bırakılan ve hava direncinin önemli olduğu bir cismin sürat–zaman grafiği nasıl görünür?", "What does the speed–time graph of an object released in air, where air resistance matters, look like?", "Wie sieht das Geschwindigkeit-Zeit-Diagramm eines in Luft losgelassenen Körpers aus, bei dem der Luftwiderstand eine Rolle spielt?"),
        T("Başta eğimi g olan, eğimi giderek azalıp yatay bir değere yaklaşan eğri", "A curve that starts with slope g, flattens gradually and approaches a horizontal value", "Eine Kurve, die mit Steigung g beginnt, allmählich flacher wird und sich einem waagerechten Wert nähert"),
        [T("Başından sonuna sabit eğimli, yani sabit ivmeli bir doğru", "A straight line with constant slope throughout, meaning constant acceleration", "Eine Gerade mit durchgehend konstanter Steigung, also mit konstanter Beschleunigung"), T("Eğimi giderek artan, yani ivmesi sürekli büyüyen bir eğri", "A curve whose slope keeps increasing, so the acceleration keeps growing", "Eine Kurve, deren Steigung ständig zunimmt, die Beschleunigung also immer größer wird"), T("Önce artan, tepe noktasına ulaştıktan sonra sıfıra düşen bir eğri", "A curve that first rises and, after reaching a peak, falls to zero", "Eine Kurve, die zuerst steigt, dann einen Höchstpunkt erreicht und danach auf null fällt"), T("Baştan itibaren yatay, yani süratin hiç değişmediği bir doğru", "A horizontal line from the very beginning, so the speed never changes", "Eine von Anfang an waagerechte Gerade, die Geschwindigkeit bleibt also immer gleich")],
        T("Bırakıldığı anda sürat sıfırdır, hava direnci yoktur ve ivme g'dir. Sürat arttıkça hava direnci artar, net kuvvet ve ivme (grafiğin eğimi) azalır. Direnç ağırlığa eşit olunca ivme sıfır olur ve sürat limit değerde sabitlenir.",
          "At release the speed is zero, there is no drag and the acceleration is g. As the speed grows, drag grows, so the net force and the acceleration (slope of the graph) decrease. When drag equals the weight the acceleration is zero and the speed levels off at the limit value.",
          "Beim Loslassen ist die Geschwindigkeit null, es gibt keinen Luftwiderstand und die Beschleunigung ist g. Mit wachsender Geschwindigkeit nimmt der Widerstand zu, Nettokraft und Beschleunigung (Steigung des Diagramms) sinken. Ist der Widerstand gleich der Gewichtskraft, ist die Beschleunigung null und die Geschwindigkeit bleibt beim Grenzwert.")),
      V(T("Aynı boyut ve şekilde bir çelik küre ile bir strafor küre çok yüksekten bırakılıyor. Hava direnci önemli olduğuna göre limit hızları için ne söylenebilir?", "A steel sphere and a polystyrene sphere of the same size and shape are dropped from a great height. With air resistance significant, what can be said about their terminal speeds?", "Eine Stahlkugel und eine Styroporkugel gleicher Größe und Form werden aus großer Höhe fallen gelassen. Was gilt bei merklichem Luftwiderstand für ihre Grenzgeschwindigkeiten?"),
        T("Çelik kürenin limit hızı daha büyüktür", "The steel sphere has the larger terminal speed", "Die Stahlkugel hat die größere Grenzgeschwindigkeit"),
        [T("Strafor kürenin limit hızı daha büyüktür", "The polystyrene sphere has the larger terminal speed", "Die Styroporkugel hat die größere Grenzgeschwindigkeit"), T("Boyutları aynı olduğundan limit hızları eşittir", "They are equal because the sizes are the same", "Sie sind gleich, weil die Größen gleich sind"), T("Limit hız, cismin ağırlığına hiç bağlı değildir", "The terminal speed does not depend on the object's weight at all", "Die Grenzgeschwindigkeit hängt überhaupt nicht vom Gewicht des Körpers ab"), T("Strafor küreye daha büyük hava direnci etki eder", "A larger air resistance acts on the polystyrene sphere", "Auf die Styroporkugel wirkt ein größerer Luftwiderstand")],
        T("Limit hızda hava direnci ağırlığa eşittir. Aynı boyut ve şekilde, aynı süratteki hava direnci aynıdır; daha ağır olan çelik küre, direncin kendi ağırlığına eşit olabilmesi için daha büyük süratle düşmek zorundadır.",
          "At terminal speed the drag equals the weight. For the same size and shape, drag at a given speed is the same, so the heavier steel sphere must fall faster before drag reaches its larger weight.",
          "Bei der Grenzgeschwindigkeit ist der Luftwiderstand gleich der Gewichtskraft. Bei gleicher Größe und Form ist er bei gleicher Geschwindigkeit gleich groß; die schwerere Stahlkugel muss daher schneller fallen, bis der Widerstand ihre größere Gewichtskraft erreicht.")),
    ],
  });

  // ===================== 11. SINIF · SÜRTÜNME VE NEWTON YASALARI =====================

  add({
    id: "fiz11-surtunme-statik", topic: "kuvvet", grade: 11, level: 2,
    vars: {
      m: { values: [2, 4, 5, 10] },
      ms: { values: [0.4, 0.5, 0.6] },
      mk: { values: [0.2, 0.25, 0.3] },
      F: { values: [5, 10, 15, 20, 25, 30, 40, 50] },
      fmax: "ms * m * 10",
      fk: "mk * m * 10",
    },
    where: "abs(F - fmax) > 0.001",
    answer: "if(F < fmax, F, fk)",
    unit: "N",
    distractors: ["fmax", "fk", "if(F < fmax, fk, F)", "m * 10"],
    text: T(
      "Yatay zeminde duran {m} kg kütleli bir kutuya {F} N büyüklüğünde yatay bir kuvvet uygulanıyor. Kutu ile zemin arasındaki statik sürtünme katsayısı {ms}, kinetik sürtünme katsayısı {mk} olduğuna göre kutuya etki eden sürtünme kuvvetinin büyüklüğü kaç N'dir? (g = 10 m/s²)",
      "A horizontal force of {F} N is applied to a {m} kg box resting on a horizontal floor. The coefficient of static friction between the box and the floor is {ms} and the coefficient of kinetic friction is {mk}. What is the magnitude of the friction force on the box in N? (g = 10 m/s²)",
      "Auf eine Kiste der Masse {m} kg, die auf einem waagerechten Boden steht, wirkt eine waagerechte Kraft von {F} N. Die Haftreibungszahl zwischen Kiste und Boden ist {ms}, die Gleitreibungszahl {mk}. Wie groß ist die Reibungskraft auf die Kiste in N? (g = 10 m/s²)",
    ),
    // Kurgular: statik / kinetik sürtünme ayrımı; kitaplık, harekete geçirmek için en küçük kuvvet, kaymaya başladıktan sonra ivme, hızlanan kamyonet kasasındaki kutu.
    scenarios: [
      {}, // 1: itilen kutuda sürtünme (ana şablon)
      { // 2: itilen kitaplık
        vars: { m: { values: [20, 25, 30, 40] }, ms: { values: [0.4, 0.5, 0.6] }, mk: { values: [0.2, 0.25, 0.3] }, F: { values: [50, 80, 100, 120, 150, 200, 250] }, fmax: "ms * m * 10", fk: "mk * m * 10" },
        text: T(
          "Bir öğrenci, odasındaki {m} kg kütleli kitaplığı yatay olarak {F} N'luk kuvvetle itiyor. Kitaplık ile parke arasındaki statik sürtünme katsayısı {ms}, kinetik sürtünme katsayısı {mk} olduğuna göre kitaplığa etki eden sürtünme kuvvetinin büyüklüğü kaç N'dir? (g = 10 m/s²)",
          "A student pushes the {m} kg bookcase in her room horizontally with a force of {F} N. The coefficient of static friction between bookcase and parquet is {ms} and the coefficient of kinetic friction is {mk}. What is the magnitude of the friction force on the bookcase, in N? (g = 10 m/s²)",
          "Eine Schülerin schiebt das {m} kg schwere Bücherregal in ihrem Zimmer waagerecht mit {F} N. Die Haftreibungszahl zwischen Regal und Parkett ist {ms}, die Gleitreibungszahl {mk}. Wie groß ist die Reibungskraft auf das Regal in N? (g = 10 m/s²)"),
        steps: statikSteps(),
      },
      { // 3: harekete geçirmek için en küçük kuvvet
        vars: { m: { values: [2, 4, 5, 10, 20] }, ms: { values: [0.4, 0.5, 0.6] }, mk: { values: [0.2, 0.25, 0.3] }, F: "0", fmax: "ms * m * 10", fk: "mk * m * 10" },
        where: [],
        answer: "fmax", distractors: ["fk", "m * 10", "fmax + fk", "fmax - fk"],
        text: T(
          "Bir depoda yatay zeminde duran {m} kg kütleli bir koli yatay bir kuvvetle itilerek harekete geçirilmek isteniyor. Koli ile zemin arasındaki statik sürtünme katsayısı {ms}, kinetik sürtünme katsayısı {mk} olduğuna göre koliyi harekete geçirebilecek en küçük yatay kuvvet kaç N'dir? (g = 10 m/s²)",
          "In a warehouse a {m} kg parcel at rest on the level floor is to be set in motion by a horizontal push. The coefficient of static friction between parcel and floor is {ms} and the coefficient of kinetic friction is {mk}. What is the smallest horizontal force that can start the parcel moving, in N? (g = 10 m/s²)",
          "In einem Lager soll ein {m} kg schweres Paket, das auf dem ebenen Boden ruht, durch waagerechtes Schieben in Bewegung gesetzt werden. Die Haftreibungszahl ist {ms}, die Gleitreibungszahl {mk}. Welche kleinste waagerechte Kraft in N setzt das Paket in Bewegung? (g = 10 m/s²)"),
        steps: {
          tr: ["Durgun cisimde statik sürtünme, uygulanan kuvveti {=fmax} N'a kadar dengeler: f<sub>s,maks</sub> = k<sub>s</sub>·m·g.", "f<sub>s,maks</sub> = {ms} · {m} · 10 = {=fmax} N.", "Koli, kuvvet {=fmax} N'u aştığı anda kaymaya başlar (kayarken sürtünme {=fk} N'a düşer)."],
          en: ["For a body at rest, static friction balances the applied force up to f<sub>s,max</sub> = μ<sub>s</sub>·m·g.", "f<sub>s,max</sub> = {ms} · {m} · 10 = {=fmax} N.", "The parcel starts sliding as soon as the force exceeds {=fmax} N (while sliding, friction drops to {=fk} N)."],
          de: ["Bei einem ruhenden Körper gleicht die Haftreibung die Kraft bis F<sub>H,max</sub> = μ<sub>H</sub>·m·g aus.", "F<sub>H,max</sub> = {ms} · {m} · 10 = {=fmax} N.", "Das Paket beginnt zu rutschen, sobald die Kraft {=fmax} N übersteigt (beim Gleiten sinkt die Reibung auf {=fk} N)."],
        },
      },
      { // 4: kaymaya başladıktan sonra ivme
        where: ["F > fmax"],
        answer: "(F - fk) / m", unit: "m/s²", decimals: 1, distractors: ["(F - fmax) / m", "F / m", "fk / m", "(F + fk) / m"],
        text: T(
          "Yatay zeminde duran {m} kg kütleli bir sandığa {F} N'luk yatay bir kuvvet uygulanıyor ve sandık kaymaya başlıyor. Sandık ile zemin arasındaki statik sürtünme katsayısı {ms}, kinetik sürtünme katsayısı {mk} olduğuna göre sandık kayarken ivmesi kaç m/s²'dir? (g = 10 m/s²)",
          "A horizontal force of {F} N is applied to a {m} kg chest on a horizontal floor, and the chest starts to slide. The coefficient of static friction is {ms} and the coefficient of kinetic friction is {mk}. What is the chest's acceleration while sliding, in m/s²? (g = 10 m/s²)",
          "Auf eine {m} kg schwere Truhe auf waagerechtem Boden wirkt eine waagerechte Kraft von {F} N; die Truhe beginnt zu rutschen. Die Haftreibungszahl ist {ms}, die Gleitreibungszahl {mk}. Wie groß ist die Beschleunigung beim Rutschen in m/s²? (g = 10 m/s²)"),
        steps: {
          tr: ["{F} N &gt; f<sub>s,maks</sub> = {=fmax} N olduğundan sandık kayar; kayarken sürtünme kinetiktir: f<sub>k</sub> = {mk} · {m} · 10 = {=fk} N.", "Newton'un 2. yasası: F − f<sub>k</sub> = m·a.", "a = ({F} − {=fk}) / {m} = {=(F-fk)/m:1} m/s²."],
          en: ["{F} N &gt; f<sub>s,max</sub> = {=fmax} N, so the chest slides; while sliding friction is kinetic: f<sub>k</sub> = {mk} · {m} · 10 = {=fk} N.", "Newton's second law: F − f<sub>k</sub> = m·a.", "a = ({F} − {=fk}) / {m} = {=(F-fk)/m:1} m/s²."],
          de: ["{F} N &gt; F<sub>H,max</sub> = {=fmax} N, also rutscht die Truhe; beim Gleiten wirkt Gleitreibung: F<sub>R</sub> = {mk} · {m} · 10 = {=fk} N.", "Zweites newtonsches Gesetz: F − F<sub>R</sub> = m·a.", "a = ({F} − {=fk}) / {m} = {=(F-fk)/m:1} m/s²."],
        },
      },
      { // 5: hızlanan kamyonet kasasındaki kutu
        vars: { m: { values: [2, 4, 5, 10, 20] }, ms: { values: [0.4, 0.5, 0.6] }, mk: { values: [0.2, 0.25, 0.3] }, A: { values: [1, 2, 3, 4, 5, 7, 8] }, F: "m * A", fmax: "ms * m * 10", fk: "mk * m * 10" },
        answer: "if(F < fmax, F, fk)",
        text: T(
          "Bir kamyonetin yatay kasasında {m} kg kütleli bir kutu duruyor. Kamyonet düz bir yolda {A} m/s² ivmeyle hızlanıyor. Kutu ile kasa arasındaki statik sürtünme katsayısı {ms}, kinetik sürtünme katsayısı {mk} olduğuna göre kasanın kutuya uyguladığı sürtünme kuvveti kaç N'dir? (g = 10 m/s²)",
          "A {m} kg box rests on the horizontal bed of a pick-up truck. The truck speeds up on a straight road at {A} m/s². The coefficient of static friction between box and bed is {ms} and the coefficient of kinetic friction is {mk}. What is the friction force exerted by the bed on the box, in N? (g = 10 m/s²)",
          "Auf der waagerechten Ladefläche eines Pick-ups steht eine {m} kg schwere Kiste. Der Pick-up beschleunigt auf gerader Straße mit {A} m/s². Die Haftreibungszahl zwischen Kiste und Ladefläche ist {ms}, die Gleitreibungszahl {mk}. Wie groß ist die Reibungskraft der Ladefläche auf die Kiste in N? (g = 10 m/s²)"),
        steps: {
          tr: ["Kutuyu kamyonetle birlikte hızlandırabilecek tek yatay kuvvet sürtünmedir; gereken kuvvet m·a = {m} · {A} = {F} N.", "Statik sürtünmenin en büyük değeri {ms} · {m} · 10 = {=fmax} N. {if:F < fmax|{F} N bundan küçük: kutu kaymaz, sürtünme {F} N olur.|{F} N bundan büyük: kutu kasada geriye kayar ve sürtünme kinetik olur.}", "Sürtünme kuvveti: {=if(F < fmax, F, fk)} N."],
          en: ["The only horizontal force that can speed the box up with the truck is friction; the required force is m·a = {m} · {A} = {F} N.", "Maximum static friction is {ms} · {m} · 10 = {=fmax} N. {if:F < fmax|{F} N is smaller: the box does not slip and friction is {F} N.|{F} N is larger: the box slides backwards on the bed and friction is kinetic.}", "Friction force: {=if(F < fmax, F, fk)} N."],
          de: ["Die einzige waagerechte Kraft, die die Kiste mitbeschleunigen kann, ist die Reibung; nötig sind m·a = {m} · {A} = {F} N.", "Die maximale Haftreibung beträgt {ms} · {m} · 10 = {=fmax} N. {if:F < fmax|{F} N ist kleiner: Die Kiste rutscht nicht, die Reibung beträgt {F} N.|{F} N ist größer: Die Kiste rutscht nach hinten, es wirkt Gleitreibung.}", "Reibungskraft: {=if(F < fmax, F, fk)} N."],
        },
      },
    ],
  });
  function statikSteps() {
    return {
      tr: ["Statik sürtünmenin en büyük değeri: f<sub>s,maks</sub> = {ms} · {m} · 10 = {=fmax} N.", "{if:F < fmax|Uygulanan {F} N bundan küçük olduğundan cisim kaymaz; statik sürtünme kuvveti uygulanan kuvvete eşittir.|Uygulanan {F} N bundan büyük olduğundan cisim kayar; sürtünme kinetiktir: {mk} · {m} · 10 = {=fk} N.}", "Sürtünme kuvveti: {=if(F < fmax, F, fk)} N."],
      en: ["Maximum static friction: f<sub>s,max</sub> = {ms} · {m} · 10 = {=fmax} N.", "{if:F < fmax|The applied {F} N is smaller, so the object does not slide; static friction equals the applied force.|The applied {F} N is larger, so the object slides; friction is kinetic: {mk} · {m} · 10 = {=fk} N.}", "Friction force: {=if(F < fmax, F, fk)} N."],
      de: ["Maximale Haftreibung: F<sub>H,max</sub> = {ms} · {m} · 10 = {=fmax} N.", "{if:F < fmax|Die Kraft {F} N ist kleiner, der Körper bleibt in Ruhe; die Haftreibung ist so groß wie die Kraft.|Die Kraft {F} N ist größer, der Körper rutscht; es wirkt Gleitreibung: {mk} · {m} · 10 = {=fk} N.}", "Reibungskraft: {=if(F < fmax, F, fk)} N."],
    };
  }

  // Açılı kuvvet şekli: o = {kind, w, h, dir: "pull"|"push", surf, ad}
  const aciliSekil = (o) => (v, f) => {
    const s = f.svg(320, 150), y = 122, w = o.w, h = o.h, x = o.dir === "push" ? 150 : 60, rad = (v.ang * Math.PI) / 180, L = 92;
    const x0 = o.dir === "push" ? x + 4 : x + w + (o.kind === "suitcase" ? 6 : 0), y0 = y - h * 0.55, sg = o.dir === "push" ? -1 : 1;
    const tx = x0 + sg * L * Math.cos(rad), ty = y0 - L * Math.sin(rad);
    s.add(f.zemin(o.surf, 10, 310, y), f.nesne(o.kind, x, y - h, w, h, f.$("m") + " kg"),
      o.dir === "push" ? f.arrow(tx, ty, x0, y0, "acc") : f.arrow(x0, y0, tx, ty, "acc"),
      f.dashed(x0, y0, x0 + sg * 85, y0),
      f.path(`M ${x0 + sg * 30} ${y0} A 30 30 0 0 ${o.dir === "push" ? 1 : 0} ${x0 + sg * 30 * Math.cos(rad)} ${y0 - 30 * Math.sin(rad)}`, "thin"),
      f.text(x0 + sg * 46, y0 - 10, f.$("ang") + "°", { cls: "mut", halo: true }),
      f.text(tx + (o.dir === "push" ? 0 : 6), Math.max(ty - 12, 12), "F = " + (o.unk ? "?" : f.$("F") + " N"), { halo: true, a: o.dir === "push" ? "middle" : "start" }),
      f.text(10, y + 24, f.t(o.ad), { cls: "mut", a: "start" }), f.text(310, y + 24, "k = " + f.$("k"), { cls: "mut", a: "end" }));
    return s;
  };
  add({
    id: "fiz11-surtunme-acili-cekme", topic: "kuvvet", grade: 11, level: 3,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: {
      s: { values: [1, 2] },
      ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)",
      m: { values: [2, 4, 5, 10] },
      F: { values: [10, 20, 25, 40, 50] },
      k: { values: [0.1, 0.2, 0.25, 0.5] },
      N: "m * 10 - F * sn",
      a: "(F * cs - k * N) / m",
    },
    where: ["N > 0", "a > 0", "abs(a * 10 - round(a * 10)) < 0.000001"],
    answer: "a",
    unit: "m/s²",
    distractors: ["abs(F * cs - k * m * 10) / m", "abs(F - k * m * 10) / m", "(F - k * N) / m", "F * cs / m"],
    text: withTrig(T(
      "Kütlesi {m} kg olan bir kutu, yatayla {ang}° açı yapan {F} N büyüklüğündeki bir kuvvetle yatay zeminde şekildeki gibi çekiliyor. Kutu ile zemin arasındaki kinetik sürtünme katsayısı {k} olduğuna göre kutunun ivmesi kaç m/s²'dir?",
      "A {m} kg box is pulled along a horizontal floor by a {F} N force at {ang}° above the horizontal, as shown. The coefficient of kinetic friction between the box and the floor is {k}. What is the acceleration of the box in m/s²?",
      "Eine Kiste der Masse {m} kg wird wie abgebildet mit einer Kraft von {F} N, die mit der Waagerechten einen Winkel von {ang}° bildet, über einen waagerechten Boden gezogen. Die Gleitreibungszahl ist {k}. Wie groß ist die Beschleunigung der Kiste in m/s²?",
    )),
    figure: (v, f) => {
      const s = f.svg(320, 150);
      const y = 120, x = 90, w = 80, h = 50;
      const rad = (v.ang * Math.PI) / 180, L = 95;
      const x0 = x + w, y0 = y - h / 2;
      s.add(
        f.ground(10, 310, y),
        f.box(x, y - h, w, h, f.$("m") + " kg"),
        f.arrow(x0, y0, x0 + L * Math.cos(rad), y0 - L * Math.sin(rad), "acc"),
        f.dashed(x0, y0, x0 + 80, y0),
        f.path(`M ${x0 + 30} ${y0} A 30 30 0 0 0 ${x0 + 30 * Math.cos(rad)} ${y0 - 30 * Math.sin(rad)}`, "thin"),
        f.text(x0 + 44, y0 - 12, f.$("ang") + "°", { cls: "mut" }),
        f.text(x0 + L * Math.cos(rad) + 6, y0 - L * Math.sin(rad) - 10, "F = " + f.$("F") + " N", { a: "start" }),
        f.text(x + w / 2, y + 22, "k = " + f.$("k"), { cls: "mut" }),
      );
      return s;
    },
    // Kurgular: eğik kuvvetle çekme / itme ve sürtünme; bavulda zeminin tepki kuvveti, aşağı doğru eğik itilen çim biçme makinesi, kızakta sürtünme kuvveti, sabit hız için gereken kuvvet.
    scenarios: [
      {}, // 1: eğik çekilen kutunun ivmesi (ana şablon)
      { // 2: eğik çekilen bavulda zeminin tepki kuvveti
        figure: aciliSekil({ kind: "suitcase", w: 80, h: 50, dir: "pull", surf: "plain", ad: { tr: "yer", en: "floor", de: "Boden" } }),
        answer: "N", unit: "N", distractors: ["m * 10", "m * 10 + F * sn", "m * 10 - F * cs", "F * sn"],
        text: withTrig(T(
          "Tekerlekleri kırılmış {m} kg kütleli bir bavul, sapından yatayla {ang}° açı yapan {F} N'luk bir kuvvetle yatay zeminde sürükleniyor. Bavul ile zemin arasındaki kinetik sürtünme katsayısı {k} olduğuna göre zeminin bavula uyguladığı tepki kuvveti kaç N'dir?",
          "A {m} kg suitcase with broken wheels is dragged along a level floor by its handle with a force of {F} N at {ang}° above the horizontal. The coefficient of kinetic friction is {k}. What is the normal force exerted by the floor on the suitcase, in N?",
          "Ein {m} kg schwerer Koffer mit kaputten Rollen wird am Griff mit {F} N unter {ang}° zur Waagerechten über den ebenen Boden gezogen. Die Gleitreibungszahl beträgt {k}. Wie groß ist die Normalkraft des Bodens auf den Koffer in N?")),
        steps: {
          tr: ["Düşey doğrultuda ivme yoktur: N + F·sin {ang}° = m·g.", "Kuvvetin düşey bileşeni bavulu yukarı çektiği için N ağırlıktan küçüktür.", "N = {m} · 10 − {F} · {sn} = {N} N."],
          en: ["There is no vertical acceleration: N + F·sin {ang}° = m·g.", "The vertical component of the pull lifts the suitcase, so N is smaller than the weight.", "N = {m} · 10 − {F} · {sn} = {N} N."],
          de: ["In senkrechter Richtung gibt es keine Beschleunigung: F<sub>N</sub> + F·sin {ang}° = m·g.", "Die senkrechte Komponente der Zugkraft hebt den Koffer an, also ist F<sub>N</sub> kleiner als die Gewichtskraft.", "F<sub>N</sub> = {m} · 10 − {F} · {sn} = {N} N."],
        },
      },
      { // 3: sapından aşağı doğru eğik itilen çim biçme makinesi
        vars: {
          s: { values: [1, 2] }, ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)",
          m: { values: [10, 15, 20, 25] }, F: { values: [50, 80, 100, 120, 150, 200] }, k: { values: [0.1, 0.2, 0.25] },
          N: "m * 10 + F * sn", a: "(F * cs - k * N) / m",
        },
        where: ["a > 0", "abs(a * 10 - round(a * 10)) < 0.000001"],
        distractors: ["(F * cs - k * (m * 10 - F * sn)) / m", "abs(F * cs - k * m * 10) / m", "F * cs / m", "(F - k * N) / m"],
        text: withTrig(T(
          "Kütlesi {m} kg olan bir çim biçme makinesi, sapından yatayla {ang}° açı yapacak biçimde aşağı doğru eğik uygulanan {F} N'luk kuvvetle düz bir çimenlikte itiliyor. Makine ile çimen arasındaki sürtünme katsayısı {k} kabul edildiğine göre makinenin ivmesi kaç m/s²'dir?",
          "A lawnmower of mass {m} kg is pushed across a level lawn by its handle with a force of {F} N directed downwards at {ang}° below the horizontal. Taking the friction coefficient between mower and grass as {k}, what is the mower's acceleration, in m/s²?",
          "Ein Rasenmäher mit {m} kg wird am Griff mit {F} N schräg nach unten, {ang}° unter der Waagerechten, über einen ebenen Rasen geschoben. Mit der Reibungszahl {k} zwischen Mäher und Rasen: Wie groß ist seine Beschleunigung in m/s²?")),
        figure: aciliSekil({ kind: "cart", w: 80, h: 40, dir: "push", surf: "cimen", ad: { tr: "çimen", en: "lawn", de: "Rasen" } }),
        steps: {
          tr: ["Kuvvetin düşey bileşeni makineyi zemine bastırır: N = m·g + F·sin {ang}° = {=m*10} + {=F*sn} = {N} N.", "Sürtünme: f = k·N = {k} · {N} = {=k*N} N; yatay bileşen F·cos {ang}° = {=F*cs} N.", "a = ({=F*cs} − {=k*N}) / {m} = {a} m/s²."],
          en: ["The vertical component presses the mower down: N = m·g + F·sin {ang}° = {=m*10} + {=F*sn} = {N} N.", "Friction: f = μ·N = {k} · {N} = {=k*N} N; horizontal component F·cos {ang}° = {=F*cs} N.", "a = ({=F*cs} − {=k*N}) / {m} = {a} m/s²."],
          de: ["Die senkrechte Komponente drückt den Mäher an: F<sub>N</sub> = m·g + F·sin {ang}° = {=m*10} + {=F*sn} = {N} N.", "Reibung: F<sub>R</sub> = μ·F<sub>N</sub> = {k} · {N} = {=k*N} N; waagerechte Komponente F·cos {ang}° = {=F*cs} N.", "a = ({=F*cs} − {=k*N}) / {m} = {a} m/s²."],
        },
      },
      { // 4: açılı iple çekilen kızakta sürtünme kuvveti
        figure: aciliSekil({ kind: "sled", w: 80, h: 38, dir: "pull", surf: "kar", ad: { tr: "kar", en: "snow", de: "Schnee" } }),
        answer: "k * N", unit: "N", decimals: 1, distractors: ["k * m * 10", "k * (m * 10 + F * sn)", "F * cs", "k * F"],
        text: withTrig(T(
          "Karla kaplı yatay bir zeminde {m} kg kütleli bir kızak, yatayla {ang}° açı yapan bir iple {F} N'luk kuvvetle çekiliyor. Kızak ile kar arasındaki kinetik sürtünme katsayısı {k} olduğuna göre kızağa etki eden sürtünme kuvveti kaç N'dir?",
          "A {m} kg sledge is pulled across level snow by a rope at {ang}° above the horizontal with a force of {F} N. The coefficient of kinetic friction between sledge and snow is {k}. What is the friction force on the sledge, in N?",
          "Ein {m} kg schwerer Schlitten wird auf ebenem Schnee mit einem Seil unter {ang}° zur Waagerechten mit {F} N gezogen. Die Gleitreibungszahl zwischen Schlitten und Schnee beträgt {k}. Wie groß ist die Reibungskraft auf den Schlitten in N?")),
        steps: {
          tr: ["Düşeyde denge: N = m·g − F·sin {ang}° = {=m*10} − {=F*sn} = {N} N.", "Kinetik sürtünme tepki kuvvetiyle orantılıdır: f = k·N.", "f = {k} · {N} = {=k*N:1} N (ağırlıkla hesaplansaydı {=k*m*10:1} N çıkardı)."],
          en: ["Vertical equilibrium: N = m·g − F·sin {ang}° = {=m*10} − {=F*sn} = {N} N.", "Kinetic friction is proportional to the normal force: f = μ·N.", "f = {k} · {N} = {=k*N:1} N (using the weight would wrongly give {=k*m*10:1} N)."],
          de: ["Senkrechtes Gleichgewicht: F<sub>N</sub> = m·g − F·sin {ang}° = {=m*10} − {=F*sn} = {N} N.", "Die Gleitreibung ist proportional zur Normalkraft: F<sub>R</sub> = μ·F<sub>N</sub>.", "F<sub>R</sub> = {k} · {N} = {=k*N:1} N (mit der Gewichtskraft käme fälschlich {=k*m*10:1} N heraus)."],
        },
      },
      { // 5: sabit hız için gereken eğik kuvvet
        vars: {
          s: { values: [1, 2] }, ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)",
          m: { values: [2, 4, 5, 10, 20] }, k: { values: [0.1, 0.2, 0.25, 0.5] }, F: "k * m * 10 / (cs + k * sn)", N: "m * 10 - F * sn", a: "0",
        },
        where: ["N > 0", "abs(F * 10 - round(F * 10)) < 0.49"],
        answer: "F", unit: "N", decimals: 1, distractors: ["k * m * 10", "k * m * 10 / cs", "k * m * 10 / (cs - k * sn)", "m * 10 * sn"],
        text: withTrig(T(
          "Bir bahçıvan, {m} kg kütleli bir yaprak torbasını yatay zeminde, yatayla {ang}° açı yapan bir iple sabit hızla sürüklüyor. Torba ile zemin arasındaki kinetik sürtünme katsayısı {k} olduğuna göre ipteki kuvvet kaç N'dir?",
          "A gardener drags a {m} kg bag of leaves at constant velocity across level ground with a rope at {ang}° above the horizontal. The coefficient of kinetic friction between bag and ground is {k}. What is the force in the rope, in N?",
          "Ein Gärtner zieht einen {m} kg schweren Laubsack mit konstanter Geschwindigkeit über ebenen Boden, mit einem Seil unter {ang}° zur Waagerechten. Die Gleitreibungszahl zwischen Sack und Boden beträgt {k}. Wie groß ist die Seilkraft in N?")),
        figure: aciliSekil({ kind: "bag", w: 70, h: 44, dir: "pull", unk: true, surf: "cimen", ad: { tr: "bahçe", en: "garden", de: "Garten" } }),        steps: {
          tr: ["Sabit hız → net kuvvet sıfır. Yatay: F·cos {ang}° = k·N; düşey: N = m·g − F·sin {ang}°.", "F·cos {ang}° = k·(m·g − F·sin {ang}°) → F = k·m·g / (cos {ang}° + k·sin {ang}°).", "F = {k} · {=m*10} / ({cs} + {k} · {sn}) ≈ {F:1} N."],
          en: ["Constant velocity → zero net force. Horizontal: F·cos {ang}° = μ·N; vertical: N = m·g − F·sin {ang}°.", "F·cos {ang}° = μ·(m·g − F·sin {ang}°) → F = μ·m·g / (cos {ang}° + μ·sin {ang}°).", "F = {k} · {=m*10} / ({cs} + {k} · {sn}) ≈ {F:1} N."],
          de: ["Konstante Geschwindigkeit → resultierende Kraft null. Waagerecht: F·cos {ang}° = μ·F<sub>N</sub>; senkrecht: F<sub>N</sub> = m·g − F·sin {ang}°.", "F·cos {ang}° = μ·(m·g − F·sin {ang}°) → F = μ·m·g / (cos {ang}° + μ·sin {ang}°).", "F = {k} · {=m*10} / ({cs} + {k} · {sn}) ≈ {F:1} N."],
        },
      },
    ],
  });

  // İple bağlı iki cisim şekli: o = {kind, h, surf, ad}; K solda, L sağda (L'ye F uygulanır)
  const ipSekil = (o) => (v, f) => {
    const s = f.svg(340, 130), y = 96, h = o.h, w1 = 30 + v.m1 * 6, w2 = 30 + v.m2 * 6, x1 = 20, x2 = x1 + w1 + 60;
    const ry = y - h / 2;
    let yz = o.surf === "ray" ? f.line(10, y, 330, y, "ln thick") + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19].map((i) => f.rect(14 + i * 16, y + 2, 8, 4, "obj")).join("") : f.zemin(o.surf, 10, 330, y);
    s.add(yz, f.nesne(o.kind, x1, y - h, w1, h, "K"), f.nesne(o.kind, x2, y - h, w2, h, "L"), f.line(x1 + w1, ry, x2, ry, "ln"),
      f.text(x1 + w1 / 2, y - h - 12, f.$("m1") + " kg", { cls: "mut", halo: true }), f.text(x2 + w2 / 2, y - h - 12, f.$("m2") + " kg", { cls: "mut", halo: true }),
      f.arrow(x2 + w2 + 4, ry, Math.min(x2 + w2 + 60, 335), ry, "acc"), f.text(Math.min(x2 + w2 + 34, 300), ry - 16, "F = " + f.$("F") + " N", { halo: true }),
      o.ad ? f.text(10, y + 26, f.t(o.ad), { cls: "mut", a: "start" }) : "", f.text(330, y + 26, f.t({ tr: "k = ", en: "μ = ", de: "μ = " }) + f.$("k"), { cls: "mut", a: "end" }));
    return s;
  };
  add({
    id: "fiz11-ip-gerilme-surtunmeli", topic: "kuvvet", grade: 11, level: 3,
    vars: {
      m1: { min: 1, max: 6 },
      m2: { min: 1, max: 6 },
      k: { values: [0.1, 0.2, 0.25, 0.5] },
      F: { values: [20, 24, 30, 36, 40, 48, 60] },
      a: "(F - k * (m1 + m2) * 10) / (m1 + m2)",
      T: "F * m1 / (m1 + m2)",
    },
    where: ["a > 0", "abs(T * 10 - round(T * 10)) < 0.000001", "abs(a * 100 - round(a * 100)) < 0.000001"],
    answer: "T",
    unit: "N",
    distractors: ["F", "F * m2 / (m1 + m2)", "m1 * a", "F - k * m2 * 10"],
    text: T(
      "Yatay zemindeki {m1} kg kütleli K ve {m2} kg kütleli L blokları hafif bir iple birbirine bağlıdır. L bloğu {F} N büyüklüğündeki yatay bir kuvvetle şekildeki gibi çekiliyor. Her iki blok ile zemin arasındaki kinetik sürtünme katsayısı {k} olduğuna göre ipteki gerilme kuvveti kaç N'dir? (g = 10 m/s²)",
      "Blocks K ({m1} kg) and L ({m2} kg) on a horizontal floor are joined by a light rope. Block L is pulled by a horizontal force of {F} N as shown. The coefficient of kinetic friction between each block and the floor is {k}. What is the tension in the rope in N? (g = 10 m/s²)",
      "Die Klötze K ({m1} kg) und L ({m2} kg) auf einem waagerechten Boden sind durch ein leichtes Seil verbunden. L wird wie abgebildet mit einer waagerechten Kraft von {F} N gezogen. Die Gleitreibungszahl zwischen jedem Klotz und dem Boden ist {k}. Wie groß ist die Seilkraft in N? (g = 10 m/s²)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 120);
      const y = 90, h = 44, w1 = 40 + v.m1 * 7, w2 = 40 + v.m2 * 7, x1 = 20, x2 = x1 + w1 + 60;
      s.add(
        f.ground(10, 330, y),
        f.box(x1, y - h, w1, h, "K"), f.box(x2, y - h, w2, h, "L"),
        f.line(x1 + w1, y - h / 2, x2, y - h / 2),
        f.text(x1 + w1 / 2, y - h - 12, f.$("m1") + " kg", { cls: "mut" }),
        f.text(x2 + w2 / 2, y - h - 12, f.$("m2") + " kg", { cls: "mut" }),
        f.arrow(x2 + w2, y - h / 2, Math.min(x2 + w2 + 60, 335), y - h / 2, "acc"),
        f.text(Math.min(x2 + w2 + 30, 305), y - h / 2 - 14, "F = " + f.$("F") + " N"),
      );
      return s;
    },
    // Kurgular: aynı model (ortak ivme, ip gerilmesi, sürtünme); farklı nesneler ve ortamlar.
    scenarios: [
      {}, // 1: zemindeki K ve L blokları (ana şablon)
      { // 2: depoda kasalar
        figure: ipSekil({ kind: "crate", h: 40, surf: "plain", ad: { tr: "depo zemini", en: "warehouse floor", de: "Lagerboden" } }),
        text: T(
          "Bir depoda, yatay zeminde duran {m1} kg kütleli K kasası ile {m2} kg kütleli L kasası hafif bir halatla bağlanmıştır. L kasası şekildeki gibi {F} N büyüklüğündeki yatay bir kuvvetle çekiliyor. Kasaların her biri ile zemin arasındaki kinetik sürtünme katsayısı {k} olduğuna göre halattaki gerilme kuvveti kaç N'dir? (g = 10 m/s²)",
          "In a warehouse, crate K ({m1} kg) and crate L ({m2} kg) on a horizontal floor are tied together by a light rope. Crate L is pulled by a horizontal force of {F} N as shown. The coefficient of kinetic friction between each crate and the floor is {k}. What is the tension in the rope in N? (g = 10 m/s²)",
          "In einem Lager sind die Kiste K ({m1} kg) und die Kiste L ({m2} kg) auf dem waagerechten Boden durch ein leichtes Seil verbunden. Die Kiste L wird wie abgebildet mit einer waagerechten Kraft von {F} N gezogen. Die Gleitreibungszahl zwischen jeder Kiste und dem Boden ist {k}. Wie groß ist die Seilkraft in N? (g = 10 m/s²)",
        ),
      },
      { // 3: buz üzerinde kızaklar
        figure: ipSekil({ kind: "sled", h: 34, surf: "kar", ad: { tr: "kar", en: "snow", de: "Schnee" } }),
        text: T(
          "Kar kaplı düz bir yolda, {m1} kg kütleli K kızağı ile {m2} kg kütleli L kızağı hafif bir urganla birbirine bağlıdır. Bir köpek, şekildeki gibi L kızağını {F} N büyüklüğünde yatay bir kuvvetle çekiyor. Her kızak ile kar arasındaki kinetik sürtünme katsayısı {k} olduğuna göre urgandaki gerilme kuvveti kaç N'dir? (g = 10 m/s²)",
          "On a flat snowy track, sled K ({m1} kg) and sled L ({m2} kg) are joined by a light cord. A dog pulls sled L with a horizontal force of {F} N as shown. The coefficient of kinetic friction between each sled and the snow is {k}. What is the tension in the cord in N? (g = 10 m/s²)",
          "Auf einer ebenen verschneiten Strecke sind der Schlitten K ({m1} kg) und der Schlitten L ({m2} kg) durch eine leichte Leine verbunden. Ein Hund zieht den Schlitten L wie abgebildet mit einer waagerechten Kraft von {F} N. Die Gleitreibungszahl zwischen jedem Schlitten und dem Schnee ist {k}. Wie groß ist die Leinenkraft in N? (g = 10 m/s²)",
        ),
      },
      { // 4: vagonlar
        figure: ipSekil({ kind: "wagon", h: 40, surf: "ray", ad: { tr: "ray", en: "track", de: "Schiene" } }),
        text: T(
          "Yatay bir fabrika rayında, {m1} kg kütleli K vagonu ile {m2} kg kütleli L vagonu hafif bir çelik halatla bağlıdır. Şekildeki gibi L vagonu {F} N büyüklüğündeki yatay bir kuvvetle çekiliyor. Her vagon ile ray arasındaki kinetik sürtünme katsayısı {k} olduğuna göre halattaki gerilme kuvveti kaç N'dir? (g = 10 m/s²)",
          "On a horizontal factory track, wagon K ({m1} kg) and wagon L ({m2} kg) are connected by a light steel cable. Wagon L is pulled by a horizontal force of {F} N as shown. The coefficient of kinetic friction between each wagon and the track is {k}. What is the tension in the cable in N? (g = 10 m/s²)",
          "Auf einer waagerechten Werksgleisstrecke sind der Wagen K ({m1} kg) und der Wagen L ({m2} kg) durch ein leichtes Stahlseil verbunden. Der Wagen L wird wie abgebildet mit einer waagerechten Kraft von {F} N gezogen. Die Gleitreibungszahl zwischen jedem Wagen und der Strecke ist {k}. Wie groß ist die Seilkraft in N? (g = 10 m/s²)",
        ),
      },
      { // 5: halıda kitap kutuları
        figure: ipSekil({ kind: "parcel", h: 36, surf: "hali", ad: { tr: "halı", en: "carpet", de: "Teppich" } }),
        text: T(
          "Bir öğrenci, yatay bir halı üzerindeki {m1} kg kütleli K kitap kolisini ve {m2} kg kütleli L kitap kolisini ince bir iple bağlamış; L kolisini şekildeki gibi {F} N büyüklüğünde yatay bir kuvvetle çekiyor. Her koli ile halı arasındaki kinetik sürtünme katsayısı {k} olduğuna göre ipteki gerilme kuvveti kaç N'dir? (g = 10 m/s²)",
          "A student has tied book box K ({m1} kg) and book box L ({m2} kg) together with a thin string on a horizontal carpet and pulls box L with a horizontal force of {F} N as shown. The coefficient of kinetic friction between each box and the carpet is {k}. What is the tension in the string in N? (g = 10 m/s²)",
          "Eine Schülerin hat die Bücherkiste K ({m1} kg) und die Bücherkiste L ({m2} kg) auf einem waagerechten Teppich mit einer dünnen Schnur verbunden und zieht L wie abgebildet mit einer waagerechten Kraft von {F} N. Die Gleitreibungszahl zwischen jeder Kiste und dem Teppich ist {k}. Wie groß ist die Schnurkraft in N? (g = 10 m/s²)",
        ),
      },
    ],
  });

  add({
    id: "fiz11-egik-duzlem-yukari", topic: "kuvvet", grade: 11, level: 3,
    vars: {
      s: { values: [1, 2] },
      ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)",
      m: { values: [1, 2, 4, 5] },
      k: { values: [0.25, 0.5] },
      F: { values: [20, 30, 40, 50, 60, 80, 100] },
      a: "(F - m * 10 * sn - k * m * 10 * cs) / m",
    },
    where: ["a > 0", "a <= 10", "abs(a * 10 - round(a * 10)) < 0.000001"],
    answer: "a",
    unit: "m/s²",
    distractors: ["(F - m * 10 * sn) / m", "(F - k * m * 10 * cs) / m", "(F - m * 10 * sn + k * m * 10 * cs) / m", "F / m"],
    text: withTrig(T(
      "Eğim açısı {ang}° olan sürtünmeli bir eğik düzlem üzerindeki {m} kg kütleli bir blok, düzleme paralel {F} N büyüklüğündeki bir kuvvetle düzlem boyunca yukarı doğru çekiliyor. Blok ile düzlem arasındaki kinetik sürtünme katsayısı {k} olduğuna göre bloğun ivmesi kaç m/s²'dir?",
      "A {m} kg block on a rough incline of angle {ang}° is pulled up the incline by a {F} N force parallel to the surface. The coefficient of kinetic friction between the block and the incline is {k}. What is the acceleration of the block in m/s²?",
      "Ein Klotz der Masse {m} kg auf einer rauen schiefen Ebene mit dem Neigungswinkel {ang}° wird mit einer Kraft von {F} N parallel zur Ebene nach oben gezogen. Die Gleitreibungszahl ist {k}. Wie groß ist die Beschleunigung des Klotzes in m/s²?",
    )),
    // Kurgular: aynı model (eğik düzlemde yukarı çekilen cisim: F − mg·sinα − k·mg·cosα = m·a); farklı nesne ve ortamlar.
    scenarios: [
      {}, // 1: eğik düzlemde blok (ana şablon)
      { // 2: kayak yokuşunda kızak
        text: withTrig(T(
          "Eğim açısı {ang}° olan karlı bir yamaçta, {m} kg kütleli bir kızak, yamaca paralel {F} N büyüklüğündeki bir halat kuvvetiyle yukarı doğru çekiliyor. Kızak ile kar arasındaki kinetik sürtünme katsayısı {k} olduğuna göre kızağın ivmesi kaç m/s²'dir?",
          "A {m} kg sled on a snowy slope of angle {ang}° is pulled up the slope by a rope force of {F} N parallel to the slope. The coefficient of kinetic friction between the sled and the snow is {k}. What is the acceleration of the sled in m/s²?",
          "Ein Schlitten der Masse {m} kg wird an einem verschneiten Hang mit dem Neigungswinkel {ang}° mit einer Seilkraft von {F} N parallel zum Hang nach oben gezogen. Die Gleitreibungszahl zwischen Schlitten und Schnee ist {k}. Wie groß ist die Beschleunigung des Schlittens in m/s²?",
        )),
      },
      { // 3: rampada koli
        text: withTrig(T(
          "Bir kargo deposunda, eğim açısı {ang}° olan pürüzlü bir rampa üzerindeki {m} kg kütleli bir koli, bir işçi tarafından rampaya paralel {F} N büyüklüğünde bir kuvvetle yukarı itiliyor. Koli ile rampa arasındaki kinetik sürtünme katsayısı {k} olduğuna göre kolinin ivmesi kaç m/s²'dir?",
          "In a cargo depot a {m} kg parcel on a rough ramp of angle {ang}° is pushed up the ramp by a worker with a force of {F} N parallel to the ramp. The coefficient of kinetic friction between the parcel and the ramp is {k}. What is the acceleration of the parcel in m/s²?",
          "In einem Frachtlager wird ein Paket der Masse {m} kg auf einer rauen Rampe mit dem Neigungswinkel {ang}° von einem Arbeiter mit einer Kraft von {F} N parallel zur Rampe nach oben geschoben. Die Gleitreibungszahl zwischen Paket und Rampe ist {k}. Wie groß ist die Beschleunigung des Pakets in m/s²?",
        )),
      },
      { // 4: vinçle çekilen vagonet
        text: withTrig(T(
          "Bir maden ocağında, eğim açısı {ang}° olan raylar üzerindeki {m} kg kütleli bir vagonet, raya paralel çelik halatla {F} N büyüklüğünde bir kuvvetle yukarı çekiliyor. Vagonet ile ray arasındaki kinetik sürtünme katsayısı {k} olduğuna göre vagonetin ivmesi kaç m/s²'dir?",
          "In a mine a {m} kg tub on rails inclined at {ang}° is pulled up the rails by a steel cable with a force of {F} N parallel to the rails. The coefficient of kinetic friction between the tub and the rails is {k}. What is the acceleration of the tub in m/s²?",
          "In einem Bergwerk wird eine Lore der Masse {m} kg auf Schienen mit dem Neigungswinkel {ang}° von einem Stahlseil mit einer Kraft von {F} N parallel zu den Schienen nach oben gezogen. Die Gleitreibungszahl zwischen Lore und Schienen ist {k}. Wie groß ist die Beschleunigung der Lore in m/s²?",
        )),
      },
      { // 5: tekerlekli sandalye rampası / bahçe
        text: withTrig(T(
          "Bir bahçede, eğim açısı {ang}° olan çimenli bir yokuşta {m} kg kütleli bir el arabası, yokuşa paralel {F} N büyüklüğünde bir kuvvetle yukarı çekiliyor. El arabasının altındaki yüzey ile çim arasındaki kinetik sürtünme katsayısı {k} olduğuna göre el arabasının ivmesi kaç m/s²'dir?",
          "In a garden a {m} kg handcart on a grassy hill of angle {ang}° is pulled up the hill with a force of {F} N parallel to the slope. The coefficient of kinetic friction between the cart and the grass is {k}. What is the acceleration of the cart in m/s²?",
          "In einem Garten wird ein Handwagen der Masse {m} kg an einem grasbewachsenen Hang mit dem Neigungswinkel {ang}° mit einer Kraft von {F} N parallel zum Hang nach oben gezogen. Die Gleitreibungszahl zwischen Wagen und Gras ist {k}. Wie groß ist die Beschleunigung des Wagens in m/s²?",
        )),
      },
    ],
  });

  // Masa-makara şekli: kurgunun K (oturan) / L (asılı) nesnesi ve yüzeyi. o: {kK, hK, kL, wL, hL, yuzey, ad:{tr,en,de}}
  const makaraSekil = (o) => (v, f) => {
    const s = f.svg(300, 175);
    const top = 70, edge = 200, w = 30 + v.m1 * 6, h = o.hK, px = edge + 10, py = top - 10, pr = 10;
    const kx = edge - 30 - w, lx = px + pr - o.wL / 2, ad = f.t(o.ad);
    let yz;
    if (o.yuzey === "buz") yz = f.rect(20, top, edge - 20, 168 - top, "liq") + f.polyline([[20, 168], [20, top], [edge, top], [edge, 168]]);
    else if (o.yuzey === "tezgah") yz = f.rect(14, top, edge - 8, 10) + f.rect(24, top + 10, edge - 34, 168 - top - 10) + f.line(24 + (edge - 34) / 2, top + 10, 24 + (edge - 34) / 2, 168, "thin") +
      f.line(24 + (edge - 34) / 2 - 8, top + 40, 24 + (edge - 34) / 2 - 8, top + 52) + f.line(24 + (edge - 34) / 2 + 8, top + 40, 24 + (edge - 34) / 2 + 8, top + 52);
    else if (o.yuzey === "ray") {
      yz = f.line(20, top, edge, top, "thick");
      for (let x = 24; x < edge - 6; x += 18) yz += f.rect(x, top + 2, 10, 5, "obj");
      yz += f.line(40, top + 7, 40, 168) + f.line(edge - 20, top + 7, edge - 20, 168) + f.line(40, top + 30, edge - 20, 130, "thin") + f.line(edge - 20, top + 30, 40, 130, "thin");
    } else yz = f.rect(20, top, edge - 20, 8, "obj") + f.line(30, top + 8, 30, 168) + f.line(edge - 10, top + 8, edge - 10, 168) + (o.yuzey === "lab" ? f.rect(edge - 10, top + 8, 12, 14, "obj") : "");
    s.add(
      f.ground(10, 290, 168), yz,
      f.nesne(o.kK, kx, top - h, w, h, "K"),
      f.line(edge, top, px, py), f.circle(px, py, pr),
      f.line(kx + w, py - pr, px, py - pr),
      f.line(px + pr, py, px + pr, 112),
      f.nesne(o.kL, lx, 112, o.wL, o.hL, "L"),
      f.text(kx + w / 2, top - h - 12, f.$("m1") + " kg", { cls: "mut" }),
      f.text(px + pr + o.wL / 2 + 6, 112 + o.hL / 2, f.$("m2") + " kg", { cls: "mut", a: "start" }),
      f.text(kx - 8, top - 10, "k = " + f.$("k"), { cls: "mut", a: "end" }),
      f.text(edge / 2 + 7, top + 36, ad, { cls: "mut" }),
    );
    return s;
  };

  add({
    id: "fiz11-masa-makara-surtunmeli", topic: "kuvvet", grade: 11, level: 3,
    vars: {
      m1: { values: [2, 3, 4, 5, 6, 8] },
      m2: { values: [1, 2, 3, 4, 5] },
      k: { values: [0.1, 0.2, 0.25, 0.5] },
      a: "(m2 * 10 - k * m1 * 10) / (m1 + m2)",
      T: "m2 * (10 - a)",
    },
    where: ["a > 0", "abs(a * 10 - round(a * 10)) < 0.000001", "abs(T * 10 - round(T * 10)) < 0.000001"],
    answer: "T",
    unit: "N",
    distractors: ["m2 * 10", "m1 * a", "m2 * 10 * m1 / (m1 + m2)", "m2 * (10 + a)"],
    text: T(
      "Yatay bir masa üzerindeki {m1} kg kütleli K bloğu, masanın kenarındaki ağırlıksız ve sürtünmesiz bir makaradan geçen hafif bir iple {m2} kg kütleli asılı L cismine bağlıdır. K ile masa arasındaki kinetik sürtünme katsayısı {k} olduğuna göre sistem serbest bırakıldığında ipteki gerilme kuvveti kaç N olur? (g = 10 m/s²)",
      "Block K ({m1} kg) on a horizontal table is tied by a light string, passing over a light frictionless pulley at the table's edge, to a hanging object L ({m2} kg). The coefficient of kinetic friction between K and the table is {k}. What is the tension in the string, in N, once the system is released? (g = 10 m/s²)",
      "Der Klotz K ({m1} kg) auf einem waagerechten Tisch ist über eine leichte, reibungsfreie Rolle an der Tischkante mit einem leichten Faden an den hängenden Körper L ({m2} kg) gebunden. Die Gleitreibungszahl zwischen K und Tisch ist {k}. Wie groß ist die Fadenkraft in N, nachdem das System losgelassen wurde? (g = 10 m/s²)",
    ),
    figure: makaraSekil({ kK: "block", hK: 40, kL: "block", wL: 30, hL: 30, yuzey: "masa", ad: { tr: "masa", en: "table", de: "Tisch" } }),
    // Kurgular: aynı model (masadaki K sürtünmeli, asılı L; a = (m2·g − k·m1·g)/(m1+m2)); farklı nesneler.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const s = f.svg(300, 175);
        const top = 70, edge = 200, w = 30 + v.m1 * 6, h = 40, px = edge + 10, py = top - 10, pr = 10;
        const kx = edge - 30 - w;
        s.add(
          f.ground(10, 290, 168),
          f.rect(20, top, edge - 20, 8, "obj"), f.line(30, top + 8, 30, 168), f.line(edge - 10, top + 8, edge - 10, 168),
          f.box(kx, top - h, w, h, "K"),
          f.line(edge, top, px, py), f.circle(px, py, pr),
          f.line(kx + w, py - pr, px, py - pr),
          f.line(px + pr, py, px + pr, 112),
          f.box(px + pr - 15, 112, 30, 30, "L"),
          f.text(kx + w / 2, top - h - 12, f.$("m1") + " kg", { cls: "mut" }),
          f.text(px + pr + 22, 127, f.$("m2") + " kg", { cls: "mut", a: "start" }),
          f.text(kx - 8, top - 10, "k = " + f.$("k"), { cls: "mut", a: "end" }),
        );
        return s;
      },
    },
    scenarios: [
      {}, // 1: masa üzerinde blok + asılı cisim (ana şablon)
      { // 2: laboratuvar arabası
        figure: makaraSekil({ kK: "cart", hK: 36, kL: "weight", wL: 26, hL: 34, yuzey: "lab", ad: { tr: "laboratuvar tezgâhı", en: "lab bench", de: "Labortisch" } }),
        text: T(
          "Yatay bir laboratuvar tezgâhı üzerindeki {m1} kg kütleli K arabası, tezgâhın kenarındaki ağırlıksız ve sürtünmesiz bir makaradan geçen hafif bir iple, {m2} kg kütleli asılı L ağırlığına bağlıdır. K arabası ile tezgâh arasındaki kinetik sürtünme katsayısı {k} olduğuna göre sistem serbest bırakıldığında ipteki gerilme kuvveti kaç N'dir? (g = 10 m/s²)",
          "Cart K ({m1} kg) on a horizontal laboratory bench is tied by a light string, passing over a light frictionless pulley at the bench's edge, to a hanging weight L ({m2} kg). The coefficient of kinetic friction between K and the bench is {k}. What is the tension in the string, in N, once the system is released? (g = 10 m/s²)",
          "Der Wagen K ({m1} kg) auf einer waagerechten Labortischplatte ist über eine leichte, reibungsfreie Rolle an der Tischkante mit einem leichten Faden an das hängende Wägestück L ({m2} kg) gebunden. Die Gleitreibungszahl zwischen K und Tisch ist {k}. Wie groß ist die Fadenkraft in N, nachdem das System losgelassen wurde? (g = 10 m/s²)",
        ),
      },
      { // 3: kızak ve kova (kuyu)
        figure: makaraSekil({ kK: "sled", hK: 38, kL: "bucket", wL: 32, hL: 34, yuzey: "buz", ad: { tr: "buz", en: "ice", de: "Eis" } }),
        text: T(
          "Yatay bir buzlu zeminde duran {m1} kg kütleli K tahta kızağı, kenardaki ağırlıksız ve sürtünmesiz bir makaradan geçen hafif bir halatla, {m2} kg kütleli asılı L su kovasına bağlıdır. K kızağı ile zemin arasındaki kinetik sürtünme katsayısı {k} olduğuna göre sistem serbest bırakıldığında halattaki gerilme kuvveti kaç N'dir? (g = 10 m/s²)",
          "Wooden sled K ({m1} kg) on a horizontal icy surface is tied by a light rope, passing over a light frictionless pulley at the edge, to a hanging water bucket L ({m2} kg). The coefficient of kinetic friction between K and the surface is {k}. What is the tension in the rope, in N, once the system is released? (g = 10 m/s²)",
          "Der Holzschlitten K ({m1} kg) auf einer waagerechten vereisten Fläche ist über eine leichte, reibungsfreie Rolle am Rand mit einem leichten Seil an den hängenden Wassereimer L ({m2} kg) gebunden. Die Gleitreibungszahl zwischen K und der Fläche ist {k}. Wie groß ist die Seilkraft in N, nachdem das System losgelassen wurde? (g = 10 m/s²)",
        ),
      },
      { // 4: mutfak tezgâhı
        figure: makaraSekil({ kK: "tray", hK: 24, kL: "basket", wL: 34, hL: 32, yuzey: "tezgah", ad: { tr: "", en: "", de: "" } }),
        text: T(
          "Yatay bir mutfak tezgâhında duran {m1} kg kütleli K tepsisi, tezgâh kenarındaki ağırlıksız ve sürtünmesiz bir makaradan geçen hafif bir iple, {m2} kg kütleli asılı L sepetine bağlıdır. K tepsisi ile tezgâh arasındaki kinetik sürtünme katsayısı {k} olduğuna göre sistem serbest bırakıldığında ipteki gerilme kuvveti kaç N'dir? (g = 10 m/s²)",
          "Tray K ({m1} kg) on a horizontal kitchen counter is tied by a light string, passing over a light frictionless pulley at the counter's edge, to a hanging basket L ({m2} kg). The coefficient of kinetic friction between K and the counter is {k}. What is the tension in the string, in N, once the system is released? (g = 10 m/s²)",
          "Das Tablett K ({m1} kg) auf einer waagerechten Küchenarbeitsplatte ist über eine leichte, reibungsfreie Rolle an der Kante mit einem leichten Faden an den hängenden Korb L ({m2} kg) gebunden. Die Gleitreibungszahl zwischen K und Platte ist {k}. Wie groß ist die Fadenkraft in N, nachdem das System losgelassen wurde? (g = 10 m/s²)",
        ),
      },
      { // 5: maden/inşaat: vagonet ve karşı ağırlık
        figure: makaraSekil({ kK: "wagon", hK: 38, kL: "counter", wL: 32, hL: 34, yuzey: "ray", ad: { tr: "ray", en: "track", de: "Schiene" } }),
        text: T(
          "Yatay bir rayda duran {m1} kg kütleli K vagonu, rayın ucundaki ağırlıksız ve sürtünmesiz bir makaradan geçen hafif bir halatla, {m2} kg kütleli asılı L karşı ağırlığına bağlıdır. K vagonu ile ray arasındaki kinetik sürtünme katsayısı {k} olduğuna göre sistem serbest bırakıldığında halattaki gerilme kuvveti kaç N'dir? (g = 10 m/s²)",
          "Wagon K ({m1} kg) on a horizontal track is tied by a light cable, passing over a light frictionless pulley at the end of the track, to a hanging counterweight L ({m2} kg). The coefficient of kinetic friction between K and the track is {k}. What is the tension in the cable, in N, once the system is released? (g = 10 m/s²)",
          "Der Wagen K ({m1} kg) auf einer waagerechten Schiene ist über eine leichte, reibungsfreie Rolle am Schienenende mit einem leichten Seil an das hängende Gegengewicht L ({m2} kg) gebunden. Die Gleitreibungszahl zwischen K und Schiene ist {k}. Wie groß ist die Seilkraft in N, nachdem das System losgelassen wurde? (g = 10 m/s²)",
        ),
      },
    ],
  });

  add({
    id: "fiz11-kavram-newton", topic: "kuvvet", grade: 11, level: 2,
    bank: [
      V(T("Bir kitap masanın üzerinde durmaktadır. Newton'ın 3. yasasına göre kitabın ağırlığının (Dünya'nın kitabı çekmesi) tepki kuvveti aşağıdakilerden hangisidir?", "A book rests on a table. According to Newton's third law, what is the reaction to the book's weight (the Earth pulling the book)?", "Ein Buch liegt auf einem Tisch. Was ist nach dem dritten newtonschen Gesetz die Gegenkraft zur Gewichtskraft des Buches (die Erde zieht das Buch an)?"),
        T("Kitabın Dünya'yı yukarı doğru çekmesi", "The book pulling the Earth upwards", "Das Buch zieht die Erde nach oben"),
        [T("Masanın kitabı yukarı itmesi (normal kuvvet)", "The table pushing the book up (normal force)", "Der Tisch drückt das Buch nach oben (Normalkraft)"), T("Kitabın masayı aşağı itmesi", "The book pushing the table down", "Das Buch drückt auf den Tisch"), T("Masanın ağırlığı", "The table's weight", "Die Gewichtskraft des Tisches"), T("Havanın kitaba uyguladığı kaldırma kuvveti", "The buoyant force of the air on the book", "Der Auftrieb der Luft auf das Buch"), T("Tepki kuvveti yoktur, çünkü kitap hareketsizdir", "There is no reaction, because the book is at rest", "Es gibt keine Gegenkraft, weil das Buch ruht")],
        T("Etki–tepki kuvvetleri aynı türdendir ve iki farklı cisme etki eder: Dünya kitabı çekiyorsa kitap da Dünya'yı eşit büyüklükte, zıt yönde çeker. Masanın normal kuvveti ağırlığı dengeler ama ağırlığın tepkisi değildir; ikisi de aynı cisme (kitaba) etki eder.",
          "Action–reaction forces are of the same kind and act on two different bodies: if the Earth pulls the book, the book pulls the Earth with an equal and opposite force. The table's normal force balances the weight but is not its reaction; both act on the same body (the book).",
          "Kraft und Gegenkraft sind von derselben Art und wirken auf zwei verschiedene Körper: Zieht die Erde das Buch an, zieht das Buch die Erde gleich stark entgegengesetzt an. Die Normalkraft des Tisches gleicht die Gewichtskraft aus, ist aber nicht ihre Gegenkraft; beide wirken auf dasselbe Buch.")),
      V(T("Sabit hızla giden bir otobüs aniden fren yapınca ayaktaki yolcular öne doğru savrulur. Bunun nedeni aşağıdakilerden hangisidir?", "When a bus moving at constant velocity brakes suddenly, standing passengers lurch forwards. Why?", "Bremst ein gleichförmig fahrender Bus plötzlich, kippen stehende Fahrgäste nach vorn. Warum?"),
        T("Yolcuların eylemsizliği: hareket durumlarını korumaya devam ederler", "The passengers' inertia: they tend to keep moving as before", "Die Trägheit der Fahrgäste: Sie behalten ihren Bewegungszustand bei"),
        [T("Otobüsün yolculara öne doğru bir kuvvet uygulaması", "The bus exerts a forward force on the passengers", "Der Bus übt eine Kraft nach vorn auf die Fahrgäste aus"), T("Yer çekiminin fren anında artması", "Gravity increases while braking", "Die Schwerkraft wird beim Bremsen größer"), T("Yolcuların kütlesinin fren anında artması", "The passengers' mass increases while braking", "Die Masse der Fahrgäste nimmt beim Bremsen zu"), T("Hava direncinin yolcuları öne itmesi", "Air resistance pushes the passengers forwards", "Der Luftwiderstand schiebt die Fahrgäste nach vorn"), T("Etki–tepki kuvvetlerinin birbirini yok etmesi", "Action and reaction cancel each other", "Kraft und Gegenkraft heben sich auf")],
        T("Newton'ın 1. yasası (eylemsizlik): Net kuvvet etki etmedikçe cisim hareket durumunu korur. Fren yapan otobüs yavaşlar, ama yolcuların gövdesine onu yavaşlatacak yeterli kuvvet hemen etki etmez; yolcular eski hızlarıyla gitmeye devam eder ve otobüse göre öne savrulur. Öne doğru bir kuvvet yoktur.",
          "Newton's first law (inertia): an object keeps its state of motion unless a net force acts. The braking bus slows down, but no sufficient force acts on the passengers' bodies at once, so they carry on at the old speed and lurch forwards relative to the bus. There is no forward force.",
          "Erstes newtonsches Gesetz (Trägheit): Ein Körper behält seinen Bewegungszustand, solange keine resultierende Kraft wirkt. Der Bus wird langsamer, doch auf die Körper der Fahrgäste wirkt nicht sofort eine ausreichende Kraft; sie bewegen sich mit der alten Geschwindigkeit weiter und kippen relativ zum Bus nach vorn. Eine Kraft nach vorn gibt es nicht.")),
      V(T("Sürtünmesiz yatay bir düzlemde hareket eden bir cisme etki eden net kuvvet sıfır olursa cisim nasıl hareket eder?", "If the net force on an object moving on a frictionless horizontal surface becomes zero, how does it move?", "Wie bewegt sich ein Körper auf einer reibungsfreien waagerechten Fläche, wenn die resultierende Kraft null wird?"),
        Object.assign(T("O anki hızıyla sabit hızlı hareketine devam eder", "It continues at constant velocity with its speed at that moment", "Er bewegt sich mit seiner momentanen Geschwindigkeit gleichförmig weiter"), { v2: T("O anki hızıyla sabit hızlı hareketine devam eder", "It keeps moving at constant velocity, at its current speed", "Er bewegt sich mit der momentanen Geschwindigkeit gleichförmig weiter") }),
        [Object.assign(T("Hemen durur", "It stops immediately", "Er bleibt sofort stehen"), { v2: T("Hemen durur, çünkü hareket için kuvvet gerekir", "It stops immediately, because motion needs a force", "Er bleibt sofort stehen, weil Bewegung eine Kraft braucht") }), Object.assign(T("Yavaşlayarak durur", "It slows down and stops", "Er wird langsamer und bleibt stehen"), { v2: T("Giderek yavaşlayarak durur, çünkü itici kuvvet kalmaz", "It slows down and stops, because no driving force is left", "Er wird langsamer und bleibt stehen, weil keine Antriebskraft mehr wirkt") }), Object.assign(T("Hızlanmaya devam eder", "It keeps speeding up", "Er wird weiter schneller"), { v2: T("Hızlanmaya devam eder, çünkü hızı zaten artmaktadır", "It keeps speeding up, because it was already speeding up", "Er wird weiter schneller, weil er schon beschleunigt hat") }), Object.assign(T("Geri döner", "It turns back", "Er kehrt um"), { v2: T("Geri döner, çünkü kuvvet yön değiştirir", "It turns back, because the force changes direction", "Er kehrt um, weil die Kraft plötzlich die Richtung wechselt") }), Object.assign(T("Çembersel hareket yapmaya başlar", "It starts moving in a circle", "Er beginnt eine Kreisbewegung"), { v2: T("Çembersel bir yörüngede hareket etmeye başlar", "It starts to move along a circular path instead", "Er beginnt, sich auf einer Kreisbahn weiterzubewegen") })],
        T("Net kuvvet sıfırsa ivme de sıfırdır (F = m·a). İvme sıfır olduğunda hız değişmez: cisim duruyorsa durur, hareket ediyorsa aynı hızla doğrusal hareketine devam eder. Durmak için yavaşlatan bir kuvvet (ör. sürtünme) gerekir.",
          "If the net force is zero, the acceleration is zero (F = m·a). With zero acceleration the velocity does not change: an object at rest stays at rest, a moving object keeps moving in a straight line at the same speed. Stopping would need a slowing force such as friction.",
          "Ist die resultierende Kraft null, ist auch die Beschleunigung null (F = m·a). Dann ändert sich die Geschwindigkeit nicht: Ein ruhender Körper bleibt in Ruhe, ein bewegter bewegt sich geradlinig gleich schnell weiter. Zum Anhalten bräuchte es eine bremsende Kraft wie Reibung.")),
      V(T("Sürtünmesiz yatay bir zeminde durgun hâldeki 2 kg ve 4 kg kütleli iki blok, aynı büyüklükte yatay bir F kuvvetiyle ayrı ayrı itiliyor. İvmeleri için ne söylenebilir?", "Two blocks of mass 2 kg and 4 kg rest on a frictionless horizontal floor and are pushed separately by the same horizontal force F. What can be said about their accelerations?", "Zwei ruhende Blöcke mit 2 kg und 4 kg liegen auf einem reibungsfreien waagerechten Boden und werden nacheinander von derselben waagerechten Kraft F geschoben. Was gilt für ihre Beschleunigungen?"),
        T("2 kg'lık bloğun ivmesi, 4 kg'lık bloğunkinin iki katıdır", "The 2 kg block's acceleration is twice that of the 4 kg block", "Die Beschleunigung des 2-kg-Blocks ist doppelt so groß wie die des 4-kg-Blocks"),
        [T("İvmeleri eşittir, çünkü iki bloğa uygulanan kuvvet aynıdır", "Their accelerations are equal because the force is the same", "Ihre Beschleunigungen sind gleich, weil die Kraft gleich ist"), T("4 kg'lık bloğun ivmesi, 2 kg'lık bloğunkinin iki katıdır", "The 4 kg block's acceleration is twice that of the 2 kg block", "Die Beschleunigung des 4-kg-Blocks ist doppelt so groß wie die des 2-kg-Blocks"), T("Kütlesi büyük olan 4 kg'lık blok hiç hızlanmaz", "The block with the larger mass does not accelerate at all", "Der Block mit der größeren Masse beschleunigt gar nicht"), T("İvme, bloğun kütlesine değil yalnızca hızına bağlıdır", "Acceleration depends only on the block's speed", "Die Beschleunigung hängt nur von der Geschwindigkeit des Blocks ab")],
        T("Newton'ın 2. yasasına göre a = F/m'dir. Kuvvet aynıyken ivme kütleyle ters orantılıdır; kütlesi yarı kadar olan blok iki kat büyük ivme kazanır.",
          "By Newton's second law a = F/m. For the same force the acceleration is inversely proportional to the mass; the block with half the mass gets twice the acceleration.",
          "Nach dem zweiten Newtonschen Gesetz gilt a = F/m. Bei gleicher Kraft ist die Beschleunigung umgekehrt proportional zur Masse; der Block mit halber Masse erfährt die doppelte Beschleunigung.")),
      V(T("Bir asansör yukarı doğru sabit hızla çıkarken içindeki kişi, tartının üzerinde duruyor. Tartının gösterdiği değer asansör durgunken gösterdiği değere göre nasıldır?", "A person stands on a scale in an elevator that moves upward at constant speed. How does the reading compare with the reading when the elevator is at rest?", "Eine Person steht auf einer Waage in einem Aufzug, der mit konstanter Geschwindigkeit nach oben fährt. Wie verhält sich die Anzeige zur Anzeige im ruhenden Aufzug?"),
        T("Aynıdır, çünkü kişiye etki eden net kuvvet sıfırdır", "It is the same because the net force on the person is zero", "Sie ist gleich, weil die Nettokraft auf die Person null ist"),
        [T("Daha büyüktür, çünkü asansör yukarı doğru gidiyor", "It is larger because the elevator is moving upward", "Sie ist größer, weil sich der Aufzug nach oben bewegt"), T("Daha küçüktür, çünkü asansör Dünya'dan uzaklaşıyor", "It is smaller because the elevator is moving away from the Earth", "Sie ist kleiner, weil sich der Aufzug von der Erde entfernt"), T("Sıfırdır, çünkü kişi ağırlıksız kalır", "It is zero because the person becomes weightless", "Sie ist null, weil die Person schwerelos wird"), T("Asansörün sürati ile orantılı olarak artar", "It increases in proportion to the elevator's speed", "Sie steigt proportional zur Geschwindigkeit des Aufzugs")],
        T("Sabit hızda ivme sıfırdır, dolayısıyla net kuvvet de sıfırdır (Newton'ın 1. ve 2. yasası): tartının kişiye uyguladığı kuvvet ağırlığa eşittir. Tartı yalnızca ivme varken farklı değer gösterir; hızın kendisi etkili değildir.",
          "At constant speed the acceleration is zero, so the net force is zero (Newton's first and second laws): the force of the scale on the person equals the weight. The scale reads differently only when there is acceleration; speed itself has no effect.",
          "Bei konstanter Geschwindigkeit ist die Beschleunigung null, also auch die Nettokraft (erstes und zweites Newtonsches Gesetz): Die Kraft der Waage auf die Person ist gleich ihrer Gewichtskraft. Die Waage zeigt nur bei Beschleunigung etwas anderes an; die Geschwindigkeit selbst hat keinen Einfluss.")),
    ],
  });

  add({
    id: "fiz11-asansor-ip", topic: "kuvvet", grade: 11, level: 2,
    vars: {
      m: { values: [2, 4, 5, 10] },
      a: { values: [1, 2, 2.5, 4] },
      up: { values: [0, 1] },
      fast: { values: [0, 1] },
      dir: "if(up == fast, 1, -1)",
      T: "m * (10 + dir * a)",
    },
    answer: "T",
    unit: "N",
    distractors: ["m * (10 - dir * a)", "m * 10", "m * a", "m * (10 + a) * 2"],
    text: T(
      "Bir asansörün tavanına bağlı hafif bir ipin ucunda {m} kg kütleli bir cisim asılıdır. Asansör {if:up|yukarı|aşağı} doğru giderken {a} m/s² büyüklüğündeki ivmeyle {if:fast|hızlanıyor|yavaşlıyor}. İpteki gerilme kuvveti kaç N'dir? (g = 10 m/s²)",
      "An object of mass {m} kg hangs from a light string tied to the ceiling of a lift. The lift is moving {if:up|up|down} and {if:fast|speeding up|slowing down} with an acceleration of magnitude {a} m/s². What is the tension in the string in N? (g = 10 m/s²)",
      "Ein Körper der Masse {m} kg hängt an einem leichten Faden an der Decke eines Aufzugs. Der Aufzug fährt nach {if:up|oben|unten} und wird mit einer Beschleunigung vom Betrag {a} m/s² {if:fast|schneller|langsamer}. Wie groß ist die Fadenkraft in N? (g = 10 m/s²)",
    ),
    // Kurgular: aynı model (ΣF = m·a, T = m(g ± a)); farklı asansör ve cisimler.
    scenarios: [
      {}, // 1: asansör tavanına asılı cisim (ana şablon)
      { // 2: hastane asansöründe serum torbası
        text: T(
          "Bir hastane asansörünün tavanındaki kancaya hafif bir iple, kütlesi {m} kg olan bir serum ve ekipman çantası asılmıştır. Asansör {if:up|yukarı|aşağı} doğru giderken {a} m/s² büyüklüğündeki ivmeyle {if:fast|hızlanıyor|yavaşlıyor}. İpteki gerilme kuvveti kaç N'dir? (g = 10 m/s²)",
          "A {m} kg bag of medical equipment hangs from a hook in the ceiling of a hospital lift on a light string. The lift is moving {if:up|up|down} and {if:fast|speeding up|slowing down} with an acceleration of magnitude {a} m/s². What is the tension in the string in N? (g = 10 m/s²)",
          "Ein Beutel mit medizinischer Ausrüstung der Masse {m} kg hängt an einem leichten Faden an einem Haken an der Decke eines Krankenhausaufzugs. Der Aufzug fährt nach {if:up|oben|unten} und wird mit einer Beschleunigung vom Betrag {a} m/s² {if:fast|schneller|langsamer}. Wie groß ist die Fadenkraft in N? (g = 10 m/s²)",
        ),
      },
      { // 3: panoramik asansörde saksı
        text: T(
          "Bir alışveriş merkezindeki panoramik asansörün kabininde, tavandan ince bir zincirle {m} kg kütleli bir süs saksısı sarkıtılmıştır. Kabin {if:up|yukarı|aşağı} yönde hareket ederken {a} m/s² büyüklüğündeki ivmeyle {if:fast|hızlanıyor|yavaşlıyor}. Zincirdeki gerilme kuvveti kaç N'dir? (g = 10 m/s²)",
          "A {m} kg decorative plant pot hangs from the ceiling of a shopping-centre panoramic lift on a thin chain. The cabin is moving {if:up|up|down} and {if:fast|speeding up|slowing down} with an acceleration of magnitude {a} m/s². What is the tension in the chain in N? (g = 10 m/s²)",
          "In der Kabine eines Panoramaaufzugs in einem Einkaufszentrum hängt ein Zierpflanzentopf der Masse {m} kg an einer dünnen Kette von der Decke. Die Kabine fährt nach {if:up|oben|unten} und wird mit einer Beschleunigung vom Betrag {a} m/s² {if:fast|schneller|langsamer}. Wie groß ist die Kettenkraft in N? (g = 10 m/s²)",
        ),
      },
      { // 4: yük asansöründe lamba
        text: T(
          "Bir depodaki yük asansörünün tavanına, kütlesi {m} kg olan bir aydınlatma armatürü hafif bir halatla asılmıştır. Asansör {if:up|yukarı|aşağı} doğru giderken {a} m/s² büyüklüğündeki ivmeyle {if:fast|hızlanıyor|yavaşlıyor}. Halattaki gerilme kuvveti kaç N'dir? (g = 10 m/s²)",
          "A lighting fixture of mass {m} kg hangs from the ceiling of a warehouse goods lift on a light cable. The lift is moving {if:up|up|down} and {if:fast|speeding up|slowing down} with an acceleration of magnitude {a} m/s². What is the tension in the cable in N? (g = 10 m/s²)",
          "Eine Leuchte der Masse {m} kg hängt an einem leichten Seil an der Decke eines Lastenaufzugs in einem Lager. Der Aufzug fährt nach {if:up|oben|unten} und wird mit einer Beschleunigung vom Betrag {a} m/s² {if:fast|schneller|langsamer}. Wie groß ist die Seilkraft in N? (g = 10 m/s²)",
        ),
      },
      { // 5: otel asansöründe bavul
        text: T(
          "Bir otelin cam asansöründe, kütlesi {m} kg olan bir bavul, kabin tavanındaki bir mandala hafif bir kayışla asılıdır. Asansör {if:up|yukarı|aşağı} doğru giderken {a} m/s² büyüklüğündeki ivmeyle {if:fast|hızlanıyor|yavaşlıyor}. Kayıştaki gerilme kuvveti kaç N'dir? (g = 10 m/s²)",
          "In a hotel's glass lift a suitcase of mass {m} kg is hung from a clip on the cabin ceiling by a light strap. The lift is moving {if:up|up|down} and {if:fast|speeding up|slowing down} with an acceleration of magnitude {a} m/s². What is the tension in the strap in N? (g = 10 m/s²)",
          "Im Glasaufzug eines Hotels hängt ein Koffer der Masse {m} kg an einem leichten Riemen an einer Klammer an der Kabinendecke. Der Aufzug fährt nach {if:up|oben|unten} und wird mit einer Beschleunigung vom Betrag {a} m/s² {if:fast|schneller|langsamer}. Wie groß ist die Riemenkraft in N? (g = 10 m/s²)",
        ),
      },
    ],
  });

  // ===================== 11. SINIF · SERBEST DÜŞME =====================

  add({
    id: "fiz11-serbest-dusme-nsaniye", topic: "hareket", grade: 11, level: 2,
    vars: { n: { min: 2, max: 6 } },
    answer: "5 * (2 * n - 1)",
    unit: "m",
    distractors: ["5 * n * n", "10 * n", "5 * (n - 1) * (n - 1)", "10 * (2 * n - 1)", "5 * (2 * n + 1)"],
    text: T(
      "Yeterince yüksek bir yerden serbest bırakılan bir cisim, hareketinin {n}. saniyesi içinde kaç m yol alır? (Hava direnci önemsiz, g = 10 m/s²)",
      "An object is dropped from a sufficiently high point. How far, in m, does it fall during the {if:n == 2|2nd|{if:n == 3|3rd|{n}th}} second of its motion? (Ignore air resistance, g = 10 m/s²)",
      "Ein Körper wird aus genügend großer Höhe fallen gelassen. Welche Strecke in m legt er während der {n}. Sekunde seiner Bewegung zurück? (Luftwiderstand vernachlässigbar, g = 10 m/s²)",
    ),
    // Kurgular: serbest düşmede ardışık saniyelerde alınan yollar (1 : 3 : 5 …); gezegen, istenen büyüklük ve şekil değişir.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      distractors: ["5 * n * n", "10 * n", "5 * (n - 1) * (n - 1)", "10 * (2 * n - 1)"],
    },
    scenarios: [
      {}, // 1: n. saniyede alınan yol (ana şablon)
      { // 2: Ay yüzeyinde astronotun bıraktığı çekiç (g = 1,6 m/s²)
        vars: { n: { min: 2, max: 5 } },
        answer: "0.8 * (2 * n - 1)",
        decimals: 1,
        distractors: ["0.8 * n * n", "1.6 * n", "0.8 * (n - 1) * (n - 1)", "5 * (2 * n - 1)", "1.6 * (2 * n - 1)"],
        text: T(
          "Ay yüzeyinde bir astronot, yüksek bir kayalığın kenarından bir çekici serbest bırakıyor. Çekiç, hareketinin {n}. saniyesi içinde kaç m yol alır? (Ay'da hava yoktur; g<sub>Ay</sub> = 1,6 m/s²)",
          "On the Moon an astronaut drops a hammer from the edge of a high cliff. How far, in m, does the hammer fall during second number {n} of its motion? (There is no air on the Moon; g<sub>Moon</sub> = 1.6 m/s²)",
          "Auf dem Mond lässt eine Astronautin am Rand einer hohen Klippe einen Hammer fallen. Welche Strecke in m legt er in der {n}. Sekunde seiner Bewegung zurück? (Keine Luft; g<sub>Mond</sub> = 1,6 m/s²)",
        ),
        figure: (v, f) => {
          const s = f.svg(260, 180);
          s.add(f.path("M 20 60 L 120 60 L 120 170", "ln"), f.insan(96, 60, ""), f.rect(124, 66, 10, 6, "obj", 1), f.dashed(129, 76, 129, 160), f.arrow(146, 90, 146, 130, "acc"));
          s.add(f.text(154, 112, "g = 1,6 m/s²", { cls: "mut", size: 10, a: "start" }), f.circle(214, 34, 14, "ln"));
          return s;
        },
        steps: {
          tr: ["İlk t saniyede alınan yol h = ½·g·t² = 0,8·t².", "İlk {n} s: 0,8 · {=n*n} = {=0.8*n*n:1} m; ilk {=n-1} s: 0,8 · {=(n-1)*(n-1)} = {=0.8*(n-1)*(n-1):1} m.", "{n}. saniyedeki yol: {=0.8*n*n:1} − {=0.8*(n-1)*(n-1):1} = {=0.8*(2*n-1):1} m. (Dünya'daki 5·(2n − 1) değeri burada geçerli değildir.)"],
          en: ["Distance in the first t seconds: h = ½·g·t² = 0.8·t².", "First {n} s: 0.8 · {=n*n} = {=0.8*n*n:1} m; first {=n-1} s: 0.8 · {=(n-1)*(n-1)} = {=0.8*(n-1)*(n-1):1} m.", "Distance in second {n}: {=0.8*n*n:1} − {=0.8*(n-1)*(n-1):1} = {=0.8*(2*n-1):1} m. (The Earth value 5·(2n − 1) does not apply here.)"],
          de: ["Weg in den ersten t Sekunden: h = ½·g·t² = 0,8·t².", "Erste {n} s: 0,8 · {=n*n} = {=0.8*n*n:1} m; erste {=n-1} s: 0,8 · {=(n-1)*(n-1)} = {=0.8*(n-1)*(n-1):1} m.", "Weg in der {n}. Sekunde: {=0.8*n*n:1} − {=0.8*(n-1)*(n-1):1} = {=0.8*(2*n-1):1} m. (Der Erdwert 5·(2n − 1) gilt hier nicht.)"],
        },
      },
      { // 3: uçurumdan denize düşen taş; son saniyedeki yol
        vars: { T: { min: 3, max: 7 } },
        answer: "5 * (2 * T - 1)",
        distractors: ["5 * T * T", "10 * T", "5 * (2 * T + 1)", "5 * T * T - 5", "10 * (T - 1)"],
        text: T(
          "Denize bakan bir uçurumun kenarından serbest bırakılan bir taş {T} s sonra suya çarpıyor. Taş, suya çarpmadan önceki son 1 saniyede kaç m yol almıştır? (Hava direnci önemsiz, g = 10 m/s²)",
          "A stone dropped from the edge of a sea cliff hits the water {T} s later. How far, in m, did it fall in the last 1 second before hitting the water? (Ignore air resistance, g = 10 m/s²)",
          "Ein von einer Klippe über dem Meer fallen gelassener Stein trifft nach {T} s auf das Wasser. Welche Strecke in m legt er in der letzten Sekunde vor dem Aufprall zurück? (Luftwiderstand vernachlässigbar, g = 10 m/s²)",
        ),
        figure: (v, f) => {
          const s = f.svg(280, 170);
          s.add(f.path("M 10 30 L 110 30 L 120 80 L 112 150", "ln"), f.su(110, 270, 150), f.circle(136, 36, 5, "obj"), f.dashed(136, 44, 136, 146));
          s.add(f.text(150, 40, "t = 0", { cls: "mut", size: 10, a: "start" }), f.text(150, 140, "t = " + f.$("T") + " s", { cls: "mut", size: 10, a: "start" }), f.rect(130, 108, 12, 36, "liq"), f.text(196, 122, f.t({ tr: "son 1 s: ?", en: "last 1 s: ?", de: "letzte 1 s: ?" }), { size: 10 }));
          return s;
        },
        steps: {
          tr: ["Toplam düşme yüksekliği: 5 · {T}² = {=5*T*T} m.", "İlk {=T-1} saniyede düşülen: 5 · {=T-1}² = {=5*(T-1)*(T-1)} m.", "Son saniyedeki yol: {=5*T*T} − {=5*(T-1)*(T-1)} = {=5*(2*T-1)} m."],
          en: ["Total height fallen: 5 · {T}² = {=5*T*T} m.", "Fallen in the first {=T-1} s: 5 · {=T-1}² = {=5*(T-1)*(T-1)} m.", "Distance in the last second: {=5*T*T} − {=5*(T-1)*(T-1)} = {=5*(2*T-1)} m."],
          de: ["Gesamte Fallhöhe: 5 · {T}² = {=5*T*T} m.", "In den ersten {=T-1} s: 5 · {=T-1}² = {=5*(T-1)*(T-1)} m.", "Weg in der letzten Sekunde: {=5*T*T} − {=5*(T-1)*(T-1)} = {=5*(2*T-1)} m."],
        },
      },
      { // 4: düşme kulesi kapsülü; ölçülen bir saniyelik yoldan saniyenin sırası
        vars: { n: { min: 2, max: 7 }, x: "5 * (2 * n - 1)" },
        answer: "n",
        unit: "",
        distractors: ["n - 1", "n + 1", "x / 5", "2 * n", "n + 2"],
        text: T(
          "Bir düşme kulesinde deney kapsülü serbest bırakılıyor. Kapsülün yanındaki algılayıcılar, kapsülün bırakıldıktan sonraki tam saniyelerden birinin içinde (ör. 2. saniye: t = 1 s ile t = 2 s arası) {x} m yol aldığını ölçüyor. Bu, hareketin kaçıncı saniyesidir? (Hava direnci önemsiz, g = 10 m/s²)",
          "In a drop tower an experiment capsule is released. Sensors show that during one whole second after release (e.g. the 2nd second: between t = 1 s and t = 2 s) the capsule fell {x} m. Which second of the motion was this? (Ignore air resistance, g = 10 m/s²)",
          "In einem Fallturm wird eine Versuchskapsel losgelassen. Sensoren messen, dass sie in einer ganzen Sekunde nach dem Loslassen (z. B. 2. Sekunde: zwischen t = 1 s und t = 2 s) {x} m gefallen ist. Die wievielte Sekunde der Bewegung war das? (Luftwiderstand vernachlässigbar, g = 10 m/s²)",
        ),
        figure: (v, f) => {
          const s = f.svg(240, 190);
          s.add(f.rect(90, 10, 60, 170, "thin"), f.rect(108, 20, 24, 30, "obj", 6), f.ground(60, 180, 180));
          s.add(f.line(150, 90, 166, 90, "thin"), f.line(150, 130, 166, 130, "thin"), f.dimV(176, 90, 130, f.$("x") + " m", false), f.text(84, 110, "1 s", { cls: "mut", size: 10, a: "end" }));
          return s;
        },
        steps: {
          tr: ["n. saniyede alınan yol: x = 5·n² − 5·(n − 1)² = 5·(2n − 1).", "5·(2n − 1) = {x} → 2n − 1 = {=x/5}.", "n = {n}; yani hareketin {n}. saniyesidir."],
          en: ["Distance in second n: x = 5·n² − 5·(n − 1)² = 5·(2n − 1).", "5·(2n − 1) = {x} → 2n − 1 = {=x/5}.", "n = {n}; it is second number {n} of the motion."],
          de: ["Weg in der n-ten Sekunde: x = 5·n² − 5·(n − 1)² = 5·(2n − 1).", "5·(2n − 1) = {x} → 2n − 1 = {=x/5}.", "n = {n}; es ist die {n}. Sekunde der Bewegung."],
        },
      },
      { // 5: helikopterden bırakılan yardım kolisi (paraşüt açılmadan önce); ilk n saniye / n. saniye oranı
        vars: { n: { min: 2, max: 6 } },
        answer: "n * n / (2 * n - 1)",
        unit: "",
        decimals: 2,
        distractors: ["n", "(2 * n - 1) / (n * n)", "n / 2", "n * n / (2 * n + 1)", "2 * n - 1"],
        text: T(
          "Havada asılı duran bir helikopterden bir yardım kolisi serbest bırakılıyor; paraşütü ilk {n} saniyede açılmıyor ve bu sürede hava direnci önemsenmiyor. Kolinin ilk {n} saniyede aldığı toplam yolun, yalnızca {n}. saniyede aldığı yola oranı kaçtır?",
          "A relief parcel is dropped from a hovering helicopter; its parachute stays closed for the first {n} s and air resistance can be ignored during this time. What is the ratio of the total distance fallen in the first {n} s to the distance fallen in second number {n} alone?",
          "Aus einem schwebenden Hubschrauber wird ein Hilfspaket fallen gelassen; der Fallschirm öffnet sich in den ersten {n} s nicht, Luftwiderstand ist vernachlässigbar. Wie groß ist das Verhältnis des Gesamtwegs in den ersten {n} s zum Weg allein in der {n}. Sekunde?",
        ),
        figure: (v, f) => {
          const s = f.svg(240, 170);
          s.add(f.rect(70, 20, 60, 22, "obj", 10), f.line(60, 14, 140, 14), f.line(100, 14, 100, 20), f.line(130, 31, 160, 26));
          s.add(f.rect(94, 60, 12, 10, "obj", 1), f.dashed(100, 72, 100, 160), f.arrow(120, 80, 120, 130, "acc"), f.text(128, 108, "g", { cls: "mut", a: "start" }));
          return s;
        },
        steps: {
          tr: ["İlk {n} saniyede: 5 · {n}² = {=5*n*n} m.", "{n}. saniyede: 5 · (2 · {n} − 1) = {=5*(2*n-1)} m.", "Oran: {=5*n*n} / {=5*(2*n-1)} = {=n*n/(2*n-1):2}. (g sadeleştiği için oran g'ye bağlı değildir.)"],
          en: ["First {n} s: 5 · {n}² = {=5*n*n} m.", "Second {n}: 5 · (2 · {n} − 1) = {=5*(2*n-1)} m.", "Ratio: {=5*n*n} / {=5*(2*n-1)} = {=n*n/(2*n-1):2}. (g cancels, so the ratio does not depend on g.)"],
          de: ["Erste {n} s: 5 · {n}² = {=5*n*n} m.", "{n}. Sekunde: 5 · (2 · {n} − 1) = {=5*(2*n-1)} m.", "Verhältnis: {=5*n*n} / {=5*(2*n-1)} = {=n*n/(2*n-1):2}. (g kürzt sich heraus.)"],
        },
      },
    ],

  });

  add({
    id: "fiz11-serbest-dusme-iki-cisim", topic: "hareket", grade: 11, level: 3,
    vars: {
      d: { values: [1, 2] },
      t: { min: 1, max: 4 },
    },
    answer: "5 * ((t + d) * (t + d) - t * t)",
    unit: "m",
    distractors: ["5 * d * d", "10 * d * t", "5 * (t + d) * (t + d)", "5 * t * t", "10 * d * (t + d)", "5 * (t + d) * (t + d) + 5 * t * t"],
    text: T(
      "Yüksek bir kulenin tepesinden K bilyesi serbest bırakılıyor; {d} saniye sonra aynı noktadan L bilyesi serbest bırakılıyor. L bırakıldıktan {t} saniye sonra (bilyeler henüz yere düşmemişken) iki bilye arasındaki uzaklık kaç m olur? (Hava direnci önemsiz, g = 10 m/s²)",
      "Ball K is dropped from the top of a tall tower; {d} s later ball L is dropped from the same point. How far apart, in m, are the balls {t} s after L is released (before either hits the ground)? (Ignore air resistance, g = 10 m/s²)",
      "Von der Spitze eines hohen Turms wird die Kugel K fallen gelassen, {d} s später vom selben Punkt die Kugel L. Wie weit in m sind die Kugeln {t} s nach dem Loslassen von L voneinander entfernt (bevor eine den Boden erreicht)? (Luftwiderstand vernachlässigbar, g = 10 m/s²)",
    ),
    // Kurgular: aynı noktadan farklı anlarda bırakılan cisimler; aradaki uzaklık, bağıl hız, yere varış ve süre sorulur.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      distractors: ["5 * d * d", "10 * d * t", "5 * (t + d) * (t + d)", "5 * t * t"],
    },
    scenarios: [
      {}, // 1: kuleden iki bilye, aradaki uzaklık (ana şablon)
      { // 2: damlayan musluk; n. damla ayrılırken ilk iki damla arası
        vars: { dt: { values: [0.2, 0.3, 0.5] }, n: { values: [4, 5, 6] } },
        answer: "5 * dt * dt * (2 * n - 3)",
        decimals: 2,
        distractors: ["5 * dt * dt", "5 * dt * dt * (n - 1) * (n - 1)", "5 * dt * dt * (2 * n - 1)", "10 * dt * (n - 1)", "5 * dt * dt * (n - 2) * (n - 2)"],
        text: T(
          "Yüksek bir tavandaki sızdıran bir borudan su damlaları eşit aralıklarla, her {dt} s'de bir serbestçe düşüyor. {n}. damla borudan ayrıldığı anda 1. ve 2. damla arasındaki uzaklık kaç m'dir? (Damlalar henüz yere ulaşmamıştır; hava direnci önemsiz, g = 10 m/s²)",
          "Water drops fall freely from a leaking pipe in a high ceiling at equal intervals, one every {dt} s. At the moment drop number {n} leaves the pipe, how far apart, in m, are drops 1 and 2? (No drop has reached the floor; ignore air resistance, g = 10 m/s²)",
          "Aus einem undichten Rohr an einer hohen Decke fallen Wassertropfen in gleichen Abständen, alle {dt} s einer. Wie weit in m sind Tropfen 1 und 2 voneinander entfernt, wenn Tropfen {n} das Rohr verlässt? (Noch kein Tropfen am Boden; Luftwiderstand vernachlässigbar, g = 10 m/s²)",
        ),
        figure: (v, f) => {
          const s = f.svg(220, 196);
          s.add(f.line(20, 14, 200, 14, "ln thick"), f.rect(96, 14, 16, 10, "obj", 2));
          for (let k = 0; k < v.n; k++) { const y = 30 + 150 * (k * k) / ((v.n - 1) * (v.n - 1)); s.add(f.circle(104, y, 4, k ? "obj" : "liq"), f.text(k % 2 ? 86 : 122, y + 4, String(v.n - k) + ".", { cls: "mut", size: 10, a: k % 2 ? "end" : "start" })); }
          return s;
        },
        steps: {
          tr: ["{n}. damla ayrılırken 1. damla {=(n-1)*dt:2} s, 2. damla {=(n-2)*dt:2} s'dir düşmektedir.", "Düşülen yollar: 5 · {=(n-1)*dt:2}² = {=5*(n-1)*(n-1)*dt*dt:2} m ve 5 · {=(n-2)*dt:2}² = {=5*(n-2)*(n-2)*dt*dt:2} m.", "Aradaki uzaklık: {=5*dt*dt*(2*n-3):2} m."],
          en: ["When drop {n} leaves, drop 1 has fallen for {=(n-1)*dt:2} s and drop 2 for {=(n-2)*dt:2} s.", "Distances fallen: 5 · {=(n-1)*dt:2}² = {=5*(n-1)*(n-1)*dt*dt:2} m and 5 · {=(n-2)*dt:2}² = {=5*(n-2)*(n-2)*dt*dt:2} m.", "Separation: {=5*dt*dt*(2*n-3):2} m."],
          de: ["Wenn Tropfen {n} abreißt, fällt Tropfen 1 seit {=(n-1)*dt:2} s und Tropfen 2 seit {=(n-2)*dt:2} s.", "Fallwege: 5 · {=(n-1)*dt:2}² = {=5*(n-1)*(n-1)*dt*dt:2} m und 5 · {=(n-2)*dt:2}² = {=5*(n-2)*(n-2)*dt*dt:2} m.", "Abstand: {=5*dt*dt*(2*n-3):2} m."],
        },
      },
      { // 3: atlama kulesinden arka arkaya bırakılan iki kum torbası; bağıl hız sabit
        vars: { d: { values: [0.5, 1, 1.5, 2.5] }, t: { min: 1, max: 3 } },
        where: "t != d",
        answer: "10 * d",
        unit: "m/s",
        distractors: ["10 * (t + d)", "10 * t", "5 * d * d", "0", "10 * (2 * t + d)"],
        text: T(
          "Bir atlama kulesinin tepesinden önce K kum torbası, {d} s sonra da aynı noktadan L kum torbası serbest bırakılıyor. L bırakıldıktan {t} s sonra K'nin L'ye göre hızının büyüklüğü kaç m/s'dir? (Torbalar henüz suya ulaşmamıştır; hava direnci önemsiz, g = 10 m/s²)",
          "From the top of a diving tower sandbag K is dropped, and {d} s later sandbag L is dropped from the same point. What is the magnitude of K's velocity relative to L, in m/s, {t} s after L is released? (Neither bag has reached the water; ignore air resistance, g = 10 m/s²)",
          "Von einem Sprungturm wird zuerst der Sandsack K, {d} s später vom selben Punkt der Sandsack L fallen gelassen. Wie groß ist der Betrag der Geschwindigkeit von K relativ zu L in m/s, {t} s nachdem L losgelassen wurde? (Noch keiner im Wasser; Luftwiderstand vernachlässigbar, g = 10 m/s²)",
        ),
        figure: (v, f) => {
          const s = f.svg(240, 190);
          s.add(f.line(20, 24, 120, 24, "ln thick"), f.line(110, 24, 110, 180, "thin"), f.su(120, 230, 180));
          s.add(f.rect(150, 100, 12, 14, "obj", 2), f.text(170, 110, "K", { a: "start" }), f.rect(150, 40, 12, 14, "liq", 2), f.text(170, 50, "L", { a: "start" }), f.arrow(200, 60, 200, 100, "acc"), f.text(210, 84, "g", { cls: "mut", a: "start" }));
          return s;
        },
        steps: {
          tr: ["L bırakıldıktan {t} s sonra: v_K = 10 · {=t+d} = {=10*(t+d)} m/s, v_L = 10 · {t} = {=10*t} m/s (ikisi de aşağı).", "K'nin L'ye göre hızı: {=10*(t+d)} − {=10*t} = {=10*d} m/s.", "İkisinin ivmesi aynı olduğu için bağıl hız zamanla değişmez; her an 10 · {d} = {=10*d} m/s'dir."],
          en: ["{t} s after L is released: v_K = 10 · {=t+d} = {=10*(t+d)} m/s, v_L = 10 · {t} = {=10*t} m/s (both downwards).", "Velocity of K relative to L: {=10*(t+d)} − {=10*t} = {=10*d} m/s.", "Both have the same acceleration, so the relative velocity does not change; it is always 10 · {d} = {=10*d} m/s."],
          de: ["{t} s nach dem Loslassen von L: v_K = 10 · {=t+d} = {=10*(t+d)} m/s, v_L = 10 · {t} = {=10*t} m/s (beide nach unten).", "Geschwindigkeit von K relativ zu L: {=10*(t+d)} − {=10*t} = {=10*d} m/s.", "Gleiche Beschleunigung, daher bleibt die Relativgeschwindigkeit konstant: stets 10 · {d} = {=10*d} m/s."],
        },
      },
      { // 4: inşaattan arka arkaya düşen iki cıvata; ilki yere çarptığında ikincinin yüksekliği
        vars: { T: { values: [3, 4, 5, 6] }, d: { values: [1, 2] }, H: "5 * T * T" },
        where: ["T > d", "T != 2 * d"],
        answer: "H - 5 * (T - d) * (T - d)",
        distractors: ["5 * d * d", "H - 5 * d * d", "5 * (T - d) * (T - d)", "10 * d * T", "H / 2"],
        text: T(
          "Yüksekliği {H} m olan bir inşaatın tepesinden bir cıvata düşüyor; {d} s sonra aynı noktadan ikinci bir cıvata düşüyor. Birinci cıvata yere çarptığı anda ikinci cıvata yerden kaç m yüksektedir? (Hava direnci önemsiz, g = 10 m/s²)",
          "A bolt falls from the top of a building site {H} m high; {d} s later a second bolt falls from the same point. At the moment the first bolt hits the ground, how high above the ground, in m, is the second bolt? (Ignore air resistance, g = 10 m/s²)",
          "Von der Spitze einer {H} m hohen Baustelle fällt eine Schraube; {d} s später fällt eine zweite vom selben Punkt. In welcher Höhe in m über dem Boden ist die zweite Schraube, wenn die erste aufschlägt? (Luftwiderstand vernachlässigbar, g = 10 m/s²)",
        ),
        figure: (v, f) => {
          const s = f.svg(260, 190);
          s.add(f.rect(40, 20, 70, 160, "thin"), f.line(40, 50, 110, 50, "thin"), f.line(40, 90, 110, 90, "thin"), f.line(40, 130, 110, 130, "thin"), f.ground(20, 240, 180));
          s.add(f.line(110, 20, 140, 20, "ln thick"), f.dot(130, 172, 4), f.dot(130, 70, 4), f.text(140, 74, "?", { cls: "b", a: "start" }), f.dimV(200, 20, 180, f.$("H") + " m", false));
          return s;
        },
        steps: {
          tr: ["Birinci cıvatanın düşme süresi: {H} = 5 · t² → t = {T} s.", "Bu anda ikinci cıvata {=T-d} s'dir düşmektedir ve 5 · {=T-d}² = {=5*(T-d)*(T-d)} m düşmüştür.", "Yerden yüksekliği: {H} − {=5*(T-d)*(T-d)} = {=H-5*(T-d)*(T-d)} m."],
          en: ["Fall time of the first bolt: {H} = 5 · t² → t = {T} s.", "The second bolt has then been falling for {=T-d} s and has fallen 5 · {=T-d}² = {=5*(T-d)*(T-d)} m.", "Height above ground: {H} − {=5*(T-d)*(T-d)} = {=H-5*(T-d)*(T-d)} m."],
          de: ["Fallzeit der ersten Schraube: {H} = 5 · t² → t = {T} s.", "Die zweite fällt dann seit {=T-d} s und ist 5 · {=T-d}² = {=5*(T-d)*(T-d)} m gefallen.", "Höhe über dem Boden: {H} − {=5*(T-d)*(T-d)} = {=H-5*(T-d)*(T-d)} m."],
        },
      },
      { // 5: uçaktan arka arkaya atlayan iki paraşütçü (paraşüt açılmadan önce); uzaklığın x olduğu an
        vars: { d: { values: [1, 2] }, t: { min: 2, max: 6 }, x: "5 * (2 * t * d + d * d)" },
        answer: "t",
        unit: "s",
        distractors: ["t + d", "x / (5 * d)", "t - 1", "2 * t", "t + 2 * d"],
        where: "t != d",
        text: T(
          "Yatay uçan bir uçaktan iki paraşütçü {d} s arayla atlıyor. Paraşütler açılmadan önceki bölümde düşey harekette hava direnci önemsenmiyor. İkinci paraşütçü atladıktan kaç saniye sonra paraşütçüler arasındaki düşey uzaklık {x} m olur? (g = 10 m/s²)",
          "Two skydivers jump from a horizontally flying plane {d} s apart. Before the parachutes open, air resistance on the vertical motion is ignored. How many seconds after the second skydiver jumps is the vertical distance between them {x} m? (g = 10 m/s²)",
          "Zwei Fallschirmspringer springen im Abstand von {d} s aus einem waagerecht fliegenden Flugzeug. Vor dem Öffnen der Schirme wird der Luftwiderstand in der Senkrechten vernachlässigt. Wie viele Sekunden nach dem Sprung des zweiten beträgt der senkrechte Abstand {x} m? (g = 10 m/s²)",
        ),
        figure: (v, f) => {
          const s = f.svg(260, 180);
          s.add(f.rect(40, 20, 120, 16, "obj", 8), f.line(80, 28, 120, 28, "thin"), f.bulut(170, 165));
          s.add(f.insan(80, 150, ""), f.text(96, 116, "1", { cls: "mut", a: "start" }), f.insan(130, 90, ""), f.text(146, 56, "2", { cls: "mut", a: "start" }), f.dimV(210, 52, 112, f.$("x") + " m", false));
          return s;
        },
        steps: {
          tr: ["İkinci atladıktan t s sonra: birinci 5·(t + {d})², ikinci 5·t² düşmüştür.", "Aradaki uzaklık: 5·(t + {d})² − 5·t² = 5·(2·{d}·t + {=d*d}) = {=10*d}·t + {=5*d*d}.", "{=10*d}·t + {=5*d*d} = {x} → t = {t} s."],
          en: ["t s after the second jump: the first has fallen 5·(t + {d})², the second 5·t².", "Separation: 5·(t + {d})² − 5·t² = 5·(2·{d}·t + {=d*d}) = {=10*d}·t + {=5*d*d}.", "{=10*d}·t + {=5*d*d} = {x} → t = {t} s."],
          de: ["t s nach dem zweiten Sprung: der erste ist 5·(t + {d})², der zweite 5·t² gefallen.", "Abstand: 5·(t + {d})² − 5·t² = 5·(2·{d}·t + {=d*d}) = {=10*d}·t + {=5*d*d}.", "{=10*d}·t + {=5*d*d} = {x} → t = {t} s."],
        },
      },
    ],

  });

  // ===================== 11. SINIF · ATIŞLAR =====================

  add({
    id: "fiz11-asagi-atis-hiz", topic: "atis", grade: 11, level: 2,
    vars: {
      v0: { values: [5, 10, 15, 20] },
      t: { values: [1, 2, 3, 4] },
      h: "v0 * t + 5 * t * t",
    },
    answer: "v0 + 10 * t",
    unit: "m/s",
    decimals: 1,
    distractors: ["sqrt(20 * h)", "v0 + sqrt(20 * h)", "10 * t", "sqrt(v0 * v0 + 10 * h)"],
    text: T(
      "Yerden {h} m yükseklikten düşey doğrultuda aşağı doğru {v0} m/s süratle atılan bir top yere kaç m/s süratle çarpar? (Hava direnci önemsiz, g = 10 m/s²)",
      "A ball is thrown vertically downwards at {v0} m/s from a height of {h} m. At what speed, in m/s, does it hit the ground? (Ignore air resistance, g = 10 m/s²)",
      "Ein Ball wird aus {h} m Höhe mit {v0} m/s senkrecht nach unten geworfen. Mit welcher Geschwindigkeit in m/s trifft er auf den Boden? (Luftwiderstand vernachlässigbar, g = 10 m/s²)",
    ),
    // Kurgular: düşey aşağı (ve yukarı) atış; derinlik, süre, iki atış arasındaki süre farkı ve ortalama sürat sorulur.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      decimals: undefined,
    },
    scenarios: [
      {}, // 1: yükseklikten aşağı atılan top, çarpma sürati (ana şablon)
      { // 2: kuyuya aşağı atılan taş; kuyu derinliği
        vars: { v0: { values: [2, 3, 4, 5] }, t: { values: [1, 1.5, 2, 2.5, 3] }, h: "v0 * t + 5 * t * t" },
        answer: "h", unit: "m", decimals: 2,
        distractors: ["5 * t * t", "v0 * t", "v0 * t + 10 * t * t", "(v0 + 10 * t) * t", "v0 + 10 * t"],
        text: T(
          "Bir çocuk, kuru bir kuyunun ağzından bir taşı düşey aşağı doğru {v0} m/s süratle atıyor; taş {t} s sonra kuyunun dibine çarpıyor. Kuyunun derinliği kaç m'dir? (Sesin yayılma süresi ve hava direnci önemsiz, g = 10 m/s²)",
          "A child throws a stone vertically downwards at {v0} m/s from the mouth of a dry well; it hits the bottom {t} s later. How deep is the well, in m? (Ignore the travel time of sound and air resistance, g = 10 m/s²)",
          "Ein Kind wirft einen Stein mit {v0} m/s senkrecht nach unten in einen trockenen Brunnen; er trifft nach {t} s den Boden. Wie tief ist der Brunnen in m? (Schalllaufzeit und Luftwiderstand vernachlässigbar, g = 10 m/s²)",
        ),
        figure: (v, f) => {
          const s = f.svg(220, 196);
          s.add(f.ground(10, 70, 50), f.ground(150, 210, 50), f.line(70, 50, 70, 184), f.line(150, 50, 150, 184), f.line(70, 184, 150, 184), f.insan(40, 50, ""), f.circle(100, 62, 5, "obj"), f.arrow(100, 70, 100, 98, "acc"), f.dimV(180, 50, 184, "?", false));
          return s;
        },
        steps: {
          tr: ["Aşağı yön +: x = υ₀·t + ½·g·t².", "x = {v0} · {t} + 5 · {t}² = {=v0*t:2} + {=5*t*t:2}.", "Derinlik {=h:2} m."],
          en: ["Downwards +: x = υ₀·t + ½·g·t².", "x = {v0} · {t} + 5 · {t}² = {=v0*t:2} + {=5*t*t:2}.", "Depth {=h:2} m."],
          de: ["Nach unten +: x = υ₀·t + ½·g·t².", "x = {v0} · {t} + 5 · {t}² = {=v0*t:2} + {=5*t*t:2}.", "Tiefe {=h:2} m."],
        },
      },
      { // 3: köprüden nehre aşağı atılan anahtarlık; düşme süresi
        vars: { v0: { values: [5, 10, 15] }, t: { values: [1, 2, 3] }, h: "v0 * t + 5 * t * t" },
        answer: "t", unit: "s",
        distractors: ["sqrt(h / 5)", "h / v0", "2 * t", "h / (v0 + 20)", "t + 1"],
        decimals: 1,
        text: T(
          "Su yüzeyinden {h} m yükseklikteki bir köprüden bir anahtarlık düşey aşağı doğru {v0} m/s süratle atılıyor. Anahtarlık atıldıktan kaç saniye sonra suya çarpar? (Hava direnci önemsiz, g = 10 m/s²)",
          "A key ring is thrown vertically downwards at {v0} m/s from a bridge {h} m above the water. After how many seconds does it hit the water? (Ignore air resistance, g = 10 m/s²)",
          "Ein Schlüsselbund wird von einer {h} m über dem Wasser liegenden Brücke mit {v0} m/s senkrecht nach unten geworfen. Nach wie vielen Sekunden trifft er auf das Wasser? (Luftwiderstand vernachlässigbar, g = 10 m/s²)",
        ),
        figure: (v, f) => {
          const s = f.svg(280, 170);
          s.add(f.rect(20, 30, 240, 12, "obj"), f.line(60, 42, 60, 150), f.line(220, 42, 220, 150), f.su(10, 270, 150), f.dot(140, 50, 4), f.arrow(140, 58, 140, 90, "acc"), f.text(148, 78, f.$("v0") + " m/s", { cls: "mut", size: 10, a: "start" }), f.dimV(244, 42, 150, f.$("h") + " m", false));
          return s;
        },
        steps: {
          tr: ["Aşağı yön +: {h} = {v0}·t + 5·t².", "5·t² + {v0}·t − {h} = 0 → t = (−{v0} + √({=v0*v0} + {=20*h})) / 10.", "t = {t} s."],
          en: ["Downwards +: {h} = {v0}·t + 5·t².", "5·t² + {v0}·t − {h} = 0 → t = (−{v0} + √({=v0*v0} + {=20*h})) / 10.", "t = {t} s."],
          de: ["Nach unten +: {h} = {v0}·t + 5·t².", "5·t² + {v0}·t − {h} = 0 → t = (−{v0} + √({=v0*v0} + {=20*h})) / 10.", "t = {t} s."],
        },
      },
      { // 4: kayalıktaki iki çocuk; biri yukarı biri aşağı aynı süratle atar, suya çarpma süreleri farkı
        vars: { v0: { values: [5, 10, 15, 20] }, t: { values: [1, 2, 3] }, h: "v0 * t + 5 * t * t" },
        answer: "2 * v0 / 10", unit: "s", decimals: 1,
        distractors: ["0", "v0 / 10", "4 * v0 / 10", "t", "2 * t"],
        where: ["t != v0 / 5", "2 * t != v0 / 5", "t != v0 / 10", "2 * t != v0 / 10"],
        text: T(
          "Deniz yüzeyinden {h} m yükseklikteki bir kayalığın kenarında duran iki çocuktan biri bir taşı düşey yukarı, diğeri aynı anda başka bir taşı düşey aşağı doğru aynı {v0} m/s süratle atıyor. İki taşın suya çarpma anları arasında kaç saniye fark vardır? (Hava direnci önemsiz, g = 10 m/s²)",
          "Two children stand at the edge of a rock {h} m above the sea. At the same moment one throws a stone vertically upwards and the other throws another stone vertically downwards, both at {v0} m/s. How many seconds apart do the stones hit the water? (Ignore air resistance, g = 10 m/s²)",
          "Zwei Kinder stehen am Rand eines {h} m über dem Meer liegenden Felsens. Gleichzeitig wirft eines einen Stein senkrecht nach oben, das andere einen Stein senkrecht nach unten, beide mit {v0} m/s. Mit wie vielen Sekunden Abstand treffen die Steine auf das Wasser? (Luftwiderstand vernachlässigbar, g = 10 m/s²)",
        ),
        figure: (v, f) => {
          const s = f.svg(280, 170);
          s.add(f.path("M 10 54 L 120 54 L 126 160", "ln"), f.su(126, 270, 160), f.insan(80, 54, ""), f.insan(110, 54, ""), f.dot(140, 40, 4), f.arrow(140, 34, 140, 14, "acc", 6), f.dot(160, 58, 4), f.arrow(160, 64, 160, 88, "acc", 6), f.dimV(240, 54, 160, f.$("h") + " m", false));
          return s;
        },
        steps: {
          tr: ["Yukarı atılan taş, çıkıp atıldığı seviyeye {=2*v0/10:1} s sonra (2υ₀ / g) aşağı yönde {v0} m/s süratle geri döner.", "Bu andan sonra hareketi, aşağı atılan taşın hareketinin aynısıdır.", "Fark yalnız bu gidiş-dönüş süresidir: 2 · {v0} / 10 = {=2*v0/10:1} s (yükseklikten bağımsız)."],
          en: ["The stone thrown up returns to its launch level after 2υ₀ / g = {=2*v0/10:1} s, moving down at {v0} m/s.", "From then on its motion is identical to that of the stone thrown down.", "The difference is just this up-and-back time: 2 · {v0} / 10 = {=2*v0/10:1} s (independent of the height)."],
          de: ["Der nach oben geworfene Stein kehrt nach 2υ₀ / g = {=2*v0/10:1} s mit {v0} m/s nach unten zur Abwurfhöhe zurück.", "Danach bewegt er sich genau wie der nach unten geworfene Stein.", "Der Unterschied ist nur diese Hin- und Rückzeit: 2 · {v0} / 10 = {=2*v0/10:1} s (unabhängig von der Höhe)."],
        },
      },
      { // 5: asansör boşluğuna aşağı atılan eldiven; düşüş boyunca ortalama sürat
        vars: { v0: { values: [2, 4, 5, 6] }, t: { values: [1, 2, 3] }, h: "v0 * t + 5 * t * t" },
        answer: "v0 + 5 * t", unit: "m/s",
        distractors: ["v0 + 10 * t", "(v0 + 10 * t) / 2", "10 * t / 2", "h / (2 * t)", "v0"],
        where: "v0 != 5 * t",
        text: T(
          "Bir bakım görevlisi, boş bir asansör boşluğunda bir eldiveni düşey aşağı doğru {v0} m/s süratle atıyor; eldiven {t} s sonra boşluğun dibine çarpıyor. Eldivenin bu düşüş boyunca ortalama sürati kaç m/s'dir? (Hava direnci önemsiz, g = 10 m/s²)",
          "A maintenance worker throws a glove vertically downwards at {v0} m/s into an empty lift shaft; it hits the bottom {t} s later. What is the glove's average speed during the fall, in m/s? (Ignore air resistance, g = 10 m/s²)",
          "Ein Techniker wirft einen Handschuh mit {v0} m/s senkrecht nach unten in einen leeren Aufzugsschacht; er trifft nach {t} s den Boden. Wie groß ist die Durchschnittsgeschwindigkeit während des Falls in m/s? (Luftwiderstand vernachlässigbar, g = 10 m/s²)",
        ),
        figure: (v, f) => {
          const s = f.svg(200, 190);
          s.add(f.rect(60, 20, 80, 160, "thin"), f.line(60, 40, 140, 40, "thin"), f.dot(100, 52, 4), f.arrow(100, 60, 100, 92, "acc"), f.text(108, 80, f.$("v0") + " m/s", { cls: "mut", size: 10, a: "start" }), f.text(100, 174, "t = " + f.$("t") + " s", { cls: "mut", size: 10 }));
          return s;
        },
        steps: {
          tr: ["Düşüş yolu: x = {v0} · {t} + 5 · {t}² = {h} m.", "Ortalama sürat = yol / süre = {h} / {t}.", "= {=v0+5*t} m/s (sabit ivmede ilk ve son hızın ortalaması: ({v0} + {=v0+10*t}) / 2)."],
          en: ["Distance fallen: x = {v0} · {t} + 5 · {t}² = {h} m.", "Average speed = distance / time = {h} / {t}.", "= {=v0+5*t} m/s (for constant acceleration the mean of initial and final speed: ({v0} + {=v0+10*t}) / 2)."],
          de: ["Fallweg: x = {v0} · {t} + 5 · {t}² = {h} m.", "Durchschnittsgeschwindigkeit = Weg / Zeit = {h} / {t}.", "= {=v0+5*t} m/s (bei konstanter Beschleunigung Mittel aus Anfangs- und Endgeschwindigkeit: ({v0} + {=v0+10*t}) / 2)."],
        },
      },
    ],

  });

  add({
    id: "fiz11-yatay-atis-carpma", topic: "atis", grade: 11, level: 3,
    vars: {
      s: { values: [1, 2, 3, 4, 5, 6, 7, 8] },
      t: "pick(s, 2, 4, 3, 1, 2, 3, 4, 2)",
      v0: "pick(s, 15, 30, 40, 24, 21, 16, 9, 48)",
      h: "5 * t * t",
    },
    answer: "sqrt(v0 * v0 + 100 * t * t)",
    unit: "m/s",
    distractors: ["v0 + 10 * t", "10 * t", "v0", "sqrt(v0 * v0 + 10 * h)"],
    text: T(
      "Yerden {h} m yükseklikten {v0} m/s süratle yatay olarak atılan bir cisim yere kaç m/s süratle çarpar? (Hava direnci önemsiz, g = 10 m/s²)",
      "An object is thrown horizontally at {v0} m/s from a height of {h} m. At what speed, in m/s, does it hit the ground? (Ignore air resistance, g = 10 m/s²)",
      "Ein Körper wird aus {h} m Höhe mit {v0} m/s waagerecht geworfen. Mit welcher Geschwindigkeit in m/s trifft er auf den Boden? (Luftwiderstand vernachlässigbar, g = 10 m/s²)",
    ),
    // Kurgular: yatay atışta hız bileşenleri; çarpma sürati, açı, kuştan bırakılan cevizde ilk hız ve uçuş sırasındaki sürat.
    scenarios: [
      {}, // 1: yükseklikten yatay atılan cisim, çarpma sürati (ana şablon)
      { // 2: masa tenisi topu masadan yatay çıkıyor
        vars: { t: { values: [0.4, 0.5] }, h: "5 * t * t", v0: { values: [2, 3, 4, 5, 6] } },
        answer: "sqrt(v0 * v0 + 100 * t * t)", decimals: 1,
        distractors: ["v0 + 10 * t", "10 * t", "v0", "sqrt(v0 * v0 + 10 * h)", "sqrt(v0 * v0 - 100 * t * t)"],
        where: "v0 != 10 * t",
        text: T(
          "Bir masa tenisi topu, yerden {h} m yükseklikteki masanın kenarından {v0} m/s süratle yatay olarak çıkıyor. Top yere kaç m/s süratle çarpar? (Hava direnci ve topun dönmesi önemsiz, g = 10 m/s²)",
          "A table-tennis ball leaves the edge of a table {h} m high horizontally at {v0} m/s. At what speed, in m/s, does it hit the floor? (Ignore air resistance and spin, g = 10 m/s²)",
          "Ein Tischtennisball verlässt die Kante der {h} m hohen Platte waagerecht mit {v0} m/s. Mit welcher Geschwindigkeit in m/s trifft er auf den Boden? (Luftwiderstand und Drall vernachlässigbar, g = 10 m/s²)",
        ),
        figure: (v, f) => {
          const s = f.svg(300, 140);
          s.add(f.rect(20, 50, 130, 6, "obj"), f.line(80, 50, 80, 36, "thin"), f.line(30, 56, 30, 120), f.line(140, 56, 140, 120), f.ground(10, 290, 120), f.circle(154, 44, 4), f.path("M 158 44 Q 210 48 236 118", "dash"), f.dimV(270, 50, 120, f.$("h") + " m", true));
          return s;
        },
        steps: {
          tr: ["Düşme süresi: {h} = 5·t² → t = {t} s.", "υx = {v0} m/s, υy = 10 · {t} = {=10*t} m/s.", "υ = √({v0}² + {=10*t}²) = {=sqrt(v0*v0+100*t*t):1} m/s."],
          en: ["Fall time: {h} = 5·t² → t = {t} s.", "υx = {v0} m/s, υy = 10 · {t} = {=10*t} m/s.", "υ = √({v0}² + {=10*t}²) = {=sqrt(v0*v0+100*t*t):1} m/s."],
          de: ["Fallzeit: {h} = 5·t² → t = {t} s.", "υx = {v0} m/s, υy = 10 · {t} = {=10*t} m/s.", "υ = √({v0}² + {=10*t}²) = {=sqrt(v0*v0+100*t*t):1} m/s."],
        },
      },
      { // 3: baraj savağından yatay fışkıran su; çarpma açısının tanjantı
        vars: { t: { values: [1, 2, 3] }, h: "5 * t * t", v0: { values: [4, 5, 8, 10, 15, 20] } },
        answer: "10 * t / v0", unit: "", decimals: 2,
        distractors: ["v0 / (10 * t)", "h / (v0 * t)", "5 * t / v0", "10 * t / (v0 + 10 * t)", "t / v0"],
        where: ["v0 != 10 * t", "v0 != 5 * t"],
        text: T(
          "Bir barajın savağından su, {v0} m/s süratle yatay olarak fışkırıyor ve {h} m aşağıdaki yatay beton zemine çarpıyor. Suyun zemine çarptığı anda hızının yatayla yaptığı α açısının tanjantı (tan α) kaçtır? (Hava direnci önemsiz, g = 10 m/s²)",
          "Water shoots horizontally out of a dam spillway at {v0} m/s and strikes the level concrete floor {h} m below. At impact, what is the tangent of the angle α between the water's velocity and the horizontal (tan α)? (Ignore air resistance, g = 10 m/s²)",
          "Wasser schießt mit {v0} m/s waagerecht aus dem Überlauf eines Damms und trifft {h} m tiefer auf den ebenen Betonboden. Wie groß ist beim Auftreffen der Tangens des Winkels α zwischen Geschwindigkeit und Waagerechter (tan α)? (Luftwiderstand vernachlässigbar, g = 10 m/s²)",
        ),
        figure: (v, f) => {
          const s = f.svg(300, 160);
          s.add(f.poly([[10, 20], [90, 20], [110, 140], [10, 140]], "thin"), f.ground(110, 290, 140), f.path("M 92 26 Q 170 30 210 138", "acc"), f.line(210, 138, 260, 138, "thin"), f.text(232, 128, "α", { size: 11 }), f.dimV(120, 26, 140, f.$("h") + " m", true));
          return s;
        },
        steps: {
          tr: ["Düşme süresi: {h} = 5·t² → t = {t} s.", "Çarpmada υx = {v0} m/s, υy = 10 · {t} = {=10*t} m/s.", "tan α = υy / υx = {=10*t} / {v0} = {=10*t/v0:2}."],
          en: ["Fall time: {h} = 5·t² → t = {t} s.", "At impact υx = {v0} m/s, υy = 10 · {t} = {=10*t} m/s.", "tan α = υy / υx = {=10*t} / {v0} = {=10*t/v0:2}."],
          de: ["Fallzeit: {h} = 5·t² → t = {t} s.", "Beim Auftreffen υx = {v0} m/s, υy = 10 · {t} = {=10*t} m/s.", "tan α = υy / υx = {=10*t} / {v0} = {=10*t/v0:2}."],
        },
      },
      { // 4: yatay uçan kuşun bıraktığı ceviz; kuşun sürati
        vars: { s: { values: [1, 2, 3, 4, 5, 6, 7, 8] }, t: "pick(s, 2, 4, 3, 1, 2, 3, 4, 2)", v0: "pick(s, 15, 30, 40, 24, 21, 16, 9, 48)", h: "5 * t * t", vc: "sqrt(v0 * v0 + 100 * t * t)" },
        answer: "v0", unit: "m/s",
        distractors: ["vc - 10 * t", "vc", "10 * t", "sqrt(vc * vc + 100 * t * t)", "vc / 2"],
        where: "v0 != 10 * t",
        text: T(
          "Yerden {h} m yükseklikte sabit süratle yatay uçan bir karga, gagasındaki cevizi bırakıyor. Ceviz yere {vc} m/s süratle çarptığına göre karganın sürati kaç m/s'dir? (Hava direnci önemsiz, g = 10 m/s²)",
          "A crow flying horizontally at constant speed {h} m above the ground lets go of a walnut in its beak. The walnut hits the ground at {vc} m/s. What is the crow's speed, in m/s? (Ignore air resistance, g = 10 m/s²)",
          "Eine Krähe fliegt in {h} m Höhe mit konstanter Geschwindigkeit waagerecht und lässt eine Walnuss aus dem Schnabel fallen. Die Nuss trifft mit {vc} m/s auf den Boden. Wie schnell fliegt die Krähe in m/s? (Luftwiderstand vernachlässigbar, g = 10 m/s²)",
        ),
        figure: (v, f) => {
          const s = f.svg(300, 160);
          s.add(f.ground(10, 290, 140), f.path("M 40 30 q 14 -12 28 0 q -14 -4 -28 0 z", "obj"), f.path("M 54 26 l -10 -10 M 54 26 l 10 -10", "ln"), f.arrow(76, 26, 110, 26, "acc"), f.circle(54, 38, 3, "obj"), f.path("M 54 42 Q 140 46 190 138", "dash"), f.dimV(24, 30, 140, f.$("h") + " m", false));
          return s;
        },
        steps: {
          tr: ["Ceviz bırakıldığı anda karganın yatay hızına sahiptir; düşeyde ilk hızı sıfırdır.", "Düşme süresi {h} = 5·t² → t = {t} s; çarpmada υy = {=10*t} m/s.", "υx = √({vc}² − {=10*t}²) = √{=v0*v0} = {v0} m/s; bu karganın süratidir."],
          en: ["When released, the walnut has the crow's horizontal velocity and no vertical velocity.", "Fall time {h} = 5·t² → t = {t} s; at impact υy = {=10*t} m/s.", "υx = √({vc}² − {=10*t}²) = √{=v0*v0} = {v0} m/s, the crow's speed."],
          de: ["Beim Loslassen hat die Nuss die waagerechte Geschwindigkeit der Krähe und keine senkrechte.", "Fallzeit {h} = 5·t² → t = {t} s; beim Aufprall υy = {=10*t} m/s.", "υx = √({vc}² − {=10*t}²) = √{=v0*v0} = {v0} m/s, die Geschwindigkeit der Krähe."],
        },
      },
      { // 5: rampadan yatay sıçrayan gösteri motosikleti; havadayken belli andaki sürat
        vars: { s: { values: [1, 2, 3, 4] }, v0: "pick(s, 15, 20, 24, 30)", t1: "pick(s, 2, 1.5, 1, 4)", t: { values: [5] }, h: "5 * t * t" },
        answer: "sqrt(v0 * v0 + 100 * t1 * t1)",
        distractors: ["v0 + 10 * t1", "v0", "10 * t1", "sqrt(v0 * v0 + 100 * t * t)", "sqrt(v0 * v0 + 50 * t1 * t1)"],
        text: T(
          "Bir gösteride motosikletli, zeminden {h} m yükseklikteki bir rampanın ucundan {v0} m/s süratle yatay olarak havalanıyor. Motosiklet rampadan ayrıldıktan {t1} s sonra (henüz havadayken) kaç m/s süratle hareket etmektedir? (Motosikleti nokta cisim kabul ediniz; hava direnci önemsiz, g = 10 m/s²)",
          "In a show, a motorcyclist leaves the end of a ramp {h} m above the ground horizontally at {v0} m/s. What is the speed of the motorbike {t1} s after leaving the ramp (still in the air), in m/s? (Treat it as a point; ignore air resistance, g = 10 m/s²)",
          "Bei einer Show verlässt ein Motorradfahrer das Ende einer {h} m hohen Rampe waagerecht mit {v0} m/s. Wie schnell ist das Motorrad {t1} s nach dem Absprung (noch in der Luft) in m/s? (Als Massenpunkt; Luftwiderstand vernachlässigbar, g = 10 m/s²)",
        ),
        figure: (v, f) => {
          const s = f.svg(320, 170);
          s.add(f.poly([[10, 150], [100, 40], [100, 150]], "thin"), f.ground(100, 310, 150), f.circle(96, 34, 5), f.circle(112, 34, 5), f.line(96, 34, 112, 34, "ln thick"), f.path("M 112 30 Q 220 40 280 148", "dash"), f.dot(180, 52, 3), f.text(186, 46, "t = " + f.$("t1") + " s", { cls: "mut", size: 10, a: "start" }), f.dimV(300, 40, 150, f.$("h") + " m", true));
          return s;
        },
        steps: {
          tr: ["Yatay hız değişmez: υx = {v0} m/s.", "Düşey hız {t1} s sonra: υy = 10 · {t1} = {=10*t1} m/s.", "υ = √({v0}² + {=10*t1}²) = {=sqrt(v0*v0+100*t1*t1)} m/s."],
          en: ["The horizontal velocity is unchanged: υx = {v0} m/s.", "Vertical velocity after {t1} s: υy = 10 · {t1} = {=10*t1} m/s.", "υ = √({v0}² + {=10*t1}²) = {=sqrt(v0*v0+100*t1*t1)} m/s."],
          de: ["Die waagerechte Geschwindigkeit bleibt: υx = {v0} m/s.", "Senkrechte Geschwindigkeit nach {t1} s: υy = 10 · {t1} = {=10*t1} m/s.", "υ = √({v0}² + {=10*t1}²) = {=sqrt(v0*v0+100*t1*t1)} m/s."],
        },
      },
    ],

  });

  add({
    id: "fiz11-egik-atis-tepe-hiz", topic: "atis", grade: 11, level: 2,
    vars: {
      s: { values: [1, 2] },
      ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)",
      v0: { values: [10, 20, 25, 30, 40, 50] },
    },
    answer: "v0 * cs",
    unit: "m/s",
    distractors: ["0", "v0", "v0 * sn", "v0 / 2"],
    text: withTrig(T(
      "Yatay zeminden, yatayla {ang}° açı yapacak biçimde {v0} m/s süratle atılan bir cisim, yörüngesinin tepe noktasından kaç m/s süratle geçer? (Hava direnci önemsiz)",
      "An object is launched from level ground at {v0} m/s at {ang}° above the horizontal. At what speed, in m/s, does it pass the highest point of its path? (Ignore air resistance)",
      "Ein Körper wird vom ebenen Boden mit {v0} m/s unter {ang}° zur Waagerechten abgeworfen. Mit welcher Geschwindigkeit in m/s durchläuft er den höchsten Punkt seiner Bahn? (Luftwiderstand vernachlässigbar)",
    )),
    // Kurgular: eğik atışta yatay bileşenin korunması; tepe sürati, kinetik enerji oranı, tepe süratinden ilk hız ve belli andaki sürat.
    scenarios: [
      {}, // 1: tepe noktasındaki sürat (ana şablon)
      { // 2: cirit atıcı; ciritin tepe noktasındaki sürati
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)", v0: { values: [15, 20, 25, 30] } },
        distractors: ["0", "v0", "v0 * sn", "v0 / 2", "v0 * cs * sn"],
        text: withTrig(T(
          "Bir cirit atıcı, ciriti omuz hizasından (zemin hizasında kabul ediniz) yatayla {ang}° açı yapacak biçimde {v0} m/s süratle fırlatıyor. Cirit, yörüngesinin en yüksek noktasında kaç m/s süratle hareket eder? (Ciriti nokta cisim kabul ediniz; hava direnci önemsiz)",
          "A javelin thrower releases the javelin (take it as at ground level) at {v0} m/s at {ang}° above the horizontal. At what speed, in m/s, is the javelin moving at the highest point of its path? (Treat it as a point; ignore air resistance)",
          "Eine Speerwerferin wirft den Speer (Abwurf in Bodenhöhe angenommen) mit {v0} m/s unter {ang}° zur Waagerechten. Mit welcher Geschwindigkeit in m/s bewegt sich der Speer im höchsten Punkt? (Als Massenpunkt; Luftwiderstand vernachlässigbar)",
        )),
        figure: (v, f) => {
          const s = f.svg(320, 140);
          s.add(f.ground(10, 310, 120), f.kosucu(36, 120, ""), f.line(30, 84, 70, 64, "ln thick"), f.path("M 70 64 Q 170 0 290 118", "dash"), f.dot(170, 40, 3), f.text(170, 28, "?", { cls: "b" }));
          return s;
        },
        steps: {
          tr: ["Yatayda kuvvet olmadığından υx sabittir: υx = {v0} · {cs} = {=v0*cs} m/s.", "Tepe noktasında υy = 0.", "Tepedeki sürat {=v0*cs} m/s."],
          en: ["No horizontal force, so υx is constant: υx = {v0} · {cs} = {=v0*cs} m/s.", "At the top υy = 0.", "Speed at the top: {=v0*cs} m/s."],
          de: ["Keine waagerechte Kraft, daher bleibt υx: υx = {v0} · {cs} = {=v0*cs} m/s.", "Im höchsten Punkt ist υy = 0.", "Geschwindigkeit oben: {=v0*cs} m/s."],
        },
      },
      { // 3: basketbol topu; tepedeki kinetik enerjinin atış anındakine oranı
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)", v0: { values: [8, 9, 10, 12] } },
        answer: "cs * cs", unit: "", decimals: 2,
        distractors: ["cs", "sn * sn", "0", "sn", "1"],
        text: withTrig(T(
          "Bir basketbolcu topu yatayla {ang}° açı yapacak biçimde {v0} m/s süratle atıyor. Topun yörüngesinin en yüksek noktasındaki kinetik enerjisinin, atıldığı andaki kinetik enerjisine oranı kaçtır? (Hava direnci önemsiz)",
          "A basketball player throws the ball at {v0} m/s at {ang}° above the horizontal. What is the ratio of the ball's kinetic energy at the highest point of its path to its kinetic energy at the moment of the throw? (Ignore air resistance)",
          "Ein Basketballspieler wirft den Ball mit {v0} m/s unter {ang}° zur Waagerechten. Wie groß ist das Verhältnis der kinetischen Energie im höchsten Punkt zur kinetischen Energie beim Abwurf? (Luftwiderstand vernachlässigbar)",
        )),
        figure: (v, f) => {
          const s = f.svg(320, 150);
          s.add(f.ground(10, 310, 140), f.insan(40, 140, ""), f.circle(52, 96, 6), f.path("M 52 96 Q 160 0 270 60", "dash"), f.line(262, 60, 300, 60, "ln thick"), f.line(300, 60, 300, 140));
          return s;
        },
        steps: {
          tr: ["Tepede sürat υx = υ₀ · cos{ang}°.", "E_tepe / E_ilk = (½·m·υx²) / (½·m·υ₀²) = cos²{ang}°.", "= {cs}² = {=cs*cs:2} (kütle ve ilk süratten bağımsız)."],
          en: ["At the top the speed is υx = υ₀ · cos{ang}°.", "E_top / E_initial = (½·m·υx²) / (½·m·υ₀²) = cos²{ang}°.", "= {cs}² = {=cs*cs:2} (independent of mass and launch speed)."],
          de: ["Oben ist die Geschwindigkeit υx = υ₀ · cos{ang}°.", "E_oben / E_Anfang = (½·m·υx²) / (½·m·υ₀²) = cos²{ang}°.", "= {cs}² = {=cs*cs:2} (unabhängig von Masse und Abwurfgeschwindigkeit)."],
        },
      },
      { // 4: radar tabancasıyla ölçülen top; tepe süratinden atış sürati
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)", v0: { values: [10, 15, 20, 25, 30] }, vt: "v0 * cs" },
        answer: "v0", unit: "m/s",
        distractors: ["vt", "vt / sn", "vt * cs", "2 * vt", "vt * sn"],
        text: withTrig(T(
          "Bir beyzbol antrenmanında yerden yatayla {ang}° açıyla vurulan topun sürati, yörüngesinin en yüksek noktasında hız ölçer tabancayla {vt} m/s olarak ölçülüyor. Top kaç m/s süratle vurulmuştur? (Topun vuruş yüksekliğini sıfır kabul ediniz; hava direnci önemsiz)",
          "In baseball practice, a ball hit from the ground at {ang}° above the horizontal is measured with a speed gun at {vt} m/s at the highest point of its path. At what speed was it hit, in m/s? (Take the hitting height as zero; ignore air resistance)",
          "Beim Baseballtraining wird ein vom Boden unter {ang}° geschlagener Ball im höchsten Punkt seiner Bahn mit einer Radarpistole zu {vt} m/s gemessen. Mit welcher Geschwindigkeit in m/s wurde er geschlagen? (Schlaghöhe null; Luftwiderstand vernachlässigbar)",
        )),
        figure: (v, f) => {
          const s = f.svg(320, 150);
          s.add(f.ground(10, 310, 140), f.circle(30, 134, 5), f.path("M 30 134 Q 150 -20 280 138", "dash"), f.dot(155, 58, 3), f.arrow(160, 58, 196, 58, "acc"), f.text(178, 46, f.$("vt") + " m/s", { cls: "mut", size: 10 }), f.text(60, 130, f.$("ang") + "°", { size: 10 }));
          return s;
        },
        steps: {
          tr: ["Tepedeki sürat yatay bileşendir: υx = {vt} m/s.", "υx = υ₀ · cos{ang}° → υ₀ = {vt} / {cs}.", "υ₀ = {v0} m/s."],
          en: ["The speed at the top is the horizontal component: υx = {vt} m/s.", "υx = υ₀ · cos{ang}° → υ₀ = {vt} / {cs}.", "υ₀ = {v0} m/s."],
          de: ["Die Geschwindigkeit oben ist die waagerechte Komponente: υx = {vt} m/s.", "υx = υ₀ · cos{ang}° → υ₀ = {vt} / {cs}.", "υ₀ = {v0} m/s."],
        },
      },
      { // 5: plaj voleybolu servisi (zeminden); belli bir andaki sürat
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)", v0: { values: [10, 15, 20, 25] }, t: { values: [0.5, 1, 1.5] }, vy: "v0 * sn - 10 * t" },
        where: ["t < 2 * v0 * sn / 10", "abs(vy) >= 2"],
        answer: "sqrt((v0 * cs) ^ 2 + vy * vy)", decimals: 1,
        distractors: ["v0 * cs", "sqrt(v0 * v0 + 100 * t * t)", "abs(vy)", "v0", "v0 * cs + abs(vy)"],
        text: withTrig(T(
          "Kumsalda bir oyuncu voleybol topunu yer hizasından yatayla {ang}° açıyla {v0} m/s süratle havaya gönderiyor. Top vurulduktan {t} s sonra (henüz havadayken) kaç m/s süratle hareket eder? (Hava direnci önemsiz)",
          "On a beach a player sends a volleyball up from ground level at {v0} m/s at {ang}° above the horizontal. What is the ball's speed {t} s after it is hit (still in the air), in m/s? (Ignore air resistance)",
          "Am Strand schlägt eine Spielerin einen Volleyball aus Bodenhöhe mit {v0} m/s unter {ang}° zur Waagerechten. Wie schnell ist der Ball {t} s nach dem Schlag (noch in der Luft) in m/s? (Luftwiderstand vernachlässigbar)",
        )),
        figure: (v, f) => {
          const s = f.svg(320, 140);
          s.add(f.su(10, 310, 132), f.ground(10, 310, 120), f.circle(30, 114, 6), f.path("M 30 114 Q 150 -10 280 118", "dash"), f.line(160, 50, 160, 120, "thin"), f.line(156, 50, 164, 50, "ln thick"), f.dot(110, 50, 3), f.text(116, 40, "t = " + f.$("t") + " s", { cls: "mut", size: 10, a: "start" }));
          return s;
        },
        steps: {
          tr: ["υx = {v0} · {cs} = {=v0*cs} m/s (sabit).", "υy = {v0} · {sn} − 10 · {t} = {=vy} m/s.", "υ = √({=v0*cs}² + ({=vy})²) = {=sqrt((v0*cs)^2+vy*vy):1} m/s."],
          en: ["υx = {v0} · {cs} = {=v0*cs} m/s (constant).", "υy = {v0} · {sn} − 10 · {t} = {=vy} m/s.", "υ = √({=v0*cs}² + ({=vy})²) = {=sqrt((v0*cs)^2+vy*vy):1} m/s."],
          de: ["υx = {v0} · {cs} = {=v0*cs} m/s (konstant).", "υy = {v0} · {sn} − 10 · {t} = {=vy} m/s.", "υ = √({=v0*cs}² + ({=vy})²) = {=sqrt((v0*cs)^2+vy*vy):1} m/s."],
        },
      },
    ],

  });

  add({
    id: "fiz11-egik-atis-tepeden", topic: "atis", grade: 11, level: 3,
    vars: {
      s: { min: 1, max: 9 },
      v0: "pick(s, 50, 50, 50, 50, 50, 50, 25, 25, 25)",
      ang: "pick(s, 37, 37, 37, 53, 53, 53, 37, 37, 37)",
      t: "pick(s, 7, 8, 10, 9, 10, 12, 4, 5, 6)",
      sn: "if(ang == 37, 0.6, 0.8)", cs: "if(ang == 37, 0.8, 0.6)",
      vx: "v0 * cs", vy: "v0 * sn",
      H: "5 * t * t - vy * t",
    },
    answer: "vx * t",
    unit: "m",
    distractors: ["vx * 2 * vy / 10", "v0 * t", "vx * t / 2", "vx * (t - 2 * vy / 10)"],
    text: withTrig(T(
      "Yerden {H} m yükseklikteki bir uçurumun kenarından, yatayla yukarı doğru {ang}° açı yapacak biçimde {v0} m/s süratle bir taş atılıyor. Taş, uçurumun dibindeki yatay zemine düşüyor. Taşın düştüğü nokta, uçurumun dibinden yatayda kaç m uzaktadır? (Hava direnci önemsiz)",
      "A stone is thrown from the edge of a cliff {H} m high at {v0} m/s, {ang}° above the horizontal. It lands on the level ground at the foot of the cliff. How far, in m, from the foot of the cliff does it land? (Ignore air resistance)",
      "Von der Kante einer {H} m hohen Klippe wird ein Stein mit {v0} m/s unter {ang}° schräg nach oben geworfen. Er landet auf dem ebenen Boden am Fuß der Klippe. Wie weit in m vom Fuß der Klippe entfernt landet er? (Luftwiderstand vernachlässigbar)",
    )),
    // Kurgular: yükseltilmiş noktadan eğik yukarı atış, alçak zemine iniş; bağlam ve istenen büyüklük (menzil, süre, düşey hız, en büyük yükseklik) değişir.
    scenarios: [
      {}, // 1: uçurumdan taş, yatay uzaklık (ana şablon)
      { // 2: kale surundan mancınık taşı, hendeğin ötesine; yatay uzaklık
        text: withTrig(T(
          "Hendek tabanından {H} m yükseklikteki bir kale surunun tepesine yerleştirilmiş bir mancınık, bir taşı yatayla yukarı doğru {ang}° açıyla {v0} m/s süratle fırlatıyor. Taş, surun dibiyle aynı seviyedeki yatay düzlüğe düşüyor. Taşın düştüğü nokta surun dibinden yatayda kaç m uzaktadır? (Hava direnci önemsiz)",
          "A catapult on top of a castle wall {H} m above the floor of the moat launches a stone at {v0} m/s, {ang}° above the horizontal. The stone lands on level ground at the height of the foot of the wall. How far, in m, from the foot of the wall does it land? (Ignore air resistance)",
          "Ein Katapult auf einer {H} m über dem Grabenboden liegenden Burgmauer schleudert einen Stein mit {v0} m/s unter {ang}° schräg nach oben. Er landet auf ebenem Gelände in Höhe des Mauerfußes. Wie weit in m vom Mauerfuß landet er? (Luftwiderstand vernachlässigbar)",
        )),
        figure: (v, f) => {
          const s = f.svg(340, 170);
          s.add(f.rect(20, 30, 40, 120, "thin"), f.path("M 20 30 v -8 h 8 v 8 m 8 0 v -8 h 8 v 8 m 8 0 v -8 h 8 v 8", "ln"), f.ground(10, 330, 150), f.line(44, 26, 62, 12, "ln thick"), f.path("M 62 12 Q 150 -30 300 148", "dash"), f.dimV(76, 30, 150, f.$("H") + " m", false), f.dimH(60, 300, 164, "?", false));
          return s;
        },
        steps: {
          tr: ["υx = {v0} · cos{ang}° = {vx} m/s, υy = {v0} · sin{ang}° = {vy} m/s (yukarı).", "Düşeyde (yukarı +): −{H} = {vy}·t − 5·t² → t = {t} s.", "x = {vx} · {t} = {=vx*t} m."],
          en: ["υx = {v0} · cos{ang}° = {vx} m/s, υy = {v0} · sin{ang}° = {vy} m/s (up).", "Vertically (up +): −{H} = {vy}·t − 5·t² → t = {t} s.", "x = {vx} · {t} = {=vx*t} m."],
          de: ["υx = {v0} · cos{ang}° = {vx} m/s, υy = {v0} · sin{ang}° = {vy} m/s (nach oben).", "Senkrecht (oben +): −{H} = {vy}·t − 5·t² → t = {t} s.", "x = {vx} · {t} = {=vx*t} m."],
        },
      },
      { // 3: gemi güvertesinden atılan işaret fişeği kovanı; havada kalma süresi
        answer: "t", unit: "s",
        distractors: ["2 * vy / 10", "vy / 10", "sqrt(H / 5)", "t - 1", "t + 1"],
        text: withTrig(T(
          "Deniz yüzeyinden {H} m yükseklikteki bir gemi güvertesinden, boş bir işaret fişeği kovanı yatayla yukarı doğru {ang}° açıyla {v0} m/s süratle denize fırlatılıyor. Kovan fırlatıldıktan kaç saniye sonra deniz yüzeyine çarpar? (Hava direnci önemsiz)",
          "From a ship's deck {H} m above the sea, an empty flare casing is thrown at {v0} m/s, {ang}° above the horizontal, towards the sea. How many seconds after the throw does it hit the water? (Ignore air resistance)",
          "Von einem {H} m über dem Meer liegenden Schiffsdeck wird eine leere Signalhülse mit {v0} m/s unter {ang}° schräg nach oben ins Meer geworfen. Nach wie vielen Sekunden trifft sie auf das Wasser? (Luftwiderstand vernachlässigbar)",
        )),
        figure: (v, f) => {
          const s = f.svg(340, 180);
          s.add(f.poly([[10, 50], [90, 50], [80, 160], [10, 160]], "thin"), f.su(80, 330, 160), f.insan(70, 50, ""), f.path("M 84 40 Q 170 -10 300 158", "dash"), f.dimV(100, 50, 160, f.$("H") + " m", false));
          return s;
        },
        steps: {
          tr: ["Düşey bileşen (yukarı): υy = {v0} · sin{ang}° = {vy} m/s.", "Yukarı yön + ve başlangıç güverte: −{H} = {vy}·t − 5·t² → 5t² − {vy}t − {H} = 0.", "Pozitif kök: t = {t} s."],
          en: ["Vertical component (up): υy = {v0} · sin{ang}° = {vy} m/s.", "Up +, origin at the deck: −{H} = {vy}·t − 5·t² → 5t² − {vy}t − {H} = 0.", "Positive root: t = {t} s."],
          de: ["Senkrechte Komponente (nach oben): υy = {v0} · sin{ang}° = {vy} m/s.", "Oben +, Ursprung am Deck: −{H} = {vy}·t − 5·t² → 5t² − {vy}t − {H} = 0.", "Positive Lösung: t = {t} s."],
        },
      },
      { // 4: dağ yamacındaki gözlem kulesinden atılan kozalak; vadiye çarpmadaki düşey hız
        answer: "10 * t - vy", unit: "m/s",
        distractors: ["10 * t", "vy", "10 * t + vy", "10 * t - 2 * vy", "sqrt(20 * H)"],
        text: withTrig(T(
          "Vadi tabanından {H} m yükseklikteki bir gözlem kulesinin terasından bir kozalak, yatayla yukarı doğru {ang}° açıyla {v0} m/s süratle vadiye atılıyor. Kozalak vadi tabanına çarptığı anda hızının düşey bileşeninin büyüklüğü kaç m/s'dir? (Hava direnci önemsiz)",
          "From the terrace of a lookout tower {H} m above the valley floor, a pine cone is thrown into the valley at {v0} m/s, {ang}° above the horizontal. What is the magnitude of the vertical component of its velocity when it hits the valley floor, in m/s? (Ignore air resistance)",
          "Von der Terrasse eines {H} m über dem Talboden liegenden Aussichtsturms wird ein Tannenzapfen mit {v0} m/s unter {ang}° schräg nach oben ins Tal geworfen. Wie groß ist beim Aufprall der Betrag der senkrechten Geschwindigkeitskomponente in m/s? (Luftwiderstand vernachlässigbar)",
        )),
        figure: (v, f) => {
          const s = f.svg(375, 170);
          s.add(f.kule(50, 30, 150), f.ground(10, 330, 150), f.path("M 66 26 Q 160 -24 300 148", "dash"), f.arrow(300, 120, 300, 148, "acc", 7), f.text(306, 130, "υy = ?", { cls: "mut", size: 10, a: "start" }), f.dimV(90, 30, 150, f.$("H") + " m", false));
          return s;
        },
        steps: {
          tr: ["Uçuş süresi: −{H} = {vy}·t − 5·t² → t = {t} s.", "Çarpmada düşey hız (yukarı +): υy = {vy} − 10 · {t} = {=vy-10*t} m/s.", "Büyüklüğü {=10*t-vy} m/s (aşağı)."],
          en: ["Flight time: −{H} = {vy}·t − 5·t² → t = {t} s.", "Vertical velocity at impact (up +): υy = {vy} − 10 · {t} = {=vy-10*t} m/s.", "Magnitude {=10*t-vy} m/s (downwards)."],
          de: ["Flugzeit: −{H} = {vy}·t − 5·t² → t = {t} s.", "Senkrechte Geschwindigkeit beim Aufprall (oben +): υy = {vy} − 10 · {t} = {=vy-10*t} m/s.", "Betrag {=10*t-vy} m/s (nach unten)."],
        },
      },
      { // 5: gökdelen terasından eğik fırlatılan köpük planör (süzülmeden); yerden en büyük yükseklik
        answer: "H + vy * vy / 20", unit: "m",
        distractors: ["vy * vy / 20", "H", "H + v0 * v0 / 20", "H + vy * vy / 10", "5 * t * t"],
        text: withTrig(T(
          "Yerden {H} m yükseklikteki bir binanın terasından, kanatları kırılmış köpük bir oyuncak, yatayla yukarı doğru {ang}° açıyla {v0} m/s süratle fırlatılıyor ve süzülmeden düşüyor. Oyuncağın yerden en büyük yüksekliği kaç m'dir? (Hava direnci önemsiz)",
          "From the roof terrace of a building {H} m high, a foam toy with broken wings is launched at {v0} m/s, {ang}° above the horizontal, and falls without gliding. What is its greatest height above the ground, in m? (Ignore air resistance)",
          "Von der Dachterrasse eines {H} m hohen Gebäudes wird ein Schaumstoffspielzeug mit gebrochenen Flügeln mit {v0} m/s unter {ang}° schräg nach oben geworfen und fällt ohne zu gleiten. Welche größte Höhe in m über dem Boden erreicht es? (Luftwiderstand vernachlässigbar)",
        )),
        figure: (v, f) => {
          const s = f.svg(340, 180);
          s.add(f.rect(20, 50, 60, 120, "thin"), f.ground(10, 330, 170), f.path("M 80 46 Q 160 -30 300 168", "dash"), f.dashed(150, 16, 150, 170), f.dimV(96, 50, 170, f.$("H") + " m", false), f.text(158, 13, "?", { cls: "b", a: "start" }));
          return s;
        },
        steps: {
          tr: ["Düşey bileşen: υy = {v0} · sin{ang}° = {vy} m/s.", "Terastan yükselme: υy² / 2g = {=vy*vy} / 20 = {=vy*vy/20} m.", "Yerden en büyük yükseklik: {H} + {=vy*vy/20} = {=H+vy*vy/20} m."],
          en: ["Vertical component: υy = {v0} · sin{ang}° = {vy} m/s.", "Rise above the terrace: υy² / 2g = {=vy*vy} / 20 = {=vy*vy/20} m.", "Greatest height above ground: {H} + {=vy*vy/20} = {=H+vy*vy/20} m."],
          de: ["Senkrechte Komponente: υy = {v0} · sin{ang}° = {vy} m/s.", "Anstieg über die Terrasse: υy² / 2g = {=vy*vy} / 20 = {=vy*vy/20} m.", "Größte Höhe über dem Boden: {H} + {=vy*vy/20} = {=H+vy*vy/20} m."],
        },
      },
    ],

  });

  add({
    id: "fiz11-atis-yargi", topic: "atis", grade: 11, level: 3,
    vars: {
      s: { values: [1, 2] },
      angK: "pick(s, 37, 53)", angL: "pick(s, 53, 37)",
      snK: "pick(s, 0.6, 0.8)", snL: "pick(s, 0.8, 0.6)",
      vK: { values: [20, 24, 25, 30, 32, 36, 40] },
      vL: { values: [20, 24, 25, 30, 32, 36, 40] },
      d: { values: [0, 1] },
    },
    where: ["vK != vL", "abs(vK * snK - vL * snL) > 0.3", "abs(vL * snK - vK * snL) > 0.3"],
    text: withTrig(T(
      "Yatay zeminden K cismi {vK} m/s süratle yatayla {angK}° açı yapacak biçimde, L cismi ise {vL} m/s süratle yatayla {angL}° açı yapacak biçimde atılıyor. Hava direnci önemsiz olduğuna göre,",
      "From level ground, object K is launched at {vK} m/s at {angK}° above the horizontal and object L at {vL} m/s at {angL}° above the horizontal. Ignoring air resistance,",
      "Vom ebenen Boden wird der Körper K mit {vK} m/s unter {angK}° und der Körper L mit {vL} m/s unter {angL}° zur Waagerechten abgeworfen. Ohne Luftwiderstand gilt:",
    )),
    statements: [
      { text: T("K'nin menzili L'ninkinden büyüktür.", "K has a greater range than L.", "K hat eine größere Wurfweite als L."), truth: "vK > vL" },
      { text: T("K'nin havada kalma süresi L'ninkinden büyüktür.", "K stays in the air longer than L.", "K ist länger in der Luft als L."), truth: "vK * snK > vL * snL" },
      { text: T("Tepe noktasında {if:d == 1|K|L} cisminin sürati {if:d == 1|L|K} cisminin süratinden büyüktür.", "At the top of its path {if:d == 1|K|L} is faster than {if:d == 1|L|K}.", "Im höchsten Punkt ist {if:d == 1|K|L} schneller als {if:d == 1|L|K}."), truth: "if(d == 1, vK * snL > vL * snK, vL * snK > vK * snL)" },
    ],
    // Kurgular: aynı zeminden iki eğik atışın menzil, uçuş süresi ve tepe sürati karşılaştırması; bağlam ve şekil değişir.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      vars: {
        s: { values: [1, 2] },
        angK: "pick(s, 37, 53)", angL: "pick(s, 53, 37)",
        snK: "pick(s, 0.6, 0.8)", snL: "pick(s, 0.8, 0.6)",
        vK: { values: [20, 30, 40] },
        vL: { values: [20, 30, 40] },
      },
      statements: [
        { text: T("K'nin menzili L'ninkinden büyüktür.", "K has a greater range than L.", "K hat eine größere Wurfweite als L."), truth: "vK > vL" },
        { text: T("K'nin havada kalma süresi L'ninkinden büyüktür.", "K stays in the air longer than L.", "K ist länger in der Luft als L."), truth: "vK * snK > vL * snL" },
        { text: T("Tepe noktasında L'nin sürati K'ninkinden büyüktür.", "At the top of its path L is faster than K.", "Im höchsten Punkt ist L schneller als K."), truth: "vL * snK > vK * snL" },
      ],
      where: undefined,
      steps: {
        tr: ["Düşey ilk hızlar: v<sub>K,y</sub> = {vK} · sin{angK}° = {=vK*snK} m/s, v<sub>L,y</sub> = {vL} · sin{angL}° = {=vL*snL} m/s. Uçuş süresi t = 2·v<sub>y</sub> / g ve en büyük yükseklik h = v<sub>y</sub>² / 2g yalnız düşey ilk hıza bağlıdır.", "t<sub>K</sub> = {=2*vK*snK/10} s, h<sub>K</sub> = {=(vK*snK)^2/20} m; t<sub>L</sub> = {=2*vL*snL/10} s, h<sub>L</sub> = {=(vL*snL)^2/20} m.", "Menzil R = v<sub>0</sub>² · 2·sinθ·cosθ / g; 37° ve 53° için 2·sinθ·cosθ = 2 · 0,6 · 0,8 = 0,96 aynıdır. R<sub>K</sub> = {=vK*vK*0.96/10} m, R<sub>L</sub> = {=vL*vL*0.96/10} m.", "Açılar tümler olduğundan menzili yalnız ilk sürat belirler; I. yargı {if:vK > vL|doğrudur|yanlıştır}. II. yargı {if:vK * snK > vL * snL|doğrudur|yanlıştır}. Tepe noktasında sürat, hızın yatay bileşenidir: v<sub>K,x</sub> = {vK} · cos{angK}° = {=vK*snL} m/s, v<sub>L,x</sub> = {vL} · cos{angL}° = {=vL*snK} m/s; III. yargı {if:vL * snK > vK * snL|doğrudur|yanlıştır}."],
        en: ["Vertical initial velocities: v<sub>K,y</sub> = {vK} · sin{angK}° = {=vK*snK} m/s, v<sub>L,y</sub> = {vL} · sin{angL}° = {=vL*snL} m/s. Flight time t = 2·v<sub>y</sub> / g and maximum height h = v<sub>y</sub>² / 2g depend only on the vertical component.", "t<sub>K</sub> = {=2*vK*snK/10} s, h<sub>K</sub> = {=(vK*snK)^2/20} m; t<sub>L</sub> = {=2*vL*snL/10} s, h<sub>L</sub> = {=(vL*snL)^2/20} m.", "Range R = v<sub>0</sub>² · 2·sinθ·cosθ / g; for 37° and 53°, 2·sinθ·cosθ = 2 · 0.6 · 0.8 = 0.96 is the same. R<sub>K</sub> = {=vK*vK*0.96/10} m, R<sub>L</sub> = {=vL*vL*0.96/10} m.", "As the angles are complementary, only the launch speed decides the range; statement I is {if:vK > vL|true|false}. Statement II is {if:vK * snK > vL * snL|true|false}. At the top the speed is the horizontal component: v<sub>K,x</sub> = {vK} · cos{angK}° = {=vK*snL} m/s, v<sub>L,x</sub> = {vL} · cos{angL}° = {=vL*snK} m/s; statement III is {if:vL * snK > vK * snL|true|false}."],
        de: ["Senkrechte Anfangsgeschwindigkeiten: v<sub>K,y</sub> = {vK} · sin{angK}° = {=vK*snK} m/s, v<sub>L,y</sub> = {vL} · sin{angL}° = {=vL*snL} m/s. Flugzeit t = 2·v<sub>y</sub> / g und Gipfelhöhe h = v<sub>y</sub>² / 2g hängen nur von der senkrechten Komponente ab.", "t<sub>K</sub> = {=2*vK*snK/10} s, h<sub>K</sub> = {=(vK*snK)^2/20} m; t<sub>L</sub> = {=2*vL*snL/10} s, h<sub>L</sub> = {=(vL*snL)^2/20} m.", "Wurfweite R = v<sub>0</sub>² · 2·sinθ·cosθ / g; für 37° und 53° ist 2·sinθ·cosθ = 2 · 0,6 · 0,8 = 0,96 gleich. R<sub>K</sub> = {=vK*vK*0.96/10} m, R<sub>L</sub> = {=vL*vL*0.96/10} m.", "Da die Winkel sich zu 90° ergänzen, entscheidet nur die Abwurfgeschwindigkeit über die Wurfweite; Aussage I ist {if:vK > vL|richtig|falsch}. Aussage II ist {if:vK * snK > vL * snL|richtig|falsch}. Im höchsten Punkt ist die Geschwindigkeit die waagerechte Komponente: v<sub>K,x</sub> = {vK} · cos{angK}° = {=vK*snL} m/s, v<sub>L,x</sub> = {vL} · cos{angL}° = {=vL*snK} m/s; Aussage III ist {if:vL * snK > vK * snL|richtig|falsch}."],
      },
    },
    scenarios: [
      {}, // 1: K ve L cisimleri (ana şablon)
      { // 2: iki golf topu
        text: withTrig(T(
          "Düz bir golf sahasında K topu {vK} m/s süratle yatayla {angK}° açıyla, L topu ise {vL} m/s süratle yatayla {angL}° açıyla vuruluyor. Hava direnci ve topların dönmesi önemsiz olduğuna göre,",
          "On a flat golf course ball K is hit at {vK} m/s at {angK}° above the horizontal and ball L at {vL} m/s at {angL}°. Ignoring air resistance and spin,",
          "Auf einem ebenen Golfplatz wird Ball K mit {vK} m/s unter {angK}° und Ball L mit {vL} m/s unter {angL}° zur Waagerechten geschlagen. Ohne Luftwiderstand und Drall gilt:",
        )),
        figure: (v, f) => {
          const s = f.svg(300, 122);
          s.add(f.ground(10, 290, 96), f.bayrak(270, 96), f.circle(40, 92, 4), f.path("M 40 92 Q 130 20 220 96", "dash"), f.path("M 40 92 Q 120 -10 200 96", "ln"), f.text(30, 82, "K / L", { cls: "mut", size: 10, a: "end" }));
          return s;
        },
      },
      { // 3: okçuluk; iki ok
        text: withTrig(T(
          "Düz bir arazide iki okçu, oklarını yer hizasından fırlatıyor: K okçusunun oku {vK} m/s süratle yatayla {angK}° açıyla, L okçusunun oku ise {vL} m/s süratle yatayla {angL}° açıyla yaydan çıkıyor. Okları nokta cisim kabul edip hava direncini önemsemediğimize göre,",
          "On flat ground two archers shoot from ground level: archer K's arrow leaves at {vK} m/s at {angK}° above the horizontal, archer L's at {vL} m/s at {angL}°. Treating the arrows as points and ignoring air resistance,",
          "Auf ebenem Gelände schießen zwei Bogenschützen aus Bodenhöhe: Der Pfeil von K startet mit {vK} m/s unter {angK}°, der von L mit {vL} m/s unter {angL}° zur Waagerechten. Pfeile als Massenpunkte, ohne Luftwiderstand gilt:",
        )),
        figure: (v, f) => {
          const s = f.svg(300, 122);
          s.add(f.ground(10, 290, 96), f.path("M 30 60 Q 46 76 30 92", "ln"), f.line(30, 60, 30, 92, "thin"), f.path("M 34 76 Q 130 10 240 96", "dash"), f.text(26, 56, "K", { cls: "b", a: "end" }), f.path("M 60 60 Q 76 76 60 92", "ln"), f.line(60, 60, 60, 92, "thin"), f.text(56, 56, "L", { cls: "b", a: "end" }));
          return s;
        },
      },
      { // 4: atletizm; iki gülle (düz zemin modeli)
        text: withTrig(T(
          "Bir atletizm yarışmasında K ve L sporcularının attığı gülleler, zemin hizasından atılmış kabul ediliyor: K'ninki {vK} m/s süratle yatayla {angK}° açıyla, L'ninki {vL} m/s süratle yatayla {angL}° açıyla çıkıyor. Hava direnci önemsiz olduğuna göre,",
          "In an athletics contest the shots put by athletes K and L are taken as released at ground level: K's at {vK} m/s at {angK}° above the horizontal and L's at {vL} m/s at {angL}°. Ignoring air resistance,",
          "Bei einem Leichtathletikwettkampf gelten die Kugeln der Athleten K und L als in Bodenhöhe abgeworfen: K's mit {vK} m/s unter {angK}°, L's mit {vL} m/s unter {angL}° zur Waagerechten. Ohne Luftwiderstand gilt:",
        )),
        figure: (v, f) => {
          const s = f.svg(300, 122);
          s.add(f.ground(10, 290, 96), f.kosucu(30, 96, ""), f.kosucu(70, 96, ""), f.text(30, 108, "K", { cls: "b" }), f.text(70, 108, "L", { cls: "b" }), f.path("M 40 70 Q 140 0 250 96", "dash"));
          return s;
        },
      },
      { // 5: bahçe sulama tabancası ve hortum (aynı noktadan iki jet)
        text: withTrig(T(
          "Bir bahçıvanın yer hizasında tuttuğu iki ayrı sulama başlığından çıkan su damlacıkları için: K başlığından çıkan su {vK} m/s süratle yatayla {angK}° açıyla, L başlığından çıkan su {vL} m/s süratle yatayla {angL}° açıyla fışkırıyor. Damlacıkları nokta cisim kabul edip hava direncini önemsemediğimize göre,",
          "A gardener holds two spray heads at ground level: water from head K leaves at {vK} m/s at {angK}° above the horizontal, water from head L at {vL} m/s at {angL}°. Treating the droplets as points and ignoring air resistance,",
          "Eine Gärtnerin hält zwei Sprühköpfe auf Bodenhöhe: Wasser aus Kopf K tritt mit {vK} m/s unter {angK}° aus, Wasser aus Kopf L mit {vL} m/s unter {angL}° zur Waagerechten. Tropfen als Massenpunkte, ohne Luftwiderstand gilt:",
        )),
        figure: (v, f) => {
          const s = f.svg(300, 122);
          s.add(f.ground(10, 290, 96), f.insan(30, 96, ""), f.line(30, 70, 46, 90, "ln thick"), f.path("M 46 90 Q 130 10 230 96", "dash"), f.path("M 46 90 Q 140 40 260 96", "dash"), f.text(150, 30, "K", { cls: "b" }), f.text(200, 54, "L", { cls: "b" }));
          return s;
        },
      },
    ],

  });

  // ===================== 11. SINIF · DÜZGÜN ÇEMBERSEL HAREKET =====================

  add({
    id: "fiz11-cembersel-cizgisel-hiz", topic: "cembersel", grade: 12, level: 1,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: {
      r: { values: [0.2, 0.3, 0.5, 1, 2] },
      n: { values: [2, 5, 10, 20, 30, 60] },
      t: { values: [1, 2, 5, 10, 20, 60] },
      f: "n / t",
      v: "2 * 3 * r * n / t",
    },
    where: ["abs(v * 100 - round(v * 100)) < 0.000001", "abs(f * 100 - round(f * 100)) < 0.000001", "f <= 10"],
    answer: "v",
    unit: "m/s",
    distractors: ["3 * r * n / t", "2 * 3 * r * t / n", "2 * 3 * n / t", "r * n / t"],
    text: T(
      "Yarıçapı {r} m olan bir çember üzerinde düzgün çembersel hareket yapan bir cisim {t} saniyede {n} tur atıyor. Cismin çizgisel sürati kaç m/s'dir? (π = 3)",
      "An object in uniform circular motion on a circle of radius {r} m makes {n} revolutions in {t} seconds. What is its linear speed in m/s? (π = 3)",
      "Ein Körper bewegt sich gleichförmig auf einem Kreis mit dem Radius {r} m und macht in {t} Sekunden {n} Umläufe. Wie groß ist seine Bahngeschwindigkeit in m/s? (π = 3)",
    ),
    scenarios: [
      {}, // 1: çemberde cisim, tur sayısı ve süre
      { // 2: bisiklet tekerleği: sürattan açısal hız
        vars: { r: { values: [0.25, 0.3, 0.4, 0.5] }, kmh: { values: [18, 36, 54, 72] }, v: "kmh / 3.6", w: "v / r" },
        where: ["abs(w * 100 - round(w * 100)) < 0.000001", "w >= 5", "w <= 80"],
        answer: "w", unit: "rad/s", decimals: 2,
        distractors: ["kmh / r", "v * r", "v / (2 * r)", "2 * v / r"],
        text: T("Yarıçapı {r} m olan bir bisiklet tekerleği, yolda kaymadan yuvarlanıyor ve bisiklet {kmh} km/h sabit süratle gidiyor. Tekerleğin eksene göre açısal hızı kaç rad/s'dir? (Tekerleğin çevresindeki noktaların eksene göre çizgisel sürati bisikletin süratine eşittir.)",
          "A bicycle wheel of radius {r} m rolls without slipping while the bike travels at a constant {kmh} km/h. What is the wheel's angular speed about its axle, in rad/s? (Points on the rim move at the bike's speed relative to the axle.)",
          "Ein Fahrradrad mit dem Radius {r} m rollt ohne zu rutschen, das Fahrrad fährt mit konstant {kmh} km/h. Wie groß ist die Winkelgeschwindigkeit des Rades um die Achse in rad/s? (Punkte am Rand bewegen sich relativ zur Achse mit der Fahrradgeschwindigkeit.)"),
        steps: { tr: ["Sürat: v = {kmh} / 3,6 = {v} m/s.", "Çizgisel sürat v = ω·r olduğundan ω = v / r.", "ω = {v} / {r} = {w:2} rad/s."],
          en: ["Speed: v = {kmh} / 3.6 = {v} m/s.", "Since v = ω·r, ω = v / r.", "ω = {v} / {r} = {w:2} rad/s."],
          de: ["Geschwindigkeit: v = {kmh} / 3,6 = {v} m/s.", "Aus v = ω·r folgt ω = v / r.", "ω = {v} / {r} = {w:2} rad/s."] } },
      { // 3: CD: dakikadaki devirden kenar sürati (cm)
        vars: { rc: { values: [4, 5, 6, 10] }, n: { values: [300, 400, 500, 600] }, v: "6 * rc / 100 * n / 60" },
        where: ["abs(v * 100 - round(v * 100)) < 0.000001", "v >= 1"],
        answer: "v", unit: "m/s", decimals: 2,
        distractors: ["6 * rc * n / 60", "rc / 100 * n / 60", "6 * rc / 100 * n", "3 * rc / 100 * n / 60"],
        text: T("Bir disk sürücüsündeki yarıçapı {rc} cm olan disk, dakikada {n} devirle sabit hızla dönüyor. Diskin kenarındaki bir noktanın çizgisel sürati kaç m/s'dir? (π = 3)",
          "A disc of radius {rc} cm in a drive spins at a constant {n} revolutions per minute. What is the linear speed of a point on its edge, in m/s? (π = 3)",
          "Eine Scheibe mit dem Radius {rc} cm in einem Laufwerk dreht sich gleichmäßig mit {n} Umdrehungen pro Minute. Wie groß ist die Bahngeschwindigkeit eines Randpunktes in m/s? (π = 3)"),
        steps: { tr: ["Frekans: f = {n} / 60 = {=n/60} Hz; r = {rc} cm = {=rc/100} m.", "v = 2π·r·f.", "v = 2 · 3 · {=rc/100} · {=n/60} = {v:2} m/s."],
          en: ["Frequency: f = {n} / 60 = {=n/60} Hz; r = {rc} cm = {=rc/100} m.", "v = 2π·r·f.", "v = 2 · 3 · {=rc/100} · {=n/60} = {v:2} m/s."],
          de: ["Frequenz: f = {n} / 60 = {=n/60} Hz; r = {rc} cm = {=rc/100} m.", "v = 2π·r·f.", "v = 2 · 3 · {=rc/100} · {=n/60} = {v:2} m/s."] } },
      { // 4: ipli bilye: periyot verilir, sürat
        vars: { L: { values: [0.5, 1, 1.5, 2] }, T: { values: [1, 2, 3, 4] }, v: "6 * L / T" },
        where: ["abs(v * 100 - round(v * 100)) < 0.000001"],
        answer: "v", unit: "m/s", decimals: 2,
        distractors: ["3 * L / T", "6 * L * T", "6 * L / (T * T)", "L / T"],
        text: T("Bir çocuk, {L} m uzunluğundaki ipin ucuna bağladığı oyuncak topu yatay düzlemde döndürüyor; top bir turu {T} saniyede tamamlıyor. Topun çizgisel sürati kaç m/s'dir? (π = 3)",
          "A child swings a toy ball tied to a {L} m string in a horizontal circle; the ball completes one revolution in {T} seconds. What is the ball's linear speed in m/s? (π = 3)",
          "Ein Kind schwingt einen Spielball an einer {L} m langen Schnur in einer waagerechten Ebene; der Ball braucht für einen Umlauf {T} Sekunden. Wie groß ist seine Bahngeschwindigkeit in m/s? (π = 3)"),
        steps: { tr: ["Yörünge yarıçapı ipin uzunluğudur: r = {L} m.", "v = 2π·r / T.", "v = 2 · 3 · {L} / {T} = {v:2} m/s."],
          en: ["The orbit radius is the string length: r = {L} m.", "v = 2π·r / T.", "v = 2 · 3 · {L} / {T} = {v:2} m/s."],
          de: ["Der Bahnradius ist die Schnurlänge: r = {L} m.", "v = 2π·r / T.", "v = 2 · 3 · {L} / {T} = {v:2} m/s."] } },
      { // 5: saat: akrep/yelkovan ucunun sürati (mm/s)
        vars: { Lc: { values: [5, 10, 15, 20, 30] }, v: "6 * Lc * 10 / 3600" },
        where: ["abs(v * 1000 - round(v * 1000)) < 0.000001"],
        answer: "v", unit: "mm/s", decimals: 3,
        distractors: ["6 * Lc * 10 / 60", "3 * Lc * 10 / 3600", "6 * Lc * 10 / 86400", "Lc * 10 / 3600"],
        text: T("Duvar saatinin yelkovanı {Lc} cm uzunluğundadır ve bir turunu 1 saatte tamamlar. Yelkovanın ucunun çizgisel sürati kaç mm/s'dir? (π = 3)",
          "The minute hand of a wall clock is {Lc} cm long and completes one revolution in 1 hour. What is the linear speed of its tip, in mm/s? (π = 3)",
          "Der Minutenzeiger einer Wanduhr ist {Lc} cm lang und braucht für einen Umlauf 1 Stunde. Wie groß ist die Bahngeschwindigkeit seiner Spitze in mm/s? (π = 3)"),
        steps: { tr: ["Yarıçap: r = {Lc} cm = {=Lc*10} mm; periyot T = 3600 s.", "v = 2π·r / T.", "v = 2 · 3 · {=Lc*10} / 3600 = {v:3} mm/s."],
          en: ["Radius: r = {Lc} cm = {=Lc*10} mm; period T = 3600 s.", "v = 2π·r / T.", "v = 2 · 3 · {=Lc*10} / 3600 = {v:3} mm/s."],
          de: ["Radius: r = {Lc} cm = {=Lc*10} mm; Periode T = 3600 s.", "v = 2π·r / T.", "v = 2 · 3 · {=Lc*10} / 3600 = {v:3} mm/s."] } },
    ],
  });

  add({
    id: "fiz11-cembersel-viraj", topic: "cembersel", grade: 12, level: 2,
    vars: {
      mu: { values: [0.2, 0.4, 0.5, 0.8] },
      r: { values: [20, 40, 45, 50, 80, 90, 100, 125, 160, 180, 200, 250, 320] },
      v: "sqrt(mu * 10 * r)",
    },
    where: "abs(v - round(v)) < 0.000001",
    answer: "v",
    unit: "m/s",
    distractors: ["mu * 10 * r", "sqrt(10 * r)", "v / 2", "2 * v"],
    text: T(
      "Yatay ve düz bir virajın yarıçapı {r} m'dir. Lastiklerle yol arasındaki statik sürtünme katsayısı {mu} olduğuna göre bir otomobil bu virajı kaymadan en fazla kaç m/s süratle dönebilir? (g = 10 m/s²)",
      "A flat, horizontal bend has a radius of {r} m. The coefficient of static friction between the tyres and the road is {mu}. What is the maximum speed, in m/s, at which a car can take the bend without skidding? (g = 10 m/s²)",
      "Eine ebene, waagerechte Kurve hat den Radius {r} m. Die Haftreibungszahl zwischen Reifen und Straße ist {mu}. Mit welcher Höchstgeschwindigkeit in m/s kann ein Auto die Kurve durchfahren, ohne zu rutschen? (g = 10 m/s²)",
    ),
    // Kurgular: sürtünmenin merkezcil kuvveti sağladığı beş durum; her kurguda sorulan büyüklük ve düzenek farklıdır.
    scenarios: [
      {}, // 1: yatay virajda otomobil (en büyük sürat)
      { // 2: döner tabla üzerindeki bozuk para (kaymadan en büyük açısal hız)
        vars: {
          mu: { values: [0.2, 0.4, 0.5, 0.8] },
          r: { values: [0.05, 0.1, 0.2, 0.25, 0.4, 0.5] },
          w: "sqrt(mu * 10 / r)",
        },
        where: ["abs(w - round(w)) < 0.000001", "w >= 2", "w <= 15", ...dsAyri(["w", "mu * 10 / r", "sqrt(mu * 10 * r)", "sqrt(mu * 10) / r", "w / 2"], 0.05)],
        answer: "w", unit: "rad/s", decimals: 0,
        distractors: ["mu * 10 / r", "sqrt(mu * 10 * r)", "sqrt(mu * 10) / r", "w / 2"],
        text: T(
          "Yatay bir döner tablanın merkezinden {r} m uzağa bir bozuk para konmuştur. Para ile tabla arasındaki statik sürtünme katsayısı μ = {mu}. Tablanın açısal hızı yavaş yavaş artırılırsa para kaymadan önce tabla en fazla kaç rad/s açısal hızla dönebilir? (g = 10 m/s²)",
          "A coin is placed {r} m from the centre of a horizontal turntable. The coefficient of static friction between the coin and the turntable is {mu}. If the angular speed of the turntable is increased slowly, what is the greatest angular speed, in rad/s, at which the coin does not yet slip? (g = 10 m/s²)",
          "Auf einem waagerechten Drehteller liegt eine Münze {r} m vom Mittelpunkt entfernt. Die Haftreibungszahl zwischen Münze und Teller beträgt {mu}. Der Drehteller wird langsam immer schneller gedreht. Bei welcher größten Winkelgeschwindigkeit in rad/s rutscht die Münze noch nicht? (g = 10 m/s²)",
        ),
        steps: {
          tr: ["Para tablayla birlikte çembersel hareket yapar; merkezcil kuvveti yalnız statik sürtünme sağlar: f = m·ω²·r.", "Kayma sınırında sürtünme en büyük değerindedir: μ·m·g = m·ω²·r. Kütle sadeleşir: ω<sub>maks</sub> = √(μ·g / r).", "ω<sub>maks</sub> = √({mu} · 10 / {r}) = √{=mu*10/r} = {w} rad/s.", "Yorum: Para merkezden uzaklaştıkça sınır ω küçülür; dıştaki cisim önce kayar."],
          en: ["The coin moves in a circle with the turntable; only static friction provides the centripetal force: f = m·ω²·r.", "At the point of slipping the friction is at its maximum: μ·m·g = m·ω²·r. The mass cancels: ω<sub>max</sub> = √(μ·g / r).", "ω<sub>max</sub> = √({mu} · 10 / {r}) = √{=mu*10/r} = {w} rad/s.", "Note: the farther the coin is from the centre, the smaller the limiting ω; objects near the edge slip first."],
          de: ["Die Münze bewegt sich mit dem Drehteller auf einem Kreis; nur die Haftreibung liefert die Zentripetalkraft: f = m·ω²·r.", "An der Rutschgrenze ist die Reibung maximal: μ·m·g = m·ω²·r. Die Masse kürzt sich: ω<sub>max</sub> = √(μ·g / r).", "ω<sub>max</sub> = √({mu} · 10 / {r}) = √{=mu*10/r} = {w} rad/s.", "Hinweis: Je weiter die Münze vom Mittelpunkt entfernt ist, desto kleiner die Grenz-ω; außen liegende Gegenstände rutschen zuerst."],
        },
      },
      { // 3: düşey eksenli sıkma tamburu (çamaşırın kaymaması için en küçük açısal hız)
        vars: {
          mu: { values: [0.25, 0.4, 0.5, 0.8] },
          r: { values: [0.1, 0.2, 0.25, 0.4, 0.5] },
          w: "sqrt(10 / (mu * r))",
        },
        where: ["abs(w - round(w)) < 0.000001", "w >= 4", "w <= 25", ...dsAyri(["w", "mu * 10 / r", "sqrt(10 * r / mu)", "10 / (mu * r)", "sqrt(10 / r)"], 0.05)],
        answer: "w", unit: "rad/s", decimals: 0,
        distractors: ["sqrt(mu * 10 / r)", "sqrt(10 * r / mu)", "10 / (mu * r)", "sqrt(10 / r)"],
        text: T(
          "Düşey eksen etrafında dönen bir sıkma makinesinin silindirik tamburunun yarıçapı {r} m'dir. Islak çamaşır tambur çeperine yaslanarak onunla birlikte dönmektedir; çamaşır ile çeper arasındaki statik sürtünme katsayısı μ = {mu}. Çamaşırın aşağı kaymadan çeperde kalabilmesi için tamburun açısal hızı en az kaç rad/s olmalıdır? (g = 10 m/s²)",
          "The cylindrical drum of a spin-dryer that rotates about a vertical axis has a radius of {r} m. Wet laundry is pressed against the drum wall and rotates with it; the coefficient of static friction between the laundry and the wall is {mu}. What is the smallest angular speed, in rad/s, at which the laundry stays on the wall without sliding down? (g = 10 m/s²)",
          "Die zylindrische Trommel einer Wäscheschleuder, die sich um eine senkrechte Achse dreht, hat den Radius {r} m. Nasse Wäsche liegt an der Trommelwand und dreht sich mit; die Haftreibungszahl zwischen Wäsche und Wand beträgt {mu}. Welche kleinste Winkelgeschwindigkeit in rad/s ist nötig, damit die Wäsche nicht nach unten rutscht? (g = 10 m/s²)",
        ),
        steps: {
          tr: ["Çamaşır çeperle birlikte çembersel hareket yapar: çeperin normal tepkisi merkezcil kuvveti sağlar, N = m·ω²·r. Düşeyde ağırlığı statik sürtünme dengeler: f = m·g.", "Kaymama koşulu: f ≤ μ·N → m·g ≤ μ·m·ω²·r. Kütle sadeleşir: ω ≥ √(g / (μ·r)).", "ω<sub>min</sub> = √(10 / ({mu} · {r})) = √{=10/(mu*r)} = {w} rad/s.", "Yorum: ω arttıkça N büyür, sürtünme sınırı yükselir; bu yüzden tambur yeterince hızlı dönünce çamaşır kaymaz."],
          en: ["The laundry moves in a circle with the wall: the wall's normal force provides the centripetal force, N = m·ω²·r. Vertically, static friction balances the weight: f = m·g.", "No-slip condition: f ≤ μ·N → m·g ≤ μ·m·ω²·r. The mass cancels: ω ≥ √(g / (μ·r)).", "ω<sub>min</sub> = √(10 / ({mu} · {r})) = √{=10/(mu*r)} = {w} rad/s.", "Note: the faster the drum turns, the larger N and the friction limit; so the laundry stays put once the drum spins fast enough."],
          de: ["Die Wäsche bewegt sich mit der Wand auf einem Kreis: Die Normalkraft der Wand liefert die Zentripetalkraft, N = m·ω²·r. Senkrecht hält die Haftreibung die Gewichtskraft im Gleichgewicht: f = m·g.", "Bedingung gegen Rutschen: f ≤ μ·N → m·g ≤ μ·m·ω²·r. Die Masse kürzt sich: ω ≥ √(g / (μ·r)).", "ω<sub>min</sub> = √(10 / ({mu} · {r})) = √{=10/(mu*r)} = {w} rad/s.", "Hinweis: Je schneller die Trommel dreht, desto größer sind N und die Reibungsgrenze; ab einer genügend hohen Drehzahl rutscht die Wäsche nicht mehr."],
        },
      },
      { // 4: yarış motosikleti: km/h verilir, en küçük viraj yarıçapı sorulur
        vars: {
          kmh: { values: [36, 54, 72, 90, 108] },
          mu: { values: [0.5, 0.8, 1] },
          v: "kmh * 5 / 18",
          r: "v * v / (mu * 10)",
        },
        where: ["abs(r - round(r)) < 0.000001", ...dsAyri(["r", "kmh * kmh / (mu * 10)", "v * v * mu / 10", "v * v / 10", "v / (mu * 10)"], 0.5)],
        answer: "r", unit: "m", decimals: 0,
        distractors: ["kmh * kmh / (mu * 10)", "v * v * mu / 10", "v * v / 10", "v / (mu * 10)"],
        text: T(
          "Bir yarış pistinin yatay ve düz bir virajında lastik–asfalt statik sürtünme katsayısı μ = {mu}. Bir motosikletli bu virajı {kmh} km/h süratle kaymadan dönmek istiyor. Virajın yarıçapı en az kaç m olmalıdır? (g = 10 m/s²; merkezcil kuvveti yalnız lastiklerle yol arasındaki sürtünme sağlar, hava direnci önemsizdir.)",
          "On a flat, horizontal bend of a racetrack the coefficient of static friction between tyre and asphalt is {mu}. A motorcyclist wants to take the bend at {kmh} km/h without skidding. What is the smallest radius, in m, the bend can have? (g = 10 m/s²; only the friction between tyres and road provides the centripetal force; air resistance is negligible.)",
          "In einer ebenen, waagerechten Kurve einer Rennstrecke beträgt die Haftreibungszahl zwischen Reifen und Asphalt {mu}. Ein Motorradfahrer will die Kurve mit {kmh} km/h ohne zu rutschen durchfahren. Welchen Radius muss die Kurve mindestens haben, in m? (g = 10 m/s²; die Zentripetalkraft liefert allein die Reibung zwischen Reifen und Straße; Luftwiderstand vernachlässigbar.)",
        ),
        steps: {
          tr: ["Sürati m/s'ye çevir: v = {kmh} km/h = {kmh} / 3,6 = {v} m/s.", "Merkezcil kuvveti yalnız statik sürtünme sağlar: m·v²/r ≤ μ·m·g → r ≥ v² / (μ·g).", "r<sub>min</sub> = {v}² / ({mu} · 10) = {=v*v} / {=mu*10} = {r} m.", "Yorum: Sürat iki katına çıkarsa gereken en küçük yarıçap dört katına çıkar."],
          en: ["Convert the speed to m/s: v = {kmh} km/h = {kmh} / 3.6 = {v} m/s.", "Only static friction provides the centripetal force: m·v²/r ≤ μ·m·g → r ≥ v² / (μ·g).", "r<sub>min</sub> = {v}² / ({mu} · 10) = {=v*v} / {=mu*10} = {r} m.", "Note: doubling the speed quadruples the smallest allowed radius."],
          de: ["Geschwindigkeit in m/s umrechnen: v = {kmh} km/h = {kmh} / 3,6 = {v} m/s.", "Nur die Haftreibung liefert die Zentripetalkraft: m·v²/r ≤ μ·m·g → r ≥ v² / (μ·g).", "r<sub>min</sub> = {v}² / ({mu} · 10) = {=v*v} / {=mu*10} = {r} m.", "Hinweis: Bei doppelter Geschwindigkeit vervierfacht sich der kleinste zulässige Radius."],
        },
      },
      { // 5: atlıkarınca platformu: tur/dk verilir, kaymamak için en küçük sürtünme katsayısı sorulur
        vars: {
          n: { values: [10, 15, 20, 30] },
          r: { values: [1, 2, 2.5, 3, 4, 5, 6] },
          w: "n / 10",
          mu: "w * w * r / 10",
        },
        where: ["abs(mu * 100 - round(mu * 100)) < 0.000001", "mu >= 0.1", "mu <= 0.9", ...dsAyri(["mu", "w * w * r", "n * n * r / 10", "w * r / 10", "w * w / (10 * r)"], 0.01)],
        answer: "mu", unit: "", decimals: 2,
        distractors: ["w * w * r", "n * n * r / 10", "w * r / 10", "w * w / (10 * r)"],
        text: T(
          "Yatay bir atlıkarınca platformu sabit açısal hızla dakikada {n} tur yapmaktadır. Platformun merkezinden {r} m uzakta duran bir çocuğun ayakkabısı ile platform arasındaki statik sürtünme katsayısı en az kaç olmalıdır ki çocuk platformda kaymasın? (π = 3, g = 10 m/s²)",
          "A horizontal carousel platform turns at a constant {n} revolutions per minute. What is the smallest coefficient of static friction between a child's shoes and the platform that keeps the child, standing {r} m from the centre, from slipping? (π = 3, g = 10 m/s²)",
          "Eine waagerechte Karussellplattform dreht sich gleichmäßig mit {n} Umdrehungen pro Minute. Wie groß muss die Haftreibungszahl zwischen den Schuhen eines Kindes und der Plattform mindestens sein, damit das Kind, das {r} m vom Mittelpunkt entfernt steht, nicht rutscht? (π = 3, g = 10 m/s²)",
        ),
        steps: {
          tr: ["Açısal hız: ω = 2π·n / 60 = 2 · 3 · {n} / 60 = {w} rad/s.", "Merkezcil kuvveti statik sürtünme sağlar: μ·m·g ≥ m·ω²·r → μ ≥ ω²·r / g.", "μ<sub>min</sub> = {w}² · {r} / 10 = {=w*w*r} / 10 = {mu}.", "Yorum: Merkezden uzaklaştıkça (r büyüdükçe) gereken sürtünme katsayısı artar."],
          en: ["Angular speed: ω = 2π·n / 60 = 2 · 3 · {n} / 60 = {w} rad/s.", "Static friction provides the centripetal force: μ·m·g ≥ m·ω²·r → μ ≥ ω²·r / g.", "μ<sub>min</sub> = {w}² · {r} / 10 = {=w*w*r} / 10 = {mu}.", "Note: the farther from the centre (larger r), the larger the required coefficient."],
          de: ["Winkelgeschwindigkeit: ω = 2π·n / 60 = 2 · 3 · {n} / 60 = {w} rad/s.", "Die Haftreibung liefert die Zentripetalkraft: μ·m·g ≥ m·ω²·r → μ ≥ ω²·r / g.", "μ<sub>min</sub> = {w}² · {r} / 10 = {=w*w*r} / 10 = {mu}.", "Hinweis: Je weiter vom Mittelpunkt entfernt (größeres r), desto größer die nötige Reibungszahl."],
        },
      },
    ],
  });

  // ---- Düşey çember kurgularının şekilleri (dusey-ip): tip = ip | dolap | loop | tambur ----
  // Ok boyları değerlerle tutarlıdır: ağırlık sabit 26 px; asıl kuvvet oranına göre (büyük oranlarda logaritmik) ölçeklenir.
  const dsUz = (F, W, cap) => { const q = F / W; return Math.max(9, Math.min(cap, q <= 1 ? 26 * q : 26 * (1 + 0.6 * Math.log2(q)))); };
  const dsFig = (o) => (v, f) => {
    const s = f.svg(340, 256), cx = 170, cy = 116, R = 66, top = !!v.top;
    const by = top ? cy - R : cy + R, bx = cx;
    const W = v.m * 10, lf = dsUz(o.fz(v), W, o.tip === "tambur" ? 34 : 46), lw = 26;
    const lab = (x, y, t, a) => f.text(x, y, t, { a: a || "middle", halo: true });
    const ring = `M${cx - R},${cy} A${R},${R} 0 1 0 ${cx + R},${cy} A${R},${R} 0 1 0 ${cx - R},${cy}`;
    const rk = Math.PI / 4;
    const radius = () => f.dashed(cx, cy, cx + R, cy) + lab(cx + R / 2, cy - 9, (o.rEt || "r") + " = " + f.$("r") + " m");
    let g = "";
    if (o.tip === "ip") {
      const d = top ? 1 : -1; // merkeze doğru (dikey)
      g += f.path(ring, "dash") + f.line(cx, cy, bx, by) + f.dot(cx, cy, 3.5) + lab(cx - 11, cy + 2, "O") + lab(bx + 8, (cy + by) / 2 + (top ? 14 : 0), "r = " + f.$("r") + " m", "start");
      g += f.circle(bx, by, 9) + f.text(bx, by, "m", { halo: true });
      g += f.arrow(bx, by + d * 9, bx, by + d * (9 + lf), "acc") + lab(bx - 8, by + d * (9 + lf / 2), "T", "end");
      if (top) g += f.arrow(bx + 15, by, bx + 15, by + lw) + lab(bx + 21, by + lw / 2, "mg", "start") + f.arrow(bx - 14, by, bx - 56, by) + lab(bx - 60, by, "v", "end");
      else g += f.arrow(bx, by + 9, bx, by + 9 + lw) + lab(bx + 7, by + 9 + lw / 2, "mg", "start") + f.arrow(bx + 14, by, bx + 56, by) + lab(bx + 61, by, "v", "start");
    } else if (o.tip === "dolap") {
      let sp = "";
      for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * rk; sp += f.line(cx, cy, cx + R * Math.cos(a), cy + R * Math.sin(a), "thin"); }
      g += sp + f.path(ring, "ln") + f.line(cx, cy, cx - 100, 236) + f.line(cx, cy, cx + 100, 236) + f.zemin("plain", cx - 115, cx + 115, 236) + f.dot(cx, cy, 4) + radius();
      g += f.rect(bx - 13, by - 9, 26, 18, "obj", 3) + f.text(bx, by, "m", { halo: true });
      g += f.arrow(bx, by - 9, bx, by - 9 - lf, "acc") + lab(bx - 7, by - 9 - lf / 2, "N", "end") + f.arrow(bx, by + 9, bx, by + 9 + lw) + lab(bx + 7, by + 9 + lw / 2, "mg", "start");
      if (top) g += f.arrow(bx - 17, by - 14, bx - 56, by - 14) + lab(bx - 60, by - 14, "v", "end");
      else g += f.arrow(bx + 17, by + 14, bx + 46, by + 14) + lab(bx + 50, by + 14, "v", "start");
    } else if (o.tip === "loop") {
      const cart = top ? f.rect(bx - 14, by + 4, 28, 12, "obj", 3) + f.circle(bx - 8, by + 2.5, 3) + f.circle(bx + 8, by + 2.5, 3)
        : f.rect(bx - 14, by - 16, 28, 12, "obj", 3) + f.circle(bx - 8, by - 2.5, 3) + f.circle(bx + 8, by - 2.5, 3);
      g += f.path(ring, "ln thick") + f.line(cx - 130, cy + R, cx - R, cy + R, "ln thick") + f.line(cx + R, cy + R, cx + 130, cy + R, "ln thick") + f.dot(cx, cy, 3.5) + radius() + cart;
      if (top) g += f.arrow(bx - 7, by + 16, bx - 7, by + 16 + lf, "acc") + lab(bx - 13, by + 16 + lf / 2, "N", "end") + f.arrow(bx + 7, by + 16, bx + 7, by + 16 + lw) + lab(bx + 13, by + 16 + lw / 2, "mg", "start") + f.arrow(bx - 20, by - 16, bx - 64, by - 16) + lab(bx - 68, by - 16, "v", "end");
      else g += f.arrow(bx - 7, by - 16, bx - 7, by - 16 - lf, "acc") + lab(bx - 13, by - 16 - lf / 2, "N", "end") + f.arrow(bx + 7, by - 10, bx + 7, by - 10 + lw) + lab(bx + 13, by - 10 + lw - 4, "mg", "start") + f.arrow(bx + 44, by + 24, bx + 86, by + 24) + lab(bx + 91, by + 24, "v", "start");
    } else if (o.tip === "tambur") {
      const iy = top ? cy - R + 10 : cy + R - 10;
      let hl = "";
      for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12 + 0.1; hl += f.dot(cx + (R - 5) * Math.cos(a), cy + (R - 5) * Math.sin(a), 1.1); }
      g += f.rect(cx - R - 26, cy - R - 26, 2 * R + 52, 2 * R + 52, "thin", 12) + f.path(ring, "ln") + hl + f.dot(cx, cy, 3.5) + radius();
      g += f.circle(bx, iy, 8) + f.text(bx, iy, "m", { halo: true });
      if (top) g += f.arrow(bx - 5, iy + 8, bx - 5, iy + 8 + lf, "acc") + lab(bx - 11, iy + 8 + lf / 2, "N", "end") + f.arrow(bx + 5, iy + 8, bx + 5, iy + 8 + lw) + lab(bx + 11, iy + 8 + lw / 2, "mg", "start") + f.arrow(bx - 12, iy - 1, bx - 40, iy - 1) + lab(bx - 44, iy - 1, "v", "end");
      else g += f.arrow(bx, iy - 8, bx, iy - 8 - lf, "acc") + lab(bx - 7, iy - 8 - lf / 2, "N", "end") + f.arrow(bx, iy + 8, bx, iy + 8 + lw) + lab(bx + 7, iy + 8 + lw / 2 + 2, "mg", "start") + f.arrow(bx + 12, iy + 1, bx + 40, iy + 1) + lab(bx + 44, iy + 1, "v", "start");
    }
    return s.add(g);
  };
  // Salıncak şekli (dusey-ip kurgu 5): bırakılma konumu, açı, zincir uzunluğu, en alttaki çocuk ve kuvvetler
  const salFig = (v, f) => {
    const s = f.svg(340, 256), ox = 170, oy = 26, Lp = 150, c = v.c, sn = Math.sqrt(1 - c * c);
    const ax = ox - Lp * sn, ay = oy + Lp * c, by = oy + Lp, bx = ox, G = by + 34;
    const lab = (x, y, t, a) => f.text(x, y, t, { a: a || "middle", halo: true });
    const W = v.m * 10, lf = dsUz(v.T, W, 60), lw = 26;
    let g = f.line(ox - 158, oy, ox + 158, oy, "ln thick") + f.line(ox - 158, oy, ox - 158, G) + f.line(ox + 158, oy, ox + 158, G) + f.zemin("plain", ox - 166, ox + 166, G);
    g += f.path(`M${ax},${ay} A${Lp},${Lp} 0 0 0 ${ox + Lp * sn},${ay}`, "dash") + f.dashed(ox, oy, ax, ay);
    g += f.circle(ax, ay, 6, "ghost") + f.path(`M${ox},${oy + 44} A44,44 0 0 1 ${ox - 44 * sn},${oy + 44 * c}`, "thin");
    g += lab(ox - 14, oy + 62, v.th + "°", "end") + lab(ax + (ox - ax) / 2 - 10, oy + Lp * c / 2 + 8, "L = " + f.$("L") + " m", "end");
    g += f.line(ox, oy, bx - 14, by) + f.line(ox, oy, bx + 14, by) + f.line(bx - 16, by, bx + 16, by, "ln thick");
    g += f.circle(bx, by - 27, 6) + f.line(bx, by - 21, bx, by - 6) + f.line(bx, by - 6, bx + 11, by - 6) + f.line(bx - 8, by - 17, bx + 8, by - 17);
    g += f.arrow(bx, by - 36, bx, by - 36 - lf, "acc") + lab(bx - 7, by - 36 - lf / 2, "T", "end");
    g += f.arrow(bx, by - 12, bx, by - 12 + lw + 6) + lab(bx + 7, by - 12 + lw, "mg", "start");
    g += f.arrow(bx + 24, by - 12, bx + 50, by - 12) + lab(bx + 54, by - 12, "v", "start");
    return s.add(g);
  };

  add({
    id: "fiz11-cembersel-dusey-ip", topic: "cembersel", grade: 12, level: 3,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: {
      m: { values: [0.2, 0.5, 1, 2] },
      r: { values: [0.5, 0.8, 1, 1.6, 2] },
      v: { values: [2, 3, 4, 5, 6, 8] },
      top: { values: [0, 1] },
      Fm: "m * v * v / r",
      T: "Fm + if(top, -10, 10) * m",
    },
    where: ["T > 0", "abs(T * 10 - round(T * 10)) < 0.000001"],
    answer: "T",
    unit: "N",
    distractors: ["Fm", "abs(Fm + if(top, 10, -10) * m)", "m * 10", "2 * Fm"],
    text: T(
      "Kütlesi {m} kg olan küçük bir top, {r} m uzunluğundaki hafif bir ipin ucunda düşey düzlemde çembersel hareket yapıyor. Top, çemberin {if:top|en üst|en alt} noktasından {v} m/s süratle geçtiği anda ipteki gerilme kuvveti kaç N'dir? (g = 10 m/s²)",
      "A small ball of mass {m} kg moves in a vertical circle on the end of a light string {r} m long. What is the tension in the string, in N, when the ball passes the {if:top|highest|lowest} point of the circle at {v} m/s? (g = 10 m/s²)",
      "Eine kleine Kugel der Masse {m} kg bewegt sich an einem leichten, {r} m langen Faden auf einem senkrechten Kreis. Wie groß ist die Fadenkraft in N, wenn die Kugel den {if:top|höchsten|tiefsten} Punkt des Kreises mit {v} m/s durchläuft? (g = 10 m/s²)",
    ),
    figure: dsFig({ tip: "ip", fz: (v) => v.T }),
    // Kurgular: düşey çemberde merkezcil kuvvet = net kuvvet; nesne, kuvvetin cinsi ve yönü her kurguda farklıdır.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: undefined,
    },
    scenarios: [
      {}, // 1: ipe bağlı top (gerilme)
      { // 2: lunapark çarkıfeleği: koltuğun tepkisi (üstte yukarı = merkezden dışa)
        figure: dsFig({ tip: "dolap", fz: (v) => v.N }),
        vars: {
          m: { values: [50, 60, 70, 80] },
          r: { values: [10, 15, 20, 25] },
          v: { values: [4, 5, 6, 8] },
          top: { values: [0, 1] },
          Fm: "m * v * v / r",
          N: "m * 10 + if(top, -Fm, Fm)",
        },
        where: ["abs(Fm - round(Fm)) < 0.000001", "N >= m * 2", ...dsAyri(["N", "m * 10", "Fm", "abs(m * 10 + if(top, Fm, -Fm))", "abs(m * v / r + if(top, -1, 1) * m * 10)"], 0.5)],
        answer: "N", unit: "N", decimals: 0,
        distractors: ["m * 10", "Fm", "abs(m * 10 + if(top, Fm, -Fm))", "abs(m * v / r + if(top, -1, 1) * m * 10)"],
        text: T(
          "Bir lunaparktaki düşey çarkıfelek, yarıçapı {r} m olan çember üzerinde sabit {v} m/s süratle dönmektedir. Çarkın kabinindeki {m} kg kütleli bir yolcu, kabin çemberin {if:top|en üst|en alt} noktasından geçerken koltuğun kendisine uyguladığı tepki kuvveti kaç N olur? (g = 10 m/s²)",
          "A vertical funfair wheel of radius {r} m turns at a constant speed of {v} m/s. A passenger of mass {m} kg sits in one of its cabins. When the cabin passes the {if:top|highest|lowest} point of the circle, what is the force of the seat on the passenger, in N? (g = 10 m/s²)",
          "Ein senkrechtes Riesenrad auf dem Jahrmarkt mit dem Radius {r} m dreht sich mit konstanter Bahngeschwindigkeit {v} m/s. In einer Gondel sitzt ein Fahrgast der Masse {m} kg. Wie groß ist die Kraft des Sitzes auf den Fahrgast in N, wenn die Gondel den {if:top|höchsten|tiefsten} Punkt des Kreises durchläuft? (g = 10 m/s²)",
        ),
        steps: {
          tr: ["Gereken merkezcil kuvvet: F<sub>m</sub> = m·v²/r = {m} · {=v*v} / {r} = {Fm} N (merkeze doğru).", "{if:top|En üst noktada merkez aşağıdadır. Ağırlık merkeze (aşağı), koltuğun tepkisi merkezden dışa (yukarı) yönelir: m·g − N = m·v²/r.|En alt noktada merkez yukarıdadır. Koltuğun tepkisi merkeze (yukarı), ağırlık dışa (aşağı) yönelir: N − m·g = m·v²/r.}", "N = {=m*10} {if:top|−|+} {Fm} = {N} N.", "Yorum: {if:top|Tepki ağırlıktan ({=m*10} N) küçüktür; yolcu kendini hafiflemiş hisseder.|Tepki ağırlıktan ({=m*10} N) büyüktür; yolcu kendini ağırlaşmış hisseder.}"],
          en: ["Required centripetal force: F<sub>c</sub> = m·v²/r = {m} · {=v*v} / {r} = {Fm} N (towards the centre).", "{if:top|At the top the centre is below. The weight points towards the centre (down), the seat force points away from it (up): m·g − N = m·v²/r.|At the bottom the centre is above. The seat force points towards the centre (up), the weight away from it (down): N − m·g = m·v²/r.}", "N = {=m*10} {if:top|−|+} {Fm} = {N} N.", "Note: {if:top|the seat force is smaller than the weight ({=m*10} N); the passenger feels lighter.|the seat force is larger than the weight ({=m*10} N); the passenger feels heavier.}"],
          de: ["Nötige Zentripetalkraft: F<sub>Z</sub> = m·v²/r = {m} · {=v*v} / {r} = {Fm} N (zum Mittelpunkt).", "{if:top|Im höchsten Punkt liegt der Mittelpunkt unten. Die Gewichtskraft zeigt zum Mittelpunkt (nach unten), die Sitzkraft vom Mittelpunkt weg (nach oben): m·g − N = m·v²/r.|Im tiefsten Punkt liegt der Mittelpunkt oben. Die Sitzkraft zeigt zum Mittelpunkt (nach oben), die Gewichtskraft davon weg (nach unten): N − m·g = m·v²/r.}", "N = {=m*10} {if:top|−|+} {Fm} = {N} N.", "Hinweis: {if:top|Die Sitzkraft ist kleiner als die Gewichtskraft ({=m*10} N); der Fahrgast fühlt sich leichter.|Die Sitzkraft ist größer als die Gewichtskraft ({=m*10} N); der Fahrgast fühlt sich schwerer.}"],
        },
      },
      { // 3: looping rayı: rayın vagona tepkisi (üstte de altta da merkeze doğru)
        figure: dsFig({ tip: "loop", fz: (v) => v.N }),
        vars: {
          m: { values: [1000, 1200, 1500, 2000] },
          r: { values: [8, 10, 15, 20, 25] },
          v: { values: [12, 15, 16, 20, 25] },
          top: { values: [0, 1] },
          Fm: "m * v * v / r",
          N: "Fm + if(top, -1, 1) * m * 10",
        },
        where: ["abs(Fm - round(Fm)) < 0.000001", "Fm <= m * 50", "top == 0 || v * v >= 12 * r", ...dsAyri(["N", "m * 10", "Fm", "abs(Fm + if(top, 1, -1) * m * 10)", "m * v * v / (2 * r) + m * 10"], 0.5)],
        answer: "N", unit: "N", decimals: 0,
        distractors: ["Fm", "m * 10", "abs(Fm + if(top, 1, -1) * m * 10)", "m * v * v / (2 * r) + m * 10"],
        text: T(
          "Bir lunapark trenindeki düşey looping kısmının yarıçapı {r} m'dir. Yolcularıyla birlikte kütlesi {m} kg olan tren vagonu, çemberin {if:top|en üst|en alt} noktasından {v} m/s süratle geçiyor. Bu anda ray vagona kaç N'luk bir tepki kuvveti uygular? (Vagon raydan kopmadan hareket eder; g = 10 m/s².)",
          "The vertical loop of a funfair roller coaster has a radius of {r} m. The car, together with its passengers, has a mass of {m} kg and passes the {if:top|highest|lowest} point of the loop at {v} m/s. What is the normal force of the track on the car at that moment, in N? (The car stays on the track; g = 10 m/s².)",
          "Der senkrechte Looping einer Achterbahn hat den Radius {r} m. Der Wagen hat samt Fahrgästen die Masse {m} kg und durchfährt den {if:top|höchsten|tiefsten} Punkt des Loopings mit {v} m/s. Wie groß ist in diesem Moment die Normalkraft der Schiene auf den Wagen in N? (Der Wagen bleibt auf der Schiene; g = 10 m/s².)",
        ),
        steps: {
          tr: ["Gereken merkezcil kuvvet: F<sub>m</sub> = m·v²/r = {m} · {=v*v} / {r} = {Fm} N (merkeze doğru).", "{if:top|En üst noktada merkez aşağıdadır; ağırlık ve rayın tepkisi ikisi de aşağı (merkeze) yönelir: N + m·g = m·v²/r.|En alt noktada merkez yukarıdadır; rayın tepkisi yukarı (merkeze), ağırlık aşağı yönelir: N − m·g = m·v²/r.}", "N = {Fm} {if:top|−|+} {=m*10} = {N} N.", "{if:top|Vagonun raydan kopmaması için N ≥ 0, yani v ≥ √(g·r) = {=sqrt(10*r):1} m/s olmalıdır; burada v = {v} m/s bu koşulu sağlar.|Bu noktada ray, vagonun ağırlığından ({=m*10} N) büyük bir kuvvet uygular; yolcular kendini ağırlaşmış hisseder.}"],
          en: ["Required centripetal force: F<sub>c</sub> = m·v²/r = {m} · {=v*v} / {r} = {Fm} N (towards the centre).", "{if:top|At the top the centre is below; the weight and the track's force both point down (towards the centre): N + m·g = m·v²/r.|At the bottom the centre is above; the track's force points up (towards the centre), the weight down: N − m·g = m·v²/r.}", "N = {Fm} {if:top|−|+} {=m*10} = {N} N.", "{if:top|To stay on the track we need N ≥ 0, i.e. v ≥ √(g·r) = {=sqrt(10*r):1} m/s; here v = {v} m/s satisfies this.|Here the track pushes with more than the car's weight ({=m*10} N); the passengers feel heavier.}"],
          de: ["Nötige Zentripetalkraft: F<sub>Z</sub> = m·v²/r = {m} · {=v*v} / {r} = {Fm} N (zum Mittelpunkt).", "{if:top|Im höchsten Punkt liegt der Mittelpunkt unten; Gewichtskraft und Schienenkraft zeigen beide nach unten (zum Mittelpunkt): N + m·g = m·v²/r.|Im tiefsten Punkt liegt der Mittelpunkt oben; die Schienenkraft zeigt nach oben (zum Mittelpunkt), die Gewichtskraft nach unten: N − m·g = m·v²/r.}", "N = {Fm} {if:top|−|+} {=m*10} = {N} N.", "{if:top|Damit der Wagen auf der Schiene bleibt, muss N ≥ 0 gelten, also v ≥ √(g·r) = {=sqrt(10*r):1} m/s; hier erfüllt v = {v} m/s das.|Hier drückt die Schiene mit mehr als der Gewichtskraft des Wagens ({=m*10} N); die Fahrgäste fühlen sich schwerer.}"],
        },
      },
      { // 4: çamaşır makinesi tamburu: çeperin tepkisi (açısal hız tur/dk ile verilir)
        figure: dsFig({ tip: "tambur", rEt: "R", fz: (v) => v.N }),
        vars: {
          m: { values: [0.2, 0.3, 0.4, 0.5, 0.8, 1] },
          r: { values: [0.2, 0.25, 0.3, 0.4, 0.5] },
          n: { values: [60, 90, 120, 150] },
          top: { values: [0, 1] },
          w: "n / 10",
          Fm: "m * w * w * r",
          N: "Fm + if(top, -1, 1) * m * 10",
        },
        where: ["abs(N * 10 - round(N * 10)) < 0.000001", "N >= m * 3", "N <= m * 60", ...dsAyri(["N", "m * 10", "Fm", "abs(Fm + if(top, 1, -1) * m * 10)", "m * w * w / r"], 0.05)],
        answer: "N", unit: "N", decimals: 1,
        distractors: ["Fm", "m * 10", "abs(Fm + if(top, 1, -1) * m * 10)", "m * w * w / r"],
        text: T(
          "Yatay eksen etrafında dönen bir çamaşır makinesinin tamburunun yarıçapı {r} m'dir. Tambur dakikada {n} tur yaparken kütlesi {m} kg olan ıslak bir çamaşır topağı, tamburun {if:top|en üst|en alt} noktasında çepere yapışık kalarak tamburla birlikte dönüyor. Bu anda çeperin çamaşıra uyguladığı tepki kuvveti kaç N'dir? (π = 3, g = 10 m/s²; topak noktasal kabul edilecektir.)",
          "The drum of a washing machine that rotates about a horizontal axis has a radius of {r} m. While it turns at {n} revolutions per minute, a wet lump of laundry of mass {m} kg stays pressed against the wall and moves with the drum. When the lump is at the {if:top|highest|lowest} point of the drum, what is the force of the wall on the laundry, in N? (π = 3, g = 10 m/s²; treat the lump as a point.)",
          "Die Trommel einer Waschmaschine, die sich um eine waagerechte Achse dreht, hat den Radius {r} m. Bei {n} Umdrehungen pro Minute bleibt ein nasser Wäscheklumpen der Masse {m} kg an der Wand haften und dreht sich mit. Wie groß ist die Kraft der Trommelwand auf die Wäsche in N, wenn der Klumpen im {if:top|höchsten|tiefsten} Punkt der Trommel ist? (π = 3, g = 10 m/s²; der Klumpen gilt als Massenpunkt.)",
        ),
        steps: {
          tr: ["Açısal hız: ω = 2π·n / 60 = 2 · 3 · {n} / 60 = {w} rad/s.", "Gereken merkezcil kuvvet: F<sub>m</sub> = m·ω²·r = {m} · {w}² · {r} = {Fm} N (merkeze doğru).", "{if:top|En üst noktada merkez aşağıdadır; çeperin tepkisi ve ağırlık ikisi de aşağı (merkeze) yönelir: N + m·g = m·ω²·r.|En alt noktada merkez yukarıdadır; çeperin tepkisi yukarı (merkeze), ağırlık aşağı yönelir: N − m·g = m·ω²·r.}", "N = {Fm} {if:top|−|+} {=m*10} = {N} N."],
          en: ["Angular speed: ω = 2π·n / 60 = 2 · 3 · {n} / 60 = {w} rad/s.", "Required centripetal force: F<sub>c</sub> = m·ω²·r = {m} · {w}² · {r} = {Fm} N (towards the centre).", "{if:top|At the top the centre is below; the wall's force and the weight both point down (towards the centre): N + m·g = m·ω²·r.|At the bottom the centre is above; the wall's force points up (towards the centre), the weight down: N − m·g = m·ω²·r.}", "N = {Fm} {if:top|−|+} {=m*10} = {N} N."],
          de: ["Winkelgeschwindigkeit: ω = 2π·n / 60 = 2 · 3 · {n} / 60 = {w} rad/s.", "Nötige Zentripetalkraft: F<sub>Z</sub> = m·ω²·r = {m} · {w}² · {r} = {Fm} N (zum Mittelpunkt).", "{if:top|Im höchsten Punkt liegt der Mittelpunkt unten; die Wandkraft und die Gewichtskraft zeigen beide nach unten (zum Mittelpunkt): N + m·g = m·ω²·r.|Im tiefsten Punkt liegt der Mittelpunkt oben; die Wandkraft zeigt nach oben (zum Mittelpunkt), die Gewichtskraft nach unten: N − m·g = m·ω²·r.}", "N = {Fm} {if:top|−|+} {=m*10} = {N} N."],
        },
      },
      { // 5: parktaki salıncak: enerji korunumu + en alt noktada Newton (zincirdeki toplam gerilme)
        figure: salFig,
        vars: {
          m: { values: [20, 25, 30, 40, 50] },
          L: { values: [2, 2.5, 3, 4] },
          s: { values: [1, 2, 3] },
          th: "pick(s, 37, 53, 60)",
          c: "pick(s, 0.8, 0.6, 0.5)",
          v2: "2 * 10 * L * (1 - c)",
          T: "m * 10 + m * v2 / L",
        },
        where: ["abs(T - round(T)) < 0.000001", ...dsAyri(["T", "m * 10", "2 * m * 10 * (1 - c)", "m * 10 * (2 - c)", "m * 10 * (3 - c)", "3 * m * 10"], 0.5)],
        answer: "T", unit: "N", decimals: 0,
        distractors: ["m * 10", "2 * m * 10 * (1 - c)", "m * 10 * (2 - c)", "m * 10 * (3 - c)", "3 * m * 10"],
        text: T(
          "Bir parkta, zincir uzunluğu {L} m olan bir salıncakta oturan {m} kg kütleli çocuk, zincirler düşeyle {th}° açı yapacak biçimde geriye çekiliyor ve serbest bırakılıyor. Çocuk en alt noktadan geçerken zincirlerdeki toplam gerilme kuvveti kaç N olur? (cos {th}° = {c}; g = 10 m/s²; zincirlerin ve oturağın kütlesi ile sürtünmeler önemsizdir, çocuk noktasal kabul edilecektir.)",
          "In a park, a child of mass {m} kg sits on a swing with chains {L} m long. The chains are pulled back to an angle of {th}° with the vertical and the swing is released. As the child passes the lowest point, what is the total tension in the chains, in N? (cos {th}° = {c}; g = 10 m/s²; the masses of the chains and the seat and friction are negligible; treat the child as a point.)",
          "In einem Park sitzt ein Kind der Masse {m} kg auf einer Schaukel mit {L} m langen Ketten. Die Ketten werden bis zu einem Winkel von {th}° zur Senkrechten zurückgezogen und die Schaukel losgelassen. Wie groß ist die gesamte Kettenkraft in N, wenn das Kind den tiefsten Punkt durchläuft? (cos {th}° = {c}; g = 10 m/s²; Massen von Ketten und Sitz sowie Reibung sind vernachlässigbar; das Kind gilt als Massenpunkt.)",
        ),
        steps: {
          tr: ["Yükseklik farkı: h = L·(1 − cosθ) = {L} · (1 − {c}) = {=L*(1-c):2} m.", "Enerji korunumu: m·g·h = ½·m·v² → v² = 2·g·h = 2 · 10 · {=L*(1-c):2} = {v2:1} m²/s².", "En alt noktada merkez yukarıdadır; zincir yukarı, ağırlık aşağı yönelir: T − m·g = m·v²/L → T = {=m*10} + {m} · {v2:1} / {L} = {T} N.", "Kontrol: v²/L = 2·g·(1 − cosθ) olduğundan L sadeleşir: T = m·g·(3 − 2·cosθ) = {=m*10} · {=3-2*c:1} = {T} N."],
          en: ["Height drop: h = L·(1 − cosθ) = {L} · (1 − {c}) = {=L*(1-c):2} m.", "Energy conservation: m·g·h = ½·m·v² → v² = 2·g·h = 2 · 10 · {=L*(1-c):2} = {v2:1} m²/s².", "At the lowest point the centre is above; the chains pull up, the weight acts down: T − m·g = m·v²/L → T = {=m*10} + {m} · {v2:1} / {L} = {T} N.", "Check: since v²/L = 2·g·(1 − cosθ), L cancels: T = m·g·(3 − 2·cosθ) = {=m*10} · {=3-2*c:1} = {T} N."],
          de: ["Höhenunterschied: h = L·(1 − cosθ) = {L} · (1 − {c}) = {=L*(1-c):2} m.", "Energieerhaltung: m·g·h = ½·m·v² → v² = 2·g·h = 2 · 10 · {=L*(1-c):2} = {v2:1} m²/s².", "Im tiefsten Punkt liegt der Mittelpunkt oben; die Ketten ziehen nach oben, die Gewichtskraft wirkt nach unten: T − m·g = m·v²/L → T = {=m*10} + {m} · {v2:1} / {L} = {T} N.", "Kontrolle: Wegen v²/L = 2·g·(1 − cosθ) kürzt sich L: T = m·g·(3 − 2·cosθ) = {=m*10} · {=3-2*c:1} = {T} N."],
        },
      },
    ],
  });

  add({
    id: "fiz11-cembersel-tumsek", topic: "cembersel", grade: 12, level: 2,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: {
      m: { values: [800, 1000, 1200, 1500] },
      r: { values: [20, 40, 50, 80, 100] },
      v: { values: [5, 10, 12, 15, 20] },
      N: "m * (10 - v * v / r)",
    },
    where: ["N > 0", "abs(N - round(N)) < 0.000001"],
    answer: "N",
    unit: "N",
    distractors: ["m * 10", "m * (10 + v * v / r)", "m * v * v / r", "m * 5"],
    text: T(
      "Kütlesi {m} kg olan bir otomobil, düşey kesiti {r} m yarıçaplı bir çember yayı biçimindeki tümseğin tepesinden {v} m/s süratle geçiyor. Bu anda yolun otomobile uyguladığı tepki kuvveti kaç N'dir? (g = 10 m/s²)",
      "A car of mass {m} kg drives over the top of a hump whose vertical cross-section is a circular arc of radius {r} m, at a speed of {v} m/s. What is the normal force of the road on the car at that moment, in N? (g = 10 m/s²)",
      "Ein Auto der Masse {m} kg fährt mit {v} m/s über die Kuppe eines Hügels, dessen senkrechter Querschnitt ein Kreisbogen mit dem Radius {r} m ist. Wie groß ist in diesem Moment die Normalkraft der Straße auf das Auto in N? (g = 10 m/s²)",
    ),
    scenarios: [
      {}, // 1: otomobil tümsek tepesinde (tepki)
      { // 2: çukur: tırın vadi dibinde yola uyguladığı tepki
        vars: { m: { values: [800, 1000, 1200, 1500] }, r: { values: [20, 40, 50, 80, 100] }, v: { values: [5, 10, 12, 15, 20] }, N: "m * (10 + v * v / r)" },
        where: ["abs(N - round(N)) < 0.000001"],
        answer: "N", unit: "N", decimals: 0,
        distractors: ["m * 10", "abs(m * (10 - v * v / r))", "m * v * v / r", "m * 15"],
        text: T("Kütlesi {m} kg olan bir otomobil, düşey kesiti {r} m yarıçaplı çember yayı olan bir çukurun en alt noktasından {v} m/s süratle geçiyor. Bu anda yolun otomobile uyguladığı tepki kuvveti kaç N'dir? (g = 10 m/s²)",
          "A car of mass {m} kg passes the lowest point of a dip whose vertical cross-section is a circular arc of radius {r} m, at {v} m/s. What is the normal force of the road on the car at that moment, in N? (g = 10 m/s²)",
          "Ein Auto der Masse {m} kg durchfährt mit {v} m/s den tiefsten Punkt einer Senke, deren senkrechter Querschnitt ein Kreisbogen mit dem Radius {r} m ist. Wie groß ist die Normalkraft der Straße auf das Auto in N? (g = 10 m/s²)"),
        steps: { tr: ["Çukurun dibinde merkez yukarıdadır: tepki yukarı, ağırlık aşağı yönelir.", "Net kuvvet merkezcildir: N − m·g = m·v²/r.", "N = m·(g + v²/r) = {m} · (10 + {=v*v/r}) = {N} N.", "Yorum: Tepki ağırlıktan büyüktür; yolcular kendini ağır hisseder."],
          en: ["At the bottom of a dip the centre is above: the normal force points up, the weight down.", "The net force is centripetal: N − m·g = m·v²/r.", "N = m·(g + v²/r) = {m} · (10 + {=v*v/r}) = {N} N.", "Note: the normal force exceeds the weight; passengers feel heavier."],
          de: ["Am tiefsten Punkt der Senke liegt der Mittelpunkt oben: Normalkraft nach oben, Gewichtskraft nach unten.", "Die resultierende Kraft ist die Zentripetalkraft: N − m·g = m·v²/r.", "N = m·(g + v²/r) = {m} · (10 + {=v*v/r}) = {N} N.", "Hinweis: Die Normalkraft ist größer als die Gewichtskraft; man fühlt sich schwerer."] } },
      { // 3: tümsekten kopma sınırı: en büyük sürat
        vars: { r: { values: [10, 40, 90, 160, 250] }, m: { values: [60, 800, 1000, 1500] }, v: "sqrt(10 * r)" },
        where: ["abs(v - round(v)) < 0.000001"],
        answer: "v", unit: "m/s", decimals: 0,
        distractors: ["10 * r", "sqrt(5 * r)", "v / 2", "2 * v"],
        text: T("Düşey kesiti {r} m yarıçaplı çember yayı olan bir tümseğin tepesinden geçen {m} kg kütleli bir araç, yolla temasını yitirmeden (yoldan kalkmadan) en fazla kaç m/s süratle geçebilir? (g = 10 m/s²)",
          "A vehicle of mass {m} kg crosses the top of a hump whose vertical cross-section is a circular arc of radius {r} m. What is the greatest speed, in m/s, at which it can cross without losing contact with the road? (g = 10 m/s²)",
          "Ein Fahrzeug der Masse {m} kg überquert die Kuppe eines Hügels, dessen senkrechter Querschnitt ein Kreisbogen mit dem Radius {r} m ist. Mit welcher größten Geschwindigkeit in m/s kann es darüberfahren, ohne den Kontakt zur Straße zu verlieren? (g = 10 m/s²)"),
        steps: { tr: ["Temas kesilmeden önceki sınır durumda tepki N = 0'dır.", "Ağırlık tek başına merkezcil kuvvettir: m·g = m·v²/r. Kütle sadeleşir: v = √(g·r).", "v = √(10 · {r}) = √{=10*r} = {v} m/s.", "Yorum: Sonuç kütleye bağlı değildir."],
          en: ["At the limit just before contact is lost, N = 0.", "The weight alone is the centripetal force: m·g = m·v²/r. The mass cancels: v = √(g·r).", "v = √(10 · {r}) = √{=10*r} = {v} m/s.", "Note: the result does not depend on the mass."],
          de: ["Im Grenzfall kurz vor dem Kontaktverlust ist N = 0.", "Die Gewichtskraft allein ist die Zentripetalkraft: m·g = m·v²/r. Die Masse kürzt sich: v = √(g·r).", "v = √(10 · {r}) = √{=10*r} = {v} m/s.", "Hinweis: Das Ergebnis hängt nicht von der Masse ab."] } },
      { // 4: tepkiden sürat
        vars: { m: { values: [800, 1000, 1200, 1500] }, r: { values: [20, 40, 50, 80, 100] }, v: { values: [5, 10, 12, 15, 20] }, N: "m * (10 - v * v / r)" },
        where: ["N > 0", "abs(N - round(N)) < 0.000001"],
        answer: "v", unit: "m/s", decimals: 0,
        distractors: ["sqrt(10 * r)", "sqrt(N * r / m)", "N / m", "sqrt(r * (10 + N / m))"],
        text: T("Düşey kesiti {r} m yarıçaplı çember yayı olan bir tümseğin tepesinden geçerken {m} kg kütleli bir otomobile yolun uyguladığı tepki kuvveti {N} N ölçülüyor. Otomobilin sürati kaç m/s'dir? (g = 10 m/s²)",
          "As a car of mass {m} kg crosses the top of a hump whose vertical cross-section is a circular arc of radius {r} m, the normal force of the road on it is measured as {N} N. What is the car's speed, in m/s? (g = 10 m/s²)",
          "Beim Überqueren der Kuppe eines Hügels (senkrechter Querschnitt: Kreisbogen mit Radius {r} m) wird auf ein Auto der Masse {m} kg eine Normalkraft der Straße von {N} N gemessen. Wie groß ist die Geschwindigkeit des Autos in m/s? (g = 10 m/s²)"),
        steps: { tr: ["Tepede merkez aşağıdadır: m·g − N = m·v²/r.", "v² = r·(g − N/m) = {r} · (10 − {=N/m}) = {=v*v} m²/s².", "v = {v} m/s."],
          en: ["At the top the centre is below: m·g − N = m·v²/r.", "v² = r·(g − N/m) = {r} · (10 − {=N/m}) = {=v*v} m²/s².", "v = {v} m/s."],
          de: ["Auf der Kuppe liegt der Mittelpunkt unten: m·g − N = m·v²/r.", "v² = r·(g − N/m) = {r} · (10 − {=N/m}) = {=v*v} m²/s².", "v = {v} m/s."] } },
      { // 5: çukurda tepkiden çukurun yarıçapı
        vars: { m: { values: [800, 1000, 1200, 1500] }, v: { values: [10, 12, 15, 20] }, r: { values: [20, 40, 50, 80, 100] }, N: "m * (10 + v * v / r)" },
        where: ["abs(N - round(N)) < 0.000001", "abs(v * v / r * 10 - round(v * v / r * 10)) < 0.000001"],
        answer: "r", unit: "m", decimals: 0,
        distractors: ["v * v / 10", "v * v * m / N", "v * v / (N / m + 10)", "v * v / (N / m)"],
        text: T("Bir tır, düşey kesiti çember yayı olan bir çukurun en alt noktasından {v} m/s süratle geçerken kütlesi {m} kg olan sürücüsü koltuğa {N} N'luk bir kuvvetle bastırılıyor. Çukurun yarıçapı kaç m'dir? (Sürücü tırla birlikte aynı çembersel yörüngeyi izler; g = 10 m/s².)",
          "A truck passes the lowest point of a dip whose vertical cross-section is a circular arc at {v} m/s, and its driver (mass {m} kg) is pressed into the seat with a force of {N} N. What is the radius of the dip, in m? (The driver follows the same circular path as the truck; g = 10 m/s².)",
          "Ein Lkw durchfährt den tiefsten Punkt einer Senke (senkrechter Querschnitt: Kreisbogen) mit {v} m/s; der Fahrer (Masse {m} kg) wird mit {N} N in den Sitz gedrückt. Wie groß ist der Radius der Senke in m? (Der Fahrer folgt derselben Kreisbahn wie der Lkw; g = 10 m/s².)"),
        steps: { tr: ["Çukurun dibinde: N − m·g = m·v²/r.", "v²/r = N/m − g = {=N/m} − 10 = {=v*v/r} m/s².", "r = v² / {=v*v/r} = {=v*v} / {=v*v/r} = {r} m."],
          en: ["At the bottom: N − m·g = m·v²/r.", "v²/r = N/m − g = {=N/m} − 10 = {=v*v/r} m/s².", "r = v² / {=v*v/r} = {=v*v} / {=v*v/r} = {r} m."],
          de: ["Am tiefsten Punkt: N − m·g = m·v²/r.", "v²/r = N/m − g = {=N/m} − 10 = {=v*v/r} m/s².", "r = v² / {=v*v/r} = {=v*v} / {=v*v/r} = {r} m."] } },
    ],
  });

  add({
    id: "fiz11-cembersel-egimli-viraj", topic: "cembersel", grade: 12, level: 3,
    vars: {
      s: { values: [1, 2] },
      ang: "pick(s, 37, 53)", tn: "pick(s, 0.75, 4 / 3)", sn: "pick(s, 0.6, 0.8)",
      r: { values: [30, 120, 270] },
      v: "sqrt(tn * 10 * r)",
    },
    answer: "v",
    unit: "m/s",
    distractors: ["sqrt(10 * r)", "sqrt(sn * 10 * r)", "sqrt(10 * r / tn)", "v / 2"],
    text: T(
      "Yarıçapı {r} m olan bir virajın yolu, yatayla {ang}° açı yapacak biçimde eğimli yapılmıştır. Sürtünme hiç olmasa bile bir aracın bu virajı kaymadan dönebilmesi için sürati kaç m/s olmalıdır? (tan {ang}° = {if:s == 1|0,75|4/3}; g = 10 m/s²)",
      "The road on a bend of radius {r} m is banked at {ang}° to the horizontal. At what speed, in m/s, can a car take the bend without skidding even if there is no friction at all? (tan {ang}° = {if:s == 1|0.75|4/3}; g = 10 m/s²)",
      "Die Fahrbahn einer Kurve mit dem Radius {r} m ist um {ang}° gegen die Waagerechte geneigt. Mit welcher Geschwindigkeit in m/s kann ein Auto die Kurve auch ganz ohne Reibung durchfahren, ohne zu rutschen? (tan {ang}° = {if:s == 1|0,75|4/3}; g = 10 m/s²)",
    ),
    scenarios: [
      {}, // 1: eğimli virajda en büyük sürat (r verilir)
      { // 2: yarıçap sorulur
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", tn: "pick(s, 0.75, 4 / 3)", v: { values: [15, 20, 30, 40] }, r: "v * v / (tn * 10)" },
        where: ["abs(r - round(r)) < 0.000001", "r >= 20", "r <= 400"],
        answer: "r", unit: "m", decimals: 0,
        distractors: ["v * v / 10", "v * v * tn / 10", "v * v / (tn * 20)", "v / (tn * 10)"],
        text: T("Sürtünmenin önemsiz olduğu eğimli bir demiryolu virajında dış ray iç raydan yükseltilmiş, ray düzlemi yatayla {ang}° açı yapıyor. Tren {v} m/s süratle virajı raylara yan kuvvet binmeden dönecek biçimde tasarlandığına göre virajın yarıçapı kaç m'dir? (tan {ang}° = {if:s == 1|0,75|4/3}; g = 10 m/s²)",
          "On a banked railway curve with negligible friction, the outer rail is raised so the track plane makes {ang}° with the horizontal. If it is designed so a train at {v} m/s takes the curve without sideways force on the rails, what is the radius of the curve, in m? (tan {ang}° = {if:s == 1|0.75|4/3}; g = 10 m/s²)",
          "In einer überhöhten Gleiskurve ohne Reibung ist die Gleisebene um {ang}° gegen die Waagerechte geneigt. Der Zug soll mit {v} m/s die Kurve ohne seitliche Kraft auf die Schienen durchfahren. Wie groß ist der Kurvenradius in m? (tan {ang}° = {if:s == 1|0,75|4/3}; g = 10 m/s²)"),
        steps: { tr: ["Yan kuvvet yoksa yalnız N ve m·g etkir: N·cosθ = m·g, N·sinθ = m·v²/r → tanθ = v² / (g·r).", "r = v² / (g·tanθ).", "r = {v}² / (10 · {if:s == 1|0,75|4/3}) = {=v*v} / {=10*tn:2} = {r} m."],
          en: ["With no sideways force only N and m·g act: N·cosθ = m·g, N·sinθ = m·v²/r → tanθ = v² / (g·r).", "r = v² / (g·tanθ).", "r = {v}² / (10 · {if:s == 1|0.75|4/3}) = {=v*v} / {=10*tn:2} = {r} m."],
          de: ["Ohne Seitenkraft wirken nur N und m·g: N·cosθ = m·g, N·sinθ = m·v²/r → tanθ = v² / (g·r).", "r = v² / (g·tanθ).", "r = {v}² / (10 · {if:s == 1|0,75|4/3}) = {=v*v} / {=10*tn:2} = {r} m."] } },
      { // 3: tan θ sorulur (velodrom)
        vars: { pr: { values: [1, 2, 3, 4] }, v: "pick(pr, 10, 10, 15, 20)", r: "pick(pr, 40, 20, 30, 40)", tn: "v * v / (10 * r)" },
        answer: "tn", unit: "", decimals: 2,
        distractors: ["v * v / r", "v / (10 * r)", "10 * r / (v * v)", "v * v / (20 * r)"],
        text: T("Yarıçapı {r} m olan dairesel bir bisiklet velodromunun virajı, sürtünmeye gerek kalmadan bisikletlerin {v} m/s süratle dönebilmesi için eğimli yapılmıştır. Virajın yatayla yaptığı açının tanjantı kaçtır? (g = 10 m/s²)",
          "The curve of a circular cycling velodrome of radius {r} m is banked so that bikes can take it at {v} m/s without needing friction. What is the tangent of the banking angle? (g = 10 m/s²)",
          "Die Kurve einer kreisförmigen Radrennbahn mit dem Radius {r} m ist so überhöht, dass Räder sie mit {v} m/s ohne Reibung durchfahren können. Wie groß ist der Tangens des Neigungswinkels? (g = 10 m/s²)"),
        steps: { tr: ["Sürtünme yoksa N·cosθ = m·g ve N·sinθ = m·v²/r.", "Oranlayınca tanθ = v² / (g·r).", "tanθ = {v}² / (10 · {r}) = {=v*v} / {=10*r} = {tn:2}."],
          en: ["Without friction N·cosθ = m·g and N·sinθ = m·v²/r.", "Dividing: tanθ = v² / (g·r).", "tanθ = {v}² / (10 · {r}) = {=v*v} / {=10*r} = {tn:2}."],
          de: ["Ohne Reibung gilt N·cosθ = m·g und N·sinθ = m·v²/r.", "Division ergibt tanθ = v² / (g·r).", "tanθ = {v}² / (10 · {r}) = {=v*v} / {=10*r} = {tn:2}."] } },
      { // 4: km/h cinsinden sürat
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", tn: "pick(s, 0.75, 4 / 3)", r: { values: [30, 120, 270] }, v: "sqrt(tn * 10 * r)", kmh: "v * 3.6" },
        where: ["abs(v - round(v)) < 0.000001"],
        answer: "kmh", unit: "km/h", decimals: 0,
        distractors: ["v", "kmh / 3.6", "sqrt(10 * r) * 3.6", "kmh / 2"],
        text: T("Bir yarış pistinin yarıçapı {r} m olan virajı yatayla {ang}° açı yapacak biçimde eğimlidir. Sürtünme olmasa da araçların kaymadan dönebileceği sürat kaç km/h'dir? (tan {ang}° = {if:s == 1|0,75|4/3}; g = 10 m/s²)",
          "A racetrack bend of radius {r} m is banked at {ang}° to the horizontal. Even with no friction, at what speed, in km/h, can cars take it without sliding? (tan {ang}° = {if:s == 1|0.75|4/3}; g = 10 m/s²)",
          "Eine Kurve einer Rennstrecke mit dem Radius {r} m ist um {ang}° gegen die Waagerechte geneigt. Mit welcher Geschwindigkeit in km/h können Autos sie auch ohne Reibung rutschfrei durchfahren? (tan {ang}° = {if:s == 1|0,75|4/3}; g = 10 m/s²)"),
        steps: { tr: ["Sürtünmesiz eğimli virajda tanθ = v² / (g·r) → v = √(g·r·tanθ).", "v = √(10 · {r} · {if:s == 1|0,75|4/3}) = √{=tn*10*r} = {v} m/s.", "km/h'ye çevir: {v} · 3,6 = {kmh} km/h."],
          en: ["On a frictionless banked bend tanθ = v² / (g·r) → v = √(g·r·tanθ).", "v = √(10 · {r} · {if:s == 1|0.75|4/3}) = √{=tn*10*r} = {v} m/s.", "Convert to km/h: {v} · 3.6 = {kmh} km/h."],
          de: ["In einer reibungsfreien überhöhten Kurve gilt tanθ = v² / (g·r) → v = √(g·r·tanθ).", "v = √(10 · {r} · {if:s == 1|0,75|4/3}) = √{=tn*10*r} = {v} m/s.", "Umrechnen in km/h: {v} · 3,6 = {kmh} km/h."] } },
      { // 5: net yatay kuvvet
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", tn: "pick(s, 0.75, 4 / 3)", m: { values: [60, 90, 120, 150] }, F: "m * 10 * tn" },
        where: ["abs(F - round(F)) < 0.000001"],
        answer: "F", unit: "N", decimals: 0,
        distractors: ["m * 10", "m * 10 / tn", "m * 10 * tn * tn", "m * 10 * pick(s, 0.6, 0.8)"],
        text: T("Yatayla {ang}° eğimli, sürtünmesiz bir kış sporları kızak pistinin virajında, istenen sürat ile dönen kütlesi {m} kg olan bir kızakçıya pistin uyguladığı normal kuvvetin yatay bileşeni, merkezcil kuvvete eşittir. Bu merkezcil kuvvet kaç N'dir? (Kızakçı virajı kaymadan, pist düzleminde dengede kalarak dönmektedir; tan {ang}° = {if:s == 1|0,75|4/3}; g = 10 m/s².)",
          "On the bend of a frictionless bobsleigh track banked at {ang}° to the horizontal, the horizontal component of the track's normal force on a {m} kg rider is the centripetal force. What is this centripetal force, in N? (The rider stays in equilibrium on the track surface without sliding; tan {ang}° = {if:s == 1|0.75|4/3}; g = 10 m/s².)",
          "In der Kurve einer reibungsfreien Bobbahn, die um {ang}° gegen die Waagerechte geneigt ist, ist die waagerechte Komponente der Normalkraft auf einen Fahrer der Masse {m} kg die Zentripetalkraft. Wie groß ist diese Zentripetalkraft in N? (Der Fahrer bleibt rutschfrei im Gleichgewicht auf der Bahnfläche; tan {ang}° = {if:s == 1|0,75|4/3}; g = 10 m/s².)"),
        steps: { tr: ["Düşeyde denge: N·cosθ = m·g. Yatayda merkezcil kuvvet: F = N·sinθ.", "F = m·g·tanθ.", "F = {m} · 10 · {if:s == 1|0,75|4/3} = {F} N."],
          en: ["Vertical balance: N·cosθ = m·g. Horizontal centripetal force: F = N·sinθ.", "F = m·g·tanθ.", "F = {m} · 10 · {if:s == 1|0.75|4/3} = {F} N."],
          de: ["Senkrechtes Gleichgewicht: N·cosθ = m·g. Waagerechte Zentripetalkraft: F = N·sinθ.", "F = m·g·tanθ.", "F = {m} · 10 · {if:s == 1|0,75|4/3} = {F} N."] } },
    ],
  });

  add({
    id: "fiz10-kavram-enerji", topic: "enerji", grade: 9, level: 1,
    bank: [
      V(T("Aşağıdakilerden hangisi yenilenebilir bir enerji kaynağıdır?", "Which of the following is a renewable energy source?", "Welche der folgenden ist eine erneuerbare Energiequelle?"),
        T("Rüzgâr", "Wind", "Wind"),
        [T("Kömür", "Coal", "Kohle"), T("Doğal gaz", "Natural gas", "Erdgas"), T("Petrol", "Oil", "Erdöl"), T("Uranyum", "Uranium", "Uran"), T("Linyit", "Lignite", "Braunkohle")],
        T("Yenilenebilir kaynaklar doğada sürekli yeniden oluşur: güneş, rüzgâr, akarsu (hidroelektrik), jeotermal, dalga ve biyokütle. Kömür, linyit, petrol ve doğal gaz milyonlarca yılda oluşan fosil yakıtlardır; uranyum da tükenebilir bir nükleer yakıttır.",
          "Renewable sources are replenished naturally: solar, wind, flowing water (hydroelectric), geothermal, waves and biomass. Coal, lignite, oil and natural gas are fossil fuels formed over millions of years; uranium is a finite nuclear fuel.",
          "Erneuerbare Quellen erneuern sich ständig: Sonne, Wind, Wasserkraft, Erdwärme, Wellen und Biomasse. Kohle, Braunkohle, Erdöl und Erdgas sind über Jahrmillionen entstandene fossile Brennstoffe; Uran ist ein endlicher Kernbrennstoff.")),
      V(T("Hidroelektrik santralinde barajdaki suyun enerjisi elektriğe dönüşürken enerji dönüşümlerinin sırası aşağıdakilerden hangisidir?", "In a hydroelectric power station, in what order is the energy of the water in the dam converted into electricity?", "In welcher Reihenfolge wird in einem Wasserkraftwerk die Energie des gestauten Wassers in elektrische Energie umgewandelt?"),
        T("Çekim potansiyel → kinetik → elektrik enerjisi", "Gravitational potential → kinetic → electrical energy", "Lageenergie → kinetische → elektrische Energie"),
        [T("Kinetik → çekim potansiyel → elektrik enerjisi", "Kinetic → gravitational potential → electrical energy", "Kinetische → Lage- → elektrische Energie"), T("Kimyasal → ısı → elektrik enerjisi", "Chemical → heat → electrical energy", "Chemische → Wärme → elektrische Energie"), T("Nükleer → ısı → elektrik enerjisi", "Nuclear → heat → electrical energy", "Kern- → Wärme → elektrische Energie"), T("Işık → elektrik enerjisi", "Light → electrical energy", "Licht → elektrische Energie"), T("Elektrik → kinetik → çekim potansiyel enerjisi", "Electrical → kinetic → gravitational potential energy", "Elektrische → kinetische → Lageenergie")],
        T("Yüksekte tutulan suyun çekim potansiyel enerjisi vardır. Su düşerken bu enerji kinetik enerjiye dönüşür; hızlı akan su türbini döndürür ve jeneratör türbinin kinetik enerjisini elektrik enerjisine çevirir.",
          "Water held high up has gravitational potential energy. As it falls this becomes kinetic energy; the fast water turns the turbine, and the generator converts the turbine's kinetic energy into electrical energy.",
          "Hoch gestautes Wasser hat Lageenergie. Beim Herabfallen wird sie zu kinetischer Energie; das schnelle Wasser dreht die Turbine, und der Generator wandelt deren kinetische Energie in elektrische Energie um.")),
      V(T("Aynı yükü aynı yüksekliğe biri 10 s'de, diğeri 20 s'de çıkaran iki motor için aşağıdakilerden hangisi doğrudur?", "Two motors lift the same load to the same height, one in 10 s and the other in 20 s. Which statement is true?", "Zwei Motoren heben dieselbe Last auf dieselbe Höhe, einer in 10 s, der andere in 20 s. Was gilt?"),
        T("Yaptıkları iş eşittir; 10 s'de çıkaranın gücü iki katıdır", "They do the same work; the one taking 10 s has twice the power", "Sie verrichten dieselbe Arbeit; der 10-s-Motor hat die doppelte Leistung"),
        [T("10 s'de çıkaran iki kat iş yapar", "The one taking 10 s does twice the work", "Der 10-s-Motor verrichtet doppelt so viel Arbeit"), T("Güçleri eşittir", "Their powers are equal", "Ihre Leistungen sind gleich"), T("20 s'de çıkaranın gücü daha büyüktür", "The one taking 20 s has more power", "Der 20-s-Motor hat die größere Leistung"), T("20 s'de çıkaran iki kat iş yapar", "The one taking 20 s does twice the work", "Der 20-s-Motor verrichtet doppelt so viel Arbeit"), T("İş ve güç süreye bağlı değildir", "Neither work nor power depends on time", "Weder Arbeit noch Leistung hängen von der Zeit ab")],
        T("İş, kuvvet ile yolun çarpımıdır (W = m·g·h); süreye bağlı değildir, iki motor eşit iş yapar. Güç ise birim zamanda yapılan iştir (P = W / t): aynı işi yarı sürede yapan motorun gücü iki katıdır.",
          "Work is force times distance (W = m·g·h); it does not depend on time, so both motors do the same work. Power is work per unit time (P = W / t): the motor doing the same work in half the time has twice the power.",
          "Arbeit ist Kraft mal Weg (W = m·g·h) und hängt nicht von der Zeit ab; beide verrichten dieselbe Arbeit. Leistung ist Arbeit pro Zeit (P = W / t): Wer dieselbe Arbeit in der halben Zeit schafft, hat die doppelte Leistung.")),
      V(T("Sürtünmesiz bir eğik düzlemin tepesinden serbest bırakılan bir cisim aşağı doğru kayarken cismin mekanik enerjisi için ne söylenebilir?", "A body released from the top of a frictionless inclined plane slides down. What can be said about its mechanical energy?", "Ein Körper wird oben auf einer reibungsfreien schiefen Ebene losgelassen und gleitet hinunter. Was gilt für seine mechanische Energie?"),
        T("Sabit kalır; potansiyel enerji azaldıkça kinetik enerji artar", "It stays constant; kinetic energy increases as potential energy decreases", "Sie bleibt konstant; die kinetische Energie wächst, wie die potenzielle abnimmt"),
        [T("Sürekli artar, çünkü cismin hızı artmaktadır", "It keeps increasing, because the object's speed keeps growing", "Sie nimmt ständig zu, weil die Geschwindigkeit des Körpers wächst"), T("Sürekli azalır, çünkü cismin yüksekliği azalmaktadır", "It keeps decreasing, because the object's height keeps falling", "Sie nimmt ständig ab, weil die Höhe des Körpers abnimmt"), T("Hem potansiyel hem kinetik enerji artar, bu yüzden toplam artar", "Both potential and kinetic energy increase, so the total increases", "Sowohl potenzielle als auch kinetische Energie nehmen zu, also nimmt die Summe zu"), T("Kinetik enerji sabit kalır, yalnızca potansiyel enerji azalır", "Kinetic energy stays constant and only the potential energy decreases", "Die kinetische Energie bleibt konstant, nur die potenzielle nimmt ab")],
        T("Sürtünme yokken yalnızca çekim kuvveti iş yapar; mekanik enerji (potansiyel + kinetik) korunur. Yükseklik azaldıkça potansiyel enerji, aynı miktarda kinetik enerjiye dönüşür ve cisim hızlanır.",
          "Without friction only gravity does work and the mechanical energy (potential + kinetic) is conserved. As the height decreases, potential energy turns into an equal amount of kinetic energy and the body speeds up.",
          "Ohne Reibung verrichtet nur die Schwerkraft Arbeit, und die mechanische Energie (potenziell + kinetisch) bleibt erhalten. Mit abnehmender Höhe wandelt sich potenzielle Energie in gleich viel kinetische Energie um, und der Körper wird schneller.")),
      V(T("Elektrik enerjisinin %40'ını ışığa dönüştüren bir lambada, enerjinin geri kalanı için aşağıdakilerden hangisi söylenebilir?", "In a lamp that converts 40% of its electrical energy into light, what can be said about the rest of the energy?", "Was lässt sich bei einer Lampe, die 40 % ihrer elektrischen Energie in Licht umwandelt, über den Rest der Energie sagen?"),
        T("Büyük ölçüde ısıya dönüşür; toplam enerji korunur", "It is mostly converted to heat; the total energy is conserved", "Er wird größtenteils zu Wärme; die Gesamtenergie bleibt erhalten"),
        [T("Verimsizlik nedeniyle tamamen yok olur", "It disappears completely because of the inefficiency", "Er geht wegen der Ineffizienz restlos verloren"), T("Sonunda tamamı ışığa dönüşür, verim %100 olur", "All of it eventually becomes light, so the efficiency is 100%", "Er wird vollständig zu Licht, sodass der Wirkungsgrad 100 % beträgt"), T("Elektrik kaynağına geri akar ve depolanır", "It flows back to the electrical source and is stored", "Er fließt in die Stromquelle zurück und wird dort gespeichert"), T("Lamba, kaybolan enerjiyi kendi içinde yeniden üretir", "The lamp itself generates the lost energy all over again", "Die Lampe erzeugt die verlorene Energie selbst wieder neu")],
        T("Enerji yoktan var olmaz, vardan yok olmaz; yalnız dönüşür. Verim = yararlı enerji / harcanan enerji olduğundan %40 verimde kalan %60'ın büyük bölümü, lambanın ısınmasıyla ısı olarak çevreye yayılır.",
          "Energy is neither created nor destroyed; it only changes form. Since efficiency = useful energy / energy supplied, at 40% efficiency most of the remaining 60% is released to the surroundings as heat from the warming lamp.",
          "Energie wird weder erzeugt noch vernichtet; sie wandelt sich nur um. Da Wirkungsgrad = Nutzenergie / zugeführte Energie, wird bei 40 % Wirkungsgrad der Großteil der restlichen 60 % als Wärme der sich erwärmenden Lampe an die Umgebung abgegeben.")),
    ],
  });

  // ===================== 10. SINIF · İŞ, GÜÇ, MEKANİK ENERJİ =====================

  add({
    id: "fiz10-guc-vinc", topic: "enerji", grade: 9, level: 1,
    vars: {
      m: { values: [50, 100, 200, 300, 500] },
      h: { values: [4, 5, 10, 12, 15, 20] },
      t: { values: [5, 10, 20, 25, 40, 50] },
      P: "m * 10 * h / t",
    },
    where: "abs(P - round(P)) < 0.000001",
    answer: "P",
    unit: "W",
    distractors: ["m * h / t", "m * 10 * h", "m * 10 * h / (2 * t)", "m * 10 / t"],
    text: T(
      "Bir vinç, {m} kg kütleli bir yükü {t} saniyede sabit süratle {h} m yukarı çıkarıyor. Vincin bu sırada yüke aktardığı güç kaç W'tır? (g = 10 m/s²)",
      "A crane lifts a load of mass {m} kg at constant speed through {h} m in {t} seconds. What power, in W, does the crane deliver to the load? (g = 10 m/s²)",
      "Ein Kran hebt eine Last der Masse {m} kg in {t} Sekunden mit konstanter Geschwindigkeit {h} m hoch. Welche Leistung in W überträgt der Kran dabei auf die Last? (g = 10 m/s²)",
    ),
    // Kurgular: aynı model (P = m·g·h/t); farklı yük ve makine.
    scenarios: [
      {}, // 1: ana şablon
      { // 2: asansör
        text: T(
          "Bir asansör motoru, {m} kg kütleli bir kabini {t} saniyede sabit süratle {h} m yukarı çıkarıyor. Motorun bu sırada kabine aktardığı güç kaç W'tır? (g = 10 m/s²)",
          "A lift motor raises a {m} kg cabin by {h} m at constant speed in {t} seconds. What power does the motor deliver to the cabin, in W? (g = 10 m/s²)",
          "Ein Aufzugmotor hebt eine Kabine von {m} kg in {t} Sekunden mit konstanter Geschwindigkeit um {h} m an. Welche Leistung gibt der Motor dabei an die Kabine ab, in W? (g = 10 m/s²)",
        ),
      },
      { // 3: su kulesi pompası
        text: T(
          "Bir pompa, {m} kg kütleli suyu {t} saniyede sabit süratle {h} m yüksekteki depoya çıkarıyor. Pompanın bu sırada suya aktardığı güç kaç W'tır? (g = 10 m/s²)",
          "A pump lifts {m} kg of water to a tank {h} m higher at constant speed in {t} seconds. What power does the pump deliver to the water, in W? (g = 10 m/s²)",
          "Eine Pumpe fördert {m} kg Wasser in {t} Sekunden mit konstanter Geschwindigkeit in einen {h} m höher gelegenen Tank. Welche Leistung gibt die Pumpe dabei an das Wasser ab, in W? (g = 10 m/s²)",
        ),
      },
      { // 4: halterci
        text: T(
          "Bir halterci, {m} kg kütleli bir halteri {t} saniyede sabit süratle {h} m yukarı kaldırıyor. Halterci bu sırada halstere kaç W güç aktarmıştır? (g = 10 m/s²)",
          "A weightlifter raises a {m} kg barbell by {h} m at constant speed in {t} seconds. What power does the lifter deliver to the barbell, in W? (g = 10 m/s²)",
          "Ein Gewichtheber hebt eine Hantel von {m} kg in {t} Sekunden mit konstanter Geschwindigkeit um {h} m an. Welche Leistung gibt der Heber dabei an die Hantel ab, in W? (g = 10 m/s²)",
        ),
      },
      { // 5: yük asansörü kovası
        text: T(
          "Bir maden ocağındaki kepçe düzeneği, {m} kg kütleli cevheri {t} saniyede sabit süratle {h} m yukarı çıkarıyor. Düzeneğin bu sırada cevhere aktardığı güç kaç W'tır? (g = 10 m/s²)",
          "A hoist in a mine raises {m} kg of ore by {h} m at constant speed in {t} seconds. What power does the hoist deliver to the ore, in W? (g = 10 m/s²)",
          "Eine Fördereinrichtung in einem Bergwerk hebt {m} kg Erz in {t} Sekunden mit konstanter Geschwindigkeit um {h} m. Welche Leistung gibt die Einrichtung dabei an das Erz ab, in W? (g = 10 m/s²)",
        ),
      },
    ],
  });

  add({
    id: "fiz10-guc-kuvvet-hiz", topic: "enerji", grade: 9, level: 2,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: {
      P: { values: [20, 30, 40, 50, 60, 80] },
      v: { values: [10, 15, 20, 25, 30] },
      F: "P * 1000 / v",
    },
    where: "abs(F - round(F)) < 0.000001",
    answer: "F",
    unit: "N",
    distractors: ["P * 1000 * v / 100", "P * 100 / v", "P * 1000", "F * 2"],
    text: T(
      "Bir otomobil düz ve yatay bir yolda {v} m/s sabit süratle gidiyor. Motorun bu sırada verdiği güç {P} kW olduğuna göre otomobile hareket yönüne zıt etki eden toplam direnç kuvveti (sürtünme ve hava direnci) kaç N'dir?",
      "A car travels along a straight, level road at a constant speed of {v} m/s. The engine is delivering {P} kW. What is the total resistive force (friction and air resistance) acting against the motion, in N?",
      "Ein Auto fährt auf einer geraden, ebenen Straße mit der konstanten Geschwindigkeit {v} m/s. Der Motor gibt dabei {P} kW ab. Wie groß ist die gesamte bremsende Kraft (Reibung und Luftwiderstand) in N?",
    ),
    // Kurgular: aynı ilke (P = F·v, sabit sürat); farklı bilinen/istenen (güç, sürat, iş, verimli motor).
    scenarios: [
      {}, // 1: otomobil, direnç kuvveti (ana şablon)
      { // 2: kamyon — direnç kuvvetinden motor gücü
        answer: "P", decimals: 0, unit: "kW",
        distractors: ["F * v", "F / v", "F * v / 100", "F / (1000 * v)"],
        text: T(
          "Dolu bir kamyon düz ve yatay yolda {v} m/s sabit süratle ilerlerken kamyona hareket yönüne zıt toplam {F} N direnç kuvveti etki ediyor. Motorun bu sırada verdiği güç kaç kW'dır?",
          "A loaded truck travels along a level road at a constant {v} m/s while a total resistive force of {F} N acts against its motion. What power is the engine delivering, in kW?",
          "Ein beladener Lastwagen fährt auf ebener Straße mit konstant {v} m/s, während eine gesamte bremsende Kraft von {F} N entgegen der Bewegung wirkt. Welche Leistung gibt der Motor dabei ab, in kW?",
        ),
        steps: {
          tr: ["Sürat sabit: itme kuvveti direnç kuvvetine eşittir; P = F·v.", "P = {F} · {v} = {=F*v} W = {P} kW."],
          en: ["The speed is constant: driving force = resistive force; P = F·v.", "P = {F} · {v} = {=F*v} W = {P} kW."],
          de: ["Die Geschwindigkeit ist konstant: Antriebskraft = bremsende Kraft; P = F·v.", "P = {F} · {v} = {=F*v} W = {P} kW."],
        },
      },
      { // 3: elektrikli bisiklet — sürat bilinmiyor
        answer: "v", decimals: 0, unit: "m/s",
        distractors: ["P * F / 1000", "F / (P * 1000)", "P / F", "P * 100 / F"],
        text: T(
          "Bir elektrikli bisiklet düz yolda sabit süratle giderken motor {P} kW güç veriyor ve bisiklete toplam {F} N'luk bir direnç kuvveti etki ediyor. Bisikletin sürati kaç m/s'dir?",
          "An electric bicycle rides at constant speed on a level road; the motor delivers {P} kW and a total resistive force of {F} N acts on it. What is the speed of the bicycle, in m/s?",
          "Ein E-Bike fährt auf ebener Straße mit konstanter Geschwindigkeit; der Motor gibt {P} kW ab, und eine gesamte bremsende Kraft von {F} N wirkt auf es. Wie groß ist die Geschwindigkeit des E-Bikes, in m/s?",
        ),
        steps: {
          tr: ["Sabit sürat: motor kuvveti = direnç kuvveti; P = F·v → v = P / F.", "v = {=P*1000} / {F} = {v} m/s."],
          en: ["Constant speed: motor force = resistive force; P = F·v → v = P / F.", "v = {=P*1000} / {F} = {v} m/s."],
          de: ["Konstante Geschwindigkeit: Motorkraft = bremsende Kraft; P = F·v → v = P / F.", "v = {=P*1000} / {F} = {v} m/s."],
        },
      },
      { // 4: yük treni — verilen sürede yapılan iş
        vars: { P: { values: [20, 30, 40, 50, 60, 80] }, v: { values: [10, 15, 20, 25, 30] }, t: { values: [10, 20, 30, 60] }, F: "P * 1000 / v", W: "P * t" },
        where: "abs(F - round(F)) < 0.000001",
        answer: "W", decimals: 0, unit: "kJ",
        distractors: ["P * t * 1000", "F * t", "P / t", "F * v * t / 100"],
        text: T(
          "Bir yük treni düz rayda {v} m/s sabit süratle giderken lokomotifin motoru {P} kW güç veriyor. Tren bu hareketini {t} s boyunca sürdürüyor. Bu sürede motorun yaptığı iş kaç kJ'dür?",
          "A freight train runs on straight track at a constant {v} m/s while the locomotive motor delivers {P} kW. It keeps this up for {t} s. How much work does the motor do in this time, in kJ?",
          "Ein Güterzug fährt auf gerader Strecke mit konstant {v} m/s, während der Lokomotivmotor {P} kW abgibt. Dies hält {t} s an. Wie viel Arbeit verrichtet der Motor in dieser Zeit, in kJ?",
        ),
        steps: {
          tr: ["Güç, birim zamandaki iştir: W = P · t.", "W = {P} kW · {t} s = {W} kJ. (Aynı iş F·x = {F} · {=v*t} = {=F*v*t/1000} kJ olarak da bulunur.)"],
          en: ["Power is work per unit time: W = P · t.", "W = {P} kW · {t} s = {W} kJ. (The same work is F·x = {F} · {=v*t} = {=F*v*t/1000} kJ.)"],
          de: ["Leistung ist Arbeit pro Zeit: W = P · t.", "W = {P} kW · {t} s = {W} kJ. (Dieselbe Arbeit ist F·s = {F} · {=v*t} = {=F*v*t/1000} kJ.)"],
        },
      },
      { // 5: motorlu tekne — verimli motor
        vars: { P: { values: [20, 30, 40, 50, 60, 80] }, v: { values: [10, 15, 20, 25, 30] }, e: { values: [50, 60, 80, 90] }, F: "e * P * 10 / v" },
        where: "abs(F - round(F)) < 0.000001",
        answer: "F", decimals: 0, unit: "N",
        distractors: ["P * 1000 / v", "P * 1000 * (100 - e) / (100 * v)", "e * P * 10 * v", "P * 1000 * 100 / (e * v)"],
        text: T(
          "Bir motorlu tekne durgun suda {v} m/s sabit süratle gidiyor. Motor yakıttan {P} kW güç üretiyor ancak bu gücün yalnızca yüzde {e} kadarı tekneyi iten yararlı güce dönüşüyor. Tekneye etki eden toplam su direnci kaç N'dir?",
          "A motor boat moves through still water at a constant {v} m/s. The engine produces {P} kW from the fuel, but only {e} % of this power becomes useful power driving the boat. What is the total water resistance on the boat, in N?",
          "Ein Motorboot fährt auf ruhigem Wasser mit konstant {v} m/s. Der Motor erzeugt aus dem Kraftstoff {P} kW, doch nur {e} % dieser Leistung werden zur nutzbaren Antriebsleistung. Wie groß ist der gesamte Wasserwiderstand auf das Boot, in N?",
        ),
        steps: {
          tr: ["Yararlı güç: P<sub>y</sub> = {e}/100 · {P} kW = {=e*P/100} kW.", "Sabit sürat: direnç = itme kuvveti → F = P<sub>y</sub> / v = {=e*P*10} / {v} = {F} N."],
          en: ["Useful power: P<sub>u</sub> = {e}/100 · {P} kW = {=e*P/100} kW.", "Constant speed: resistance = driving force → F = P<sub>u</sub> / v = {=e*P*10} / {v} = {F} N."],
          de: ["Nutzleistung: P<sub>n</sub> = {e}/100 · {P} kW = {=e*P/100} kW.", "Konstante Geschwindigkeit: Widerstand = Antriebskraft → F = P<sub>n</sub> / v = {=e*P*10} / {v} = {F} N."],
        },
      },
    ],
  });

  // İş–konum grafiği şekli: üstte nesne (F ile doğuya), altta F–x grafiği. o = {kind, zem, ad}
  const fxSekil = (o) => (v, f) => {
    const s = f.svg(320, 268), y = 56;
    s.add(f.zemin(o.zem || "plain", 10, 310, y), f.nesne(o.kind, 40, y - 32, 56, 32, ""), f.arrow(100, y - 16, 150, y - 16, "acc"), f.text(160, y - 16, "F", { a: "start", cls: "acc b" }),
      o.ad ? f.text(310, 14, f.t(o.ad), { cls: "mut", a: "end" }) : "");
    s.add(f.graph({
      x: 50, y: 100, w: 220, h: 140, xmax: v.x2 * 1.15, ymax: v.F0 * 1.3,
      xticks: [v.x1, v.x2], yticks: [v.F0], fx: (x) => f.n(x), fy: (y) => f.n(y),
      xLabel: f.t({ tr: "x (m)", en: "x (m)", de: "x (m)" }), yLabel: f.t({ tr: "F (N)", en: "F (N)", de: "F (N)" }),
      pts: [[0, v.F0], [v.x1, v.F0], [v.x2, 0]],
    }));
    return s;
  };
  add({
    id: "fiz10-is-fx-grafik", topic: "enerji", grade: 9, level: 2,
    vars: {
      F0: { values: [10, 20, 30, 40, 50] },
      x1: { values: [2, 3, 4, 5] },
      d: { values: [2, 4, 6] },
      x2: "x1 + d",
      W: "F0 * x1 + F0 * d / 2",
    },
    answer: "W",
    unit: "J",
    distractors: ["F0 * x2", "F0 * x1", "F0 * x2 / 2", "F0 * d / 2"],
    text: T(
      "Sürtünmesiz yatay bir zeminde duran bir kutuya hareket doğrultusunda etki eden kuvvetin konuma bağlı grafiği şekildeki gibidir. Kuvvetin 0–{x2} m aralığında kutu üzerinde yaptığı iş kaç J'dür?",
      "The graph shows the force acting on a box along its direction of motion on a frictionless horizontal floor, as a function of position. How much work, in J, does the force do on the box between 0 and {x2} m?",
      "Das Diagramm zeigt die Kraft in Bewegungsrichtung auf eine Kiste auf einem reibungsfreien, waagerechten Boden in Abhängigkeit vom Ort. Wie viel Arbeit in J verrichtet die Kraft zwischen 0 und {x2} m an der Kiste?",
    ),
    figure: fxSekil({ kind: "crate", zem: "plain" }),
    // Kurgular: aynı model (F–x grafiği altındaki alan = iş); farklı düzenek. Grafik ortak.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const s = f.svg(320, 210);
        s.add(f.graph({
          x: 50, y: 30, w: 220, h: 140, xmax: v.x2 * 1.15, ymax: v.F0 * 1.3,
          xticks: [v.x1, v.x2], yticks: [v.F0], fx: (x) => f.n(x), fy: (y) => f.n(y),
          xLabel: f.t({ tr: "x (m)", en: "x (m)", de: "x (m)" }), yLabel: f.t({ tr: "F (N)", en: "F (N)", de: "F (N)" }),
          pts: [[0, v.F0], [v.x1, v.F0], [v.x2, 0]],
        }));
        return s;
      },
    },
    scenarios: [
      {}, // 1: ana şablon
      { // 2: buzda kızak
        figure: fxSekil({ kind: "sled", zem: "buz", ad: { tr: "buz", en: "ice", de: "Eis" } }),
        text: T(
          "Sürtünmesiz yatay buzda duran bir kızağa hareket doğrultusunda etki eden kuvvetin konuma bağlı grafiği şekildeki gibidir. Kuvvetin 0–{x2} m aralığında kızak üzerinde yaptığı iş kaç J'dür?",
          "The graph shows the force acting on a sled at rest on frictionless horizontal ice, along its direction of motion, against position. How much work does the force do on the sled between 0 and {x2} m, in J?",
          "Das Diagramm zeigt die in Bewegungsrichtung auf einen ruhenden Schlitten auf reibungsfreiem waagerechtem Eis wirkende Kraft in Abhängigkeit vom Ort. Wie viel Arbeit verrichtet die Kraft zwischen 0 und {x2} m am Schlitten in J?",
        ),
      },
      { // 3: hava rayı arabası
        figure: fxSekil({ kind: "cart", zem: "plain", ad: { tr: "hava rayı", en: "air track", de: "Luftkissenbahn" } }),
        text: T(
          "Sürtünmesiz yatay bir hava rayında duran bir arabaya hareket doğrultusunda etki eden kuvvetin konuma bağlı grafiği şekildeki gibidir. Kuvvetin 0–{x2} m aralığında araba üzerinde yaptığı iş kaç J'dür?",
          "The graph shows the force acting on a cart at rest on a frictionless horizontal air track, along its direction of motion, against position. How much work does the force do on the cart between 0 and {x2} m, in J?",
          "Das Diagramm zeigt die in Bewegungsrichtung auf einen ruhenden Wagen auf einer reibungsfreien waagerechten Luftkissenbahn wirkende Kraft in Abhängigkeit vom Ort. Wie viel Arbeit verrichtet die Kraft zwischen 0 und {x2} m am Wagen in J?",
        ),
      },
      { // 4: vagon
        figure: fxSekil({ kind: "wagon", zem: "ray", ad: { tr: "ray", en: "track", de: "Schiene" } }),
        text: T(
          "Sürtünmesiz yatay bir rayda duran bir vagona hareket doğrultusunda etki eden kuvvetin konuma bağlı grafiği şekildeki gibidir. Kuvvetin 0–{x2} m aralığında vagon üzerinde yaptığı iş kaç J'dür?",
          "The graph shows the force acting on a wagon at rest on a frictionless horizontal track, along its direction of motion, against position. How much work does the force do on the wagon between 0 and {x2} m, in J?",
          "Das Diagramm zeigt die in Bewegungsrichtung auf einen ruhenden Wagen auf einem reibungsfreien waagerechten Gleis wirkende Kraft in Abhängigkeit vom Ort. Wie viel Arbeit verrichtet die Kraft zwischen 0 und {x2} m am Wagen in J?",
        ),
      },
      { // 5: yay/ekipman arabası
        figure: fxSekil({ kind: "cart", zem: "parke", ad: { tr: "tezgâh", en: "workbench", de: "Werkbank" } }),
        text: T(
          "Sürtünmesiz yatay bir tezgâhta duran bir ekipman arabasına hareket doğrultusunda etki eden kuvvetin konuma bağlı grafiği şekildeki gibidir. Kuvvetin 0–{x2} m aralığında araba üzerinde yaptığı iş kaç J'dür?",
          "The graph shows the force acting on an equipment trolley at rest on a frictionless horizontal bench, along its direction of motion, against position. How much work does the force do on the trolley between 0 and {x2} m, in J?",
          "Das Diagramm zeigt die in Bewegungsrichtung auf einen ruhenden Gerätewagen auf einer reibungsfreien waagerechten Werkbank wirkende Kraft in Abhängigkeit vom Ort. Wie viel Arbeit verrichtet die Kraft zwischen 0 und {x2} m am Wagen in J?",
        ),
      },
    ],
  });

  add({
    id: "fiz10-enerji-surtunme-isi", topic: "enerji", grade: 9, level: 3,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: {
      m: { values: [1, 2, 4, 5] },
      h: { values: [2, 3, 5, 8, 10] },
      v: { values: [4, 6, 8, 10] },
      Q: "m * 10 * h - m * v * v / 2",
    },
    where: "Q > 0",
    answer: "Q",
    unit: "J",
    distractors: ["m * 10 * h", "m * v * v / 2", "m * 10 * h + m * v * v / 2", "abs(m * 10 * h - m * v * v)"],
    text: T(
      "Kütlesi {m} kg olan bir blok, {h} m yükseklikteki sürtünmeli bir rampanın tepesinden ilk hızsız bırakılıyor ve rampanın alt ucuna {v} m/s süratle ulaşıyor. Bu sırada sürtünme nedeniyle ısıya dönüşen enerji kaç J'dür? (g = 10 m/s²)",
      "A {m} kg block is released from rest at the top of a rough ramp {h} m high and reaches the bottom at {v} m/s. How much energy, in J, was turned into heat by friction? (g = 10 m/s²)",
      "Ein Klotz der Masse {m} kg wird oben auf einer rauen, {h} m hohen Rampe ohne Anfangsgeschwindigkeit losgelassen und kommt unten mit {v} m/s an. Wie viel Energie in J wurde durch Reibung in Wärme umgewandelt? (g = 10 m/s²)",
    ),
    // Kurgular: aynı model (Q = m·g·h − ½mv²); farklı nesne ve yüzey.
    scenarios: [
      {}, // 1: ana şablon
      { // 2: kızak
        text: T(
          "Kütlesi {m} kg olan bir kızak, {h} m yükseklikteki sürtünmeli bir kar yamacının tepesinden ilk hızsız bırakılıyor ve yamacın alt ucuna {v} m/s süratle ulaşıyor. Bu sırada sürtünme nedeniyle ısıya dönüşen enerji kaç J'dür? (g = 10 m/s²)",
          "A sled of mass {m} kg is released from rest at the top of a snowy slope {h} m high with friction and reaches the bottom at {v} m/s. How much energy is converted into heat by friction, in J? (g = 10 m/s²)",
          "Ein Schlitten der Masse {m} kg wird am Rand eines {h} m hohen verschneiten Hangs mit Reibung aus der Ruhe losgelassen und erreicht das untere Ende mit {v} m/s. Wie viel Energie wird durch die Reibung in Wärme umgewandelt, in J? (g = 10 m/s²)",
        ),
      },
      { // 3: çocuk kaydırak
        vars: { m: { values: [20, 25, 30, 40] }, h: { values: [2, 3, 5, 8, 10] }, v: { values: [4, 6, 8, 10] }, Q: "m * 10 * h - m * v * v / 2" },
        text: T(
          "Kütlesi {m} kg olan bir çocuk, {h} m yükseklikteki sürtünmeli bir kaydırağın tepesinden ilk hızsız kayıyor ve kaydırağın alt ucuna {v} m/s süratle ulaşıyor. Bu sırada sürtünme nedeniyle ısıya dönüşen enerji kaç J'dür? (g = 10 m/s²)",
          "A child of mass {m} kg slides from rest down a slide {h} m high with friction and reaches the bottom at {v} m/s. How much energy is converted into heat by friction, in J? (g = 10 m/s²)",
          "Ein Kind der Masse {m} kg rutscht aus der Ruhe eine {h} m hohe Rutsche mit Reibung hinab und erreicht das untere Ende mit {v} m/s. Wie viel Energie wird durch die Reibung in Wärme umgewandelt, in J? (g = 10 m/s²)",
        ),
      },
      { // 4: koli, yükleme rampası
        text: T(
          "{h} m yüksekliğindeki sürtünmeli yükleme rampasının tepesinde duran {m} kg kütleli bir koli ilk hızsız bırakılıyor ve rampanın dibine {v} m/s süratle varıyor. Sürtünme yüzünden ısıya dönüşen enerji kaç J'dür? (g = 10 m/s²)",
          "A parcel of {m} kg at the top of a rough loading ramp {h} m high is released from rest and arrives at the foot of the ramp at {v} m/s. How much energy, in J, is turned into heat by friction? (g = 10 m/s²)",
          "Ein Paket von {m} kg oben auf einer rauen, {h} m hohen Laderampe wird aus der Ruhe losgelassen und kommt am Rampenfuß mit {v} m/s an. Wie viel Energie in J wird durch Reibung in Wärme umgewandelt? (g = 10 m/s²)",
        ),
      },
      { // 5: kaykayacı
        text: T(
          "Kütlesi {m} kg olan bir kaykayacı, {h} m yükseklikteki pürüzlü bir yokuşun tepesinden ilk hızsız harekete başlıyor ve yokuşun alt ucuna {v} m/s süratle ulaşıyor. Bu sırada sürtünme nedeniyle ısıya dönüşen enerji kaç J'dür? (g = 10 m/s²)",
          "A skateboarder of mass {m} kg starts from rest at the top of a rough slope {h} m high and reaches the bottom at {v} m/s. How much energy is converted into heat by friction, in J? (g = 10 m/s²)",
          "Ein Skateboarder der Masse {m} kg startet aus der Ruhe am oberen Ende eines {h} m hohen rauen Hangs und erreicht das untere Ende mit {v} m/s. Wie viel Energie wird durch die Reibung in Wärme umgewandelt, in J? (g = 10 m/s²)",
        ),
      },
    ],
  });

  // ===================== 11. SINIF · YAZILI: LİMİT HIZ DENEYİ =====================

  // yazili-limit-hiz-deney: kurguya özel bırakma yeri çizimi (tablonun üstünde; k2–k5)
  function limitSahne(f, tur) {
    const cap = (tr, en, de) => f.text(10, 10, f.t({ tr, en, de }), { cls: "mut", size: 11, a: "start" });
    const kap = (x, y) => f.path(`M ${x - 7} ${y - 6} L ${x - 4} ${y + 4} L ${x + 4} ${y + 4} L ${x + 7} ${y - 6}`, "ln") + f.line(x - 7, y - 6, x + 7, y - 6, "thin");
    const a = [f.line(20, 70, 310, 70, "ln thick")];
    if (tur === 2) a.push(f.polyline([[30, 20], [60, 20], [60, 30], [90, 30], [90, 40], [120, 40], [120, 50], [150, 50], [150, 60], [180, 60], [180, 70]], "ln"), kap(200, 24), f.arrow(200, 34, 200, 62, "acc"), cap("Okul merdiven boşluğu", "School stairwell", "Treppenhaus der Schule"));
    if (tur === 3) a.push(f.line(30, 36, 130, 36, "ln thick"), f.line(30, 36, 30, 26), f.line(130, 36, 130, 26), kap(80, 28), f.arrow(80, 40, 80, 62, "acc"), f.text(230, 40, f.t({ tr: "spor salonu", en: "gym", de: "Sporthalle" }), { cls: "mut", size: 11 }), cap("Spor salonu galerisi", "Gym gallery", "Galerie der Sporthalle"));
    if (tur === 4) a.push(f.rect(30, 20, 60, 50, "thin"), f.line(90, 28, 130, 28, "ln thick"), kap(122, 22), f.arrow(122, 32, 122, 62, "acc"), f.text(230, 40, f.t({ tr: "rüzgâr yok", en: "no wind", de: "kein Wind" }), { cls: "mut", size: 11 }), cap("Apartman balkonu", "Apartment balcony", "Balkon eines Wohnhauses"));
    if (tur === 5) a.push(f.rect(30, 34, 80, 36, "thin"), f.line(30, 34, 110, 34, "ln thick"), kap(70, 28), f.arrow(70, 38, 70, 62, "acc"), f.rect(200, 20, 90, 24, "thin"), f.text(245, 32, f.t({ tr: "bilim şenliği", en: "science fair", de: "Wissenschaftsfest" }), { cls: "mut", size: 10 }), cap("Bilim şenliği platformu", "Science fair platform", "Plattform beim Wissenschaftsfest"));
    return a.join("");
  }

  add({
    id: "yazili-limit-hiz-deney", topic: "kuvvet", grade: 11, level: 3,
    outcome: "FİZ.11.1.8",
    vars: {
      v1: { values: [0.8, 1, 1.2, 1.5] },
      n: { values: [4, 9] },
      r: "sqrt(n)",
      v4: "v1 * 2",
      v9: "v1 * 3",
    },
    text: T(
      "Bir öğrenci grubu, özdeş kâğıt kek kalıplarını iç içe geçirip yüksekten bırakıyor. Kalıpların biçimi ve büyüklüğü aynı kaldığı için hava direnci kuvveti F = k·v² ile verilir (k sabit); iç içe kalıp sayısı arttıkça yalnız kütle artar. Kalıplar kısa sürede limit hıza ulaşıyor ve öğrenciler son 1 m'yi geçme süresinden limit hızı ölçüyor. Ölçümler tablodadır.",
      "A group of students stack identical paper cake cases inside each other and drop them from a height. The shape and size stay the same, so the air resistance is F = k·v² (k constant); stacking more cases only increases the mass. The cases soon reach terminal velocity, which the students measure from the time to fall the last 1 m. The results are in the table.",
      "Eine Schülergruppe steckt gleiche Papier-Muffinförmchen ineinander und lässt sie aus einer gewissen Höhe fallen. Form und Größe bleiben gleich, daher gilt für den Luftwiderstand F = k·v² (k konstant); mehr Förmchen erhöhen nur die Masse. Die Förmchen erreichen bald die Grenzgeschwindigkeit, die aus der Fallzeit für den letzten Meter bestimmt wird. Die Messwerte stehen in der Tabelle.",
    ),
    figure: (v, f) => {
      const s = f.svg(330, 82);
      s.add(f.table(10, 8, [150, 80, 80], 32, [
        [f.t({ tr: "Kalıp sayısı", en: "Number of cases", de: "Anzahl Förmchen" }), "1", "4"],
        [f.t({ tr: "Limit hız (m/s)", en: "Terminal velocity (m/s)", de: "Grenzgeschw. (m/s)" }), f.n(v.v1, 1), f.n(v.v4, 1)],
      ]));
      return s;
    },
    parts: [
      {
        kind: "number", points: 4, unit: "m/s", answer: "v9", decimals: 1,
        text: T("Tablodaki verilere göre 9 kalıp iç içe geçirilip bırakılırsa limit hız kaç m/s olur?", "Using the table, what will the terminal velocity be, in m/s, if 9 cases are stacked and dropped?", "Wie groß wird nach der Tabelle die Grenzgeschwindigkeit in m/s, wenn 9 Förmchen ineinandergesteckt werden?"),
        partial: [{ points: 2, text: T("Limit hızda k·v² = m·g yazıp v ∝ √m sonucuna ulaşır.", "Writes k·v² = m·g at terminal velocity and concludes v ∝ √m.", "Setzt bei der Grenzgeschwindigkeit k·v² = m·g an und folgert v ∝ √m.") }],
        solution: T("Limit hızda k·v² = m·g → v ∝ √m. 4 kalıpta √4 = 2 kat ({v1} → {v4} m/s, tablo doğruluyor). 9 kalıpta √9 = 3 kat: v = 3 · {v1} = {v9} m/s.",
          "At terminal velocity k·v² = m·g → v ∝ √m. With 4 cases √4 = 2 times ({v1} → {v4} m/s, as in the table). With 9 cases √9 = 3 times: v = 3 · {v1} = {v9} m/s.",
          "Bei der Grenzgeschwindigkeit gilt k·v² = m·g → v ∝ √m. Bei 4 Förmchen √4 = 2-fach ({v1} → {v4} m/s, wie in der Tabelle). Bei 9 Förmchen √9 = 3-fach: v = 3 · {v1} = {v9} m/s."),
      },
      {
        kind: "select", points: 2,
        text: T("Tek kalıbın kenarları kesilip açılarak havaya dik kesit alanı büyütülürse (kütle aynı) limit hız nasıl değişir?", "If a single case is cut open so that its cross-section facing the air becomes larger (same mass), how does the terminal velocity change?", "Wie ändert sich die Grenzgeschwindigkeit, wenn ein einzelnes Förmchen aufgeschnitten wird, sodass seine Querschnittsfläche größer wird (gleiche Masse)?"),
        change: { before: "v1", after: "v1 / 2" },
        solution: T("Kesit alanı büyüyünce aynı süratte hava direnci artar; ağırlık aynı olduğundan denge daha küçük süratte kurulur: limit hız azalır.", "A larger area means more air resistance at the same speed; the weight is unchanged, so balance is reached at a lower speed: the terminal velocity decreases.", "Größere Fläche bedeutet bei gleicher Geschwindigkeit mehr Luftwiderstand; die Gewichtskraft bleibt gleich, also stellt sich das Gleichgewicht bei kleinerer Geschwindigkeit ein: Die Grenzgeschwindigkeit nimmt ab."),
      },
      {
        kind: "text",
        text: T("Kalıpların bırakıldıktan bir süre sonra neden sabit süratle düştüğünü, kalıba etki eden kuvvetleri karşılaştırarak Newton'ın hareket yasalarıyla açıklayınız.", "Explain, using Newton's laws and comparing the forces on a case, why the cases fall at constant speed some time after being released.", "Erkläre mit den newtonschen Gesetzen und einem Vergleich der Kräfte, warum die Förmchen einige Zeit nach dem Loslassen mit konstanter Geschwindigkeit fallen."),
        model: T("Bırakıldığı anda kalıbın sürati sıfırdır; hava direnci yoktur ve kalıp g ivmesiyle hızlanır. Sürat arttıkça hava direnci (k·v²) artar, net kuvvet ve ivme azalır. Hava direnci ağırlığa eşit olduğunda net kuvvet sıfır olur; Newton'ın birinci yasasına göre kalıp bundan sonra sabit süratle (limit hızla) düşer.",
          "At release the speed is zero, there is no air resistance and the case accelerates at g. As the speed grows, the air resistance (k·v²) grows, so the net force and the acceleration decrease. When the air resistance equals the weight the net force is zero; by Newton's first law the case then falls at constant speed (terminal velocity).",
          "Beim Loslassen ist die Geschwindigkeit null, es gibt keinen Luftwiderstand, das Förmchen wird mit g beschleunigt. Mit wachsender Geschwindigkeit wächst der Luftwiderstand (k·v²), resultierende Kraft und Beschleunigung nehmen ab. Ist der Luftwiderstand gleich der Gewichtskraft, ist die resultierende Kraft null; nach dem ersten newtonschen Gesetz fällt das Förmchen dann mit konstanter Geschwindigkeit (Grenzgeschwindigkeit)."),
        rubric: [
          { points: 2, text: T("Kalıba ağırlık (aşağı) ve hava direnci (yukarı) etki ettiğini belirtir.", "States that the weight (down) and air resistance (up) act on the case.", "Nennt Gewichtskraft (nach unten) und Luftwiderstand (nach oben).") },
          { points: 2, text: T("Sürat arttıkça hava direncinin arttığını ve ivmenin azaldığını açıklar.", "Explains that air resistance grows with speed and the acceleration decreases.", "Erklärt, dass der Luftwiderstand mit der Geschwindigkeit wächst und die Beschleunigung abnimmt.") },
          { points: 2, text: T("Kuvvetler eşitlenince net kuvvetin sıfır olduğunu ve Newton'ın 1. yasasıyla sabit süratle düştüğünü belirtir.", "States that when the forces are equal the net force is zero, so by Newton's 1st law it falls at constant speed.", "Gibt an, dass bei gleichen Kräften die resultierende Kraft null ist und der Körper nach dem 1. Gesetz gleichförmig fällt.") },
        ],
      },
    ],
    // Kurgular: aynı model (limit hız: k·v² = m·g → v ∝ √m); farklı nesne ve ortam. Sorular ortak ("kalıp").
    scenarios: [
      {}, // 1: kek kalıpları (ana şablon)
      { // 2: kağıt kalıplar, merdiven boşluğu
        figure: (v, f) => {
          const s = f.svg(330, 160);
          s.add(limitSahne(f, 2), f.table(10, 78, [150, 80, 80], 32, [
            [f.t({ tr: "Kalıp sayısı", en: "Number of cases", de: "Anzahl Förmchen" }), "1", "4"],
            [f.t({ tr: "Limit hız (m/s)", en: "Terminal velocity (m/s)", de: "Grenzgeschw. (m/s)" }), f.n(v.v1, 1), f.n(v.v4, 1)],
          ]));
          return s;
        },
        text: T(
          "Bir öğrenci grubu, özdeş kâğıt kek kalıplarını iç içe geçirip okul merdiven boşluğundan bırakıyor. Kalıpların biçimi ve büyüklüğü aynı kaldığı için hava direnci kuvveti F = k·v² ile verilir (k sabit); iç içe kalıp sayısı arttıkça yalnız kütle artar. Kalıplar kısa sürede limit hıza ulaşıyor ve limit hız, son metrelik düşüş süresinden ölçülüyor. Tablo, ölçülen limit hızları gösteriyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "A group of students stack identical paper cake cases inside each other and drop them down the school stairwell. The shape and size stay the same, so the air resistance is F = k·v² (k constant); stacking more cases only increases the mass. The cases soon reach terminal velocity, measured from the fall time over the last metre. The table shows the measured terminal velocities. Answer the following questions.",
          "Eine Schülergruppe steckt gleiche Papier-Muffinförmchen ineinander und lässt sie im Treppenhaus der Schule fallen. Form und Größe bleiben gleich, daher gilt für den Luftwiderstand F = k·v² (k konstant); mehr Förmchen erhöhen nur die Masse. Die Förmchen erreichen bald die Grenzgeschwindigkeit, die aus der Fallzeit auf dem letzten Meter gemessen wird. Die Tabelle zeigt die gemessenen Grenzgeschwindigkeiten. Beantworte die folgenden Fragen.",
        ),
      },
      { // 3: kâğıt kalıplar, spor salonu
        figure: (v, f) => {
          const s = f.svg(330, 160);
          s.add(limitSahne(f, 3), f.table(10, 78, [150, 80, 80], 32, [
            [f.t({ tr: "Kalıp sayısı", en: "Number of cases", de: "Anzahl Förmchen" }), "1", "4"],
            [f.t({ tr: "Limit hız (m/s)", en: "Terminal velocity (m/s)", de: "Grenzgeschw. (m/s)" }), f.n(v.v1, 1), f.n(v.v4, 1)],
          ]));
          return s;
        },
        text: T(
          "Fizik öğretmeni, özdeş kâğıt kek kalıplarını iç içe geçirip spor salonunun galerisinden bırakıyor. Kalıpların biçimi aynı kaldığı için hava direnci F = k·v² ile verilir (k sabit); iç içe kalıp sayısı arttıkça yalnız kütle artar. Kalıplar kısa sürede limit hıza ulaşıyor; limit hız video kaydından ölçülüyor ve tabloya yazılıyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "The physics teacher stacks identical paper cake cases inside each other and drops them from the gym gallery. The shape stays the same, so the air resistance is F = k·v² (k constant); stacking more cases only increases the mass. The cases soon reach terminal velocity, which is measured from video and entered in the table. Answer the following questions.",
          "Der Physiklehrer steckt gleiche Papier-Muffinförmchen ineinander und lässt sie von der Galerie der Sporthalle fallen. Die Form bleibt gleich, daher gilt für den Luftwiderstand F = k·v² (k konstant); mehr Förmchen erhöhen nur die Masse. Die Förmchen erreichen bald die Grenzgeschwindigkeit, die per Video gemessen und in die Tabelle eingetragen wird. Beantworte die folgenden Fragen.",
        ),
      },
      { // 4: dışarıda, balkon
        figure: (v, f) => {
          const s = f.svg(330, 160);
          s.add(limitSahne(f, 4), f.table(10, 78, [150, 80, 80], 32, [
            [f.t({ tr: "Kalıp sayısı", en: "Number of cases", de: "Anzahl Förmchen" }), "1", "4"],
            [f.t({ tr: "Limit hız (m/s)", en: "Terminal velocity (m/s)", de: "Grenzgeschw. (m/s)" }), f.n(v.v1, 1), f.n(v.v4, 1)],
          ]));
          return s;
        },
        text: T(
          "Rüzgârsız bir günde bir öğrenci, özdeş kâğıt kek kalıplarını iç içe geçirip apartmanın balkonundan bırakıyor. Kalıpların biçimi ve büyüklüğü aynı kaldığı için hava direnci F = k·v² ile verilir (k sabit); kalıp sayısı arttıkça yalnız kütle artar. Kalıplar kısa sürede limit hıza ulaşıyor ve limit hız ölçülüp tabloya yazılıyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "On a windless day a student stacks identical paper cake cases inside each other and drops them from an apartment balcony. The shape and size stay the same, so the air resistance is F = k·v² (k constant); more cases only increase the mass. The cases soon reach terminal velocity, which is measured and entered in the table. Answer the following questions.",
          "An einem windstillen Tag steckt eine Schülerin gleiche Papier-Muffinförmchen ineinander und lässt sie vom Balkon eines Wohnhauses fallen. Form und Größe bleiben gleich, daher gilt für den Luftwiderstand F = k·v² (k konstant); mehr Förmchen erhöhen nur die Masse. Die Förmchen erreichen bald die Grenzgeschwindigkeit, die gemessen und in die Tabelle eingetragen wird. Beantworte die folgenden Fragen.",
        ),
      },
      { // 5: bilim şenliği
        figure: (v, f) => {
          const s = f.svg(330, 160);
          s.add(limitSahne(f, 5), f.table(10, 78, [150, 80, 80], 32, [
            [f.t({ tr: "Kalıp sayısı", en: "Number of cases", de: "Anzahl Förmchen" }), "1", "4"],
            [f.t({ tr: "Limit hız (m/s)", en: "Terminal velocity (m/s)", de: "Grenzgeschw. (m/s)" }), f.n(v.v1, 1), f.n(v.v4, 1)],
          ]));
          return s;
        },
        text: T(
          "Bilim şenliğinde bir ekip, özdeş kâğıt kek kalıplarını iç içe geçirip bir platformdan bırakıyor. Kalıpların biçimi aynı olduğundan hava direnci F = k·v² ile verilir (k sabit); iç içe kalıp sayısı arttıkça yalnız kütle artar. Kalıplar kısa sürede limit hıza ulaşıyor; ekip limit hızı ölçüp tabloya geçiriyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "At a science fair a team stacks identical paper cake cases inside each other and drops them from a platform. The shape is the same, so the air resistance is F = k·v² (k constant); stacking more cases only increases the mass. The cases soon reach terminal velocity, which the team measures and enters in the table. Answer the following questions.",
          "Auf einem Wissenschaftsfest steckt ein Team gleiche Papier-Muffinförmchen ineinander und lässt sie von einer Plattform fallen. Die Form ist gleich, daher gilt für den Luftwiderstand F = k·v² (k konstant); mehr Förmchen erhöhen nur die Masse. Die Förmchen erreichen bald die Grenzgeschwindigkeit, die das Team misst und in die Tabelle einträgt. Beantworte die folgenden Fragen.",
        ),
      },
    ],
  });

  // ===================== 9. SINIF (ORTAOKUL İÇİN DE UYGUN) · BASINÇ KAVRAMLARI =====================

  add({
    id: "fiz9-kavram-basinc", topic: "basinc", grade: 9, level: 1,
    bank: [
      V(T("Karlı bir arazide yürürken kar ayakkabısı (geniş tabanlı raket) giymek batmayı neden azaltır?", "Why do snowshoes (wide-soled rackets) help you not to sink when walking on snow?", "Warum sinkt man mit Schneeschuhen (breiten Sohlen) im Schnee weniger ein?"),
        Object.assign(T("Ağırlık daha geniş bir yüzeye dağıldığı için kara uygulanan basınç azalır", "The weight is spread over a larger area, so the pressure on the snow is smaller", "Die Gewichtskraft verteilt sich auf eine größere Fläche, der Druck auf den Schnee wird kleiner"), { v2: T("Ağırlık geniş yüzeye dağılır, kara uygulanan basınç azalır", "The weight spreads over a larger area, so the snow pressure drops", "Das Gewicht verteilt sich auf eine größere Fläche, der Schneedruck sinkt") }),
        [Object.assign(T("Kişinin ağırlığı azalır", "The person's weight decreases", "Die Gewichtskraft der Person wird kleiner"), { v2: T("Kişinin ağırlığı azalır, bu yüzden basınç da azalır", "The person's weight decreases, so the pressure decreases too", "Die Gewichtskraft der Person wird kleiner, deshalb sinkt der Druck") }), Object.assign(T("Kara uygulanan kuvvet artar", "The force on the snow increases", "Die Kraft auf den Schnee wird größer"), { v2: T("Kara uygulanan kuvvet artar, böylece daha az batılır", "The force on the snow increases, so the person sinks less", "Die Kraft auf den Schnee wird größer, deshalb sinkt man weniger ein") }), Object.assign(T("Yüzey alanı küçüldüğü için basınç azalır", "The area becomes smaller, so the pressure decreases", "Die Fläche wird kleiner, deshalb sinkt der Druck"), { v2: T("Yüzey alanı küçüldüğü için kara uygulanan basınç azalır", "The contact area becomes smaller, so the pressure decreases", "Die Auflagefläche wird kleiner, deshalb sinkt der Druck auf den Schnee") }), Object.assign(T("Kişinin kütlesi azalır", "The person's mass decreases", "Die Masse der Person nimmt ab"), { v2: T("Kişinin kütlesi azalır, bu yüzden daha az batar", "The person's mass decreases, so the person sinks less", "Die Masse der Person nimmt ab, deshalb sinkt man weniger ein") }), Object.assign(T("Kar daha sert hâle gelir", "The snow becomes harder", "Der Schnee wird härter"), { v2: T("Kar ayakkabının etkisiyle daha sert hâle gelir", "The snow becomes harder when the snowshoes press on it", "Der Schnee wird unter den breiten Schuhen von selbst härter") })],
        T("Katılarda basınç P = F / A'dır. Kişinin ağırlığı (F) değişmez; kar ayakkabısı temas alanını (A) büyütür, bu yüzden basınç küçülür ve kişi daha az batar.",
          "For solids the pressure is P = F / A. The weight (F) does not change; snowshoes increase the contact area (A), so the pressure is smaller and you sink less.",
          "Bei festen Körpern gilt p = F / A. Die Gewichtskraft (F) bleibt gleich; Schneeschuhe vergrößern die Auflagefläche (A), daher sinkt der Druck und man sinkt weniger ein.")),
      V(T("Bir bıçağın keskin tarafının kör tarafına göre daha kolay kesmesinin nedeni aşağıdakilerden hangisidir?", "Why does the sharp edge of a knife cut more easily than the blunt side?", "Warum schneidet die scharfe Seite eines Messers leichter als die stumpfe?"),
        T("Aynı kuvvet daha küçük bir yüzeye uygulandığından basınç daha büyüktür", "The same force acts on a smaller area, so the pressure is greater", "Dieselbe Kraft wirkt auf eine kleinere Fläche, der Druck ist größer"),
        [T("Keskin tarafta kuvvet daha küçüktür", "The force is smaller on the sharp side", "Auf der scharfen Seite ist die Kraft kleiner"), T("Keskin tarafın yüzey alanı daha büyüktür", "The sharp side has a larger area", "Die scharfe Seite hat eine größere Fläche"), T("Basınç yüzey alanından bağımsızdır", "Pressure does not depend on the area", "Der Druck hängt nicht von der Fläche ab"), T("Keskin taraf daha ağırdır", "The sharp side is heavier", "Die scharfe Seite ist schwerer"), T("Kör taraf daha büyük basınç uygular", "The blunt side exerts a greater pressure", "Die stumpfe Seite übt einen größeren Druck aus")],
        T("P = F / A bağıntısına göre aynı kuvvet küçük bir alana uygulanınca basınç büyür. Keskin kenarın alanı çok küçük olduğundan basınç çok büyüktür ve cisim kolayca kesilir. İğne ve çivi uçlarının sivri olması da bu yüzdendir.",
          "By P = F / A, the same force on a smaller area gives a larger pressure. The sharp edge has a tiny area, so the pressure is very large and it cuts easily. Needles and nails are pointed for the same reason.",
          "Nach p = F / A erzeugt dieselbe Kraft auf einer kleineren Fläche einen größeren Druck. Die scharfe Kante hat eine sehr kleine Fläche, der Druck ist sehr groß und sie schneidet leicht. Aus demselben Grund sind Nadeln und Nägel spitz.")),
      V(T("Bir barajın duvarının alt kısmı üst kısmından daha kalın yapılır. Bunun nedeni aşağıdakilerden hangisidir?", "The wall of a dam is built thicker at the bottom than at the top. Why?", "Die Mauer eines Staudamms ist unten dicker als oben. Warum?"),
        T("Sıvı basıncı derinlik arttıkça artar", "Liquid pressure increases with depth", "Der Flüssigkeitsdruck nimmt mit der Tiefe zu"),
        [T("Suyun yoğunluğu yüzeyde daha büyüktür", "Water is denser at the surface", "Wasser ist an der Oberfläche dichter"), T("Sıvı basıncı derinlikle azalır", "Liquid pressure decreases with depth", "Der Flüssigkeitsdruck nimmt mit der Tiefe ab"), T("Açık hava basıncı yalnız tabana etki eder", "Air pressure acts only on the bottom", "Der Luftdruck wirkt nur auf den Boden"), T("Sıvı basıncı yalnız aşağı yönde etki eder", "Liquid pressure acts only downwards", "Der Flüssigkeitsdruck wirkt nur nach unten"), T("Sıvı basıncı barajın genişliğine bağlıdır", "Liquid pressure depends on the width of the dam", "Der Flüssigkeitsdruck hängt von der Breite des Damms ab")],
        T("Durgun sıvıda basınç P = h · d · g'dir; derinlik (h) arttıkça büyür ve her yöne etki eder. Barajın tabana yakın kısmına daha büyük basınç ve kuvvet etki ettiği için duvar alt kısımda daha kalın yapılır.",
          "In a liquid at rest the pressure is P = h · ρ · g; it grows with depth (h) and acts in all directions. The lower part of the dam feels greater pressure and force, so the wall is made thicker there.",
          "In einer ruhenden Flüssigkeit gilt p = h · ρ · g; der Druck wächst mit der Tiefe (h) und wirkt in alle Richtungen. Unten wirken auf die Mauer größerer Druck und größere Kraft, deshalb ist sie dort dicker.")),
      V(T("Aynı sıvıyla dolu, biri geniş biri dar iki kapta sıvının yüzeyinden aynı derinlikteki iki noktada sıvı basıncı için ne söylenebilir?", "Two vessels, one wide and one narrow, contain the same liquid. What can be said about the liquid pressure at two points at the same depth below the surface?", "Zwei Gefäße, ein weites und ein enges, enthalten dieselbe Flüssigkeit. Was gilt für den Flüssigkeitsdruck in zwei Punkten gleicher Tiefe unter der Oberfläche?"),
        T("Eşittir; sıvı basıncı yalnızca derinliğe ve özkütleye bağlıdır", "It is equal; liquid pressure depends only on depth and density", "Er ist gleich; der Flüssigkeitsdruck hängt nur von Tiefe und Dichte ab"),
        [T("Geniş kaptaki nokta için daha büyüktür, çünkü sıvı daha fazladır", "It is larger at the point in the wide vessel because it holds more liquid", "Er ist im weiten Gefäß größer, weil dort mehr Flüssigkeit ist"), T("Dar kaptaki nokta için daha büyüktür, çünkü alan daha küçüktür", "It is larger at the point in the narrow vessel because its area is smaller", "Er ist im engen Gefäß größer, weil die Fläche dort kleiner ist"), T("Sıvının toplam ağırlığı büyük olan kapta daha büyüktür", "It is larger in the vessel with the greater total weight of liquid", "Er ist in dem Gefäß größer, dessen Flüssigkeit insgesamt schwerer ist"), T("Basınç kabın tabanında oluşur, yan noktalarda sıfırdır", "Pressure exists only at the bottom of the vessel and is zero at side points", "Druck gibt es nur am Boden des Gefäßes, an seitlichen Punkten ist er null")],
        T("Durgun bir sıvıda basınç P = ρ·g·h bağıntısıyla verilir; kabın genişliği ya da sıvının toplam miktarı etkili değildir. Aynı sıvıda aynı derinlikteki noktalarda basınç eşittir.",
          "In a liquid at rest the pressure is given by P = ρ·g·h; the width of the vessel and the total amount of liquid do not matter. At the same depth in the same liquid the pressure is equal.",
          "In einer ruhenden Flüssigkeit gilt P = ρ·g·h; Breite des Gefäßes und Gesamtmenge der Flüssigkeit spielen keine Rolle. In gleicher Tiefe derselben Flüssigkeit ist der Druck gleich.")),
      V(T("Küçük yüzeyi üzerinde dik duran dikdörtgen prizma biçimli bir tuğla, büyük yüzeyi üzerine yatırılıyor. Tuğlanın zemine uyguladığı kuvvet ve basınç nasıl değişir?", "A brick shaped like a rectangular block, standing on its small face, is laid down onto its large face. How do the force it exerts on the floor and the pressure change?", "Ein quaderförmiger Ziegel, der auf seiner kleinen Fläche steht, wird auf seine große Fläche gelegt. Wie ändern sich die Kraft auf den Boden und der Druck?"),
        T("Kuvvet değişmez, basınç azalır", "The force stays the same and the pressure decreases", "Die Kraft bleibt gleich und der Druck nimmt ab"),
        [T("Kuvvet de basınç da azalır", "Both the force and the pressure decrease", "Sowohl Kraft als auch Druck nehmen ab"), T("Kuvvet azalır, basınç değişmez", "The force decreases and the pressure stays the same", "Die Kraft nimmt ab und der Druck bleibt gleich"), T("Kuvvet artar, basınç azalır", "The force increases and the pressure decreases", "Die Kraft nimmt zu und der Druck nimmt ab"), T("Kuvvet de basınç da değişmez", "Neither the force nor the pressure changes", "Weder Kraft noch Druck ändern sich")],
        T("Zemine uygulanan kuvvet tuğlanın ağırlığına eşittir ve duruş biçiminden bağımsızdır. Basınç P = F/A olduğundan, temas yüzeyi büyüyünce aynı kuvvet daha geniş alana dağılır ve basınç azalır.",
          "The force on the floor equals the brick's weight and does not depend on how it stands. Since P = F/A, a larger contact area spreads the same force over more area and the pressure decreases.",
          "Die Kraft auf den Boden entspricht der Gewichtskraft des Ziegels und hängt nicht von seiner Lage ab. Wegen P = F/A verteilt sich dieselbe Kraft bei größerer Auflagefläche auf mehr Fläche, und der Druck sinkt.")),
    ],
  });

  // ===================== YAZILI: ÇEMBERSEL HAREKET (11) VE GÜÇ (10) =====================

  add({
    id: "yazili-cembersel-donme-dolap", topic: "cembersel", grade: 12, level: 3,
    outcome: "FİZ.11.1.10",
    vars: {
      r: { values: [10, 15, 20, 30] },
      T: { values: [30, 40, 60] },
      v: "2 * 3 * r / T",
      ac: "v * v / r",
    },
    where: ["abs(v * 10 - round(v * 10)) < 0.000001", "abs(ac * 100 - round(ac * 100)) < 0.000001"],
    text: T(
      "Bir lunaparktaki dönme dolabın yarıçapı {r} m'dir. Dolap sabit süratle döner ve bir turunu {T} saniyede tamamlar. Bir öğrenci, kabinlerden birinde oturan arkadaşının hareketini inceliyor. (π = 3 alınız.) Buna göre aşağıdaki soruları cevaplayınız.",
      "A Ferris wheel at a fair has a radius of {r} m. It turns at constant speed and completes one revolution in {T} seconds. A student studies the motion of a friend sitting in one of the cabins. (Take π = 3.) Answer the following questions.",
      "Ein Riesenrad auf einem Jahrmarkt hat den Radius {r} m. Es dreht sich gleichförmig und braucht für eine Umdrehung {T} Sekunden. Ein Schüler untersucht die Bewegung einer Freundin in einer der Kabinen. (Rechne mit π = 3.) Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 3, unit: "m/s", answer: "v",
        text: T("Kabinin çizgisel sürati kaç m/s'dir?", "What is the linear speed of the cabin in m/s?", "Wie groß ist die Bahngeschwindigkeit der Kabine in m/s?"),
        partial: [{ points: 1, text: T("Bir turda alınan yolu 2πr = {=6*r} m olarak bulur.", "Finds the distance per revolution, 2πr = {=6*r} m.", "Bestimmt den Weg pro Umdrehung, 2πr = {=6*r} m.") }],
        solution: T("v = 2πr / T = 2 · 3 · {r} / {T} = {v} m/s", "v = 2πr / T = 2 · 3 · {r} / {T} = {v} m/s", "v = 2πr / T = 2 · 3 · {r} / {T} = {v} m/s"),
      },
      {
        kind: "number", points: 3, unit: "m/s²", answer: "ac", decimals: 2,
        text: T("Kabinin merkezcil ivmesinin büyüklüğü kaç m/s²'dir?", "What is the magnitude of the cabin's centripetal acceleration in m/s²?", "Wie groß ist die Zentripetalbeschleunigung der Kabine in m/s²?"),
        partial: [{ points: 1, text: T("a<sub>m</sub> = v² / r bağıntısını doğru yazar.", "Writes a<sub>c</sub> = v² / r correctly.", "Schreibt a<sub>Z</sub> = v² / r richtig auf.") }],
        solution: T("a<sub>m</sub> = v² / r = {=v*v} / {r} = {ac:2} m/s²", "a<sub>c</sub> = v² / r = {=v*v} / {r} = {ac:2} m/s²", "a<sub>Z</sub> = v² / r = {=v*v} / {r} = {ac:2} m/s²"),
      },
      {
        kind: "select", points: 2,
        text: T("Dolap aynı yarıçapla bir turunu yarı sürede tamamlayacak kadar hızlandırılırsa merkezcil ivme nasıl değişir?", "If the wheel is sped up so that it completes a revolution in half the time (same radius), how does the centripetal acceleration change?", "Wie ändert sich die Zentripetalbeschleunigung, wenn das Rad so beschleunigt wird, dass es für eine Umdrehung nur die halbe Zeit braucht (gleicher Radius)?"),
        change: { before: "ac", after: "4 * ac" },
        solution: T("Periyot yarıya inince sürat iki katına çıkar; a = v² / r olduğundan ivme 4 katına çıkar: artar.", "Halving the period doubles the speed; since a = v² / r the acceleration becomes 4 times larger: it increases.", "Halbe Umlaufzeit bedeutet doppelte Geschwindigkeit; wegen a = v² / r wird die Beschleunigung viermal so groß: Sie nimmt zu."),
      },
      {
        kind: "text",
        text: T("Kabinin sürati sabit olduğu hâlde neden ivmeli hareket yaptığını, hız vektörünün yönünü ve ivmenin yönünü belirterek açıklayınız.", "Explain why the cabin is accelerating even though its speed is constant, stating the direction of the velocity vector and of the acceleration.", "Erkläre, warum die Kabine beschleunigt ist, obwohl ihr Geschwindigkeitsbetrag konstant ist. Gib die Richtung des Geschwindigkeitsvektors und der Beschleunigung an."),
        model: T("Hız bir vektördür; büyüklüğü (sürat) kadar yönü de önemlidir. Kabinin hız vektörü her an çembere teğettir ve kabin döndükçe yönü sürekli değişir. Hız vektörü değiştiği için ivme vardır. Bu ivme her an çemberin merkezine doğrudur (merkezcil ivme) ve büyüklüğü v² / r = {ac:2} m/s²'dir; sürati değil yalnızca hızın yönünü değiştirir.",
          "Velocity is a vector: its direction matters as well as its magnitude (speed). The cabin's velocity is always tangent to the circle and its direction changes continuously as the wheel turns. Because the velocity changes, there is an acceleration. It always points to the centre of the circle (centripetal acceleration), its magnitude is v² / r = {ac:2} m/s², and it changes only the direction of the velocity, not the speed.",
          "Die Geschwindigkeit ist ein Vektor: Neben dem Betrag zählt auch die Richtung. Der Geschwindigkeitsvektor der Kabine ist stets tangential zum Kreis und ändert beim Drehen ständig seine Richtung. Weil sich die Geschwindigkeit ändert, gibt es eine Beschleunigung. Sie zeigt stets zum Kreismittelpunkt (Zentripetalbeschleunigung), hat den Betrag v² / r = {ac:2} m/s² und ändert nur die Richtung, nicht den Betrag der Geschwindigkeit."),
        rubric: [
          { points: 2, text: T("Hızın vektörel olduğunu ve yönünün sürekli değiştiğini belirtir.", "States that velocity is a vector whose direction keeps changing.", "Gibt an, dass die Geschwindigkeit ein Vektor ist, dessen Richtung sich ständig ändert.") },
          { points: 1, text: T("Hız vektörünün çembere teğet olduğunu belirtir.", "States that the velocity is tangent to the circle.", "Gibt an, dass die Geschwindigkeit tangential zum Kreis ist.") },
          { points: 2, text: T("İvmenin merkeze doğru olduğunu ve yalnız yönü değiştirdiğini açıklar.", "Explains that the acceleration points to the centre and changes only the direction.", "Erklärt, dass die Beschleunigung zum Mittelpunkt zeigt und nur die Richtung ändert.") },
        ],
      },
    ],
    // Kurgular: sabit sürat, çembersel yörünge; her kurguda düzenek, verilen büyüklükler (periyot, devir/dk, km/h) ve sorulanlar farklıdır.
    scenarios: (() => {
      const P = (pts, tr, en, de) => ({ points: pts, text: T(tr, en, de) });
      return [
        {}, // 1: dönme dolap, periyot verilir (ana şablon)
        { // 2: atlıkarınca: dakikadaki devir verilir
          vars: { r: { values: [2, 3, 4, 5, 6] }, n: { values: [10, 12, 15, 20, 30] }, Tn: "60 / n", v: "r * n / 10", ac: "r * n * n / 100" },
          where: ["abs(v * 10 - round(v * 10)) < 0.000001", "abs(ac * 100 - round(ac * 100)) < 0.000001"],
          text: T("Bir lunaparktaki atlıkarıncanın platformunun yarıçapı {r} m'dir. Atlıkarınca sabit hızla dakikada {n} devir yapar. Bir öğrenci, platformun kenarındaki bir ata binmiş kardeşinin hareketini inceliyor. (π = 3 alınız.) Buna göre aşağıdaki soruları cevaplayınız.",
            "The platform of a fair's carousel has a radius of {r} m. The carousel turns at constant rate, {n} revolutions per minute. A student studies the motion of a sibling riding a horse at the edge of the platform. (Take π = 3.) Answer the following questions.",
            "Die Plattform eines Karussells auf einem Jahrmarkt hat den Radius {r} m. Das Karussell dreht sich gleichmäßig mit {n} Umdrehungen pro Minute. Ein Schüler untersucht die Bewegung seiner Schwester, die auf einem Pferd am Plattformrand sitzt. (Rechne mit π = 3.) Beantworte die folgenden Fragen."),
          parts: [
            { text: T("Atın çizgisel sürati kaç m/s'dir?", "What is the linear speed of the horse in m/s?", "Wie groß ist die Bahngeschwindigkeit des Pferdes in m/s?"), decimals: 1,
              partial: [P(1, "Bir turun süresini T = 60 / {n} = {=60/n:2} s olarak bulur.", "Finds the time of one turn, T = 60 / {n} = {=60/n:2} s.", "Bestimmt die Dauer eines Umlaufs, T = 60 / {n} = {=60/n:2} s.")],
              solution: T("T = 60 / {n} = {=60/n:2} s; v = 2πr / T = 2 · 3 · {r} / {=60/n:2} = {v:1} m/s", "T = 60 / {n} = {=60/n:2} s; v = 2πr / T = 2 · 3 · {r} / {=60/n:2} = {v:1} m/s", "T = 60 / {n} = {=60/n:2} s; v = 2πr / T = 2 · 3 · {r} / {=60/n:2} = {v:1} m/s") },
            { text: T("Atın merkezcil ivmesinin büyüklüğü kaç m/s²'dir?", "What is the magnitude of the horse's centripetal acceleration in m/s²?", "Wie groß ist die Zentripetalbeschleunigung des Pferdes in m/s²?"),
              solution: T("a<sub>m</sub> = v² / r = {=v*v:2} / {r} = {ac:2} m/s²", "a<sub>c</sub> = v² / r = {=v*v:2} / {r} = {ac:2} m/s²", "a<sub>Z</sub> = v² / r = {=v*v:2} / {r} = {ac:2} m/s²") },
            { text: T("Atlıkarınca dakikadaki devir sayısı iki katına çıkarılacak biçimde hızlandırılırsa (aynı yarıçap) merkezcil ivme nasıl değişir?", "If the carousel is sped up so that its revolutions per minute double (same radius), how does the centripetal acceleration change?", "Wie ändert sich die Zentripetalbeschleunigung, wenn das Karussell so beschleunigt wird, dass sich seine Umdrehungen pro Minute verdoppeln (gleicher Radius)?"),
              solution: T("Devir sayısı iki katına çıkınca periyot yarıya iner, sürat iki katına çıkar; a = v² / r olduğundan ivme 4 katına çıkar: artar.", "Doubling the revolutions per minute halves the period and doubles the speed; since a = v² / r the acceleration becomes 4 times larger: it increases.", "Verdoppelt man die Umdrehungen pro Minute, halbiert sich die Umlaufdauer und die Geschwindigkeit verdoppelt sich; wegen a = v² / r wird die Beschleunigung viermal so groß: Sie nimmt zu.") },
            { text: T("Atın sürati sabit olduğu hâlde neden ivmeli hareket yaptığını, hız vektörünün yönünü ve ivmenin yönünü belirterek açıklayınız.", "Explain why the horse is accelerating even though its speed is constant, stating the direction of the velocity vector and of the acceleration.", "Erkläre, warum das Pferd beschleunigt ist, obwohl sein Geschwindigkeitsbetrag konstant ist. Gib die Richtung des Geschwindigkeitsvektors und der Beschleunigung an.") },
          ],
        },
        { // 3: rüzgâr türbini kanat ucu
          vars: { r: { values: [20, 30, 40, 50] }, n: { values: [10, 15, 20, 30] }, v: "r * n / 10", ac: "r * n * n / 100" },
          where: ["abs(v * 10 - round(v * 10)) < 0.000001", "abs(ac * 100 - round(ac * 100)) < 0.000001"],
          text: T("Bir rüzgâr türbininin kanat uzunluğu {r} m'dir. Türbin sabit hızla dakikada {n} devir yapar. Bir mühendis, kanat ucundaki bir noktanın hareketini inceliyor. (π = 3 alınız.) Buna göre aşağıdaki soruları cevaplayınız.",
            "The blades of a wind turbine are {r} m long. The turbine turns at constant rate, {n} revolutions per minute. An engineer studies the motion of a point at a blade tip. (Take π = 3.) Answer the following questions.",
            "Die Rotorblätter einer Windkraftanlage sind {r} m lang. Die Anlage dreht sich gleichmäßig mit {n} Umdrehungen pro Minute. Ein Ingenieur untersucht die Bewegung eines Punkts an der Blattspitze. (Rechne mit π = 3.) Beantworte die folgenden Fragen."),
          parts: [
            { text: T("Kanat ucundaki noktanın çizgisel sürati kaç m/s'dir?", "What is the linear speed of the point at the blade tip, in m/s?", "Wie groß ist die Bahngeschwindigkeit des Punkts an der Blattspitze in m/s?"), decimals: 1,
              partial: [P(1, "Bir turun süresini T = 60 / {n} = {=60/n:2} s olarak bulur.", "Finds the time of one turn, T = 60 / {n} = {=60/n:2} s.", "Bestimmt die Dauer eines Umlaufs, T = 60 / {n} = {=60/n:2} s.")],
              solution: T("T = 60 / {n} = {=60/n:2} s; v = 2πr / T = 2 · 3 · {r} / {=60/n:2} = {v:1} m/s", "T = 60 / {n} = {=60/n:2} s; v = 2πr / T = 2 · 3 · {r} / {=60/n:2} = {v:1} m/s", "T = 60 / {n} = {=60/n:2} s; v = 2πr / T = 2 · 3 · {r} / {=60/n:2} = {v:1} m/s") },
            { text: T("Kanat ucundaki noktanın merkezcil ivmesinin büyüklüğü kaç m/s²'dir?", "What is the magnitude of the centripetal acceleration of the point at the blade tip, in m/s²?", "Wie groß ist die Zentripetalbeschleunigung des Punkts an der Blattspitze in m/s²?"),
              solution: T("a<sub>m</sub> = v² / r = {=v*v:2} / {r} = {ac:2} m/s²", "a<sub>c</sub> = v² / r = {=v*v:2} / {r} = {ac:2} m/s²", "a<sub>Z</sub> = v² / r = {=v*v:2} / {r} = {ac:2} m/s²") },
            { text: T("Rüzgâr şiddetlenip türbin dakikadaki devir sayısı iki katına çıkarsa kanat ucundaki merkezcil ivme nasıl değişir?", "If the wind strengthens and the turbine's revolutions per minute double, how does the centripetal acceleration at the blade tip change?", "Wie ändert sich die Zentripetalbeschleunigung an der Blattspitze, wenn der Wind auffrischt und sich die Umdrehungen pro Minute der Anlage verdoppeln?"),
              solution: T("Devir sayısı iki katına çıkınca sürat iki katına çıkar; a = v² / r olduğundan ivme 4 katına çıkar: artar.", "Doubling the revolutions per minute doubles the speed; since a = v² / r the acceleration becomes 4 times larger: it increases.", "Bei doppelter Umdrehungszahl verdoppelt sich die Geschwindigkeit; wegen a = v² / r wird die Beschleunigung viermal so groß: Sie nimmt zu.") },
            { text: T("Kanat ucundaki noktanın sürati sabit olduğu hâlde neden ivmeli hareket yaptığını, hız vektörünün yönünü ve ivmenin yönünü belirterek açıklayınız.", "Explain why the point at the blade tip is accelerating even though its speed is constant, stating the direction of the velocity vector and of the acceleration.", "Erkläre, warum der Punkt an der Blattspitze beschleunigt ist, obwohl sein Geschwindigkeitsbetrag konstant ist. Gib die Richtung des Geschwindigkeitsvektors und der Beschleunigung an.") },
          ],
        },
        { // 4: laboratuvar santrifüjü: ivme g'nin katı olarak sorulur
          vars: { r: { values: [5, 8, 10, 12.5, 20] }, n: { values: [3000, 4000, 5000, 6000] }, wr: "n / 10", rm: "r / 100", v: "wr * rm", ac: "wr * wr * rm", ag: "ac / 10" },
          where: ["abs(v * 10 - round(v * 10)) < 0.000001", "ag == round(ag)", "ag <= 3000"],
          text: T("Bir laboratuvar santrifüjünün rotoru, tüplerin dibinin dönme eksenine uzaklığı {r} cm olacak biçimde sabit hızla dakikada {n} devir yapar. Bir teknisyen, tüpün dibindeki bir kan hücresinin hareketini inceliyor. (π = 3, g = 10 m/s² alınız.) Buna göre aşağıdaki soruları cevaplayınız.",
            "The rotor of a laboratory centrifuge turns at constant rate, {n} revolutions per minute, with the bottoms of the tubes {r} cm from the rotation axis. A technician studies the motion of a blood cell at the bottom of a tube. (Take π = 3, g = 10 m/s².) Answer the following questions.",
            "Der Rotor einer Laborzentrifuge dreht sich gleichmäßig mit {n} Umdrehungen pro Minute; die Röhrchenböden sind {r} cm von der Drehachse entfernt. Ein Techniker untersucht die Bewegung einer Blutzelle am Boden eines Röhrchens. (Rechne mit π = 3, g = 10 m/s².) Beantworte die folgenden Fragen."),
          parts: [
            { unit: "m/s", answer: "v", decimals: 1, text: T("Tüpün dibindeki hücrenin çizgisel sürati kaç m/s'dir?", "What is the linear speed of the cell at the bottom of the tube, in m/s?", "Wie groß ist die Bahngeschwindigkeit der Zelle am Boden des Röhrchens in m/s?"),
              partial: [P(1, "Açısal hızı ω = 2π·n / 60 = {wr} rad/s olarak bulur.", "Finds the angular speed ω = 2π·n / 60 = {wr} rad/s.", "Bestimmt die Winkelgeschwindigkeit ω = 2π·n / 60 = {wr} rad/s.")],
              solution: T("ω = 2π·n / 60 = 2 · 3 · {n} / 60 = {wr} rad/s; v = ω·r = {wr} · {rm} = {v:1} m/s", "ω = 2π·n / 60 = 2 · 3 · {n} / 60 = {wr} rad/s; v = ω·r = {wr} · {rm} = {v:1} m/s", "ω = 2π·n / 60 = 2 · 3 · {n} / 60 = {wr} rad/s; v = ω·r = {wr} · {rm} = {v:1} m/s") },
            { unit: "", answer: "ag", decimals: 0, text: T("Hücrenin merkezcil ivmesinin büyüklüğü yer çekimi ivmesinin (g = 10 m/s²) kaç katıdır?", "How many times the gravitational acceleration (g = 10 m/s²) is the magnitude of the cell's centripetal acceleration?", "Das Wievielfache der Fallbeschleunigung (g = 10 m/s²) beträgt der Betrag der Zentripetalbeschleunigung der Zelle?"),
              partial: [P(1, "a<sub>m</sub> = ω²·r bağıntısını doğru yazar.", "Writes a<sub>c</sub> = ω²·r correctly.", "Schreibt a<sub>Z</sub> = ω²·r richtig auf.")],
              solution: T("a<sub>m</sub> = ω²·r = {wr}² · {rm} = {ac:0} m/s²; a<sub>m</sub> / g = {ac:0} / 10 = {ag:0}", "a<sub>c</sub> = ω²·r = {wr}² · {rm} = {ac:0} m/s²; a<sub>c</sub> / g = {ac:0} / 10 = {ag:0}", "a<sub>Z</sub> = ω²·r = {wr}² · {rm} = {ac:0} m/s²; a<sub>Z</sub> / g = {ac:0} / 10 = {ag:0}") },
            { text: T("Santrifüj dakikadaki devir sayısı yarıya inecek biçimde yavaşlatılırsa (aynı yarıçap) merkezcil ivme nasıl değişir?", "If the centrifuge is slowed so that its revolutions per minute halve (same radius), how does the centripetal acceleration change?", "Wie ändert sich die Zentripetalbeschleunigung, wenn die Zentrifuge so verlangsamt wird, dass sich ihre Umdrehungen pro Minute halbieren (gleicher Radius)?"),
              change: { before: "ac", after: "ac / 4" },
              solution: T("a = ω²·r ve ω yarıya inince a dörtte birine iner: azalır.", "a = ω²·r, and when ω halves a falls to a quarter: it decreases.", "a = ω²·r, und wenn sich ω halbiert, sinkt a auf ein Viertel: Sie nimmt ab.") },
            { text: T("Hücrenin sürati sabit olduğu hâlde neden ivmeli hareket yaptığını, hız vektörünün yönünü ve ivmenin yönünü belirterek açıklayınız.", "Explain why the cell is accelerating even though its speed is constant, stating the direction of the velocity vector and of the acceleration.", "Erkläre, warum die Zelle beschleunigt ist, obwohl ihr Geschwindigkeitsbetrag konstant ist. Gib die Richtung des Geschwindigkeitsvektors und der Beschleunigung an."),
              model: T("Hız bir vektördür; büyüklüğü kadar yönü de önemlidir. Hücrenin hız vektörü her an çembere teğettir ve hücre döndükçe yönü sürekli değişir. Hız vektörü değiştiği için ivme vardır. Bu ivme her an dönme eksenine (çemberin merkezine) doğrudur ve büyüklüğü {ac:0} m/s²'dir; sürati değil yalnızca hızın yönünü değiştirir.", "Velocity is a vector: its direction matters as well as its magnitude. The cell's velocity is always tangent to the circle and its direction changes continuously as it turns. Because the velocity changes, there is an acceleration. It always points to the rotation axis (the centre of the circle), its magnitude is {ac:0} m/s², and it changes only the direction of the velocity, not the speed.", "Die Geschwindigkeit ist ein Vektor: Neben dem Betrag zählt auch die Richtung. Der Geschwindigkeitsvektor der Zelle ist stets tangential zum Kreis und ändert beim Drehen ständig seine Richtung. Weil sich die Geschwindigkeit ändert, gibt es eine Beschleunigung. Sie zeigt stets zur Drehachse (zum Kreismittelpunkt), hat den Betrag {ac:0} m/s² und ändert nur die Richtung, nicht den Betrag der Geschwindigkeit.") },
          ],
        },
        { // 5: savaş uçağı viraj: km/h verilir, ivme g'nin katı
          vars: { kmh: { values: [360, 432, 540, 720] }, v: "kmh / 3.6", r: { values: [500, 800, 1000, 1200, 2000] }, ac: "v * v / r", ag: "ac / 10" },
          where: ["abs(v - round(v)) < 0.000001", "abs(ac * 100 - round(ac * 100)) < 0.000001", "abs(ag * 100 - round(ag * 100)) < 0.000001", "ag >= 0.5", "ag <= 9"],
          text: T("Bir gösteri uçağı yatay düzlemde, yarıçapı {r} m olan çembersel bir yayda sabit {kmh} km/h süratle dönüyor. Bir yer gözlemcisi, uçaktaki pilotun hareketini inceliyor. (g = 10 m/s²) Buna göre aşağıdaki soruları cevaplayınız.",
            "A display aircraft flies along a horizontal circular arc of radius {r} m at a constant {kmh} km/h. A ground observer studies the motion of the pilot. (g = 10 m/s².) Answer the following questions.",
            "Ein Showflugzeug fliegt in der Waagerechten auf einem Kreisbogen mit dem Radius {r} m mit konstanten {kmh} km/h. Ein Beobachter am Boden untersucht die Bewegung des Piloten. (g = 10 m/s².) Beantworte die folgenden Fragen."),
          parts: [
            { answer: "v", unit: "m/s", decimals: 0, text: T("Uçağın sürati kaç m/s'dir?", "What is the speed of the aircraft in m/s?", "Wie groß ist die Geschwindigkeit des Flugzeugs in m/s?"),
              partial: [P(1, "km/h değerini 3,6'ya bölerek m/s'ye çevirir.", "Converts km/h to m/s by dividing by 3.6.", "Rechnet km/h durch Teilen durch 3,6 in m/s um.")],
              solution: T("v = {kmh} / 3,6 = {v:0} m/s", "v = {kmh} / 3.6 = {v:0} m/s", "v = {kmh} / 3,6 = {v:0} m/s") },
            { answer: "ag", unit: "", decimals: 2, text: T("Pilotun merkezcil ivmesinin büyüklüğü yer çekimi ivmesinin (g = 10 m/s²) kaç katıdır?", "How many times the gravitational acceleration (g = 10 m/s²) is the magnitude of the pilot's centripetal acceleration?", "Das Wievielfache der Fallbeschleunigung (g = 10 m/s²) beträgt der Betrag der Zentripetalbeschleunigung des Piloten?"),
              partial: [P(1, "a<sub>m</sub> = v² / r bağıntısını doğru yazar.", "Writes a<sub>c</sub> = v² / r correctly.", "Schreibt a<sub>Z</sub> = v² / r richtig auf.")],
              solution: T("a<sub>m</sub> = v² / r = {=v*v:0} / {r} = {ac:2} m/s²; a<sub>m</sub> / g = {ac:2} / 10 = {ag:2}", "a<sub>c</sub> = v² / r = {=v*v:0} / {r} = {ac:2} m/s²; a<sub>c</sub> / g = {ac:2} / 10 = {ag:2}", "a<sub>Z</sub> = v² / r = {=v*v:0} / {r} = {ac:2} m/s²; a<sub>Z</sub> / g = {ac:2} / 10 = {ag:2}") },
            { text: T("Uçak aynı süratle yarıçapı iki katına çıkarılmış bir yayda dönerse pilotun merkezcil ivmesi nasıl değişir?", "If the aircraft flies at the same speed along an arc of twice the radius, how does the pilot's centripetal acceleration change?", "Wie ändert sich die Zentripetalbeschleunigung des Piloten, wenn das Flugzeug mit gleicher Geschwindigkeit einen Bogen mit doppeltem Radius fliegt?"),
              change: { before: "ac", after: "ac / 2" },
              solution: T("a = v² / r; sürat aynı, yarıçap iki katına çıkar → ivme yarıya iner: azalır.", "a = v² / r; the speed is the same and the radius doubles → the acceleration is halved: it decreases.", "a = v² / r; die Geschwindigkeit bleibt gleich, der Radius verdoppelt sich → die Beschleunigung halbiert sich: Sie nimmt ab.") },
            { text: T("Pilotun sürati sabit olduğu hâlde neden ivmeli hareket yaptığını, hız vektörünün yönünü ve ivmenin yönünü belirterek açıklayınız.", "Explain why the pilot is accelerating even though the speed is constant, stating the direction of the velocity vector and of the acceleration.", "Erkläre, warum der Pilot beschleunigt ist, obwohl sein Geschwindigkeitsbetrag konstant ist. Gib die Richtung des Geschwindigkeitsvektors und der Beschleunigung an."),
              model: T("Hız bir vektördür; büyüklüğü kadar yönü de önemlidir. Pilotun hız vektörü her an çembersel yaya teğettir ve uçak döndükçe yönü sürekli değişir. Hız vektörü değiştiği için ivme vardır. Bu ivme her an yayın merkezine doğrudur ve büyüklüğü v² / r = {ac:2} m/s²'dir; sürati değil yalnızca hızın yönünü değiştirir.", "Velocity is a vector: its direction matters as well as its magnitude. The pilot's velocity is always tangent to the circular arc and its direction changes continuously as the aircraft turns. Because the velocity changes, there is an acceleration. It always points to the centre of the arc, its magnitude is v² / r = {ac:2} m/s², and it changes only the direction of the velocity, not the speed.", "Die Geschwindigkeit ist ein Vektor: Neben dem Betrag zählt auch die Richtung. Der Geschwindigkeitsvektor des Piloten ist stets tangential zum Kreisbogen und ändert beim Kurvenflug ständig seine Richtung. Weil sich die Geschwindigkeit ändert, gibt es eine Beschleunigung. Sie zeigt stets zum Mittelpunkt des Bogens, hat den Betrag v² / r = {ac:2} m/s² und ändert nur die Richtung, nicht den Betrag der Geschwindigkeit.") },
          ],
        },
      ];
    })(),
  });

  add({
    id: "yazili-guc-merdiven", topic: "enerji", grade: 9, level: 2,
    outcome: "FİZ.10.2.2",
    vars: {
      ad: { type: "name" },
      m: { values: [40, 50, 60, 70] },
      h: { values: [6, 9, 12] },
      t1: { values: [20, 24, 30] },
      t2: { values: [6, 8, 10] },
      W: "m * 10 * h",
      P2: "W / t2",
    },
    where: "abs(P2 - round(P2)) < 0.000001",
    text: T(
      "Kütlesi {m} kg olan {ad}, okulun {h} m yükseklikteki merdivenlerini bir gün yürüyerek {t1} saniyede, ertesi gün koşarak {t2} saniyede çıkıyor. (g = 10 m/s²; sürtünme ve diğer kayıpları önemsemeyiniz.) Buna göre aşağıdaki soruları cevaplayınız.",
      "{ad}, whose mass is {m} kg, climbs the {h} m high school staircase one day by walking in {t1} seconds and the next day by running in {t2} seconds. (g = 10 m/s²; ignore friction and other losses.) Answer the following questions.",
      "{ad} hat die Masse {m} kg und steigt die {h} m hohe Schultreppe an einem Tag gehend in {t1} Sekunden, am nächsten Tag rennend in {t2} Sekunden hinauf. (g = 10 m/s²; Reibung und andere Verluste vernachlässigen.) Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 3, unit: "J", answer: "W",
        text: T("Merdivenleri bir kez çıkarken yer çekimine karşı yapılan iş kaç J'dür?", "How much work, in J, is done against gravity in climbing the stairs once?", "Wie viel Arbeit in J wird beim einmaligen Hinaufsteigen gegen die Schwerkraft verrichtet?"),
        partial: [{ points: 1, text: T("W = m·g·h bağıntısını doğru yazar.", "Writes W = m·g·h correctly.", "Schreibt W = m·g·h richtig auf.") }],
        solution: T("W = m·g·h = {m} · 10 · {h} = {W} J", "W = m·g·h = {m} · 10 · {h} = {W} J", "W = m·g·h = {m} · 10 · {h} = {W} J"),
      },
      {
        kind: "number", points: 3, unit: "W", answer: "P2",
        text: T("Koşarak çıkarken ortalama gücü kaç W'tır?", "What is the average power, in W, when running up?", "Wie groß ist die mittlere Leistung in W beim Hinaufrennen?"),
        solution: T("P = W / t = {W} / {t2} = {P2} W", "P = W / t = {W} / {t2} = {P2} W", "P = W / t = {W} / {t2} = {P2} W"),
      },
      {
        kind: "select", points: 2,
        text: T("İki gündeki işler için hangisi doğrudur?", "Which is true about the work done on the two days?", "Was gilt für die an beiden Tagen verrichtete Arbeit?"),
        options: [T("Yürürken yapılan iş daha büyüktür", "More work is done when walking", "Beim Gehen wird mehr Arbeit verrichtet"), T("Koşarken yapılan iş daha büyüktür", "More work is done when running", "Beim Rennen wird mehr Arbeit verrichtet"), T("İki durumda yapılan iş eşittir", "The work is the same in both cases", "Die Arbeit ist in beiden Fällen gleich")],
        answer: "3",
        solution: T("İş W = m·g·h süreye bağlı değildir; kütle ve yükseklik aynı olduğundan işler eşittir.", "Work W = m·g·h does not depend on time; mass and height are the same, so the work is equal.", "Die Arbeit W = m·g·h hängt nicht von der Zeit ab; Masse und Höhe sind gleich, also auch die Arbeit."),
      },
      {
        kind: "text",
        text: T("Koşarak çıkmak neden daha yorucudur? İş ve güç kavramlarını ayırt ederek açıklayınız.", "Why is running up more tiring? Explain by distinguishing between work and power.", "Warum ist das Hinaufrennen anstrengender? Erkläre den Unterschied zwischen Arbeit und Leistung."),
        model: T("İki durumda da {W} J iş yapılır, çünkü iş yalnızca kuvvete (ağırlığa) ve yüksekliğe bağlıdır. Güç ise işin ne kadar sürede yapıldığını gösterir: yürürken P = {W} / {t1} = {=W/t1:1} W, koşarken {P2} W'tır. Koşarken aynı enerji çok daha kısa sürede harcanır; vücudun birim zamanda daha fazla enerji aktarması gerektiği için daha yorucudur.",
          "{W} J of work is done in both cases, because work depends only on the force (weight) and the height. Power shows how quickly the work is done: walking P = {W} / {t1} = {=W/t1:1} W, running {P2} W. When running the same energy is used in a much shorter time; the body must transfer more energy per second, which is more tiring.",
          "In beiden Fällen werden {W} J Arbeit verrichtet, denn die Arbeit hängt nur von der Kraft (Gewichtskraft) und der Höhe ab. Die Leistung zeigt, wie schnell die Arbeit verrichtet wird: gehend P = {W} / {t1} = {=W/t1:1} W, rennend {P2} W. Beim Rennen wird dieselbe Energie in viel kürzerer Zeit umgesetzt; der Körper muss pro Sekunde mehr Energie aufbringen, das ist anstrengender."),
        rubric: [
          { points: 2, text: T("İki durumda işin eşit olduğunu gerekçesiyle belirtir.", "States with a reason that the work is equal in both cases.", "Begründet, dass die Arbeit in beiden Fällen gleich ist.") },
          { points: 2, text: T("Gücün birim zamanda yapılan iş olduğunu ve koşarken daha büyük olduğunu açıklar.", "Explains that power is work per unit time and is larger when running.", "Erklärt, dass Leistung Arbeit pro Zeit ist und beim Rennen größer ist.") },
          { points: 1, text: T("Yorgunluğu birim zamanda aktarılan enerjiyle ilişkilendirir.", "Links tiredness to the energy transferred per unit time.", "Verbindet die Anstrengung mit der pro Zeit umgesetzten Energie.") },
        ],
      },
    ],
    // Kurgular: aynı model (W = m·g·h, P = W/t); farklı bina. Sorular ortak ('merdiven').
    scenarios: [
      {}, // 1: ana şablon
      { // 2: kronometreli antrenman
        text: T(
          "Bir sporcu antrenmanında {ad} ({m} kg), kronometre tutarak {h} m yüksekliğindeki bir binanın yangın merdivenini iki kez çıkıyor: önce yürüyerek {t1} saniyede, sonra koşarak {t2} saniyede. (g = 10 m/s²; sürtünme ve diğer kayıpları önemsemeyiniz.) Buna göre aşağıdaki soruları cevaplayınız.",
          "During training, {ad} ({m} kg) times two climbs of the fire stairs of a {h} m tall building: first walking in {t1} seconds, then running in {t2} seconds. (g = 10 m/s²; ignore friction and other losses.) Answer the following questions.",
          "Im Training stoppt {ad} ({m} kg) zwei Aufstiege auf der Feuertreppe eines {h} m hohen Gebäudes: zuerst gehend in {t1} Sekunden, dann rennend in {t2} Sekunden. (g = 10 m/s²; Reibung und andere Verluste vernachlässigen.) Beantworte die folgenden Fragen.",
        ),
      },
      { // 3: kampüs yarışı
        text: T(
          "{ad}, kütlesi {m} kg olan bir üniversite öğrencisidir. Kampüsteki {h} m yükseklikteki gözlem kulesinin merdivenini sakin tempoda yürüyerek {t1} saniyede, bir arkadaşıyla yarışırken koşarak {t2} saniyede çıkıyor. (g = 10 m/s²; sürtünme ve diğer kayıpları önemsemeyiniz.) Buna göre aşağıdaki soruları cevaplayınız.",
          "{ad} is a university student with a mass of {m} kg. {ad} climbs the stairs of the {h} m high observation tower on campus in {t1} seconds when walking calmly, and in {t2} seconds when running in a race with a friend. (g = 10 m/s²; ignore friction and other losses.) Answer the following questions.",
          "{ad} ist Student mit der Masse {m} kg. Die Treppe des {h} m hohen Aussichtsturms auf dem Campus schafft {ad} in ruhigem Gehen in {t1} Sekunden und im Wettlauf mit einem Freund rennend in {t2} Sekunden. (g = 10 m/s²; Reibung und andere Verluste vernachlässigen.) Beantworte die folgenden Fragen.",
        ),
      },
      { // 4: itfaiye tatbikatı
        text: T(
          "Bir itfaiye tatbikatında, kütlesi {m} kg olan {ad} önce yürüyüş hızıyla {t1} saniyede, ardından acil durum senaryosunda koşarak {t2} saniyede hasarlı binanın {h} m yüksekliğindeki çatı katına çıkıyor. (g = 10 m/s²; sürtünme ve diğer kayıpları önemsemeyiniz.) Buna göre aşağıdaki soruları cevaplayınız.",
          "In a fire-service drill, {ad}, whose mass is {m} kg, reaches the attic of a damaged building {h} m up, first at walking pace in {t1} seconds and then, in an emergency scenario, by running in {t2} seconds. (g = 10 m/s²; ignore friction and other losses.) Answer the following questions.",
          "Bei einer Feuerwehrübung erreicht {ad} mit der Masse {m} kg das {h} m hoch gelegene Dachgeschoss eines beschädigten Gebäudes, zuerst im Gehtempo in {t1} Sekunden und dann im Einsatzszenario rennend in {t2} Sekunden. (g = 10 m/s²; Reibung und andere Verluste vernachlässigen.) Beantworte die folgenden Fragen.",
        ),
      },
      { // 5: müze ziyareti
        text: T(
          "{ad} ({m} kg), müzenin {h} m yükseklikteki teras katına çıkmak istiyor. Ziyaret sırasında merdivenleri {t1} saniyede yürüyerek çıkıyor; kapanış saati yaklaştığı için dönüşte aynı merdivenleri koşarak {t2} saniyede çıkıyor. (g = 10 m/s²; sürtünme ve diğer kayıpları önemsemeyiniz.) Buna göre aşağıdaki soruları cevaplayınız.",
          "{ad} ({m} kg) wants to reach the terrace floor of a museum, {h} m up. During the visit the stairs are climbed walking in {t1} seconds; as closing time approaches, the same stairs are climbed running in {t2} seconds on the way back. (g = 10 m/s²; ignore friction and other losses.) Answer the following questions.",
          "{ad} ({m} kg) möchte die {h} m hoch gelegene Terrassenebene eines Museums erreichen. Beim Besuch geht die Person die Treppe in {t1} Sekunden hinauf; weil die Schließzeit naht, rennt sie auf dem Rückweg dieselbe Treppe in {t2} Sekunden hinauf. (g = 10 m/s²; Reibung und andere Verluste vernachlässigen.) Beantworte die folgenden Fragen.",
        ),
      },
    ],
  });

  // ===================== ADIM ADIM ÇÖZÜMLER =====================

  QB.solve({
    "fiz11-limit-hiz-kutle": {
      tr: ["Limit hızda net kuvvet sıfırdır: hava direnci ağırlığa eşittir, k·v<sub>L</sub>² = m·g.", "Buradan v<sub>L</sub> = √(m·g / k): limit hız kütlenin kareköküyle orantılıdır.", "Kütle {n} katına çıkınca limit hız √{n} = {r} katına çıkar.", "v<sub>L</sub> = {r} · {vK} = {=r*vK} m/s."],
      en: ["At terminal velocity the net force is zero: air resistance equals weight, k·v<sub>T</sub>² = m·g.", "So v<sub>T</sub> = √(m·g / k): the terminal velocity is proportional to the square root of the mass.", "If the mass is {n} times larger, the terminal velocity is √{n} = {r} times larger.", "v<sub>T</sub> = {r} · {vK} = {=r*vK} m/s."],
      de: ["Bei der Grenzgeschwindigkeit ist die resultierende Kraft null: Luftwiderstand = Gewichtskraft, k·v<sub>G</sub>² = m·g.", "Also v<sub>G</sub> = √(m·g / k): Die Grenzgeschwindigkeit ist proportional zur Wurzel der Masse.", "Bei {n}-facher Masse ist sie √{n} = {r}-mal so groß.", "v<sub>G</sub> = {r} · {vK} = {=r*vK} m/s."],
    },
    "fiz11-limit-hiz-ivme": {
      tr: ["Limit hızda hava direnci ağırlığa eşittir: k·v<sub>L</sub>² = m·g.", "v = {v} m/s iken hava direnci: F = k·v² = m·g · (v / v<sub>L</sub>)² = m·g · ({v} / {vL})² = m·g · {=q*q}.", "Newton'ın 2. yasası: m·a = m·g − F → a = g · (1 − (v / v<sub>L</sub>)²) (kütle sadeleşir).", "a = 10 · (1 − {=q*q}) = {a} m/s²."],
      en: ["At terminal velocity the air resistance equals the weight: k·v<sub>T</sub>² = m·g.", "At v = {v} m/s the air resistance is F = k·v² = m·g · (v / v<sub>T</sub>)² = m·g · ({v} / {vL})² = m·g · {=q*q}.", "Newton's 2nd law: m·a = m·g − F → a = g · (1 − (v / v<sub>T</sub>)²) (the mass cancels).", "a = 10 · (1 − {=q*q}) = {a} m/s²."],
      de: ["Bei der Grenzgeschwindigkeit ist der Luftwiderstand gleich der Gewichtskraft: k·v<sub>G</sub>² = m·g.", "Bei v = {v} m/s ist F = k·v² = m·g · (v / v<sub>G</sub>)² = m·g · ({v} / {vL})² = m·g · {=q*q}.", "Zweites newtonsches Gesetz: m·a = m·g − F → a = g · (1 − (v / v<sub>G</sub>)²) (die Masse kürzt sich).", "a = 10 · (1 − {=q*q}) = {a} m/s²."],
    },
    "fiz11-surtunme-statik": {
      tr: ["Normal kuvvet: N = m·g = {m} · 10 = {=m*10} N.", "En büyük statik sürtünme: f<sub>s,maks</sub> = μ<sub>s</sub>·N = {ms} · {=m*10} = {fmax} N.", "{if:F < fmax|Uygulanan kuvvet ({F} N) bu değerden küçüktür; kutu hareket etmez. Statik sürtünme uygulanan kuvveti tam dengeler: f = {F} N.|Uygulanan kuvvet ({F} N) bu değeri aşar; kutu kayar ve kinetik sürtünme etki eder: f = μ<sub>k</sub>·N = {mk} · {=m*10} = {fk} N.}", "Dikkat: Statik sürtünme her zaman μ<sub>s</sub>·N değildir; bu yalnızca alabileceği en büyük değerdir."],
      en: ["Normal force: N = m·g = {m} · 10 = {=m*10} N.", "Maximum static friction: f<sub>s,max</sub> = μ<sub>s</sub>·N = {ms} · {=m*10} = {fmax} N.", "{if:F < fmax|The applied force ({F} N) is smaller than this, so the box does not move. Static friction exactly balances the applied force: f = {F} N.|The applied force ({F} N) exceeds this, so the box slides and kinetic friction acts: f = μ<sub>k</sub>·N = {mk} · {=m*10} = {fk} N.}", "Note: static friction is not always μ<sub>s</sub>·N; that is only its maximum value."],
      de: ["Normalkraft: F<sub>N</sub> = m·g = {m} · 10 = {=m*10} N.", "Maximale Haftreibung: F<sub>H,max</sub> = μ<sub>H</sub>·F<sub>N</sub> = {ms} · {=m*10} = {fmax} N.", "{if:F < fmax|Die Kraft ({F} N) ist kleiner; die Kiste bleibt in Ruhe. Die Haftreibung gleicht die Kraft genau aus: F<sub>R</sub> = {F} N.|Die Kraft ({F} N) ist größer; die Kiste gleitet, es wirkt Gleitreibung: F<sub>R</sub> = μ<sub>G</sub>·F<sub>N</sub> = {mk} · {=m*10} = {fk} N.}", "Achtung: Die Haftreibung ist nicht immer μ<sub>H</sub>·F<sub>N</sub>; das ist nur ihr Höchstwert."],
    },
    "fiz11-surtunme-acili-cekme": {
      tr: ["F kuvvetini bileşenlerine ayıralım: yatay F·cos{ang}° = {=F*cs} N, düşey (yukarı) F·sin{ang}° = {=F*sn} N.", "Düşeyde denge: N + F·sin{ang}° = m·g → N = {=m*10} − {=F*sn} = {N} N (normal kuvvet ağırlıktan küçüktür!).", "Kinetik sürtünme: f = k·N = {k} · {N} = {=k*N} N.", "Newton'ın 2. yasası (yatay): a = (F·cos{ang}° − f) / m = ({=F*cs} − {=k*N}) / {m} = {a} m/s²."],
      en: ["Resolve F: horizontal F·cos{ang}° = {=F*cs} N, vertical (up) F·sin{ang}° = {=F*sn} N.", "Vertical balance: N + F·sin{ang}° = m·g → N = {=m*10} − {=F*sn} = {N} N (the normal force is less than the weight!).", "Kinetic friction: f = k·N = {k} · {N} = {=k*N} N.", "Newton's 2nd law (horizontal): a = (F·cos{ang}° − f) / m = ({=F*cs} − {=k*N}) / {m} = {a} m/s²."],
      de: ["Zerlege F: waagerecht F·cos{ang}° = {=F*cs} N, senkrecht (nach oben) F·sin{ang}° = {=F*sn} N.", "Senkrechtes Gleichgewicht: F<sub>N</sub> + F·sin{ang}° = m·g → F<sub>N</sub> = {=m*10} − {=F*sn} = {N} N (kleiner als die Gewichtskraft!).", "Gleitreibung: F<sub>R</sub> = k·F<sub>N</sub> = {k} · {N} = {=k*N} N.", "Zweites newtonsches Gesetz (waagerecht): a = (F·cos{ang}° − F<sub>R</sub>) / m = ({=F*cs} − {=k*N}) / {m} = {a} m/s²."],
    },
    "fiz11-ip-gerilme-surtunmeli": {
      tr: ["Bloklar birlikte hareket eder. Toplam sürtünme: k·(m<sub>K</sub> + m<sub>L</sub>)·g = {k} · {=m1+m2} · 10 = {=k*(m1+m2)*10} N.", "Sistemin ivmesi: a = (F − sürtünme) / (m<sub>K</sub> + m<sub>L</sub>) = ({F} − {=k*(m1+m2)*10}) / {=m1+m2} = {=a:2} m/s².", "K bloğunu yalnız ip çeker, sürtünme yavaşlatır: T − k·m<sub>K</sub>·g = m<sub>K</sub>·a → T = m<sub>K</sub>·(a + k·g).", "T = {m1} · ({=a:2} + {=k*10}) = {T} N. (Sonuç F · m<sub>K</sub> / (m<sub>K</sub> + m<sub>L</sub>) ile aynıdır; sürtünme katsayısı ip gerilmesini değiştirmez.)"],
      en: ["The blocks move together. Total friction: k·(m<sub>K</sub> + m<sub>L</sub>)·g = {k} · {=m1+m2} · 10 = {=k*(m1+m2)*10} N.", "Acceleration: a = (F − friction) / (m<sub>K</sub> + m<sub>L</sub>) = ({F} − {=k*(m1+m2)*10}) / {=m1+m2} = {=a:2} m/s².", "Only the rope pulls K, friction slows it: T − k·m<sub>K</sub>·g = m<sub>K</sub>·a → T = m<sub>K</sub>·(a + k·g).", "T = {m1} · ({=a:2} + {=k*10}) = {T} N. (This equals F · m<sub>K</sub> / (m<sub>K</sub> + m<sub>L</sub>); the friction coefficient does not change the tension.)"],
      de: ["Die Klötze bewegen sich gemeinsam. Gesamte Reibung: k·(m<sub>K</sub> + m<sub>L</sub>)·g = {k} · {=m1+m2} · 10 = {=k*(m1+m2)*10} N.", "Beschleunigung: a = (F − Reibung) / (m<sub>K</sub> + m<sub>L</sub>) = ({F} − {=k*(m1+m2)*10}) / {=m1+m2} = {=a:2} m/s².", "Nur das Seil zieht K, die Reibung bremst: T − k·m<sub>K</sub>·g = m<sub>K</sub>·a → T = m<sub>K</sub>·(a + k·g).", "T = {m1} · ({=a:2} + {=k*10}) = {T} N. (Das ist F · m<sub>K</sub> / (m<sub>K</sub> + m<sub>L</sub>); die Reibungszahl ändert die Seilkraft nicht.)"],
    },
    "fiz11-serbest-dusme-nsaniye": {
      tr: ["Serbest düşmede ilk t saniyede alınan yol h = ½·g·t² = 5·t²'dir.", "İlk {n} saniyede: 5 · {=n*n} = {=5*n*n} m; ilk {=n-1} saniyede: 5 · {=(n-1)*(n-1)} = {=5*(n-1)*(n-1)} m.", "{n}. saniye içinde alınan yol, ikisinin farkıdır: {=5*n*n} − {=5*(n-1)*(n-1)} = {=5*(2*n-1)} m.", "Not: Ardışık saniyelerde alınan yollar 5, 15, 25, 35 … m olur; her saniye g·(1 s)² = 10 m artar."],
      en: ["In free fall the distance in the first t seconds is h = ½·g·t² = 5·t².", "First {n} s: 5 · {=n*n} = {=5*n*n} m; first {=n-1} s: 5 · {=(n-1)*(n-1)} = {=5*(n-1)*(n-1)} m.", "The distance during second number {n} is the difference: {=5*n*n} − {=5*(n-1)*(n-1)} = {=5*(2*n-1)} m.", "Note: the distances in successive seconds are 5, 15, 25, 35 … m; they grow by 10 m each second."],
      de: ["Beim freien Fall gilt für die ersten t Sekunden h = ½·g·t² = 5·t².", "Erste {n} s: 5 · {=n*n} = {=5*n*n} m; erste {=n-1} s: 5 · {=(n-1)*(n-1)} = {=5*(n-1)*(n-1)} m.", "Die Strecke in der {n}. Sekunde ist die Differenz: {=5*n*n} − {=5*(n-1)*(n-1)} = {=5*(2*n-1)} m.", "Hinweis: Die Strecken in aufeinanderfolgenden Sekunden sind 5, 15, 25, 35 … m; sie wachsen jede Sekunde um 10 m."],
    },
    "fiz11-serbest-dusme-iki-cisim": {
      tr: ["L bırakıldıktan {t} s sonra K, {=t+d} s'dir düşmektedir.", "K'nin düştüğü yol: 5 · {=t+d}² = {=5*(t+d)*(t+d)} m; L'nin düştüğü yol: 5 · {t}² = {=5*t*t} m.", "Aradaki uzaklık: {=5*(t+d)*(t+d)} − {=5*t*t} = {=5*((t+d)*(t+d)-t*t)} m.", "Yorum: İki bilyenin ivmesi aynıdır ama K'nin hızı her an {=10*d} m/s fazladır; bu yüzden aradaki uzaklık zamanla artar."],
      en: ["{t} s after L is released, K has been falling for {=t+d} s.", "K has fallen 5 · {=t+d}² = {=5*(t+d)*(t+d)} m; L has fallen 5 · {t}² = {=5*t*t} m.", "Separation: {=5*(t+d)*(t+d)} − {=5*t*t} = {=5*((t+d)*(t+d)-t*t)} m.", "Note: both balls have the same acceleration, but K is always {=10*d} m/s faster, so the gap keeps growing."],
      de: ["{t} s nach dem Loslassen von L fällt K schon seit {=t+d} s.", "K ist 5 · {=t+d}² = {=5*(t+d)*(t+d)} m gefallen, L 5 · {t}² = {=5*t*t} m.", "Abstand: {=5*(t+d)*(t+d)} − {=5*t*t} = {=5*((t+d)*(t+d)-t*t)} m.", "Hinweis: Beide haben dieselbe Beschleunigung, aber K ist stets {=10*d} m/s schneller; der Abstand wächst daher."],
    },
    "fiz11-egik-duzlem-yukari": {
      tr: ["Ağırlığın bileşenleri: düzleme paralel (aşağı) m·g·sin{ang}° = {=m*10*sn} N, düzleme dik m·g·cos{ang}° = {=m*10*cs} N.", "Normal kuvvet N = {=m*10*cs} N; blok yukarı kaydığı için sürtünme aşağı yöndedir: f = k·N = {k} · {=m*10*cs} = {=k*m*10*cs} N.", "Newton'ın 2. yasası (düzlem boyunca): m·a = F − m·g·sin{ang}° − f = {F} − {=m*10*sn} − {=k*m*10*cs} = {=F-m*10*sn-k*m*10*cs} N.", "a = {=F-m*10*sn-k*m*10*cs} / {m} = {a} m/s²."],
      en: ["Components of the weight: along the incline (down) m·g·sin{ang}° = {=m*10*sn} N, perpendicular m·g·cos{ang}° = {=m*10*cs} N.", "Normal force N = {=m*10*cs} N; the block moves up, so friction points down the slope: f = k·N = {k} · {=m*10*cs} = {=k*m*10*cs} N.", "Newton's 2nd law along the incline: m·a = F − m·g·sin{ang}° − f = {F} − {=m*10*sn} − {=k*m*10*cs} = {=F-m*10*sn-k*m*10*cs} N.", "a = {=F-m*10*sn-k*m*10*cs} / {m} = {a} m/s²."],
      de: ["Komponenten der Gewichtskraft: hangabwärts m·g·sin{ang}° = {=m*10*sn} N, senkrecht zur Ebene m·g·cos{ang}° = {=m*10*cs} N.", "Normalkraft F<sub>N</sub> = {=m*10*cs} N; der Klotz gleitet nach oben, die Reibung zeigt hangabwärts: F<sub>R</sub> = k·F<sub>N</sub> = {k} · {=m*10*cs} = {=k*m*10*cs} N.", "Zweites newtonsches Gesetz entlang der Ebene: m·a = F − m·g·sin{ang}° − F<sub>R</sub> = {F} − {=m*10*sn} − {=k*m*10*cs} = {=F-m*10*sn-k*m*10*cs} N.", "a = {=F-m*10*sn-k*m*10*cs} / {m} = {a} m/s²."],
    },
    "fiz11-masa-makara-surtunmeli": {
      tr: ["Sistemi hareket ettiren kuvvet L'nin ağırlığı: {=m2*10} N; K'ye etki eden sürtünme: k·m<sub>K</sub>·g = {k} · {m1} · 10 = {=k*m1*10} N.", "Sistemin ivmesi: a = ({=m2*10} − {=k*m1*10}) / ({m1} + {m2}) = {a} m/s².", "L için Newton'ın 2. yasası (aşağı yön pozitif): m<sub>L</sub>·g − T = m<sub>L</sub>·a → T = m<sub>L</sub>·(g − a).", "T = {m2} · (10 − {a}) = {T} N. (L hızlandığı için ip gerilmesi L'nin ağırlığından küçüktür.)"],
      en: ["The driving force is the weight of L: {=m2*10} N; friction on K: k·m<sub>K</sub>·g = {k} · {m1} · 10 = {=k*m1*10} N.", "Acceleration: a = ({=m2*10} − {=k*m1*10}) / ({m1} + {m2}) = {a} m/s².", "Newton's 2nd law for L (down positive): m<sub>L</sub>·g − T = m<sub>L</sub>·a → T = m<sub>L</sub>·(g − a).", "T = {m2} · (10 − {a}) = {T} N. (Since L accelerates, the tension is less than L's weight.)"],
      de: ["Antreibende Kraft ist die Gewichtskraft von L: {=m2*10} N; Reibung auf K: k·m<sub>K</sub>·g = {k} · {m1} · 10 = {=k*m1*10} N.", "Beschleunigung: a = ({=m2*10} − {=k*m1*10}) / ({m1} + {m2}) = {a} m/s².", "Zweites newtonsches Gesetz für L (nach unten positiv): m<sub>L</sub>·g − T = m<sub>L</sub>·a → T = m<sub>L</sub>·(g − a).", "T = {m2} · (10 − {a}) = {T} N. (Da L beschleunigt, ist die Fadenkraft kleiner als die Gewichtskraft von L.)"],
    },
    "fiz11-cembersel-egimli-viraj": {
      tr: ["Sürtünme yoksa araca yalnız ağırlık (m·g, aşağı) ve yolun tepki kuvveti (N, yola dik) etki eder.", "N'nin düşey bileşeni ağırlığı dengeler: N·cos{ang}° = m·g; yatay bileşeni merkezcil kuvveti sağlar: N·sin{ang}° = m·v²/r.", "Taraf tarafa bölersek: tan{ang}° = v² / (r·g) → v² = r·g·tan{ang}° = {r} · 10 · {if:s == 1|0,75|4/3} = {=tn*10*r}.", "v = √{=tn*10*r} = {v} m/s. (Kütle sadeleşir; daha yavaş giden araç içe, daha hızlı giden dışa kaymaya eğilimlidir.)"],
      en: ["Without friction only the weight (m·g, down) and the normal force (N, perpendicular to the road) act on the car.", "The vertical component of N balances the weight: N·cos{ang}° = m·g; the horizontal component provides the centripetal force: N·sin{ang}° = m·v²/r.", "Dividing: tan{ang}° = v² / (r·g) → v² = r·g·tan{ang}° = {r} · 10 · {if:s == 1|0.75|4/3} = {=tn*10*r}.", "v = √{=tn*10*r} = {v} m/s. (The mass cancels; a slower car tends to slide inwards, a faster one outwards.)"],
      de: ["Ohne Reibung wirken nur die Gewichtskraft (m·g, nach unten) und die Normalkraft (F<sub>N</sub>, senkrecht zur Fahrbahn).", "Die senkrechte Komponente von F<sub>N</sub> gleicht die Gewichtskraft aus: F<sub>N</sub>·cos{ang}° = m·g; die waagerechte liefert die Zentripetalkraft: F<sub>N</sub>·sin{ang}° = m·v²/r.", "Division ergibt: tan{ang}° = v² / (r·g) → v² = r·g·tan{ang}° = {r} · 10 · {if:s == 1|0,75|4/3} = {=tn*10*r}.", "v = √{=tn*10*r} = {v} m/s. (Die Masse kürzt sich; ein langsameres Auto rutscht eher nach innen, ein schnelleres nach außen.)"],
    },
    "fiz11-atis-yargi": {
      tr: ["Düşey ilk hızlar: v<sub>K,y</sub> = {vK} · sin{angK}° = {=vK*snK} m/s, v<sub>L,y</sub> = {vL} · sin{angL}° = {=vL*snL} m/s. Uçuş süresi t = 2·v<sub>y</sub> / g ve en büyük yükseklik h = v<sub>y</sub>² / 2g yalnız düşey ilk hıza bağlıdır.", "t<sub>K</sub> = {=2*vK*snK/10} s, h<sub>K</sub> = {=(vK*snK)^2/20} m; t<sub>L</sub> = {=2*vL*snL/10} s, h<sub>L</sub> = {=(vL*snL)^2/20} m.", "Menzil R = v<sub>0</sub>² · 2·sinθ·cosθ / g; 37° ve 53° için 2·sinθ·cosθ = 2 · 0,6 · 0,8 = 0,96 aynıdır. R<sub>K</sub> = {=vK*vK*0.96/10} m, R<sub>L</sub> = {=vL*vL*0.96/10} m.", "Açılar tümler olduğundan menzili yalnız ilk sürat belirler; I. yargı {if:vK > vL|doğrudur|yanlıştır}. II. yargı {if:vK * snK > vL * snL|doğrudur|yanlıştır}. Tepe noktasında sürat, hızın yatay bileşenidir: v<sub>K,x</sub> = {vK} · cos{angK}° = {=vK*snL} m/s, v<sub>L,x</sub> = {vL} · cos{angL}° = {=vL*snK} m/s; III. yargı ({if:d == 1|K|L} cisminin tepe sürati daha büyük mü?) {if:if(d == 1, vK * snL > vL * snK, vL * snK > vK * snL)|doğrudur|yanlıştır}."],
      en: ["Vertical initial velocities: v<sub>K,y</sub> = {vK} · sin{angK}° = {=vK*snK} m/s, v<sub>L,y</sub> = {vL} · sin{angL}° = {=vL*snL} m/s. Flight time t = 2·v<sub>y</sub> / g and maximum height h = v<sub>y</sub>² / 2g depend only on the vertical component.", "t<sub>K</sub> = {=2*vK*snK/10} s, h<sub>K</sub> = {=(vK*snK)^2/20} m; t<sub>L</sub> = {=2*vL*snL/10} s, h<sub>L</sub> = {=(vL*snL)^2/20} m.", "Range R = v<sub>0</sub>² · 2·sinθ·cosθ / g; for 37° and 53°, 2·sinθ·cosθ = 2 · 0.6 · 0.8 = 0.96 is the same. R<sub>K</sub> = {=vK*vK*0.96/10} m, R<sub>L</sub> = {=vL*vL*0.96/10} m.", "As the angles are complementary, only the launch speed decides the range; statement I is {if:vK > vL|true|false}. Statement II is {if:vK * snK > vL * snL|true|false}. At the top the speed is the horizontal component: v<sub>K,x</sub> = {vK} · cos{angK}° = {=vK*snL} m/s, v<sub>L,x</sub> = {vL} · cos{angL}° = {=vL*snK} m/s; statement III ({if:d == 1|K|L} faster at the top?) is {if:if(d == 1, vK * snL > vL * snK, vL * snK > vK * snL)|true|false}."],
      de: ["Senkrechte Anfangsgeschwindigkeiten: v<sub>K,y</sub> = {vK} · sin{angK}° = {=vK*snK} m/s, v<sub>L,y</sub> = {vL} · sin{angL}° = {=vL*snL} m/s. Flugzeit t = 2·v<sub>y</sub> / g und Gipfelhöhe h = v<sub>y</sub>² / 2g hängen nur von der senkrechten Komponente ab.", "t<sub>K</sub> = {=2*vK*snK/10} s, h<sub>K</sub> = {=(vK*snK)^2/20} m; t<sub>L</sub> = {=2*vL*snL/10} s, h<sub>L</sub> = {=(vL*snL)^2/20} m.", "Wurfweite R = v<sub>0</sub>² · 2·sinθ·cosθ / g; für 37° und 53° ist 2·sinθ·cosθ = 2 · 0,6 · 0,8 = 0,96 gleich. R<sub>K</sub> = {=vK*vK*0.96/10} m, R<sub>L</sub> = {=vL*vL*0.96/10} m.", "Da die Winkel sich zu 90° ergänzen, entscheidet nur die Abwurfgeschwindigkeit über die Wurfweite; Aussage I ist {if:vK > vL|richtig|falsch}. Aussage II ist {if:vK * snK > vL * snL|richtig|falsch}. Im höchsten Punkt ist die Geschwindigkeit die waagerechte Komponente: v<sub>K,x</sub> = {vK} · cos{angK}° = {=vK*snL} m/s, v<sub>L,x</sub> = {vL} · cos{angL}° = {=vL*snK} m/s; Aussage III ({if:d == 1|K|L} im höchsten Punkt schneller?) ist {if:if(d == 1, vK * snL > vL * snK, vL * snK > vK * snL)|richtig|falsch}."],
    },
    "fiz11-asansor-ip": {
      tr: ["İvmenin yönü: Asansör {if:up|yukarı|aşağı} giderken {if:fast|hızlandığı|yavaşladığı} için ivme {if:dir > 0|yukarı|aşağı} yöndedir. (Hızlanırken ivme hareket yönünde, yavaşlarken harekete zıttır.)", "Cisme ip gerilmesi T (yukarı) ve ağırlık m·g = {=m*10} N (aşağı) etki eder.", "{if:dir > 0|İvme yukarı: T − m·g = m·a → T = m·(g + a)|İvme aşağı: m·g − T = m·a → T = m·(g − a)}.", "T = {m} · (10 {if:dir > 0|+|−} {a}) = {T} N."],
      en: ["Direction of the acceleration: the lift moves {if:up|up|down} and is {if:fast|speeding up|slowing down}, so the acceleration points {if:dir > 0|up|down}. (When speeding up the acceleration is along the motion, when slowing down it is opposite.)", "The tension T (up) and the weight m·g = {=m*10} N (down) act on the object.", "{if:dir > 0|Acceleration up: T − m·g = m·a → T = m·(g + a)|Acceleration down: m·g − T = m·a → T = m·(g − a)}.", "T = {m} · (10 {if:dir > 0|+|−} {a}) = {T} N."],
      de: ["Richtung der Beschleunigung: Der Aufzug fährt nach {if:up|oben|unten} und wird {if:fast|schneller|langsamer}, also zeigt die Beschleunigung nach {if:dir > 0|oben|unten}. (Beim Schnellerwerden zeigt sie in Bewegungsrichtung, beim Abbremsen entgegen.)", "Auf den Körper wirken die Fadenkraft T (nach oben) und die Gewichtskraft m·g = {=m*10} N (nach unten).", "{if:dir > 0|Beschleunigung nach oben: T − m·g = m·a → T = m·(g + a)|Beschleunigung nach unten: m·g − T = m·a → T = m·(g − a)}.", "T = {m} · (10 {if:dir > 0|+|−} {a}) = {T} N."],
    },
    "fiz11-egik-atis-tepeden": {
      tr: ["İlk hızın bileşenleri: yatay v<sub>x</sub> = {v0} · cos{ang}° = {vx} m/s, düşey (yukarı) v<sub>y</sub> = {v0} · sin{ang}° = {vy} m/s.", "Uçuş süresi düşey hareketten bulunur (yukarı yön pozitif, zemin −{H} m): −{H} = {vy}·t − 5·t² → 5t² − {vy}t − {H} = 0 → t = ({vy} + √({=vy*vy} + {=20*H})) / 10 = {t} s. Yatay hız ise sabittir.", "x = v<sub>x</sub> · t = {vx} · {t} = {=vx*t} m.", "Kontrol (düşey): {t} s sonra konum {vy} · {t} − 5 · {t}² = {=vy*t-5*t*t} m, yani atıldığı yerin {H} m altında (zemin) ✓."],
      en: ["Components of the initial velocity: horizontal v<sub>x</sub> = {v0} · cos{ang}° = {vx} m/s, vertical (up) v<sub>y</sub> = {v0} · sin{ang}° = {vy} m/s.", "The flight time comes from the vertical motion (up positive, ground at −{H} m): −{H} = {vy}·t − 5·t² → 5t² − {vy}t − {H} = 0 → t = ({vy} + √({=vy*vy} + {=20*H})) / 10 = {t} s. The horizontal velocity is constant.", "x = v<sub>x</sub> · t = {vx} · {t} = {=vx*t} m.", "Check (vertical): after {t} s the height is {vy} · {t} − 5 · {t}² = {=vy*t-5*t*t} m, i.e. {H} m below the launch point (the ground) ✓."],
      de: ["Komponenten der Anfangsgeschwindigkeit: waagerecht v<sub>x</sub> = {v0} · cos{ang}° = {vx} m/s, senkrecht (nach oben) v<sub>y</sub> = {v0} · sin{ang}° = {vy} m/s.", "Die Flugzeit folgt aus der senkrechten Bewegung (oben positiv, Boden bei −{H} m): −{H} = {vy}·t − 5·t² → 5t² − {vy}t − {H} = 0 → t = ({vy} + √({=vy*vy} + {=20*H})) / 10 = {t} s. Die waagerechte Geschwindigkeit ist konstant.", "x = v<sub>x</sub> · t = {vx} · {t} = {=vx*t} m.", "Kontrolle (senkrecht): Nach {t} s ist die Höhe {vy} · {t} − 5 · {t}² = {=vy*t-5*t*t} m, also {H} m unter dem Abwurfpunkt (Boden) ✓."],
    },
    "fiz11-asagi-atis-hiz": {
      tr: ["Aşağı atışta ivme g'dir ve ilk hız da aşağı yöndedir. Zamansız hız denklemi: v² = v<sub>0</sub>² + 2·g·h.", "v² = {=v0*v0} + 2 · 10 · {h} = {=v0*v0+20*h}.", "v = √{=v0*v0+20*h} = {=v0+10*t} m/s.", "Kontrol: düşüş süresi t = (v − v<sub>0</sub>) / g = {t} s."],
      en: ["Thrown downwards, the acceleration is g and the initial velocity also points down. Use v² = v<sub>0</sub>² + 2·g·h.", "v² = {=v0*v0} + 2 · 10 · {h} = {=v0*v0+20*h}.", "v = √{=v0*v0+20*h} = {=v0+10*t} m/s.", "Check: the fall time is t = (v − v<sub>0</sub>) / g = {t} s."],
      de: ["Beim Wurf nach unten ist die Beschleunigung g, die Anfangsgeschwindigkeit zeigt ebenfalls nach unten. Es gilt v² = v<sub>0</sub>² + 2·g·h.", "v² = {=v0*v0} + 2 · 10 · {h} = {=v0*v0+20*h}.", "v = √{=v0*v0+20*h} = {=v0+10*t} m/s.", "Kontrolle: Fallzeit t = (v − v<sub>0</sub>) / g = {t} s."],
    },
    "fiz11-yatay-atis-carpma": {
      tr: ["Düşme süresi düşey hareketten bulunur: h = ½·g·t² → t = √(2 · {h} / 10) = {t} s.", "Yere çarparken hızın bileşenleri: yatay v<sub>x</sub> = {v0} m/s (değişmez), düşey v<sub>y</sub> = g·t = {=10*t} m/s.", "Sürat: v = √(v<sub>x</sub>² + v<sub>y</sub>²) = √({=v0*v0} + {=100*t*t}) = {=sqrt(v0*v0+100*t*t)} m/s.", "Sık hata: bileşenleri doğrudan toplamak ({=v0+10*t} m/s) yanlıştır; hızlar vektör olarak toplanır."],
      en: ["The fall time comes from the vertical motion: h = ½·g·t² → t = √(2 · {h} / 10) = {t} s.", "Velocity components on impact: horizontal v<sub>x</sub> = {v0} m/s (unchanged), vertical v<sub>y</sub> = g·t = {=10*t} m/s.", "Speed: v = √(v<sub>x</sub>² + v<sub>y</sub>²) = √({=v0*v0} + {=100*t*t}) = {=sqrt(v0*v0+100*t*t)} m/s.", "Common mistake: adding the components directly ({=v0+10*t} m/s); velocities add as vectors."],
      de: ["Die Fallzeit folgt aus der senkrechten Bewegung: h = ½·g·t² → t = √(2 · {h} / 10) = {t} s.", "Komponenten beim Aufprall: waagerecht v<sub>x</sub> = {v0} m/s (unverändert), senkrecht v<sub>y</sub> = g·t = {=10*t} m/s.", "Betrag: v = √(v<sub>x</sub>² + v<sub>y</sub>²) = √({=v0*v0} + {=100*t*t}) = {=sqrt(v0*v0+100*t*t)} m/s.", "Häufiger Fehler: die Komponenten einfach addieren ({=v0+10*t} m/s); Geschwindigkeiten werden vektoriell addiert."],
    },
    "fiz11-egik-atis-tepe-hiz": {
      tr: ["İlk hızın bileşenleri: yatay v<sub>x</sub> = v<sub>0</sub>·cos{ang}° = {=v0*cs} m/s, düşey v<sub>y</sub> = v<sub>0</sub>·sin{ang}° = {=v0*sn} m/s.", "Tepe noktasında hızın düşey bileşeni sıfırdır; yatayda kuvvet olmadığından yatay bileşen değişmez.", "Tepe noktasındaki sürat: v = v<sub>x</sub> = {=v0*cs} m/s. Sürat tepede en küçüktür ama sıfır değildir."],
      en: ["Components of the initial velocity: horizontal v<sub>x</sub> = v<sub>0</sub>·cos{ang}° = {=v0*cs} m/s, vertical v<sub>y</sub> = v<sub>0</sub>·sin{ang}° = {=v0*sn} m/s.", "At the top the vertical component is zero; with no horizontal force the horizontal component does not change.", "Speed at the top: v = v<sub>x</sub> = {=v0*cs} m/s. It is the smallest speed on the path, but not zero."],
      de: ["Komponenten der Anfangsgeschwindigkeit: waagerecht v<sub>x</sub> = v<sub>0</sub>·cos{ang}° = {=v0*cs} m/s, senkrecht v<sub>y</sub> = v<sub>0</sub>·sin{ang}° = {=v0*sn} m/s.", "Im höchsten Punkt ist die senkrechte Komponente null; waagerecht wirkt keine Kraft, die waagerechte Komponente bleibt gleich.", "Geschwindigkeit im höchsten Punkt: v = v<sub>x</sub> = {=v0*cs} m/s. Sie ist dort am kleinsten, aber nicht null."],
    },
    "fiz11-cembersel-cizgisel-hiz": {
      tr: ["Frekans: f = tur sayısı / süre = {n} / {t} = {f} Hz.", "Bir turda alınan yol çemberin çevresidir: 2πr = 2 · 3 · {r} = {=6*r} m.", "Çizgisel sürat: v = 2πr · f = {=6*r} · {f} = {v} m/s."],
      en: ["Frequency: f = number of revolutions / time = {n} / {t} = {f} Hz.", "One revolution covers the circumference: 2πr = 2 · 3 · {r} = {=6*r} m.", "Linear speed: v = 2πr · f = {=6*r} · {f} = {v} m/s."],
      de: ["Frequenz: f = Anzahl der Umläufe / Zeit = {n} / {t} = {f} Hz.", "Ein Umlauf ist der Kreisumfang: 2πr = 2 · 3 · {r} = {=6*r} m.", "Bahngeschwindigkeit: v = 2πr · f = {=6*r} · {f} = {v} m/s."],
    },
    "fiz11-cembersel-viraj": {
      tr: ["Yatay virajda merkezcil kuvveti yalnız statik sürtünme sağlar: m·v²/r ≤ μ·m·g.", "Kütle sadeleşir: v<sub>maks</sub> = √(μ·g·r).", "v<sub>maks</sub> = √({mu} · 10 · {r}) = √{=mu*10*r} = {v} m/s.", "Yorum: Sonuç kütleye bağlı değildir; ıslak yolda μ küçülür, güvenli sürat de küçülür."],
      en: ["On a flat bend only static friction provides the centripetal force: m·v²/r ≤ μ·m·g.", "The mass cancels: v<sub>max</sub> = √(μ·g·r).", "v<sub>max</sub> = √({mu} · 10 · {r}) = √{=mu*10*r} = {v} m/s.", "Note: the result does not depend on the mass; on a wet road μ is smaller, so the safe speed is lower."],
      de: ["In einer ebenen Kurve liefert nur die Haftreibung die Zentripetalkraft: m·v²/r ≤ μ·m·g.", "Die Masse kürzt sich: v<sub>max</sub> = √(μ·g·r).", "v<sub>max</sub> = √({mu} · 10 · {r}) = √{=mu*10*r} = {v} m/s.", "Hinweis: Das Ergebnis hängt nicht von der Masse ab; auf nasser Straße ist μ kleiner und damit auch die sichere Geschwindigkeit."],
    },
    "fiz11-cembersel-dusey-ip": {
      tr: ["Gereken merkezcil kuvvet: F<sub>m</sub> = m·v²/r = {m} · {=v*v} / {r} = {Fm} N (merkeze doğru).", "{if:top|En üst noktada merkez aşağıdadır; ağırlık ve ip gerilmesi ikisi de aşağı (merkeze) yönelir: T + m·g = m·v²/r.|En alt noktada merkez yukarıdadır; ip gerilmesi yukarı, ağırlık aşağı yöndedir: T − m·g = m·v²/r.}", "T = {Fm} {if:top|−|+} {=m*10} = {T} N."],
      en: ["Required centripetal force: F<sub>c</sub> = m·v²/r = {m} · {=v*v} / {r} = {Fm} N (towards the centre).", "{if:top|At the top the centre is below; weight and tension both point down (towards the centre): T + m·g = m·v²/r.|At the bottom the centre is above; the tension points up and the weight down: T − m·g = m·v²/r.}", "T = {Fm} {if:top|−|+} {=m*10} = {T} N."],
      de: ["Nötige Zentripetalkraft: F<sub>Z</sub> = m·v²/r = {m} · {=v*v} / {r} = {Fm} N (zum Mittelpunkt).", "{if:top|Im höchsten Punkt liegt der Mittelpunkt unten; Gewichtskraft und Fadenkraft zeigen beide nach unten: T + m·g = m·v²/r.|Im tiefsten Punkt liegt der Mittelpunkt oben; die Fadenkraft zeigt nach oben, die Gewichtskraft nach unten: T − m·g = m·v²/r.}", "T = {Fm} {if:top|−|+} {=m*10} = {T} N."],
    },
    "fiz11-cembersel-tumsek": {
      tr: ["Tepede merkez aşağıdadır: ağırlık aşağı (merkeze), yolun tepki kuvveti yukarı yöndedir.", "Net kuvvet merkezcil kuvvettir: m·g − N = m·v²/r.", "N = m·(g − v²/r) = {m} · (10 − {=v*v/r}) = {N} N.", "Yorum: Tepki kuvveti ağırlıktan ({=m*10} N) küçüktür; yolcular kendini hafiflemiş hisseder. Sürat √(g·r) = {=sqrt(10*r):1} m/s olsaydı N sıfır olur, araç yoldan ayrılırdı."],
      en: ["At the top the centre is below: the weight points down (towards the centre), the normal force up.", "The net force is the centripetal force: m·g − N = m·v²/r.", "N = m·(g − v²/r) = {m} · (10 − {=v*v/r}) = {N} N.", "Note: the normal force is less than the weight ({=m*10} N); passengers feel lighter. At √(g·r) = {=sqrt(10*r):1} m/s N would be zero and the car would leave the road."],
      de: ["Auf der Kuppe liegt der Mittelpunkt unten: Gewichtskraft nach unten (zum Mittelpunkt), Normalkraft nach oben.", "Die resultierende Kraft ist die Zentripetalkraft: m·g − F<sub>N</sub> = m·v²/r.", "F<sub>N</sub> = m·(g − v²/r) = {m} · (10 − {=v*v/r}) = {N} N.", "Hinweis: Die Normalkraft ist kleiner als die Gewichtskraft ({=m*10} N); man fühlt sich leichter. Bei √(g·r) = {=sqrt(10*r):1} m/s wäre F<sub>N</sub> null und das Auto würde abheben."],
    },
    "fiz10-guc-vinc": {
      tr: ["Sabit süratle kaldırırken vincin uyguladığı kuvvet yükün ağırlığına eşittir: F = m·g = {=m*10} N.", "Yapılan iş: W = F·h = {=m*10} · {h} = {=m*10*h} J.", "Güç = iş / süre: P = {=m*10*h} / {t} = {P} W."],
      en: ["Lifting at constant speed, the crane's force equals the weight: F = m·g = {=m*10} N.", "Work done: W = F·h = {=m*10} · {h} = {=m*10*h} J.", "Power = work / time: P = {=m*10*h} / {t} = {P} W."],
      de: ["Beim Heben mit konstanter Geschwindigkeit ist die Kraft des Krans gleich der Gewichtskraft: F = m·g = {=m*10} N.", "Arbeit: W = F·h = {=m*10} · {h} = {=m*10*h} J.", "Leistung = Arbeit / Zeit: P = {=m*10*h} / {t} = {P} W."],
    },
    "fiz10-guc-kuvvet-hiz": {
      tr: ["Sürat sabit olduğundan net kuvvet sıfırdır: motorun itme kuvveti toplam direnç kuvvetine eşittir.", "Güç, kuvvet ve sürat arasındaki ilişki: P = W / t = F·x / t = F·v.", "F = P / v = {=P*1000} W / {v} m/s = {F} N (kW'ı W'a çevirmeyi unutmayın)."],
      en: ["The speed is constant, so the net force is zero: the driving force equals the total resistive force.", "Power, force and speed: P = W / t = F·x / t = F·v.", "F = P / v = {=P*1000} W / {v} m/s = {F} N (remember to convert kW to W)."],
      de: ["Die Geschwindigkeit ist konstant, also ist die resultierende Kraft null: Antriebskraft = gesamte bremsende Kraft.", "Leistung, Kraft und Geschwindigkeit: P = W / t = F·s / t = F·v.", "F = P / v = {=P*1000} W / {v} m/s = {F} N (kW in W umrechnen!)."],
    },
    "fiz10-is-fx-grafik": {
      tr: ["Kuvvet–konum grafiğinin altında kalan alan işi verir.", "0–{x1} m (dikdörtgen): {F0} · {x1} = {=F0*x1} J.", "{x1}–{x2} m (üçgen): ½ · {F0} · {d} = {=F0*d/2} J.", "Toplam iş: W = {=F0*x1} + {=F0*d/2} = {W} J."],
      en: ["The area under a force–position graph is the work done.", "0–{x1} m (rectangle): {F0} · {x1} = {=F0*x1} J.", "{x1}–{x2} m (triangle): ½ · {F0} · {d} = {=F0*d/2} J.", "Total work: W = {=F0*x1} + {=F0*d/2} = {W} J."],
      de: ["Die Fläche unter dem Kraft-Ort-Diagramm ist die verrichtete Arbeit.", "0–{x1} m (Rechteck): {F0} · {x1} = {=F0*x1} J.", "{x1}–{x2} m (Dreieck): ½ · {F0} · {d} = {=F0*d/2} J.", "Gesamtarbeit: W = {=F0*x1} + {=F0*d/2} = {W} J."],
    },
    "fiz10-enerji-surtunme-isi": {
      tr: ["Tepede blok yalnız çekim potansiyel enerjisine sahiptir: E<sub>p</sub> = m·g·h = {m} · 10 · {h} = {=m*10*h} J.", "Altta kinetik enerjisi: E<sub>k</sub> = ½·m·v² = ½ · {m} · {=v*v} = {=m*v*v/2} J.", "Toplam enerji korunur; eksilen mekanik enerji sürtünme ile ısıya (iç enerjiye) dönüşmüştür.", "Q = {=m*10*h} − {=m*v*v/2} = {Q} J."],
      en: ["At the top the block has only gravitational potential energy: E<sub>p</sub> = m·g·h = {m} · 10 · {h} = {=m*10*h} J.", "At the bottom its kinetic energy is E<sub>k</sub> = ½·m·v² = ½ · {m} · {=v*v} = {=m*v*v/2} J.", "Total energy is conserved; the missing mechanical energy was turned into heat (internal energy) by friction.", "Q = {=m*10*h} − {=m*v*v/2} = {Q} J."],
      de: ["Oben hat der Klotz nur Lageenergie: E<sub>pot</sub> = m·g·h = {m} · 10 · {h} = {=m*10*h} J.", "Unten hat er die kinetische Energie E<sub>kin</sub> = ½·m·v² = ½ · {m} · {=v*v} = {=m*v*v/2} J.", "Die Gesamtenergie bleibt erhalten; die fehlende mechanische Energie wurde durch Reibung in Wärme (innere Energie) umgewandelt.", "Q = {=m*10*h} − {=m*v*v/2} = {Q} J."],
    },
  });
})();
