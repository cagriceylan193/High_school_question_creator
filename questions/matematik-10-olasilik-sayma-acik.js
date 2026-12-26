// MATEMATİK · 10. sınıf: sayma ve olasılık (açık uçlu), koşullu olasılık, Pascal üçgeni uygulamaları (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-olasilik-sayma-acik.js bütün durumları tek tek sayar.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 12, cls: "b", halo: true, ...(o || {}) });
  const kutu = (f, s, x, y, w, h, cls) => s.add(f.rect(x, y, w, h, cls), f.rect(x, y, w, h, "ln"));
  const ok = (f, s, x1, y1, x2, y2) => s.add(f.arrow(x1, y1, x2, y2, "ln", 6));

  // ---------- 1) Açık uçlu: sayma ve olasılık ----------
  const say = (points, answer, text, solution, extra) => ({ kind: "number", points, unit: "", answer, text: L3(...text), solution: L3(...solution), partial: undefined, model: undefined, rubric: undefined, kesir: false, ...(extra || {}) });
  const yazi = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: L3(...text), solution: undefined, partial: undefined, model: L3(...model), rubric: rubric.map((r) => ({ points: 1, text: L3(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  const AC = [
    // --- parola güvenliği ---
    {
      vars: { h: { values: [4, 5, 6, 8, 9, 10, 11, 12] }, t: { values: [2, 3, 4, 6, 12] } },
      where: ["h != 7"],
      text: gir("Bir dolap kilidinin kodu 5 karakterdir: önce {h} harften seçilen 2 harf (harf tekrar edebilir), sonra 0–9 arasından seçilen birbirinden farklı 3 rakam gelir.",
        "A locker code has 5 characters: first 2 letters chosen from {h} letters (a letter may repeat), then 3 different digits from 0–9.",
        "Ein Schließfachcode hat 5 Zeichen: zuerst 2 Buchstaben aus {h} Buchstaben (Wiederholung erlaubt), dann 3 verschiedene Ziffern von 0 bis 9."),
      figure: (v, f) => {
        const s = f.svg(320, 112);
        for (let i = 0; i < 5; i++) { const x = 30 + i * 54; kutu(f, s, x, 18, 44, 50, i < 2 ? "liq2" : "liq"); s.add(f.text(x + 22, 43, i < 2 ? "A" : "7", { size: 18, cls: "b" })); }
        s.add(f.text(79, 90, f.n(v.h) + " " + L(f, "harf", "letters", "Buchstaben"), { size: 11 }), f.text(214, 90, L(f, "farklı rakamlar", "different digits", "verschiedene Ziffern"), { size: 11 }));
        return s;
      },
      parts: [
        say(2, "h * h * 720", ["Kaç farklı kod oluşturulabilir?", "How many different codes can be made?", "Wie viele verschiedene Codes gibt es?"], ["{h} · {h} · 10 · 9 · 8 = {=h*h*720}.", "{h} · {h} · 10 · 9 · 8 = {=h*h*720}.", "{h} · {h} · 10 · 9 · 8 = {=h*h*720}."]),
        say(2, "h * (h - 1) * 720", ["İki harfi birbirinden farklı olan kaç kod vardır?", "How many codes have two different letters?", "Wie viele Codes haben zwei verschiedene Buchstaben?"], ["{h} · {=h-1} · 720 = {=h*(h-1)*720}.", "{h} · {=h-1} · 720 = {=h*(h-1)*720}.", "{h} · {=h-1} · 720 = {=h*(h-1)*720}."]),
        say(2, "(2 * h - 1) * 720", ["A harflerden biridir. İçinde en az bir A harfi bulunan kaç kod vardır?", "A is one of the letters. How many codes contain at least one A?", "A ist einer der Buchstaben. Wie viele Codes enthalten mindestens ein A?"], ["Harf kısmı: {h}² − {=h-1}² = {=2*h-1}; {=2*h-1} · 720 = {=(2*h-1)*720}.", "Letter part: {h}² − {=h-1}² = {=2*h-1}; {=2*h-1} · 720 = {=(2*h-1)*720}.", "Buchstabenteil: {h}² − {=h-1}² = {=2*h-1}; {=2*h-1} · 720 = {=(2*h-1)*720}."]),
        say(2, "h * h * 12 / t", ["Bir program saniyede {t} kod deniyor. Bütün kodları denemesi kaç dakika sürer?", "A program tries {t} codes per second. How many minutes does it need to try all codes?", "Ein Programm probiert {t} Codes pro Sekunde. Wie viele Minuten braucht es für alle Codes?"], ["{=h*h*720} ÷ {t} = {=h*h*720/t} s = {=h*h*12/t} dk.", "{=h*h*720} ÷ {t} = {=h*h*720/t} s = {=h*h*12/t} min.", "{=h*h*720} ÷ {t} = {=h*h*720/t} s = {=h*h*12/t} min."]),
        yazi(["Kod daha güvenli yapılacaktır. Rakam bölümüne farklı bir 4. rakam eklemek mi, harf bölümüne 3. bir harf eklemek mi daha çok kod verir? Gerekçesiyle yazınız.", "The code is to be made safer. Which gives more codes: adding a 4th different digit or a 3rd letter? Justify.", "Der Code soll sicherer werden. Was liefert mehr Codes: eine 4. verschiedene Ziffer oder ein 3. Buchstabe? Begründe."],
          ["Dördüncü rakam eklenince kalan 7 rakamdan biri seçilir: kod sayısı 7 katına çıkar. Üçüncü harf eklenince {h} seçenek vardır: kod sayısı {h} katına çıkar. {h} {if:h > 7|7 sayısından büyük olduğundan harf eklemek|7 sayısından küçük olduğundan rakam eklemek} daha çok kod verir.", "A 4th digit is chosen from the 7 remaining ones, so the number of codes is multiplied by 7. A 3rd letter multiplies it by {h}. Since {h} is {if:h > 7|greater than 7, adding a letter|smaller than 7, adding a digit} gives more codes.", "Für die 4. Ziffer bleiben 7 Möglichkeiten, die Anzahl wird mit 7 multipliziert. Ein 3. Buchstabe multipliziert sie mit {h}. Da {h} {if:h > 7|größer als 7 ist, liefert der Buchstabe|kleiner als 7 ist, liefert die Ziffer} mehr Codes."],
          [["4. rakam için 7 seçenek kaldığını belirtir.", "States that 7 choices remain for a 4th digit.", "Gibt an, dass für die 4. Ziffer 7 Möglichkeiten bleiben."], ["3. harfin kod sayısını {h} katına çıkardığını belirtir.", "States that a 3rd letter multiplies the count by {h}.", "Gibt an, dass ein 3. Buchstabe die Anzahl mit {h} multipliziert."], ["İki çarpanı karşılaştırıp doğru seçeneği söyler.", "Compares the two factors and names the right option.", "Vergleicht die Faktoren und nennt die richtige Wahl."]]),
      ],
    },
    // --- turnuva fikstürü ---
    {
      vars: { g: { values: [2, 4, 8] }, m: { min: 3, max: 8 }, t: { values: [1, 2] }, N: "g * m", grup: "g * m * (m - 1) / 2" },
      where: [],
      text: gir("Bir okul voleybol turnuvasına {N} takım katılıyor. Takımlar kurayla {m} takımlık {g} gruba ayrılıyor; her grupta her takım öteki takımlarla birer maç yapıyor. Her gruptan {if:t == 1|yalnız birinci takım|ilk iki takım}, tek maçlık eleme turlarına kalıyor ve bir şampiyon belirleniyor (üçüncülük maçı yoktur).",
        "{N} teams play in a school volleyball tournament. They are drawn into {g} groups of {m}; in each group every team plays every other team once. {if:t == 1|Only the winner|The top two} of each group go on to knockout rounds with single matches until there is a champion (no third-place match).",
        "An einem Schulvolleyballturnier nehmen {N} Teams teil. Sie werden in {g} Gruppen zu je {m} gelost; in jeder Gruppe spielt jedes Team einmal gegen jedes andere. {if:t == 1|Nur der Erste|Die ersten zwei} jeder Gruppe {if:t == 1|kommt|kommen} in K.-o.-Runden mit Einzelspielen bis zum Sieger (kein Spiel um Platz 3)."),
      figure: (v, f) => {
        const s = f.svg(320, 150), w = Math.min(70, 290 / v.g - 6), x0 = 160 - (v.g * (w + 6) - 6) / 2;
        for (let i = 0; i < v.g; i++) { const x = x0 + i * (w + 6); kutu(f, s, x, 14, w, 54, "liq"); s.add(f.text(x + w / 2, 30, String.fromCharCode(65 + i), { size: 13, cls: "b" }), f.text(x + w / 2, 50, f.n(v.m), { size: 12 })); ok(f, s, x + w / 2, 70, 160 + (x + w / 2 - 160) * 0.35, 100); }
        kutu(f, s, 90, 104, 140, 32, "liq2"); s.add(f.text(160, 120, L(f, "eleme turları", "knockout", "K.-o.-Runde"), { size: 12, cls: "b" }));
        return s;
      },
      parts: [
        say(2, "grup", ["Grup aşamasında toplam kaç maç oynanır?", "How many matches are played in the group stage?", "Wie viele Spiele gibt es in der Gruppenphase?"], ["Her grupta C({m}, 2) = {=m*(m-1)/2} maç, toplam {g} · {=m*(m-1)/2} = {grup}.", "Each group has C({m}, 2) = {=m*(m-1)/2} matches, in total {g} · {=m*(m-1)/2} = {grup}.", "Jede Gruppe hat C({m}, 2) = {=m*(m-1)/2} Spiele, zusammen {g} · {=m*(m-1)/2} = {grup}."]),
        say(2, "grup + t * g - 1", ["Turnuvada toplam kaç maç oynanır?", "How many matches are played in the whole tournament?", "Wie viele Spiele gibt es insgesamt?"], ["Elemede {=t*g} takım vardır; her maçta bir takım elenir: {=t*g-1} maç. Toplam {grup} + {=t*g-1} = {=grup+t*g-1}.", "{=t*g} teams reach the knockout; each match removes one: {=t*g-1} matches. Total {grup} + {=t*g-1} = {=grup+t*g-1}.", "{=t*g} Teams erreichen die K.-o.-Runde; jedes Spiel scheidet eines aus: {=t*g-1} Spiele. Gesamt {grup} + {=t*g-1} = {=grup+t*g-1}."]),
        say(2, "N * (N - 1) / 2 - (grup + t * g - 1)", ["Bütün takımlar tek grupta birbiriyle birer maç yapsaydı bu turnuvadan kaç maç fazla oynanırdı?", "If all teams played each other once in a single league, how many more matches would that be than in this tournament?", "Wie viele Spiele mehr wären es, wenn alle Teams in einer Liga einmal gegeneinander spielten?"], ["C({N}, 2) = {=N*(N-1)/2}; fark {=N*(N-1)/2} − {=grup+t*g-1} = {=N*(N-1)/2-(grup+t*g-1)}.", "C({N}, 2) = {=N*(N-1)/2}; difference {=N*(N-1)/2} − {=grup+t*g-1} = {=N*(N-1)/2-(grup+t*g-1)}.", "C({N}, 2) = {=N*(N-1)/2}; Differenz {=N*(N-1)/2} − {=grup+t*g-1} = {=N*(N-1)/2-(grup+t*g-1)}."]),
        say(2, "(m - 1) / (N - 1)", ["Ada ve Bora adlı takımların kurada aynı gruba düşme olasılığı kaçtır?", "What is the probability that two particular teams, Ada and Bora, are drawn into the same group?", "Wie groß ist die Wahrscheinlichkeit, dass zwei bestimmte Teams, Ada und Bora, in dieselbe Gruppe gelost werden?"], ["Ada'nın grubunda kalan {=m-1} yer, diğer {=N-1} takımdan doldurulur: {=(m-1)/(N-1):k}.", "The {=m-1} other places in Ada's group are filled from {=N-1} teams: {=(m-1)/(N-1):k}.", "Die {=m-1} übrigen Plätze in Adas Gruppe werden aus {=N-1} Teams besetzt: {=(m-1)/(N-1):k}."], { kesir: true }),
        yazi(["Bir öğretmen, \"Elemeye kalamayan takımlar bu biçimde çok az maç oynuyor\" diyor. Bu takımların kaç maç oynadığını yazınız ve maç sayısını artıran, gruplu bir öneri getiriniz.", "A teacher says that teams that do not reach the knockout play very few matches. State how many matches they play and suggest a change that keeps groups but gives them more games.", "Eine Lehrkraft meint, ausgeschiedene Teams spielten zu wenig. Gib an, wie viele Spiele sie haben, und schlage eine Änderung mit Gruppen vor, die mehr Spiele ergibt."],
          ["Elemeye kalamayan bir takım yalnız grup maçlarını, yani {=m-1} maç oynar. Öneri: grup maçları çift devreli oynanabilir ({=2*(m-1)} maç) ya da gruplar büyütülebilir; bunun toplam maç sayısını artırdığı da göz önüne alınmalıdır.", "A team that goes out plays only its group matches, {=m-1} of them. Suggestion: play the group stage twice ({=2*(m-1)} matches) or make the groups larger, bearing in mind the higher total number of matches.", "Ein ausgeschiedenes Team hat nur {=m-1} Gruppenspiele. Vorschlag: Hin- und Rückrunde ({=2*(m-1)} Spiele) oder größere Gruppen; dabei steigt die Gesamtzahl der Spiele."],
          [["Elenen takımın {=m-1} maç oynadığını belirtir.", "States that an eliminated team plays {=m-1} matches.", "Gibt an, dass ein ausgeschiedenes Team {=m-1} Spiele hat."], ["Maç sayısını artıran uygulanabilir bir öneri yazar.", "Gives a workable suggestion that adds matches.", "Macht einen umsetzbaren Vorschlag mit mehr Spielen."], ["Önerinin toplam maç sayısına etkisini belirtir.", "Mentions the effect on the total number of matches.", "Nennt die Auswirkung auf die Gesamtzahl der Spiele."]]),
      ],
    },
    // --- kargo güzergâhı ---
    {
      vars: { p: { min: 2, max: 5 }, q: { min: 2, max: 5 }, r: { min: 2, max: 5 } },
      where: [],
      text: gir("Bir kargo aracı A deposundan D şubesine önce B, sonra C kasabasından geçerek gidiyor. A ile B arasında {p}, B ile C arasında {q}, C ile D arasında {r} farklı yol vardır.",
        "A delivery van drives from depot A to branch D via town B and then town C. There are {p} different roads between A and B, {q} between B and C, and {r} between C and D.",
        "Ein Lieferwagen fährt vom Depot A über die Orte B und C zur Filiale D. Zwischen A und B gibt es {p}, zwischen B und C {q}, zwischen C und D {r} verschiedene Straßen."),
      figure: (v, f) => {
        const s = f.svg(320, 130), X = [28, 116, 204, 292], n = [v.p, v.q, v.r];
        n.forEach((k, i) => { for (let j = 0; j < k; j++) { const dy = (j - (k - 1) / 2) * 20, x1 = X[i], x2 = X[i + 1]; s.add(f.path(`M${x1 + 13},${60 + dy * 0.3} Q${(x1 + x2) / 2},${60 + dy * 1.7} ${x2 - 13},${60 + dy * 0.3}`, "ln")); } });
        ["A", "B", "C", "D"].forEach((a, i) => s.add(f.circle(X[i], 60, 12, "liq2"), f.circle(X[i], 60, 12, "ln"), f.text(X[i], 60, a, { size: 12, cls: "b" })));
        return s;
      },
      parts: [
        say(2, "p * q * r", ["A'dan D'ye kaç farklı güzergâh seçilebilir?", "How many different routes are there from A to D?", "Wie viele verschiedene Routen führen von A nach D?"], ["{p} · {q} · {r} = {=p*q*r}.", "{p} · {q} · {r} = {=p*q*r}.", "{p} · {q} · {r} = {=p*q*r}."]),
        say(2, "p * q * r * (p - 1) * (q - 1) * (r - 1)", ["Araç D'ye gidip A'ya dönecek ve dönüşte gidişte kullandığı hiçbir yolu kullanmayacaktır. Kaç farklı gidiş–dönüş güzergâhı vardır?", "The van drives to D and back without using any road of the outward trip again. How many round trips are possible?", "Der Wagen fährt nach D und zurück, ohne eine Straße der Hinfahrt wieder zu benutzen. Wie viele Rundfahrten gibt es?"], ["Gidiş {=p*q*r}; dönüş {=r-1} · {=q-1} · {=p-1}. Çarpım {=p*q*r*(p-1)*(q-1)*(r-1)}.", "Outward {=p*q*r}; return {=r-1} · {=q-1} · {=p-1}. Product {=p*q*r*(p-1)*(q-1)*(r-1)}.", "Hinweg {=p*q*r}; Rückweg {=r-1} · {=q-1} · {=p-1}. Produkt {=p*q*r*(p-1)*(q-1)*(r-1)}."]),
        say(2, "p * q * r - p * (q - 1) * r", ["B ile C arasındaki yollardan biri onarıma kapanırsa A'dan D'ye güzergâh sayısı kaç azalır?", "If one road between B and C is closed, by how much does the number of routes from A to D drop?", "Wird eine Straße zwischen B und C gesperrt, um wie viel sinkt die Zahl der Routen von A nach D?"], ["{=p*q*r} − {p} · {=q-1} · {r} = {=p*r}.", "{=p*q*r} − {p} · {=q-1} · {r} = {=p*r}.", "{=p*q*r} − {p} · {=q-1} · {r} = {=p*r}."]),
        say(2, "1 - (p - 1) * (r - 1) / (p * r)", ["A–B yollarından biri ile C–D yollarından biri manzaralıdır. Rastgele seçilen bir güzergâhta en az bir manzaralı yol bulunma olasılığı kaçtır?", "One A–B road and one C–D road are scenic. What is the probability that a random route uses at least one scenic road?", "Je eine Straße A–B und C–D ist landschaftlich schön. Mit welcher Wahrscheinlichkeit enthält eine zufällige Route mindestens eine davon?"], ["Hiç manzaralı olmama: ({=p-1}/{p}) · ({=r-1}/{r}); istenen {=1-(p-1)*(r-1)/(p*r):k}.", "No scenic road: ({=p-1}/{p}) · ({=r-1}/{r}); wanted {=1-(p-1)*(r-1)/(p*r):k}.", "Keine schöne Straße: ({=p-1}/{p}) · ({=r-1}/{r}); gesucht {=1-(p-1)*(r-1)/(p*r):k}."], { kesir: true }),
        yazi(["Bir öğrenci, gidiş–dönüş güzergâhlarının sayısını ({p} · {q} · {r})² olarak buluyor. Hangi koşulda bu sonuç doğru olurdu? Bu soruda neden yanlıştır?", "A student calculates the number of round trips as ({p} · {q} · {r})². Under which condition would that be right? Why is it wrong here?", "Jemand berechnet die Rundfahrten als ({p} · {q} · {r})². Unter welcher Bedingung wäre das richtig? Warum ist es hier falsch?"],
          ["Dönüşte her yol yeniden kullanılabilseydi gidiş ve dönüş birbirinden bağımsız olur, sayı ({p} · {q} · {r})² olurdu. Burada gidişte kullanılan yol yasak olduğundan her bölümde dönüş için bir seçenek eksilir.", "If every road could be used again, outward and return trips would be independent and the number would be ({p} · {q} · {r})². Here the used road is forbidden, so each section has one choice less on the way back.", "Dürfte man jede Straße wieder benutzen, wären Hin- und Rückweg unabhängig und die Anzahl wäre ({p} · {q} · {r})². Hier ist die benutzte Straße verboten, also gibt es je Abschnitt eine Möglichkeit weniger."],
          [["Formülün geçerli olduğu koşulu (yol tekrar kullanılabilir) yazar.", "States the condition (roads may be reused).", "Nennt die Bedingung (Straßen dürfen wieder benutzt werden)."], ["Dönüşte her bölümde seçeneğin bir azaldığını belirtir.", "States that each section has one choice less on the return.", "Gibt an, dass je Abschnitt eine Möglichkeit entfällt."], ["Çarpma ilkesiyle doğru ifadeyi kurar.", "Writes the correct product.", "Stellt das richtige Produkt auf."]]),
      ],
    },
    // --- çekiliş ---
    {
      vars: { N: { min: 12, max: 30 }, k: { min: 2, max: 5 }, C: "N * (N - 1) / 2" },
      where: [],
      text: gir("Bir okul şenliğinde {N} biletlik bir çekilişte {k} bilet ikramiyelidir. Zeynep biletler satışa çıkar çıkmaz rastgele 2 bilet alıyor.",
        "A school fair raffle has {N} tickets, {k} of which win a prize. Zeynep buys 2 tickets at random as soon as sales start.",
        "Bei einer Tombola am Schulfest gibt es {N} Lose, davon {k} Gewinnlose. Zeynep kauft gleich zu Beginn zufällig 2 Lose."),
      figure: (v, f) => {
        const s = f.svg(320, 150), cols = 10, w = 26;
        for (let i = 0; i < v.N; i++) { const x = 30 + (i % cols) * w, y = 8 + Math.floor(i / cols) * 36; kutu(f, s, x, y, 22, 30, i < v.k ? "liq2" : "liq"); if (i < v.k) s.add(f.text(x + 11, y + 15, "★", { size: 12 })); }
        s.add(f.rect(30, 124, 14, 14, "liq2"), f.rect(30, 124, 14, 14, "ln"), f.text(50, 131, L(f, "ikramiyeli bilet", "winning ticket", "Gewinnlos"), { size: 11, a: "start" }));
        return s;
      },
      parts: [
        say(2, "C", ["2 biletlik kaç farklı seçim yapılabilir?", "In how many ways can 2 tickets be chosen?", "Wie viele Möglichkeiten gibt es, 2 Lose zu wählen?"], ["C({N}, 2) = {C}.", "C({N}, 2) = {C}.", "C({N}, 2) = {C}."]),
        say(2, "(N - k) * (N - k - 1) / 2 / C", ["Zeynep'in hiç ikramiye kazanamama olasılığı kaçtır?", "What is the probability that Zeynep wins nothing?", "Wie groß ist die Wahrscheinlichkeit, dass Zeynep nichts gewinnt?"], ["C({=N-k}, 2) / C({N}, 2) = {=(N-k)*(N-k-1)/2/C:k}.", "C({=N-k}, 2) / C({N}, 2) = {=(N-k)*(N-k-1)/2/C:k}.", "C({=N-k}, 2) / C({N}, 2) = {=(N-k)*(N-k-1)/2/C:k}."], { kesir: true }),
        say(2, "1 - (N - k) * (N - k - 1) / 2 / C", ["En az bir ikramiye kazanma olasılığı kaçtır?", "What is the probability that she wins at least one prize?", "Wie groß ist die Wahrscheinlichkeit für mindestens einen Gewinn?"], ["1 − {=(N-k)*(N-k-1)/2/C:k} = {=1-(N-k)*(N-k-1)/2/C:k}.", "1 − {=(N-k)*(N-k-1)/2/C:k} = {=1-(N-k)*(N-k-1)/2/C:k}.", "1 − {=(N-k)*(N-k-1)/2/C:k} = {=1-(N-k)*(N-k-1)/2/C:k}."], { kesir: true }),
        say(2, "k * (N - k) / C", ["Tam olarak bir ikramiye kazanma olasılığı kaçtır?", "What is the probability that she wins exactly one prize?", "Wie groß ist die Wahrscheinlichkeit für genau einen Gewinn?"], ["{k} · {=N-k} / {C} = {=k*(N-k)/C:k}.", "{k} · {=N-k} / {C} = {=k*(N-k)/C:k}.", "{k} · {=N-k} / {C} = {=k*(N-k)/C:k}."], { kesir: true }),
        yazi(["Arkadaşı, \"2 bilet alınca ikramiye kazanma olasılığı tam 2 · {k}/{N} olur\" diyor. Bu sözü değerlendiriniz.", "A friend says that with 2 tickets the chance of winning is exactly 2 · {k}/{N}. Evaluate this.", "Ein Freund sagt, mit 2 Losen sei die Gewinnchance genau 2 · {k}/{N}. Bewerte das."],
          ["İki biletin de ikramiyeli olduğu durum 2 · {k}/{N} toplamında iki kez sayılır. Bu yüzden gerçek olasılık {=1-(N-k)*(N-k-1)/2/C:k} değeri 2 · {k}/{N} ifadesinden küçüktür.", "The case that both tickets win is counted twice in 2 · {k}/{N}. So the true probability {=1-(N-k)*(N-k-1)/2/C:k} is smaller than 2 · {k}/{N}.", "Der Fall, dass beide Lose gewinnen, wird in 2 · {k}/{N} doppelt gezählt. Die wahre Wahrscheinlichkeit {=1-(N-k)*(N-k-1)/2/C:k} ist daher kleiner."],
          [["Sözün yanlış olduğunu belirtir.", "States that the claim is wrong.", "Sagt, dass die Aussage falsch ist."], ["İki biletin birlikte kazanmasının iki kez sayıldığını açıklar.", "Explains that both winning is counted twice.", "Erklärt, dass der Doppelgewinn zweimal gezählt wird."], ["Doğru olasılığı 2 · {k}/{N} ile karşılaştırır.", "Compares the correct probability with 2 · {k}/{N}.", "Vergleicht die richtige Wahrscheinlichkeit mit 2 · {k}/{N}."]]),
      ],
    },
    // --- yemek menüsü ve diyet kısıtı ---
    {
      vars: { c: { min: 2, max: 5 }, a: { min: 4, max: 7 }, v: { min: 2, max: 3 }, t: { min: 3, max: 5 } },
      where: ["v < a"],
      text: gir("Bir yemekhanede öğle menüsü 1 çorba, 1 ana yemek ve 1 tatlıdan oluşuyor. {c} çeşit çorba, {a} çeşit ana yemek ({v} tanesi etsiz) ve {t} çeşit tatlı vardır; tatlılardan 1 tanesi fındık içerir.",
        "A canteen lunch consists of 1 soup, 1 main dish and 1 dessert. There are {c} soups, {a} main dishes ({v} of them meatless) and {t} desserts; 1 dessert contains hazelnuts.",
        "Ein Mensaessen besteht aus 1 Suppe, 1 Hauptgericht und 1 Nachtisch. Es gibt {c} Suppen, {a} Hauptgerichte (davon {v} fleischlos) und {t} Nachtische; 1 Nachtisch enthält Haselnüsse."),
      figure: (v, f) => {
        const s = f.svg(320, 214);
        [[46, v.c, L(f, "çorba", "soup", "Suppe"), 0, "liq"], [160, v.a, L(f, "ana yemek", "main", "Hauptgericht"), v.v, "liq2"], [274, v.t, L(f, "tatlı", "dessert", "Nachtisch"), 1, "liq3"]].forEach(([x, n, ad, ozel, cls], col) => {
          s.add(f.text(x, 14, ad, { size: 12, cls: "b" }));
          for (let i = 0; i < n; i++) { const y = 28 + i * 24; kutu(f, s, x - 40, y, 80, 20, col && i < ozel ? cls : "obj"); if (col && i < ozel) s.add(f.text(x, y + 10, col === 1 ? L(f, "etsiz", "meatless", "fleischlos") : L(f, "fındıklı", "nuts", "Nüsse"), { size: 10 })); }
        });
        return s;
      },
      parts: [
        say(2, "c * a * t", ["Kaç farklı menü oluşturulabilir?", "How many different menus are possible?", "Wie viele verschiedene Menüs gibt es?"], ["{c} · {a} · {t} = {=c*a*t}.", "{c} · {a} · {t} = {=c*a*t}.", "{c} · {a} · {t} = {=c*a*t}."]),
        say(2, "c * v * (t - 1)", ["Et yemeyen ve fındığa alerjisi olan bir öğrenci için kaç uygun menü vardır?", "How many menus suit a student who eats no meat and is allergic to hazelnuts?", "Wie viele Menüs passen zu einem Schüler, der kein Fleisch isst und gegen Haselnüsse allergisch ist?"], ["{c} · {v} · {=t-1} = {=c*v*(t-1)}.", "{c} · {v} · {=t-1} = {=c*v*(t-1)}.", "{c} · {v} · {=t-1} = {=c*v*(t-1)}."]),
        say(2, "a * (a - 1) * (a - 2)", ["Pazartesi, salı ve çarşamba için ana yemekler birbirinden farklı olacak biçimde kaç farklı plan yapılabilir?", "In how many ways can the main dishes for Monday, Tuesday and Wednesday be planned if all three differ?", "Wie viele Pläne für Montag, Dienstag und Mittwoch mit drei verschiedenen Hauptgerichten gibt es?"], ["{a} · {=a-1} · {=a-2} = {=a*(a-1)*(a-2)}.", "{a} · {=a-1} · {=a-2} = {=a*(a-1)*(a-2)}.", "{a} · {=a-1} · {=a-2} = {=a*(a-1)*(a-2)}."]),
        say(2, "1 - v * (t - 1) / (a * t)", ["Rastgele seçilen bir menünün et yemeyen ve fındık alerjisi olan bu öğrenciye uygun olmama olasılığı kaçtır?", "What is the probability that a random menu does not suit this student?", "Mit welcher Wahrscheinlichkeit passt ein zufälliges Menü nicht zu diesem Schüler?"], ["Uygun olma: ({v}/{a}) · ({=t-1}/{t}); tümleyeni {=1-v*(t-1)/(a*t):k}.", "Suitable: ({v}/{a}) · ({=t-1}/{t}); complement {=1-v*(t-1)/(a*t):k}.", "Passend: ({v}/{a}) · ({=t-1}/{t}); Gegenereignis {=1-v*(t-1)/(a*t):k}."], { kesir: true }),
        yazi(["Yemekhane, seçeneği artırmak için ya yeni bir etsiz ana yemek ya da yeni bir fındıksız tatlı ekleyecektir. Bu öğrenci için hangisi daha çok uygun menü sağlar? Sayılarla gösteriniz.", "To offer more choice the canteen adds either a new meatless main dish or a new nut-free dessert. Which gives this student more suitable menus? Show it with numbers.", "Die Mensa ergänzt entweder ein neues fleischloses Hauptgericht oder einen neuen nussfreien Nachtisch. Was bringt diesem Schüler mehr passende Menüs? Zeige es mit Zahlen."],
          ["Etsiz yemek eklenirse {c} · {=v+1} · {=t-1} = {=c*(v+1)*(t-1)}, fındıksız tatlı eklenirse {c} · {v} · {t} = {=c*v*t} uygun menü olur. {if:v + 1 < t|Etsiz yemek eklemek daha çok menü sağlar.|}{if:v + 1 > t|Tatlı eklemek daha çok menü sağlar.|}{if:v + 1 == t|İkisi eşit sayıda menü sağlar.|}", "With a new main: {c} · {=v+1} · {=t-1} = {=c*(v+1)*(t-1)}; with a new dessert: {c} · {v} · {t} = {=c*v*t}. So {if:v + 1 < t|the new main dish gives more menus|}{if:v + 1 > t|the new dessert gives more menus|}{if:v + 1 == t|both give the same number|}.", "Mit neuem Gericht: {c} · {=v+1} · {=t-1} = {=c*(v+1)*(t-1)}; mit neuem Nachtisch: {c} · {v} · {t} = {=c*v*t}. Also {if:v + 1 < t|bringt das neue Gericht mehr Menüs|}{if:v + 1 > t|bringt der neue Nachtisch mehr Menüs|}{if:v + 1 == t|bringen beide gleich viele|}."],
          [["Etsiz yemek eklendiğindeki menü sayısını hesaplar.", "Computes the count with a new main dish.", "Berechnet die Anzahl mit neuem Gericht."], ["Fındıksız tatlı eklendiğindeki menü sayısını hesaplar.", "Computes the count with a new dessert.", "Berechnet die Anzahl mit neuem Nachtisch."], ["İki sayıyı karşılaştırıp doğru sonucu yazar.", "Compares the two and states the right result.", "Vergleicht und nennt das richtige Ergebnis."]]),
      ],
    },
  ];
  QB.add({ subject: "matematik", grade: 10, type: "yazili", id: "yazili-mat-10-sayma-olasilik", topic: "mat-olasilik", level: 3, skills: ["hesap", "gerekce"], ...AC[0], scenarios: [{}, ...AC.slice(1)] });

  // ---------- 2) Koşullu olasılık ----------
  const KOS = [
    // iki kategorik tablo: koşuldan boş hücre
    K({ t: { min: 2, max: 8 }, kk: { min: 1, max: 4 }, mm: { min: 5, max: 9 }, b: { min: 6, max: 30 }, d: { min: 6, max: 30 }, a: "kk * t", c: "(mm - kk) * t", x: "c / (c + d)", d1: "c / (a + c)", d2: "c / (a + b + c + d)", d3: "a / (a + b)", d4: "d / (c + d)" }, ["c <= 45", "a + b != c + d"],
      T("Bir kursta öğrencilerin cinsiyete ve gözlük kullanıp kullanmadığına göre sayıları tablodaki gibidir; bir hücre boştur. Gözlüklü olduğu bilinen rastgele bir öğrencinin kız olma olasılığı {=a/(a+c):k} olduğuna göre, erkek olduğu bilinen rastgele bir öğrencinin gözlüklü olma olasılığı kaçtır?",
        "The table shows the students of a course by gender and whether they wear glasses; one cell is empty. A random student known to wear glasses is a girl with probability {=a/(a+c):k}. What is the probability that a random student known to be a boy wears glasses?",
        "Die Tabelle zeigt die Teilnehmer eines Kurses nach Geschlecht und Brille; ein Feld ist leer. Eine zufällige Person mit Brille ist mit Wahrscheinlichkeit {=a/(a+c):k} ein Mädchen. Wie groß ist die Wahrscheinlichkeit, dass ein zufällig gewählter Junge eine Brille trägt?"),
      L3(["Gözlüklü kız {a} tanedir; {a} ÷ ({a} + e) = {=a/(a+c):k} olduğundan gözlüklü erkek e = {c}.", "Erkekler: {c} + {d} = {=c+d}.", "Olasılık = {c} / {=c+d} = {=x:k}."],
        ["There are {a} girls with glasses; {a} ÷ ({a} + e) = {=a/(a+c):k} gives e = {c} boys with glasses.", "Boys: {c} + {d} = {=c+d}.", "Probability = {c} / {=c+d} = {=x:k}."],
        ["Es gibt {a} Mädchen mit Brille; {a} ÷ ({a} + e) = {=a/(a+c):k} ergibt e = {c} Jungen mit Brille.", "Jungen: {c} + {d} = {=c+d}.", "Wahrscheinlichkeit = {c} / {=c+d} = {=x:k}."]),
      { figure: (v, f) => { const s = f.svg(320, 130); s.add(f.table(14, 18, [72, 110, 110], 32, [["", L(f, "Gözlüklü", "Glasses", "Mit Brille"), L(f, "Gözlüksüz", "No glasses", "Ohne Brille")], [L(f, "Kız", "Girl", "Mädchen"), String(v.a), String(v.b)], [L(f, "Erkek", "Boy", "Junge"), "?", String(v.d)]])); return s; } }),
    // ağaç: ters koşul
    K({ w: { values: [30, 40, 60, 70, 75, 80] }, r1: { values: [1, 2, 3, 4] }, r2: { values: [2, 3, 5, 6] }, x: "w * r1 / (w * r1 + (100 - w) * r2)", d1: "w / 100", d2: "r1 / (r1 + r2)", d3: "w * r1 / 10000", d4: "(100 - w) * r2 / (w * r1 + (100 - w) * r2)" }, ["r1 != r2"],
      T("Bir fabrikada ürünlerin %{w} kadarını M makinesi, kalanını N makinesi üretiyor. M makinesinin ürünlerinin %{r1}, N makinesininkilerin %{r2} kadarı kusurludur. Rastgele seçilen bir ürünün kusurlu olduğu görülüyor. Bu ürünü M makinesinin üretmiş olma olasılığı kaçtır?",
        "In a factory machine M makes {w}% of the items and machine N the rest. {r1}% of M's items and {r2}% of N's items are faulty. A random item turns out to be faulty. What is the probability that M made it?",
        "In einer Fabrik fertigt Maschine M {w} % der Teile, Maschine N den Rest. {r1} % der Teile von M und {r2} % der Teile von N sind fehlerhaft. Ein zufällig geprüftes Teil ist fehlerhaft. Mit welcher Wahrscheinlichkeit stammt es von M?"),
      L3(["10 000 üründe M: {=w*100} ürün, kusurlu {=w*r1}; N: {=(100-w)*100} ürün, kusurlu {=(100-w)*r2}.", "Kusurlu toplamı {=w*r1+(100-w)*r2}.", "Olasılık = {=w*r1} / {=w*r1+(100-w)*r2} = {=x:k}."],
        ["Of 10 000 items M makes {=w*100}, {=w*r1} faulty; N makes {=(100-w)*100}, {=(100-w)*r2} faulty.", "Faulty in total: {=w*r1+(100-w)*r2}.", "Probability = {=w*r1} / {=w*r1+(100-w)*r2} = {=x:k}."],
        ["Von 10 000 Teilen fertigt M {=w*100}, davon {=w*r1} fehlerhaft; N {=(100-w)*100}, davon {=(100-w)*r2} fehlerhaft.", "Fehlerhaft insgesamt: {=w*r1+(100-w)*r2}.", "Wahrscheinlichkeit = {=w*r1} / {=w*r1+(100-w)*r2} = {=x:k}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 190);
        const dal = (x1, y1, x2, y2, t) => s.add(f.line(x1, y1, x2, y2, "ln"), et(f, (x1 + x2) / 2, (y1 + y2) / 2, t, { size: 11 }));
        dal(30, 95, 126, 45, "%" + v.w); dal(30, 95, 126, 145, "%" + (100 - v.w)); dal(152, 45, 250, 22, "%" + v.r1); dal(152, 45, 250, 70, "%" + (100 - v.r1)); dal(152, 145, 250, 122, "%" + v.r2); dal(152, 145, 250, 170, "%" + (100 - v.r2));
        s.add(f.circle(30, 95, 4, "dot"), et(f, 139, 45, "M", { size: 13 }), et(f, 139, 145, "N", { size: 13 }));
        [22, 122].forEach((y) => s.add(et(f, 256, y, L(f, "kusurlu", "faulty", "defekt"), { a: "start", size: 11 })));
        [70, 170].forEach((y) => s.add(et(f, 256, y, L(f, "sağlam", "good", "gut"), { a: "start", size: 11 })));
        return s;
      } }),
    // torbadan torbaya top aktarma
    K({ r1: { min: 2, max: 6 }, m1: { min: 2, max: 6 }, r2: { min: 1, max: 5 }, m2: { min: 2, max: 6 }, T: "r1 * (r2 + 1) + m1 * r2", x: "r1 * (r2 + 1) / T", d1: "r1 / (r1 + m1)", d2: "r1 * (r2 + 1) / ((r1 + m1) * (r2 + m2 + 1))", d3: "(r2 + 1) / (r2 + m2 + 1)", d4: "m1 * r2 / T" }, [],
      T("A torbasında {r1} kırmızı ve {m1} mavi, B torbasında {r2} kırmızı ve {m2} mavi top vardır. A torbasından rastgele bir top alınıp B torbasına atılıyor, sonra B torbasından bir top çekiliyor. Çekilen topun kırmızı olduğu bilindiğine göre, A'dan alınan topun kırmızı olma olasılığı kaçtır?",
        "Bag A holds {r1} red and {m1} blue balls, bag B {r2} red and {m2} blue. A random ball is moved from A to B, then a ball is drawn from B. Given that the drawn ball is red, what is the probability that the moved ball was red?",
        "Beutel A enthält {r1} rote und {m1} blaue, Beutel B {r2} rote und {m2} blaue Kugeln. Eine zufällige Kugel wird von A nach B gelegt, dann wird aus B gezogen. Wie groß ist die Wahrscheinlichkeit, dass die umgelegte Kugel rot war, wenn die gezogene Kugel rot ist?"),
      L3(["Kırmızı aktarılıp kırmızı çekme: {r1}/{=r1+m1} · {=r2+1}/{=r2+m2+1}.", "Mavi aktarılıp kırmızı çekme: {m1}/{=r1+m1} · {r2}/{=r2+m2+1}.", "Olasılık = {=r1*(r2+1)} / ({=r1*(r2+1)} + {=m1*r2}) = {=x:k}."],
        ["Red moved and red drawn: {r1}/{=r1+m1} · {=r2+1}/{=r2+m2+1}.", "Blue moved and red drawn: {m1}/{=r1+m1} · {r2}/{=r2+m2+1}.", "Probability = {=r1*(r2+1)} / ({=r1*(r2+1)} + {=m1*r2}) = {=x:k}."],
        ["Rot umgelegt und rot gezogen: {r1}/{=r1+m1} · {=r2+1}/{=r2+m2+1}.", "Blau umgelegt und rot gezogen: {m1}/{=r1+m1} · {r2}/{=r2+m2+1}.", "Wahrscheinlichkeit = {=r1*(r2+1)} / ({=r1*(r2+1)} + {=m1*r2}) = {=x:k}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 150);
        [[30, "A", v.r1, v.m1], [190, "B", v.r2, v.m2]].forEach(([x, ad, r, m]) => {
          s.add(f.path(`M${x},34 L${x + 10},112 Q${x + 50},126 ${x + 90},112 L${x + 100},34`, "ln thick"), et(f, x + 50, 140, ad, { size: 14 }));
          for (let i = 0; i < r + m; i++) { const bx = x + 20 + (i % 4) * 20, by = 104 - Math.floor(i / 4) * 20; s.add(f.circle(bx, by, 8, i < r ? "liq2" : "liq3"), f.circle(bx, by, 8, "ln")); if (i < r) s.add(f.text(bx, by, L(f, "K", "R", "R"), { size: 9 })); }
        });
        ok(f, s, 134, 22, 184, 22);
        return s;
      } }),
    // iki bağımsız test
    K({ p: { values: [1, 2, 4, 5, 10] }, se: { values: [80, 90, 95] }, fp: { values: [2, 5, 10, 20] }, P: "p * se * se", Q: "(100 - p) * fp * fp", x: "P / (P + Q)", d1: "p * se / (p * se + (100 - p) * fp)", d2: "se * se / (se * se + fp * fp)", d3: "p * se * se / 1000000", d4: "p / 100" }, [],
      T("Bir hastalık toplumun %{p} kadarında görülüyor. Bir test, hasta kişide %{se}, sağlıklı kişide %{fp} olasılıkla pozitif sonuç veriyor. Rastgele bir kişiye birbirinden bağımsız iki test uygulanıyor ve ikisi de pozitif çıkıyor. Bu kişinin hasta olma olasılığı kaçtır?",
        "A disease affects {p}% of the population. A test is positive with probability {se}% for a sick person and {fp}% for a healthy one. A random person takes two independent tests and both are positive. What is the probability that the person is sick?",
        "Eine Krankheit betrifft {p} % der Bevölkerung. Ein Test ist bei Kranken mit {se} %, bei Gesunden mit {fp} % Wahrscheinlichkeit positiv. Eine zufällige Person macht zwei unabhängige Tests, beide sind positiv. Mit welcher Wahrscheinlichkeit ist sie krank?"),
      L3(["Hasta ve iki pozitif: %{p} · (%{se})². Oran sayısı {p} · {se}² = {P}.", "Sağlıklı ve iki pozitif: {=100-p} · {fp}² = {Q}.", "Olasılık = {P} / ({P} + {Q}) = {=x:k}."],
        ["Sick and both positive: proportional to {p} · {se}² = {P}.", "Healthy and both positive: proportional to {=100-p} · {fp}² = {Q}.", "Probability = {P} / ({P} + {Q}) = {=x:k}."],
        ["Krank und zweimal positiv: proportional zu {p} · {se}² = {P}.", "Gesund und zweimal positiv: proportional zu {=100-p} · {fp}² = {Q}.", "Wahrscheinlichkeit = {P} / ({P} + {Q}) = {=x:k}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 156);
        const kol = (x, ad, a, b) => { kutu(f, s, x, 8, 120, 26, "liq2"); s.add(f.text(x + 60, 21, ad, { size: 12, cls: "b" })); [50, 92].forEach((y, i) => { kutu(f, s, x, y, 120, 28, "liq"); s.add(f.text(x + 60, y + 14, L(f, (i + 1) + ". test +: %" + a, "test " + (i + 1) + " +: " + a + "%", "Test " + (i + 1) + " +: " + a + " %"), { size: 11 })); ok(f, s, x + 60, y - 14, x + 60, y - 1); }); s.add(f.text(x + 60, 140, b, { size: 11 })); };
        kol(24, L(f, "hasta: %" + v.p, "sick: " + v.p + "%", "krank: " + v.p + " %"), v.se, "");
        kol(176, L(f, "sağlıklı: %" + (100 - v.p), "healthy: " + (100 - v.p) + "%", "gesund: " + (100 - v.p) + " %"), v.fp, "");
        return s;
      } }),
    // Venn: en az biri
    K({ N: { min: 26, max: 40 }, H: { min: 3, max: 9 }, B: { min: 3, max: 9 }, om: { min: 4, max: 14 }, of: "N - H - B - om", M: "om + B", F: "of + B", x: "B / (N - H)", d1: "B / N", d2: "B / M", d3: "(N - H) / N", d4: "B / F" }, ["of >= 4", "om != of"],
      T("{N} kişilik bir sınıfta {M} öğrenci satranç, {F} öğrenci tiyatro kulübüne üyedir; {H} öğrenci iki kulübe de üye değildir. Rastgele seçilen bir öğrencinin en az bir kulübe üye olduğu biliniyor. Bu öğrencinin iki kulübe de üye olma olasılığı kaçtır?",
        "In a class of {N}, {M} students are in the chess club and {F} in the drama club; {H} students are in neither. A random student is known to be in at least one club. What is the probability that this student is in both?",
        "In einer Klasse mit {N} Schülern sind {M} im Schachklub und {F} im Theaterklub; {H} sind in keinem. Eine zufällig gewählte Person ist in mindestens einem Klub. Mit welcher Wahrscheinlichkeit ist sie in beiden?"),
      L3(["En az bir kulübe üye: {N} − {H} = {=N-H}.", "İki kulübe üye: {M} + {F} − {=N-H} = {B}.", "Olasılık = {B} / {=N-H} = {=x:k}."],
        ["In at least one club: {N} − {H} = {=N-H}.", "In both: {M} + {F} − {=N-H} = {B}.", "Probability = {B} / {=N-H} = {=x:k}."],
        ["In mindestens einem Klub: {N} − {H} = {=N-H}.", "In beiden: {M} + {F} − {=N-H} = {B}.", "Wahrscheinlichkeit = {B} / {=N-H} = {=x:k}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 180);
        s.add(f.rect(16, 8, 288, 160, "ln"), f.circle(126, 94, 56, "ln thick"), f.circle(194, 94, 56, "ln thick"), et(f, 74, 24, L(f, "satranç: " + v.M, "chess: " + v.M, "Schach: " + v.M)), et(f, 246, 24, L(f, "tiyatro: " + v.F, "drama: " + v.F, "Theater: " + v.F)), et(f, 160, 92, "?", { size: 16 }), et(f, 270, 152, L(f, "dışta: " + v.H, "neither: " + v.H, "keins: " + v.H), { size: 11 }), et(f, 34, 152, "n = " + v.N, { a: "start", size: 11 }));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-kosullu-tablo", topic: "mat-olasilik", level: 3, kesir: true, ...KOS[0], scenarios: [{}, ...KOS.slice(1)] });

  // ---------- 3) Pascal üçgeni ve kombinasyon ----------
  const PAS = [
    // Galton tahtası
    K({ n: { min: 5, max: 10 }, k: { min: 1, max: 7 }, x: "comb(n + 1, k + 1)", d1: "comb(n, k)", d2: "comb(n, k + 1)", d3: "comb(n, k) * comb(n, k + 1)", d4: "2 ^ n" }, ["k <= n - 2"],
      T("Şekildeki düzenekte bilye yukarıdan bırakılıyor; {n} sıra çivinin her birinde sola ya da sağa sapıp alttaki kutulardan birine düşüyor. Kutular soldan sağa 0'dan {n} sayısına kadar numaralıdır. {k} ve {=k+1} numaralı kutulara giden farklı yolların toplam sayısı kaçtır?",
        "In the device shown a ball is dropped from the top; at each of {n} rows of pins it goes left or right and lands in one of the boxes, numbered 0 to {n} from the left. How many different paths in total lead to boxes {k} and {=k+1}?",
        "Im abgebildeten Gerät fällt eine Kugel von oben; an jeder der {n} Stiftreihen weicht sie nach links oder rechts aus und landet in einem der Fächer, von links mit 0 bis {n} nummeriert. Wie viele verschiedene Wege führen insgesamt in die Fächer {k} und {=k+1}?"),
      L3(["{k} numaralı kutuya {k} kez sağa sapılır: C({n}, {k}) = {=comb(n,k)} yol.", "{=k+1} numaralı kutuya C({n}, {=k+1}) = {=comb(n,k+1)} yol.", "Toplam {=comb(n,k)} + {=comb(n,k+1)} = C({=n+1}, {=k+1}) = {x}."],
        ["Box {k} needs {k} turns to the right: C({n}, {k}) = {=comb(n,k)} paths.", "Box {=k+1}: C({n}, {=k+1}) = {=comb(n,k+1)} paths.", "Total {=comb(n,k)} + {=comb(n,k+1)} = C({=n+1}, {=k+1}) = {x}."],
        ["Fach {k} braucht {k} Rechtsabweichungen: C({n}, {k}) = {=comb(n,k)} Wege.", "Fach {=k+1}: C({n}, {=k+1}) = {=comb(n,k+1)} Wege.", "Zusammen {=comb(n,k)} + {=comb(n,k+1)} = C({=n+1}, {=k+1}) = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 214), w = Math.min(26, 280 / (v.n + 1)), h = 140 / v.n;
        for (let i = 0; i < v.n; i++) for (let j = 0; j <= i; j++) s.add(f.circle(160 + (j - i / 2) * w, 20 + i * h, 3, "dot"));
        for (let j = 0; j <= v.n; j++) { const x = 160 + (j - v.n / 2) * w - w / 2; kutu(f, s, x, 166, w, 24, j === v.k || j === v.k + 1 ? "liq2" : "liq"); s.add(f.text(x + w / 2, 204, String(j), { size: 10 })); }
        s.add(f.circle(160, 7, 5, "liq3"), f.circle(160, 7, 5, "ln"));
        return s;
      } }),
    // altküme: belirli elemanları içerenler
    K({ n: { min: 6, max: 12 }, t: { min: 1, max: 3 }, r: { min: 2, max: 4 }, S: "2 ^ (n - t)", x: "comb(n, r)", d1: "comb(n - t, r)", d2: "comb(n - t, r - t + 1) + n", d3: "comb(n, r - 1)", d4: "2 ^ (n - r)" }, ["r <= n - 3", "n - t >= 4"],
      T("A kümesinin {if:t == 1|belirli bir elemanını içeren|belirli {t} elemanının hepsini içeren} {S} tane alt kümesi vardır. Buna göre A kümesinin {r} elemanlı kaç alt kümesi vardır?",
        "Set A has {S} subsets that contain {if:t == 1|one particular element|all of {t} particular elements}. How many {r}-element subsets does A have?",
        "Die Menge A hat {S} Teilmengen, die {if:t == 1|ein bestimmtes Element enthalten|{t} bestimmte Elemente alle enthalten}. Wie viele {r}-elementige Teilmengen hat A?"),
      L3(["Belirli {t} eleman zorunlu; kalan elemanların her biri alınır ya da alınmaz: 2<sup>n − {t}</sup> = {S}.", "n − {t} = {=n-t}, n = {n}.", "C({n}, {r}) = {x}."],
        ["The {t} particular elements are fixed; each other element is taken or not: 2<sup>n − {t}</sup> = {S}.", "n − {t} = {=n-t}, n = {n}.", "C({n}, {r}) = {x}."],
        ["Die {t} Elemente sind fest; jedes andere wird genommen oder nicht: 2<sup>n − {t}</sup> = {S}.", "n − {t} = {=n-t}, n = {n}.", "C({n}, {r}) = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 140);
        s.add(f.circle(160, 70, 66, "ln thick"), f.text(80, 20, "A", { size: 14, cls: "b" }));
        for (let i = 0; i < v.t; i++) { const x = 160 + (i - (v.t - 1) / 2) * 26; s.add(f.circle(x, 46, 9, "liq2"), f.circle(x, 46, 9, "ln"), f.text(x, 46, "★", { size: 10 })); }
        s.add(f.text(160, 72, "…", { size: 20 }), f.text(160, 94, "n − " + v.t + " " + L(f, "eleman daha", "more", "weitere"), { size: 11 }));
        return s;
      } }),
    // C(n,k) = C(n,m)
    K({ k: { min: 2, max: 7 }, m: { min: 3, max: 9 }, j: { min: 2, max: 3 }, n: "k + m", x: "comb(n, j)", d1: "comb(n - 1, j)", d2: "comb(n, j - 1)", d3: "comb(m, j)", d4: "n * j" }, ["m > k", "n <= 14"],
      T("Bir kulüpteki üyeler arasından {k} kişilik ekip seçme yollarının sayısı, {m} kişilik ekip seçme yollarının sayısına eşittir. Bu kulüpten {j} kişilik kaç farklı ekip seçilebilir?",
        "In a club the number of ways to choose a team of {k} equals the number of ways to choose a team of {m}. How many different teams of {j} can be chosen from this club?",
        "In einem Klub gibt es genauso viele Möglichkeiten, ein Team aus {k} wie eines aus {m} Personen zu wählen. Wie viele verschiedene Teams aus {j} Personen kann man wählen?"),
      L3(["C(n, {k}) = C(n, {m}) ve {k} ≠ {m} olduğundan n = {k} + {m} = {n}.", "C({n}, {j}) = {x}."],
        ["C(n, {k}) = C(n, {m}) with {k} ≠ {m} gives n = {k} + {m} = {n}.", "C({n}, {j}) = {x}."],
        ["Aus C(n, {k}) = C(n, {m}) mit {k} ≠ {m} folgt n = {k} + {m} = {n}.", "C({n}, {j}) = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 108);
        const dizi = (y, k) => { for (let i = 0; i < k; i++) s.add(f.circle(22 + i * 22, y, 8, "liq2"), f.circle(22 + i * 22, y, 8, "ln")); };
        dizi(30, v.k); dizi(78, v.m);
        s.add(f.text(230, 30, f.n(v.k) + " " + L(f, "kişilik", "people", "Personen"), { size: 12, a: "start" }), f.text(230, 78, f.n(v.m) + " " + L(f, "kişilik", "people", "Personen"), { size: 12, a: "start" }), f.text(150, 54, "=", { size: 20, cls: "b" }));
        return s;
      } }),
    // ardışık satırların toplamı
    K({ n: { min: 4, max: 11 }, r: { min: 2, max: 3 }, j: { min: 3, max: 4 }, son: "n + r - 1", S: "2 ^ n * (2 ^ r - 1)", x: "comb(son, j - 1)", d1: "comb(son, j)", d2: "comb(n, j - 1)", d3: "comb(son + 1, j - 1)", d4: "comb(son - 1, j - 2)" }, ["j <= son - 1"],
      T("Pascal üçgeninde 0. satır en üstteki 1'dir. Ardışık {r} satırdaki bütün sayıların toplamı {S} olduğuna göre bu satırlardan en alttakinin soldan {j}. sayısı kaçtır?",
        "Row 0 of Pascal's triangle is the single 1 at the top. The sum of all numbers in {r} consecutive rows is {S}. What is the {j}th number from the left in the lowest of these rows?",
        "Zeile 0 des Pascalschen Dreiecks ist die 1 an der Spitze. Die Summe aller Zahlen in {r} aufeinanderfolgenden Zeilen ist {S}. Wie lautet die {j}. Zahl von links in der untersten dieser Zeilen?"),
      L3(["n. satırın toplamı 2<sup>n</sup> olur; en üstteki satır m olsun: 2<sup>m</sup> · {=2^r-1} = {S}.", "2<sup>m</sup> = {=2^n}, m = {n}; en alttaki satır {son}. satırdır.", "Soldan {j}. sayı C({son}, {=j-1}) = {x}."],
        ["Row n sums to 2<sup>n</sup>; let the top row be m: 2<sup>m</sup> · {=2^r-1} = {S}.", "2<sup>m</sup> = {=2^n}, m = {n}; the lowest row is row {son}.", "The {j}th number is C({son}, {=j-1}) = {x}."],
        ["Zeile n hat die Summe 2<sup>n</sup>; die oberste Zeile sei m: 2<sup>m</sup> · {=2^r-1} = {S}.", "2<sup>m</sup> = {=2^n}, m = {n}; die unterste Zeile ist Zeile {son}.", "Die {j}. Zahl ist C({son}, {=j-1}) = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 176);
        for (let i = 0; i < 5; i++) for (let k = 0; k <= i; k++) { const x = 160 + (k - i / 2) * 34, y = 16 + i * 25; s.add(f.circle(x, y, 11, "liq"), f.circle(x, y, 11, "ln"), f.text(x, y, String([[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]][i][k]), { size: 11 })); }
        s.add(f.text(160, 144, "⋮", { size: 16 }), f.text(160, 166, L(f, "ardışık " + v.r + " satır: toplam " + v.S, v.r + " consecutive rows: sum " + v.S, v.r + " Zeilen: Summe " + v.S), { size: 12, cls: "b" }));
        return s;
      } }),
    // karınca: n adım, apsis en az k
    K({ n: { min: 4, max: 14 }, k: { min: 2, max: 13 }, x: "comb(n, k) + comb(n, k + 1) + if(k + 2 <= n, comb(n, k + 2), 0) + if(k + 3 <= n, comb(n, k + 3), 0)", d1: "comb(n, k)", d2: "2 ^ n - x", d3: "x - comb(n, k)", d4: "2 ^ n" }, ["n - k <= 3", "n - k >= 1"],
      T("Bir karınca O noktasından başlayıp her adımda 1 birim sağa ya da 1 birim yukarı giderek toplam {n} adım atıyor. Bitiş noktasının apsisi en az {k} olan kaç farklı yol vardır?",
        "An ant starts at O and takes {n} steps, each 1 unit to the right or 1 unit up. In how many different paths is the x-coordinate of the end point at least {k}?",
        "Eine Ameise startet in O und macht {n} Schritte, jeweils 1 Einheit nach rechts oder nach oben. Bei wie vielen verschiedenen Wegen ist die x-Koordinate des Endpunkts mindestens {k}?"),
      L3(["Apsis j olan yolların sayısı C({n}, j) (j adım sağa).", "j = {k}, …, {n} için toplam alınır.", "Toplam {x} yol."],
        ["Paths ending at x = j number C({n}, j).", "Add them for j = {k}, …, {n}.", "Total {x} paths."],
        ["Wege mit Endwert x = j gibt es C({n}, j).", "Summe über j = {k}, …, {n}.", "Zusammen {x} Wege."]),
      { figure: (v, f) => {
        const s = f.svg(320, 232), u = Math.min(24, 190 / v.n), x0 = 60, y0 = 204, X = (i) => x0 + i * u, Y = (j) => y0 - j * u;
        for (let i = 0; i <= v.n; i++) { s.add(f.line(X(i), Y(0), X(i), Y(v.n - i), "thin"), f.line(X(0), Y(i), X(v.n - i), Y(i), "thin")); }
        for (let i = 0; i <= v.n; i++) s.add(f.circle(X(i), Y(v.n - i), 4, i >= v.k ? "liq2" : "liq"), f.circle(X(i), Y(v.n - i), 4, "ln"));
        s.add(et(f, X(0) - 10, Y(0), "O", { a: "end" }), f.line(X(v.k), Y(0), X(v.k), Y(v.n) - 4, "dash"), et(f, X(v.k), Y(0) + 15, "x = " + v.k));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-pascal-binom", topic: "mat-olasilik", level: 2, ...PAS[0], scenarios: [{}, ...PAS.slice(1)] });
})();
