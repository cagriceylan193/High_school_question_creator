// Şablonların Türkiye Yüzyılı Maarif Modeli (2026) fizik programındaki sınıfları.
// Kaynak: MEB Ortaöğretim Fizik Dersi Öğretim Programı (9, 10, 11 ve 12. sınıflar), 2026.
//   9:  Fizik Bilimi ve Kariyer Keşfi · Kuvvet ve Hareket (birimler, vektörler, temel kuvvetler,
//       hareket kavramları) · Akışkanlar (basınç, açık hava basıncı, kaldırma kuvveti, akış) · Enerji (ısı)
//   10: Kuvvet ve Hareket (sabit hızlı ve sabit ivmeli hareket) · Enerji (iş, güç, mekanik enerji)
//       · Elektrik (akım, Ohm, dirençler, üreteçler, topraklama) · Dalgalar (periyodik hareket, deprem)
//   11: Kuvvet ve Hareket (serbest düşme, atışlar, Newton, sürtünme, düzgün çembersel hareket)
//       · Elektrik ve Manyetizma (Coulomb, elektrik alan, manyetizma, indüksiyon, alternatif akım,
//       transformatör) · Optik (aydınlanma, aynalar, kırılma, prizma, mercekler)
//   12: Kuvvet ve Hareket (tork, denge, kütle merkezi, momentum, açısal momentum) · Enerji (yay,
//       sürtünmenin işi, verim) · Dalgalar (kırınım, girişim, elektromanyetik dalgalar) · Madde ve
//       Doğası (Planck, fotoelektrik, yarı/süper iletkenler, atom, nükleer enerji)
// 0 = Maarif programında yok (özkütle karışımları, elektriklenme, genleşme, potansiyel ve sığaç,
//     bağıl hareket, basit harmonik hareket, Kepler, görelilik, de Broglie, yarı ömür): yalnızca TYT/AYT'de çıkar.
// TYT/AYT ayrımı şablonun kendi 'grade' alanına (eski programdaki sınıfı) göre yapılır.
QB.curriculum({
  // --- 9. sınıf ---
  "maarif-bilim-sarkac": 9,
  "fiz9-kavram-buyuklukler": 9,
  "fiz11-vektor-bileske": 9,
  "fiz-kuvvet-agirlik": 9,
  "fiz-kuvvet-net": 9,
  "fiz-hareket-ortalama-hiz": 9,
  "fiz-basinc-kati": 9,
  "fiz-basinc-sivi": 9,
  "fiz-basinc-kaplar-siralama": 9,
  "fiz-basinc-u-borusu": 9,
  "fiz-basinc-tugla": 9,
  "maarif-basinc-kriko": 9,
  "fiz10-manometre": 9,
  "fiz9-kavram-akiskan": 9,
  "fiz-kaldirma-yuzen": 9,
  "fiz-kaldirma-dinamometre": 9,
  "fiz-kaldirma-yargi": 9,
  "fiz-kaldirma-tuz": 9,
  "fiz-isi-q": 9,
  "fiz-isi-karisim": 9,
  "fiz-isi-grafik-erime": 9,
  "fiz9-isi-buz-erime": 9,
  "fiz9-isi-grafik-ozisi-oran": 9,
  "fiz9-isi-grafik-tq-kutle": 9,
  "fiz9-isi-grafik-iki-madde-yargi": 9,
  "fiz9-kavram-isi": 9,

  // --- 10. sınıf ---
  "fiz-hareket-yol": 10,
  "fiz-hareket-xt-hiz": 10,
  "fiz-hareket-vt-alan": 10,
  "fiz-hareket-vt-ortalama": 10,
  "fiz-hareket-karsilasma": 10,
  "fiz-hareket-yetisme": 10,
  "fiz-hareket-ivme": 10,
  "fiz-hareket-ivmeli-yol": 10,
  "maarif-hareket-bisiklet": 10,
  "yazili-hareket-yetisme": 10,
  "yazili-hareket-ivme-tablo": 10,
  "yazili-hareket-grafik-model": 10,
  "fiz-enerji-is": 10,
  "fiz-enerji-kinetik": 10,
  "fiz-enerji-potansiyel": 10,
  "fiz-enerji-serbest-dusme": 10,
  "fiz-enerji-ray-siralama": 10,
  "maarif-enerji-kaykay": 10,
  "fiz-elektrik-ohm": 10,
  "fiz-elektrik-seri": 10,
  "fiz-elektrik-paralel": 10,
  "fiz-elektrik-karisik": 10,
  "fiz-elektrik-anahtar": 10,
  "fiz-elektrik-seri-yargi": 10,
  "fiz-elektrik-tel-siralama": 10,
  "fiz-elektrik-kwh": 10,
  "fiz10-elektrik-guc": 10,
  "fiz10-lamba-parlaklik": 10,
  "fiz10-uretec-seri": 10,
  "maarif-elektrik-tasarruf": 10,
  "fiz-dalga-yay": 10,
  "fiz-dalga-yanki": 10,
  "fiz10-dalga-hiz": 10,
  "fiz10-ses-dalgaboyu": 10,
  "fiz10-kavram-dalga": 10,
  "yazili-dalga-ip": 10,
  "yazili-periyodik-sarkac": 10,

  // --- 11. sınıf ---
  "fiz11-dusey-atis": 11,
  "fiz11-yatay-atis": 11,
  "fiz11-egik-atis-hmax": 11,
  "fiz11-egik-atis-menzil": 11,
  "yazili-serbest-dusme-kanit": 11,
  "yazili-yatay-atis-masa": 11,
  "fiz-kuvvet-newton2": 11,
  "fiz-kuvvet-iki-blok": 11,
  "fiz-kuvvet-surtunme": 11,
  "fiz-kuvvet-yargi": 11,
  "fiz11-egik-duzlem": 11,
  "fiz11-atwood": 11,
  "fiz11-kavram-mekanik": 11,
  "maarif-kuvvet-asansor": 11,
  "maarif-kuvvet-surtunme-deneyi": 11,
  "yazili-newton-kizak": 11,
  "fiz12-cembersel-kuvvet": 11,
  "fiz12-cembersel-ivme": 11,
  "fiz11-coulomb-oran": 11,
  "fiz11-elektrik-alan": 11,
  "fiz10-kavram-manyetizma": 11,
  "fiz11-manyetik-kuvvet": 11,
  "fiz11-induksiyon": 11,
  "fiz11-transformator": 11,
  "fiz-optik-ayna": 11,
  "fiz10-ayna-sayisi": 11,
  "fiz10-cukur-ayna": 11,
  "fiz10-mercek-boy": 11,
  "fiz10-kirilma-snell": 11,
  "fiz10-aydinlanma": 11,
  "fiz10-kavram-optik": 11,

  // --- 12. sınıf ---
  "fiz11-tork-tahterevalli": 12,
  "fiz11-tork-anahtar": 12,
  "fiz11-kaldirac": 12,
  "fiz11-kutle-merkezi": 12,
  "fiz11-momentum-yapisma": 12,
  "fiz11-itme-kuvvet": 12,
  "fiz11-yay-hiz": 12,
  "fiz11-surtunme-durma": 12,
  "fiz11-makara-verim": 12,
  "fiz-enerji-verim": 12,
  "fiz12-young": 12,
  "fiz12-fotoelektrik": 12,
  "fiz12-foton-enerji": 12,
  "fiz12-bohr": 12,
  "fiz12-kavram-modern": 12,

  // --- Maarif programında yok (yalnız TYT/AYT) ---
  "fiz-madde-yogunluk": 0,
  "fiz-madde-karisim-hacim": 0,
  "fiz-madde-karisim-kutle": 0,
  "fiz-madde-kup-siralama": 0,
  "fiz9-kavram-madde": 0,
  "fiz9-genlesme": 0,
  "fiz-elektrostatik-dokunma": 0,
  "fiz10-kavram-elektrostatik": 0,
  "fiz-optik-golge": 0,
  "fiz11-bagil-hiz": 0,
  "fiz11-bagil-nehir": 0,
  "fiz11-potansiyel-is": 0,
  "fiz11-sigac-enerji": 0,
  "fiz11-paralel-levha": 0,
  "fiz12-bhh-yay": 0,
  "fiz12-sarkac": 0,
  "fiz12-gezegen-g": 0,
  "fiz12-kepler": 0,
  "fiz12-yari-omur": 0,
  "fiz12-de-broglie": 0,
  "fiz12-zaman-genislemesi": 0,
  // --- Mekanik ek şablonlar (questions/fizik-mekanik-ek.js) ---
  "fiz11-limit-hiz-kutle": 11,
  "fiz11-limit-hiz-ivme": 11,
  "fiz11-kavram-limit-hiz": 11,
  "fiz11-surtunme-statik": 11,
  "fiz11-surtunme-acili-cekme": 11,
  "fiz11-ip-gerilme-surtunmeli": 11,
  "fiz11-egik-duzlem-yukari": 11,
  "fiz11-masa-makara-surtunmeli": 11,
  "fiz11-kavram-newton": 11,
  "fiz11-cembersel-egimli-viraj": 11,
  "fiz10-kavram-enerji": 10,
  "fiz9-kavram-basinc": 9,
  "yazili-cembersel-donme-dolap": 11,
  "yazili-guc-merdiven": 10,
  "fiz11-serbest-dusme-nsaniye": 11,
  "fiz11-serbest-dusme-iki-cisim": 11,
  "fiz11-atis-yargi": 11,
  "fiz11-egik-atis-tepeden": 11,
  "fiz11-asansor-ip": 11,
  "fiz11-asagi-atis-hiz": 11,
  "fiz11-yatay-atis-carpma": 11,
  "fiz11-egik-atis-tepe-hiz": 11,
  "fiz11-cembersel-cizgisel-hiz": 11,
  "fiz11-cembersel-viraj": 11,
  "fiz11-cembersel-dusey-ip": 11,
  "fiz11-cembersel-tumsek": 11,
  "yazili-limit-hiz-deney": 11,
  "fiz10-guc-vinc": 10,
  "fiz10-guc-kuvvet-hiz": 10,
  "fiz10-is-fx-grafik": 10,
  "fiz10-enerji-surtunme-isi": 10,
  // --- Ek şablonlar 2 (questions/fizik-ek2.js) ---
  // kütle çekimi ve Kepler Maarif programında yok (0)
  "fiz12-kutle-cekim-yukseklik": 0,
  "fiz12-kutle-cekim-gezegen-ozkutle": 0,
  "fiz12-uydu-hiz-oran": 0,
  "fiz12-kepler-yargi": 0,
  "fiz12-kavram-kutle-cekim": 0,
  "fiz12-bohr-yaricap-oran": 12,
  "fiz12-spektrum-cizgi-sayisi": 12,
  "fiz12-elektron-carpma-uyarma": 12,
  "fiz12-bozunma-notron": 12,
  "fiz12-kavram-atom": 12,
  "fiz12-momentum-geri-tepme": 12,
  "fiz12-momentum-esnek": 12,
  "fiz12-momentum-patlama": 12,
  "fiz12-itme-ft-ucgen": 12,
  "fiz12-momentum-kinetik-siralama": 12,
  // basit harmonik hareket Maarif programında yok (0); sürtünmeyle ve dokunmayla elektriklenme yok (0)
  "fiz12-bhh-max-ivme": 0,
  "fiz12-sarkac-gezegen": 0,
  "fiz12-bhh-yay-baglama": 0,
  "fiz12-bhh-yargi": 0,
  "fiz12-bhh-konum-hiz": 0,
  "fiz10-elektrostatik-kure-yaricap": 0,
  "fiz10-elektrostatik-ardisik-dokunma": 0,
  "fiz11-coulomb-denge-noktasi": 11,
  "fiz10-elektrostatik-yargi": 0,
  "fiz10-kavram-elektroskop": 0,
  "fiz9-bilim-birim-donusum": 9,
  "fiz9-kavram-bilim-yontem": 9,
  "fiz9-kavram-olcum-hata": 9,
  "fiz9-vektor-bileske-aci": 9,
  "fiz9-vektor-bilesenler": 9,
  "fiz11-vektor-iki-ip-denge": 12,
  "fiz12-vektor-simetrik-ip-gerilme-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi
  "fiz12-vektor-yatay-kuvvet-denge-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi
  "fiz12-vektor-dengeleyici-kuvvet-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi
  "fiz12-vektor-egik-ip-gerilme-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi
  "fiz12-vektor-egik-yuzey-tepki-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi
  "fiz12-vektor-yatay-egik-ip-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi
  "fiz12-vektor-izgara-eksik-kuvvet-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi
  "fiz12-vektor-ip-dayanim-max-kutle-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi
  "fiz12-vektor-makara-denge-kutle-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi
  "fiz12-vektor-iki-halat-direnc-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi
  "fiz12-bhh-periyot-oran-kolay": 0,  // BHH Maarif programında yok (AYT); 12. sınıf grubunda sayılır
  "fiz12-dalga-em-sinyal-sure-kolay": 12,  // FİZ.12.3.7 EM dalga kullanan cihazlar (sinyalin yol alma süresi)
  "fiz9-vektor-fark": 9,
  "fiz9-vektor-bileske-siralama": 9,
  "fiz11-manyetik-alan-tel": 11,
  "fiz11-manyetik-alfa-proton-yaricap": 11,
  "fiz11-paralel-tel-yargi": 11,
  "fiz11-induksiyon-faraday": 11,
  "fiz11-transformator-akim": 11,
  "fiz9-kaldirma-disarida-kalan": 9,
  "fiz9-kaldirma-ip-gerilme": 9,
  "fiz9-kaldirma-balon": 9,
  "fiz9-kaldirma-siralama": 9,
  "fiz9-kaldirma-sivi-ozkutle": 9,
  "fiz12-esik-dalga-boyu": 12,
  "fiz12-durdurma-gerilimi": 12,
  "fiz12-fotoelektrik-grafik-yargi": 12,
  "fiz12-foton-sayisi": 12,
  "fiz12-foton-enerji-siralama": 12,
  "fiz12-tork-cubuk-ip": 12,
  "fiz12-tork-tahta-devrilme": 12,
  "fiz12-tork-acili-kuvvet": 12,
  "fiz12-tork-siralama": 12,
  "fiz12-kavram-tork": 12,
  // --- Isı ve sıcaklık, hesaplamalı (questions/fizik-isi-abc.js) ---
  "fiz9-isi-buz-su-denge": 9,
  "fiz9-isi-buz-kismi-erime": 9,
  "fiz9-isi-ocak-tencere-buhar": 9, // "verim" sözcüğü yok: suya geçen pay yüzde olarak verilir
  "fiz9-isi-kalorimetre-ozisi": 9,
  // --- Optik (questions/fizik-optik-abc.js) ---
  "fiz11-ayna-gorus-alani": 11,
  "fiz11-gorunur-derinlik-siralama": 11,
  "fiz11-sinir-acisi-yargi": 11,
  "fiz11-mercek-perde-odak": 11,
  "yazili-prizma-tam-yansima": 11,
  // --- Elektrostatik, Coulomb ve elektriklenme (questions/fizik-elektrostatik-abc.js) ---
  "fiz11-coulomb-dogrusal-bileske": 11,
  "fiz11-coulomb-ip-denge": 11,
  "fiz10-elektroskop-topraklama-yargi": 0, // elektriklenme Maarif programında yok (TYT)
  "fiz10-kure-ardisik-yaricap-siralama": 11, // çözüm q ∝ r (eşit potansiyel) gerekçesi kullanır: 11. sınıf elektrik ünitesi
  "yazili-coulomb-dokunma": 11,
  // --- Düzgün çembersel hareket, ek (questions/fizik-cembersel-abc.js) ---
  "fiz11-cembersel-konik-sarkac": 11,
  "fiz11-cembersel-dusey-enerji": 11,
  "fiz11-cembersel-platform-yargi": 11,
  "fiz11-cembersel-kasnak-siralama": 11,
  "yazili-cembersel-rotor": 11,
  // --- Atış hareketleri, ek (questions/fizik-atis-abc.js) ---
  "fiz11-atis-merdiven-basamak": 11,
  "fiz11-atis-havada-carpisma": 11,
  "fiz11-atis-kamyonet-bagil-yargi": 11,
  "fiz11-atis-fiskiye-menzil-siralama": 11,
  "yazili-atis-balkon-grafik": 11,
  // --- İtme ve momentum, çeşitlendirme (questions/fizik-momentum-abc.js) ---
  "fiz11-itme-ft-grafik-son-hiz": 12,
  "fiz11-momentum-kenetlenme-enerji-kaybi": 12,
  "fiz11-momentum-dik-carpisma-yargi": 12,
  "fiz11-momentum-durma-suresi-siralama": 12,
  "yazili-momentum-balistik-sarkac": 12,
  // --- iş, güç, mekanik enerji çeşitlendirme (fizik-enerji-abc.js) ---
  "fiz10-enerji-rampa-itme-hiz": 10,
  "fiz10-guc-zaman-grafik-hiz": 10,
  "fiz10-enerji-kaydirak-yargi": 10,
  "fiz10-enerji-atis-yere-hiz-siralama": 10,
  "yazili-enerji-scooter-guc": 10,
  // --- Elektrik alan (questions/fizik-elektrikalan-abc.js); paralel levha/potansiyel programda yok ---
  "fiz11-ealan-dik-ortay-bileske": 11,
  "fiz11-ealan-sifir-nokta-yargi": 11,
  "fiz11-ealan-dogru-uzeri-siralama": 11,
  "yazili-ealan-yag-damlasi": 11,
  "fiz11-ealan-levha-proton-sapma": 0,
  // --- Vektörler ve bağıl hareket (questions/fizik-vektor-abc.js); bağıl hareket programda yok ---
  "fiz9-vektor-kareli-kuvvet-bileske": 9,
  "fiz11-bagil-nehir-yol-sure-farki": 0,
  "fiz11-bagil-yagmur-semsiye-yargi": 0,
  "fiz11-bagil-hiz-araclar-siralama": 0,
  "yazili-vektor-lamba-uc-kuvvet": 12, // iki ipte denge: fiz11-vektor-iki-ip-denge ile aynı (FİZ.12.1.2 denge)
  "fiz12-vektor-egik-yatay-kuvvet-orta": 12, // FİZ.12.1.2
  "fiz12-vektor-kure-duvar-tepki-orta": 12, // FİZ.12.1.2
  "fiz12-vektor-acili-iki-kuvvet-denge-orta": 12, // FİZ.12.1.2
  "fiz12-vektor-iki-egik-duzlem-kutle-orta": 12, // FİZ.12.1.2
  "fiz12-vektor-egik-makara-asili-orta": 12, // FİZ.12.1.2
  "fiz12-vektor-ip-uzunluk-gerilme-orta": 12, // FİZ.12.1.2
  "fiz12-vektor-yatay-cekme-ip-gerilme-orta": 12, // FİZ.12.1.2
  "fiz12-vektor-dik-ip-kutle-orta": 12, // FİZ.12.1.2
  "fiz12-vektor-izgara-dort-kuvvet-orta": 12, // FİZ.12.1.2
  "fiz12-vektor-egik-statik-surtunme-orta": 12, // FİZ.12.1.2
  "fiz12-vektor-egik-kayma-onleme-zor": 12, // FİZ.12.1.2
  "fiz12-vektor-egik-ip-kayma-esigi-zor": 12, // FİZ.12.1.2
  "fiz12-vektor-iki-dugum-denge-zor": 12, // FİZ.12.1.2
  "fiz12-vektor-v-oluk-tepki-zor": 12, // FİZ.12.1.2
  "fiz12-vektor-egik-makara-surtunme-zor": 12, // FİZ.12.1.2
  "fiz12-vektor-kure-duvar-ip-boyu-zor": 12, // FİZ.12.1.2
  "fiz12-vektor-ip-uzunluk-dik-zor": 12, // FİZ.12.1.2
  "fiz12-vektor-yatay-egik-dayanim-zor": 12, // FİZ.12.1.2
  "fiz12-vektor-sapma-yatay-kuvvet-zor": 12, // FİZ.12.1.2
  // --- Dalgalar, çeşitlendirilmiş (questions/fizik-dalga-abc.js) ---
  "fiz10-dalga-ip-makara-dalgaboyu": 10,             // FİZ.10.4.4 yayılma süratini etkileyen etmenler
  "fiz10-dalga-su-derinlik-sekil": 10,               // FİZ.10.4.5 su dalgalarında kırılma (derinlik)
  "fiz10-dalga-ip-ek-yansima-yargi": 10,             // FİZ.10.4.4 ipte hız; ek noktasında yansıma/iletim
  "fiz10-dalga-hiz-dalgaboyu-periyot-degisim": 10,   // FİZ.10.4.2 / 10.4.4 temel kavramlar, hız–ortam
  "yazili-dalga-girisim-cift-kaynak": 12,            // FİZ.12.3.2 dairesel su dalgalarında girişim
  // --- Isı ve sıcaklık, çeşitlendirme 2 (questions/fizik-isi-gel2.js) ---
  "fiz9-isi-buhar-yogusma-denge": 9,                 // FİZ.9.4.3 hâl değişimi + FİZ.9.4.4 ısıl denge
  "fiz9-isi-denge-grafik-ozisi-orani": 9,            // FİZ.9.4.4 ısıl denge (grafik) + FİZ.9.4.2 öz ısı
  "fiz9-isi-temas-akis-denge-yargi": 9,              // FİZ.9.4.4 ısıl denge, FİZ.9.4.1 ısı–sıcaklık
  "fiz9-isi-metal-bardak-denge-siralama": 9,         // FİZ.9.4.2 ısı sığası
  "yazili-isi-dondurucu-buz-kalibi": 9,              // FİZ.9.4.3 hâl değişimi
  // --- Optik, çeşitlendirme 2 (questions/fizik-optik-gel2.js) ---
  "fiz11-optik-tank-lamba-disk": 11,                 // FİZ.11.3.5 saydam ortamlarda ışık (sınır açısı, tam yansıma)
  "fiz11-optik-iki-ayna-isin-yolu": 11,              // FİZ.11.3.2 düzlem aynalar
  "fiz11-optik-mercek-goruntu-yargi": 11,            // FİZ.11.3.9 / 11.3.10 mercekler
  "fiz11-optik-aydinlanma-masa-siralama": 11,        // FİZ.11.3.1 aydınlanma
  "yazili-optik-makyaj-aynasi": 11,                  // FİZ.11.3.4 küresel aynalarda görüntü
  // --- Dalgalar, çeşitlendirme 2 (questions/fizik-dalga-gel2.js) ---
  "fiz10-dalga-deprem-ps-uzaklik": 10,               // FİZ.10.4.7 deprem modeli
  "fiz10-dalga-yt-grafik-surat": 10,                 // FİZ.10.4.2 temel kavramlar (periyot, dalga boyu)
  "fiz10-dalga-rezonans-bina-yargi": 10,             // FİZ.10.4.6 rezonans ve deprem
  "fiz10-dalga-ip-dalgaboyu-siralama": 10,           // FİZ.10.4.4 yayılma süratini etkileyen etmenler
  "yazili-dalga-sonar-derinlik": 10,                 // FİZ.10.4.4
  // --- Düzgün çembersel hareket, çeşitlendirme 2 (questions/fizik-cembersel-gel2.js) ---
  "fiz11-cembersel-iki-cisim-ic-ip": 11,             // FİZ.11.1.10
  "fiz11-cembersel-masa-delik-asili-cisim": 11,      // FİZ.11.1.10
  "fiz11-cembersel-dunya-enlem-yargi": 11,           // FİZ.11.1.9 / 11.1.10
  "fiz11-cembersel-yaricap-periyot-degisim": 11,     // FİZ.11.1.10
  "yazili-cembersel-uzay-istasyonu": 11,             // FİZ.11.1.10
  // --- Basınç, çeşitlendirme (questions/fizik-basinc-gel.js) ---
  "fiz9-basinc-akvaryum-sehpa-ayak": 9,              // FİZ.9.3.1 katı basıncı
  "fiz9-basinc-su-deposu-musluk": 9,                 // FİZ.9.3.3 sıvı basıncının günlük hayatta kullanımı
  "fiz9-basinc-kap-taban-kuvvet-siralama": 9,        // FİZ.9.3.2 durgun sıvılarda basınç ve basınç kuvveti
  "fiz9-basinc-torricelli-yargi": 9,                 // FİZ.9.3.4 açık hava basıncı
  "yazili-basinc-kar-ayakkabisi": 9,                 // FİZ.9.3.1 katı basıncı
  // --- Kaldırma kuvveti, çeşitlendirme (questions/fizik-kaldirma-gel.js) ---
  "fiz9-kaldirma-sal-kisi-sayisi": 9,                // FİZ.9.3.5 / 9.3.6 yüzme koşulu, kaldırma kuvveti
  "fiz9-kaldirma-basinc-farki-blok": 9,              // FİZ.9.3.6 kaldırma kuvveti = basınç kuvvetleri farkı
  "fiz9-kaldirma-deney-degisken-yargi": 9,           // FİZ.9.3.5 kaldırma kuvvetini etkileyen değişkenler (deney)
  "fiz9-kaldirma-ayni-cisim-dort-sivi-siralama": 9,    // FİZ.9.3.5 sıvı özkütlesi ve yüzme/batma
  "yazili-kaldirma-duba": 9,                         // FİZ.9.3.6
  // --- Madde ve özellikleri, çeşitlendirme (questions/fizik-madde-gel.js); Maarif fizik programında yok ---
  "fiz9-madde-heykelcik-altin-kutlesi": 0,
  "fiz9-madde-kap-sivi-grafik-ozkutle": 0,
  "fiz9-madde-dayaniklilik-kilcallik-yargi": 0,
  "fiz9-madde-karisim-ozkutle-siralama": 0,
  "yazili-madde-tasirma-ozkutle": 0,
  // --- Madde ve özellikleri, 3. tur (questions/fizik-madde-gel3.js); Maarif fizik programında yok (TYT) ---
  "fiz9-madde-salamura-su-ekleme": 0,
  "fiz9-madde-alkol-su-hacim-azalmasi": 0,
  "fiz9-madde-kum-tanecik-ozkutle": 0,
  "fiz9-madde-iki-sivi-grafik-karisim": 0,
  "fiz9-madde-dereceli-silindir-iki-sivi": 0,
  "fiz9-madde-kilcal-menisk-yargi": 0,
  "fiz9-madde-donma-hacim-yargi": 0,
  "fiz9-madde-dereceli-silindir-siralama": 0,
  "fiz9-madde-karisim-ekleme-degisim": 0,
  "yazili-madde-beton-kup-dayaniklilik": 0,
  // --- Fizik bilimi ve ölçme, çeşitlendirme (questions/fizik-bilim-gel.js) ---
  "fiz9-bilim-yagmur-cati-litre": 9,                 // FİZ.9.2.1 SI birimleri ve dönüşüm
  "fiz9-bilim-dereceli-silindir-tas": 9,             // FİZ.9.2.1 ölçme (hacim, bölme değeri)
  "fiz9-bilim-nicelik-birim-yargi": 9,               // FİZ.9.2.1 temel/türetilmiş, FİZ.9.2.2 skaler/vektörel
  "fiz9-bilim-birim-donusum-siralama": 9,            // FİZ.9.2.1 birim dönüşümü
  // --- k9p3 (#190) ---
  "fiz9-hareket-konum-grafik-yol-kolay": 9,  // FİZ.9.2.6 yol, yer değiştirme (konum–zaman grafiği)
  "fiz9-hareket-konum-grafik-ortalama-orta": 9,  // FİZ.9.2.6 ortalama sürat ve ortalama hız (grafik)
  "fiz9-hareket-konum-grafik-iki-adim-zor": 9,  // FİZ.9.2.6 ortalama sürat ve ortalama hız (grafik)
  "fiz9-hareket-kapali-yol-yer-degistirme-orta": 9,  // FİZ.9.2.6 yol ve yer değiştirme
  "fiz9-hareket-kapali-yol-ortalama-hiz-zor": 9,  // FİZ.9.2.6 ortalama sürat ve ortalama hız
  "fiz9-hareket-hiz-toplama-iki-adim-zor": 9,  // FİZ.9.2.3 aynı doğrultudaki hızların toplanması
  "fiz9-hareket-hedef-ortalama-surat-zor": 9,  // FİZ.9.2.6 ortalama sürat
  "fiz9-hareket-ses-uzaklik-iki-adim-zor": 9,  // FİZ.9.2.6 sabit süratle alınan yol
  "fiz9-hareket-olcekli-goruntu-surat-zor": 9,  // FİZ.9.2.6 sürat (ölçekli görüntüden)
  "fiz9-isi-isitici-guc-sure-zor": 9,  // FİZ.9.4.2 öz ısı, FİZ.9.4.3 hal değişimi
  "fiz9-isi-ayni-isitici-karsilastirma-zor": 9,  // FİZ.9.4.2 öz ısı, FİZ.9.4.3 hal değişimi
  "fiz9-bilim-onek-donusum-kolay": 9,  // FİZ.9.2.1 SI ön ekleri
  "fiz9-bilim-onek-kac-kati-orta": 9,  // FİZ.9.2.1 SI ön ekleri
  "fiz9-bilim-onek-turetilmis-birim-zor": 9,  // FİZ.9.2.1 türetilmiş birim dönüşümü
  "fiz9-bilim-veri-tablo-dogrusal-orta": 9,  // FİZ.9.1.4 veriden ilişki kurma
  "fiz9-bilim-veri-dogrusal-olmayan-zor": 9,  // FİZ.9.1.4 veriden ilişki kurma
  "yazili-bilim-degisken-alt-dal": 9,                // FİZ.9.1.2 alt dallar; bilimsel yöntemde değişkenler
  // --- Kütle çekim, çeşitlendirme (questions/fizik-kutlecekim-gel.js); kütle çekim Maarif programında yok (AYT) ---
  "fiz12-kutle-cekim-gezegen-dusey-atis": 0,
  "fiz12-kutle-cekim-g-r-grafik": 0,
  "fiz12-kutle-cekim-iki-uydu-yargi": 0,
  "fiz12-kutle-cekim-robot-agirlik-siralama": 0,
  "yazili-kutle-cekim-uydu-yorunge": 0,
  // --- Basit harmonik hareket, çeşitlendirme (questions/fizik-bhh-gel.js); BHH Maarif programında yok (AYT) ---
  "fiz12-bhh-ilk-hiz-genlik-vmaks": 0,
  "fiz12-bhh-xt-grafik-vmaks-amaks": 0,
  "fiz12-bhh-sarkac-boy-kutle-asansor-yargi": 0,
  "fiz12-bhh-yay-sarkac-periyot-siralama": 0,
  "yazili-bhh-dusey-yay-ay": 0,
  // --- Atom fiziği, çeşitlendirme (questions/fizik-atom-gel.js); yarı ömür programda yok ---
  "fiz12-atom-hidrojen-foton-fotoelektrik": 12,           // FİZ.12.4.2 fotoelektrik + FİZ.12.4.7 atom
  "fiz12-atom-yari-omur-grafik": 0,
  "fiz12-atom-foton-elektron-uyarma-yargi": 12,           // FİZ.12.4.7 modern atom teorisi
  "fiz12-atom-hidrojen-gecis-dalgaboyu-siralama": 12,     // FİZ.12.4.7
  "yazili-atom-enerji-duzeyleri": 12,                     // FİZ.12.4.7
  // --- Modern fizik, çeşitlendirme (questions/fizik-modern-gel.js) ---
  "fiz12-modern-dalgaboyu-durdurma-gerilimi": 12,      // FİZ.12.4.2
  "fiz12-modern-fotosel-iv-grafik-dalgaboyu": 12,      // FİZ.12.4.2
  "fiz12-modern-fotoelektrik-siddet-esik-yargi": 12,   // FİZ.12.4.2
  "fiz12-modern-durdurma-gerilimi-siralama": 12,       // FİZ.12.4.2
  "yazili-modern-fotoselli-kapi": 12,                  // FİZ.12.4.3 fotoelektrik uygulamaları
  // --- Tork ve denge, çeşitlendirme (questions/fizik-tork-gel.js) ---
  "fiz12-tork-menteseli-cubuk-egik-ip": 12,         // FİZ.12.1.1 / 12.1.2
  "fiz12-tork-delikli-levha-kutle-merkezi": 12,     // FİZ.12.1.2 kütle merkezi
  "fiz12-tork-asili-cubuk-yargi": 12,               // FİZ.12.1.2 denge
  "fiz12-tork-tahta-tasma-siralama": 12,            // FİZ.12.1.2 denge
  "yazili-tork-el-arabasi": 12,                     // FİZ.12.1.1 tork
  // --- Manyetizma ve indüksiyon, çeşitlendirme (questions/fizik-manyetizma-gel.js) ---
  "fiz11-manyetizma-makara-icinde-tel-kuvvet": 11,         // FİZ.11.2.6 + FİZ.11.2.8
  "fiz11-manyetizma-iki-tel-bileske-alan": 11,             // FİZ.11.2.5
  "fiz11-manyetizma-faraday-lenz-yargi": 11,               // FİZ.11.2.11
  "fiz11-manyetizma-tel-kuvvet-siralama": 11,              // FİZ.11.2.8
  "yazili-manyetizma-iletim-hatti-transformator": 11,      // FİZ.11.2.13
  // --- Elektrik alan, 2. tur (questions/fizik-elektrikalan-gel2.js) ---
  "fiz11-ealan-proton-yavaslama-cikis-surati": 11,     // FİZ.11.2.2
  "fiz11-ealan-kare-kose-merkez-bileske": 11,          // FİZ.11.2.2
  "fiz11-ealan-iletken-kabuk-faraday-yargi": 11,       // FİZ.11.2.3 Faraday kafesi
  "fiz11-ealan-parcacik-surat-enerji-siralama": 11,    // FİZ.11.2.2
  "yazili-ealan-elektrostatik-toz-filtresi": 11,       // FİZ.11.2.2
  // --- Elektrik akımı ve devreler, 2. tur (questions/fizik-elektrik-gel2.js) ---
  "fiz10-elektrik-ampermetre-uretec-gerilimi": 10,     // FİZ.10.3.4
  "fiz10-elektrik-iv-grafik-seri-paralel": 10,         // FİZ.10.3.3 / 10.3.4
  "fiz10-elektrik-pil-seri-paralel-yargi": 10,         // FİZ.10.3.5
  "fiz10-elektrik-uc-devre-akim-siralama": 10,         // FİZ.10.3.4
  "yazili-elektrik-mutfak-sigorta-topraklama": 10,     // FİZ.10.3.6 / 10.3.7
  // --- Elektrostatik, 2. tur (questions/fizik-elektrostatik-gel2.js); etki ile elektriklenme programda yok ---
  "fiz11-coulomb-egik-ray-denge-uzaklik": 11,          // FİZ.11.2.1
  "fiz11-coulomb-dik-ucgen-bileske-kuvvet": 11,        // FİZ.11.2.1
  "fiz10-elektrostatik-etki-iki-kure-yargi": 0,
  "fiz11-coulomb-yuk-ciftleri-kuvvet-siralama": 11,    // FİZ.11.2.1
  "yazili-coulomb-burulma-terazisi-tablo": 11,         // FİZ.11.2.1
  // --- İtme ve momentum, 2. tur (questions/fizik-momentum-gel2.js) ---
  "fiz12-momentum-vagondan-atlama-kenetlenme": 12,     // FİZ.12.1.4
  "fiz12-momentum-pt-grafik-net-kuvvet": 12,           // FİZ.12.1.3
  "fiz12-momentum-yay-arabalar-yargi": 12,             // FİZ.12.1.4
  "fiz12-itme-sekme-yapisma-siralama": 12,             // FİZ.12.1.3
  "yazili-momentum-carpisma-testi-hava-yastigi": 12,   // FİZ.12.1.3
  // --- Fizik bilimi ve ölçme, 3. tur (questions/fizik-bilim-gel3.js); anlamlı basamak, belirsizlik, kumpas,
  //     kesinlik/doğruluk Maarif programında ayrı kazanım olarak yok ---
  "fiz9-bilim-damlayan-musluk-litre": 9,             // FİZ.9.2.1 birim dönüşümü
  "fiz9-bilim-belirsizlik-alan-araligi": 0,
  "fiz9-bilim-anlamli-basamak-surat": 0,
  "fiz9-bilim-kumpas-verniyer-okuma": 0,
  "fiz9-bilim-tel-kutle-grafik-egim": 9,             // FİZ.9.2.1 türetilmiş nicelik birimi ve dönüşümü
  "fiz9-bilim-boyut-analizi-yargi": 9,               // FİZ.9.2.1 temel ve türetilmiş nicelikler
  "fiz9-bilim-gozlem-cikarim-hipotez-yargi": 9,      // FİZ.9.1.1 fizik biliminin doğası
  "fiz9-bilim-kesinlik-dogruluk-siralama": 0,
  "fiz9-bilim-si-cevirme-sayi-degisim": 9,           // FİZ.9.2.1 SI birimleri
  "yazili-bilim-akvaryum-boyut-analizi": 9,          // FİZ.9.2.1
  // --- 9. sınıf ve TYT, kaynak analizi boşlukları (Muzaffer-A, Aralık 2026) ---
  // Hareket kavramları ve hareket türleri (questions/fizik-hareket-kavram.js)
  "fiz9-hareket-robot-ray-yol-yerdegistirme": 9,       // FİZ.9.2.6
  "fiz9-hareket-park-surat-hiz-yargi": 9,              // FİZ.9.2.6
  "fiz9-hareket-turleri-siniflama-yargi": 9,           // FİZ.9.2.7
  "fiz9-hareket-kurye-ortalama-surat-siralama": 9,     // FİZ.9.2.6
  "yazili-hareket-asansor-konum-surat-hiz": 9,         // FİZ.9.2.6
  // Temel kuvvetler (questions/fizik-kuvvet-temel.js)
  "fiz9-kuvvet-temel-kuvvetler-yargi": 9,              // FİZ.9.2.5
  "fiz9-kuvvet-temel-kuvvet-siddet-menzil-siralama": 9, // FİZ.9.2.5
  // --- k9p2 (#188) ---
  "fiz9-kuvvet-dinamometre-denge-kolay": 9,  // FİZ.9.2.3 aynı doğrultudaki kuvvetlerde denge
  "fiz9-kuvvet-dinamometre-denge-orta": 9,  // FİZ.9.2.3 aynı doğrultudaki kuvvetlerde denge
  "fiz9-kuvvet-dinamometre-denge-zor": 9,  // FİZ.9.2.3 aynı doğrultudaki kuvvetlerde denge
  "fiz9-kuvvet-dik-kuvvetler-kolay": 9,  // FİZ.9.2.4 dik kuvvetlerin bileşkesi
  "fiz9-kuvvet-dik-kuvvetler-orta": 9,  // FİZ.9.2.4 dik kuvvetlerin bileşkesi
  "fiz9-kuvvet-dik-kuvvetler-zor": 9,  // FİZ.9.2.4 dik kuvvetlerin bileşkesi
  "fiz9-kuvvet-kareli-kuvvet-kolay": 9,  // FİZ.9.2.4 vektörlerin toplanması (kareli kâğıt)
  "fiz9-kuvvet-kareli-kuvvet-orta": 9,  // FİZ.9.2.4 vektörlerin toplanması (kareli kâğıt)
  "fiz9-kuvvet-kareli-kuvvet-zor": 9,  // FİZ.9.2.4 vektörlerin toplanması (kareli kâğıt)
  "fiz9-kuvvet-bileske-aralik-orta": 9,  // FİZ.9.2.4 iki kuvvetin bileşkesinin alabileceği değerler
  "fiz9-kuvvet-bileske-aralik-zor": 9,  // FİZ.9.2.4 iki kuvvetin bileşkesinin alabileceği değerler
  "fiz9-kuvvet-esit-kuvvet-aci-orta": 9,  // FİZ.9.2.4 eşit kuvvetlerin özel açılarda bileşkesi
  "fiz9-kuvvet-esit-kuvvet-aci-zor": 9,  // FİZ.9.2.4 eşit kuvvetlerin özel açılarda bileşkesi
  "fiz9-kuvvet-menzil-birim-zor": 9,  // FİZ.9.2.5 temel kuvvetlerin menzilleri
  // Vektörler (questions/fizik-vektor-dogrultu.js)
  "fiz9-vektor-ayni-dogrultu-kareli-yargi": 9,         // FİZ.9.2.3
  "yazili-vektor-dron-kareli-harita": 9,               // FİZ.9.2.4
  // Akış: kesit–sürat–basınç (questions/fizik-akis-kesit.js)
  "fiz9-akis-sulama-borusu-kesit-surat": 9,            // FİZ.9.3.7
  "fiz9-akis-dusey-tup-yukseklik-siralama": 9,         // FİZ.9.3.7
  "fiz9-akis-gunluk-hayat-surat-basinc-yargi": 9,      // FİZ.9.3.7
  // Gaz basıncı, açık manometre (questions/fizik-gaz-basinci.js)
  "fiz9-basinc-acik-manometre-gaz-siralama": 9,        // FİZ.9.3.4
  // Isı aktarımı ve iç enerji (questions/fizik-isi-aktarim.js)
  "fiz9-isi-aktarim-yollari-yalitim-yargi": 9,         // FİZ.9.4.5
  "fiz9-isi-iletim-mum-deneyi-degisken-yargi": 9,      // FİZ.9.4.6
  "fiz9-isi-iletim-hizi-cubuk-siralama": 9,            // FİZ.9.4.6
  "fiz9-isi-ic-enerji-sicaklik-kutle-degisim": 9,      // FİZ.9.4.1
  // Genleşme ve termometre ölçekleri: Maarif programında yok, yalnız TYT (questions/fizik-genlesme-tyt.js,
  // questions/fizik-termometre-tyt.js; lider kararı: termometre ölçekleri 9. sınıfa bağlanmaz)
  "fiz9-genlesme-telafi-cubuk-boyu": 0,
  "fiz9-genlesme-grafik-katsayi-siralama": 0,
  "fiz9-genlesme-bimetal-termostat-yargi": 0,
  "fiz9-termometre-ev-yapimi-sutun": 0,
  "fiz9-termometre-x-celsius-grafik": 0,
  "fiz9-termometre-c-k-f-yargi": 0,
  // Akımın manyetik etkisi, TYT (questions/fizik-manyetizma-tyt.js)
  "fiz10-manyetizma-duz-tel-pusula-yargi": 11,         // FİZ.11.2.5
  // --- 3. tur, 10. sınıf + AYT (fizik-enerji-tablo.js, fizik-hareket-grafik-yargi.js, fizik-optik-isin-ayna.js,
  //     fizik-elektrik-reosta.js, fizik-ayt-ac-sigac.js, fizik-dalga-yansima-yargi.js) ---
  "yazili-enerji-dron-paket-tablo": 10,                // FİZ.10.2.4
  "fiz10-enerji-mekanik-surec-degisim": 10,            // FİZ.10.2.4
  "yazili-enerji-fx-grafik-kizak": 10,                 // FİZ.10.2.1
  "fiz10-is-isaret-rampa-yargi": 10,                   // FİZ.10.2.2
  "fiz10-enerji-kaynak-ozellik-yargi": 10,             // FİZ.10.2.5
  "fiz10-hareket-vt-dort-aralik-yargi": 10,            // FİZ.10.1.3
  "fiz10-hareket-at-grafik-son-hiz": 10,               // FİZ.10.1.2
  "fiz11-optik-katman-isin-indis-siralama": 11,        // FİZ.11.3.5
  "fiz11-optik-kuresel-ayna-iki-cisim-yargi": 11,      // FİZ.11.3.3
  "fiz11-optik-lamba-tasima-aydinlanma-degisim": 11,   // FİZ.11.3.1
  "fiz11-optik-duzlem-cukur-ayna-goruntu-yeri": 11,    // FİZ.11.3.4
  "fiz10-elektrik-reosta-uc-devre-olcer-degisim": 10,  // FİZ.10.3.4
  "yazili-elektrik-powerbank-yuk-elektron": 10,        // FİZ.10.3.2
  "fiz11-ac-akim-grafik-ortalama-guc": 11,             // FİZ.11.2.12 (etkin değer)
  "fiz11-ac-rlc-frekans-reaktans-degisim": 0,          // reaktans/empedans Maarif'te yok (AYT)
  "fiz-sigac-seri-paralel-yuk": 0,
  "fiz-sigac-levha-baglanti-degisim": 0,
  "fiz-potansiyel-kareli-iki-yuk-siralama": 0,
  "fiz-potansiyel-iki-yuk-tasima-is": 0,
  "fiz10-dalga-legen-engel-yansima-yargi": 10,         // FİZ.10.4.5
  // --- parti 2 (Muzaffer-C): 9. sınıf bilim-kariyer ve hareket (fizik-bilim-kariyer.js, fizik-hareket-gozlem.js) ---
  "fiz9-bilim-kurum-calisma-alani-yargi": 9,           // FİZ.9.1.4
  "fiz9-bilim-insani-katki-yargi": 9,                  // FİZ.9.1.3
  "fiz9-bilim-teknoloji-alt-dal-yargi": 9,             // FİZ.9.1.2
  "yazili-bilim-meteoroloji-staj-olcum": 9,            // FİZ.9.1.4
  "fiz9-hareket-coklu-pozlama-ortalama-surat": 9,      // FİZ.9.2.6
  "fiz9-hareket-havuz-boy-yuzucu-degisim": 9,          // FİZ.9.2.6
  "fiz9-hareket-cember-yol-ortalama-hiz-surat": 9,     // FİZ.9.2.6
  "fiz9-hareket-yorunge-surat-siniflama-yargi": 9,     // FİZ.9.2.7
  "fiz9-vektor-tasima-arabasi-dort-kuvvet": 9,         // FİZ.9.2.3
  "fiz9-vektor-romorkor-bileske-aralik-yargi": 9,      // FİZ.9.2.4
  "yazili-vektor-sandik-iki-ip-bilesen": 9,            // FİZ.9.2.4
  "fiz9-basinc-emme-pompasi-en-yuksek-sutun": 9,       // FİZ.9.3.4
  "fiz9-isi-erime-kaynama-tablo-hal-yargi": 9,         // FİZ.9.4.3
  "fiz9-isi-erime-isisi-uc-ornek-siralama": 9,         // FİZ.9.4.3
  "fiz10-hareket-uc-arac-ivme-birim-siralama": 10,     // FİZ.10.1.2
  "fiz10-hareket-xt-iki-arac-sonraki-uzaklik": 10,     // FİZ.10.1.1
  "fiz10-hareket-ucak-pist-durma-degisim": 10,         // FİZ.10.1.3
  "yazili-hareket-surucu-tepki-fren-mesafesi": 10,     // FİZ.10.1.3
  "fiz10-elektrik-pil-omru-uc-devre-siralama": 10,     // FİZ.10.3.5
  "fiz10-elektrik-devre-benzetme-yargi": 10,           // FİZ.10.3.1
  "yazili-elektrik-isitici-tel-olcer-tablosu": 10,     // FİZ.10.3.3
  "fiz10-dalga-mekanik-em-enine-boyuna-yargi": 10,     // FİZ.10.4.3
  "fiz10-dalga-uc-periyodik-hareket-frekans-siralama": 10, // FİZ.10.4.1
  "fiz10-dalga-deprem-kavram-eslestirme-yargi": 10,    // FİZ.10.4.6
  "fiz10-enerji-donusum-cihaz-surec-yargi": 10,        // FİZ.10.2.3
  "fiz10-kuvvet-etki-tepki-cifti-yargi": 11,           // FİZ.11.1.4
  "fiz9-kuvvet-eylemsizlik-arac-ici-yargi": 11,        // FİZ.11.1.4
  "fiz9-kuvvet-ivme-kuvvet-grafik-kutle-siralama": 11, // FİZ.11.1.4
  "fiz10-manyetizma-uc-miknatis-kutup-yargi": 11,      // FİZ.11.2.4
  "fiz10-manyetizma-bobin-kutup-pusula-yargi": 11,     // FİZ.11.2.6
  "fiz10-manyetizma-pusula-sapma-cografi-yon": 0,      // manyetik sapma Maarif programında yok (TYT)
  "fiz10-elektrostatik-surtunme-dizisi-yargi": 0,      // elektriklenme Maarif programında yok (TYT)
  "yazili-elektrostatik-surtunme-elektron-sayisi": 0,  // elektriklenme Maarif programında yok (TYT)
  "fiz10-elektrostatik-alan-cizgisi-yargi": 11,        // FİZ.11.2.2
  "fiz10-optik-renkli-isik-cisim-rengi-yargi": 0,      // renk/filtre Maarif programında yok (TYT)
  "fiz10-optik-genis-kaynak-golge-alani-degisim": 0,   // gölge Maarif programında yok (TYT)
  "fiz10-optik-karanlik-kutu-goruntu-boyu": 0,         // karanlık kutu Maarif programında yok (TYT)
  "fiz10-optik-boy-aynasi-kendini-gorme-yargi": 11,    // FİZ.11.3.2
  "fiz9-hareket-sayi-dogrusu-yol-yer-degistirme": 9,    // FİZ.9.2.6
  "fiz9-hareket-sayi-dogrusu-ortalama-surat-hiz": 9,    // FİZ.9.2.6
  // --- 4. tur AYT (fizik-dalga-ayt.js, fizik-enerji-makine-ayt.js, fizik-donme-ayt.js, fizik-elektrik-ayt.js,
  //     fizik-cekim-bhh-ayt.js, fizik-modern-ayt.js, fizik-mekanik-ayt.js) ---
  "fiz12-dalga-tek-yarik-merkez-genislik": 12,         // FİZ.12.3.4
  "fiz12-dalga-young-duzenek-degisim": 12,             // FİZ.12.3.3
  "fiz12-dalga-young-p-noktasi-yargi": 12,             // FİZ.12.3.3
  "fiz12-dalga-doppler-gozlemci-siralama": 0,          // Doppler Maarif'te yok (AYT)
  "yazili-dalga-young-hava-su": 12,                    // FİZ.12.3.3
  "fiz12-enerji-rampa-puruzlu-yay-sikisma": 12,        // FİZ.12.2.4
  "fiz12-enerji-yay-fx-grafik-enerji-siralama": 12,    // FİZ.12.2.3
  // --- e12p1 (fizik-enerji-e12p1.js, #192) ---
  "fiz12-enerji-is-kinetik-net-is-kolay": 12,          // FİZ.12.2.2
  "fiz12-enerji-is-kinetik-son-hiz-orta": 12,          // FİZ.12.2.2
  "fiz12-enerji-is-kinetik-iki-evre-zor": 12,          // FİZ.12.2.2
  "fiz12-enerji-surtunme-isi-kolay": 12,               // FİZ.12.2.4
  "fiz12-enerji-surtunme-kuvvet-orta": 12,             // FİZ.12.2.4
  "fiz12-enerji-surtunme-rampa-zor": 12,               // FİZ.12.2.4
  "fiz12-enerji-yay-potansiyel-kolay": 12,             // FİZ.12.2.3
  "fiz12-enerji-yay-donusum-orta": 12,                 // FİZ.12.2.3
  "fiz12-enerji-yay-surtunme-zor": 12,                 // FİZ.12.2.3
  "fiz12-enerji-verim-hesap-kolay": 12,                // FİZ.12.2.6
  "fiz12-enerji-verim-guc-zor": 12,                    // FİZ.12.2.6
  "fiz12-enerji-donusum-kolay": 12,                    // FİZ.12.2.5
  "fiz12-enerji-donusum-orta": 12,                     // FİZ.12.2.5
  "fiz12-enerji-kuvvet-yol-kolay": 12,                 // FİZ.12.2.2
  "fiz12-enerji-kuvvet-yol-hiz-zor": 12,               // FİZ.12.2.2
  "yazili-enerji-vinc-verim": 12,                      // FİZ.12.2.6
  "fiz12-makine-cikrik-verim-kuvvet": 12,              // FİZ.12.2.6
  "fiz12-makine-vida-kriko-kuvvet": 12,                // FİZ.12.2.6
  "fiz12-makine-makara-duzenek-kuvvet-siralama": 12,   // FİZ.12.2.6
  "fiz12-denge-merdiven-zemin-surtunme": 12,           // FİZ.12.1.2
  "fiz12-denge-kalas-iki-destek-tepki-degisim": 12,    // FİZ.12.1.2
  "fiz12-acisal-momentum-patenci-is": 12,              // FİZ.12.1.6
  "fiz12-acisal-momentum-platform-kil-yargi": 12,      // FİZ.12.1.6
  "fiz12-donme-yuvarlanma-surat-siralama": 12,         // FİZ.12.1.5
  "fiz-potansiyel-kure-vr-grafik-is": 0,
  "fiz-sigac-karma-enerji-siralama": 0,
  "fiz-potansiyel-es-potansiyel-yargi": 0,
  "fiz-potansiyel-itilen-kure-surat": 0,
  "fiz-manyetik-tel-halka-merkez-bileske": 0,          // halka alanı Maarif'te yok (AYT)
  "fiz11-manyetik-makara-degisiklik-degisim": 11,      // FİZ.11.2.6
  "fiz11-induksiyon-cerceve-alana-giris-yuk": 11,      // FİZ.11.2.11
  "fiz-ozinduksiyon-it-grafik-emk": 0,                 // öz-indüksiyon Maarif'te yok (AYT)
  "yazili-ac-rlc-empedans-rezonans": 0,                // reaktans/empedans Maarif'te yok (AYT)
  "fiz-manyetik-iki-parcacik-yaricap-periyot-yargi": 0, // yüklü parçacığın çembersel hareketi Maarif'te yok (AYT)
  "fiz-kutlecekim-yorunge-yukseltme-enerji": 0,
  "fiz-kutlecekim-gezegen-uydu-sifir-noktasi": 0,
  "fiz-bhh-enerji-konum-grafik-yargi": 0,
  "fiz-bhh-yay-kutle-genlik-degisim": 0,
  "fiz12-compton-sacilan-dalgaboyu": 0,                // Compton Maarif'te yok (AYT)
  "fiz12-siyah-cisim-wien-yildiz-siralama": 12,        // FİZ.12.4.1
  "fiz12-gorelilik-boy-kisalmasi": 0,
  "fiz12-gorelilik-enerji-momentum-yargi": 0,
  "fiz12-de-broglie-parcacik-siralama": 0,
  "fiz12-nukleer-tepkime-kutle-eksigi-enerji": 12,     // FİZ.12.4.8
  "fiz12-x-isini-tupu-en-kisa-dalgaboyu": 0,           // X-ışını tüpü Maarif'te yok (AYT)
  "fiz11-newton-uc-blok-temas-kuvveti": 11,            // FİZ.11.1.5
  "fiz11-newton-egik-duzlem-kayan-blok-degisim": 11,   // FİZ.11.1.7
  "fiz11-atis-egik-duvar-carpma-yuksekligi": 11,       // FİZ.11.1.3
  // --- Soru aileleri 1 (questions/fizik-elektrostatik-aile1.js): elektriklenme Maarif programında yok (TYT) ---
  "fiz10-kure-dokunma-yuk-paylasimi": 0,
  "fiz10-kure-dokunma-ters-baslangic-yuk": 0,
  "fiz10-kure-dokunma-uc-kure-ardisik": 0,
  "fiz10-elektroskop-cubuk-yaklastirma-yargi": 0,
  "fiz10-elektroskop-etki-baslangic-yuk-yargi": 0,
  "fiz10-elektroskop-iki-adim-yargi": 0,
  // --- Soru aileleri 2 (questions/fizik-aile2.js) ---
  "fiz12-bhh-periyot-yay-sarkac-temel": 0,             // BHH Maarif'te yok (AYT)
  "fiz12-bhh-maks-hiz-ivme-temel": 0,
  "fiz12-dalga-em-dalga-boyu-frekans": 12,            // FİZ.12 elektromanyetik dalgalar
  "fiz12-dalga-girisim-yol-farki-lambda": 12,          // FİZ.12 girişim
  "fiz9-basinc-kati-ust-uste-devirme": 9,             // FİZ.9 katı basıncı
  "fiz9-basinc-sivi-katmanli-kap": 9,                 // FİZ.9 sıvı basıncı
  "fiz9-vektor-uc-kuvvet-bileske": 9,                // FİZ.9 vektörler
  "fiz9-vektor-ardisik-yer-degistirme": 9,
  "fiz10-kaldirma-dinamometre-sivida": 9,  // FİZ.9.3.5 kaldırma kuvveti (Maarif 10'da kaldırma yok) (15 Ara yeniden dağıtım)
  "fiz10-kaldirma-yuzen-batan-hacim": 9,  // FİZ.9.3.6 kaldırma kuvveti (Maarif 10'da kaldırma yok) (15 Ara yeniden dağıtım)
  "fiz10-hareket-iki-arac-yakalama": 10,
  "fiz10-hareket-vt-grafik-iki-evre": 10,
  // --- questions/fizik-momentum-yeni.js (iskelet) ---
  "fiz11-momentum-itme-momentum-temel": 12,  // FİZ.12.1.3 itme ve momentum değişimi (Maarif 11'de momentum yok) (15 Ara yeniden dağıtım)
  // --- questions/fizik-aile3.js (iskelet) ---
  "fiz11-hareket-ivmeli-hiz": 11,  // iskelet 2026-12-06: sınıf = Maarif sınıfı; programda yoksa 0 yap, FİZ kodunu yoruma yaz
  "fiz11-hareket-ivmeli-ters": 11,  // iskelet 2026-12-06: sınıf = Maarif sınıfı; programda yoksa 0 yap, FİZ kodunu yoruma yaz
  "fiz11-hareket-ivmeli-iki-evre": 11,  // iskelet 2026-12-06: sınıf = Maarif sınıfı; programda yoksa 0 yap, FİZ kodunu yoruma yaz
  "fiz11-hareket-yukari-atis-yukseklik": 11,  // iskelet 2026-12-06: sınıf = Maarif sınıfı; programda yoksa 0 yap, FİZ kodunu yoruma yaz
  "fiz11-hareket-yukari-atis-ters": 11,  // iskelet 2026-12-06: sınıf = Maarif sınıfı; programda yoksa 0 yap, FİZ kodunu yoruma yaz
  "fiz11-hareket-yukari-atis-iki-adim": 11,  // iskelet 2026-12-06: sınıf = Maarif sınıfı; programda yoksa 0 yap, FİZ kodunu yoruma yaz
  "fiz11-hareket-serbest-dusme-temel": 11,  // iskelet 2026-12-06: sınıf = Maarif sınıfı; programda yoksa 0 yap, FİZ kodunu yoruma yaz
  "fiz11-elektrostatik-coulomb-temel": 11,  // iskelet 2026-12-06: sınıf = Maarif sınıfı; programda yoksa 0 yap, FİZ kodunu yoruma yaz
  "fiz11-enerji-is-enerji-temel": 12,  // FİZ.12.2.3 yayın esneklik potansiyel enerjisi (Maarif 11'de enerji yok) (15 Ara yeniden dağıtım)
  "fiz11-kuvvet-newton-temel": 11,  // iskelet 2026-12-06: sınıf = Maarif sınıfı; programda yoksa 0 yap, FİZ kodunu yoruma yaz
  "fiz11-tork-denge-iki-adim": 12,  // FİZ.12.1.2 denge (Maarif 11'de tork yok) (15 Ara yeniden dağıtım)
  "fiz10-manyetizma-iki-tel-oran": 11,  // FİZ.11.2.5 (düz akım telinin manyetik alanı; sınıf alanı 10 = TYT bankası)
  // --- questions/fizik-aile6.js (Muzaffer-A8: 9. sınıf basınç ve kaldırma, aile-6) ---
  "fiz9-basinc-kati-dogrudan": 9,         // FİZ.9.3.1 katı basıncı
  "fiz9-basinc-kati-dayanim-ters": 9,     // FİZ.9.3.1 katı basıncı (dayanım sınırı)
  "fiz9-basinc-kati-kesme-degisim": 9,    // FİZ.9.3.1 katı basıncı (yüzey/kütle değişimi)
  "fiz9-basinc-u-boru-karismayan": 9,     // FİZ.9.3.2 durgun sıvılarda basınç (U borusu)
  "fiz9-basinc-hidrolik-iki-adim": 9,     // FİZ.9.3.3 Pascal ilkesi ve hidrolik sistemler
  "fiz9-kaldirma-dogrudan-batan": 9,      // FİZ.9.3.5 kaldırma kuvveti
  "fiz9-kaldirma-dinamometre-ozkutle": 9, // FİZ.9.3.5 kaldırma kuvveti, dinamometre
  "fiz9-kaldirma-karismayan-askida": 9,   // FİZ.9.3.5 yüzme-batma koşulları
  "fiz9-kaldirma-gemi-yuk-seviye": 9,     // FİZ.9.3.5 yüzme koşulu, gemiler
  "fiz9-kaldirma-tasan-seviye-degisim": 9, // FİZ.9.3.5 yüzme koşulu, seviye değişimi
  // --- questions/fizik-aile7.js (iskelet) ---
  "fiz11-enerji-kaykay-hiz": 12,  // FİZ.12.2.5 enerjinin korunumu (ailesi enerji-kaykay 12'de) (15 Ara yeniden dağıtım)
  "fiz11-enerji-kaykay-purus-iki-evre": 12,  // FİZ.12.2.4 sürtünmenin işi
  "fiz11-enerji-kaykay-yazili": 12,  // FİZ.12.2.4 sürtünmenin işi
  "fiz11-enerji-yay-hiz": 12,  // FİZ.12.2.3 yayın esneklik potansiyel enerjisi
  "fiz11-enerji-yay-purus-rampa": 12,  // FİZ.12.2.3 / 12.2.4 yay ve sürtünmenin işi
  "fiz11-enerji-egik-yukselme-is": 10,  // FİZ.10.2.2 iş ve enerji
  "fiz12-dalga-atma-gidis-donus": 10,  // FİZ.10.4.4 ip/yay dalgası
  "fiz12-dalga-atma-gerilme-hiz-sure": 10,  // FİZ.10.4.4 yayılma süratini etkileyen etmenler (ip/yay dalgası hızı; fiz10-dalga-ip-* ve yazili-dalga-ip ile aynı sınıf)
  "fiz12-dalga-atma-yazili": 10,  // FİZ.10.4.4 yayılma süratini etkileyen etmenler (ip/yay dalgası hızı)
  "fiz12-dalga-legen-hiz-dalgaboyu": 10,  // FİZ.10.4.5 su dalgalarında kırılma (derinlik); diğer leğen kalıplarıyla tutarlı
  "fiz12-dalga-legen-kirilma-hiz": 10,  // FİZ.10.4.5
  "fiz12-dalga-legen-yazili": 10,  // FİZ.10.4.5
  // --- questions/fizik-hareket-aile8.js (iskelet) ---
  "fiz11-hareket-vt-egim": 10,  // FİZ.10.1.3 hız-zaman grafiği
  "fiz11-hareket-vt-alan": 10,  // FİZ.10.1.3 hız-zaman grafiği
  "fiz11-hareket-vt-uc-evre": 10,  // FİZ.10.1.3 hız-zaman grafiği
  "yazili-hareket-vt-yon-degistirme": 10,  // FİZ.10.1.3 hız-zaman grafiği
  "fiz11-hareket-kalkis-konum": 10,  // FİZ.10.1.3 sabit ivmeli hareket
  "fiz11-hareket-kalkis-yetisme": 10,  // FİZ.10.1.3 sabit ivmeli hareket, yetişme
  "fiz11-hareket-kalkis-onde-arac": 10,  // FİZ.10.1.3 sabit ivmeli hareket, yetişme
  "yazili-hareket-kalkis-polis": 10,  // FİZ.10.1.3 sabit ivmeli hareket, yetişme
  // --- questions/fizik-vektor-aile8.js (iskelet) ---
  "fiz11-vektor-bilesenlere-ayirma": 9,  // FİZ.9.2.4 bileşenlerine ayırma
  "fiz11-vektor-bileske-ters": 9,  // FİZ.9.2.4 vektörlerin toplanması
  "fiz11-vektor-fark-birim": 9,  // FİZ.9.2.4 vektörlerin toplanması/farkı
  "yazili-vektor-uc-kuvvet-bileske": 9,  // FİZ.9.2.4 bileşke ve bileşenler
  // --- questions/fizik-tork-aile5.js (iskelet) ---
  "fiz11-tork-el-arabasi-kolay": 12,  // FİZ.12.1.1 tork (Maarif 11'de tork yok) (15 Ara yeniden dağıtım)
  "fiz11-tork-el-arabasi-zor": 12,  // FİZ.12.1.1 tork (Maarif 11'de tork yok) (15 Ara yeniden dağıtım)
  "fiz11-tork-el-arabasi-acik": 12,  // FİZ.12.1.1 tork (Maarif 11'de tork yok) (15 Ara yeniden dağıtım)
  "fiz11-tork-cubuk-ip-kolay": 12,  // FİZ.12.1.2 denge (Maarif 11'de tork yok) (15 Ara yeniden dağıtım)
  "fiz11-tork-cubuk-ip-zor": 12,  // FİZ.12.1.2 denge (Maarif 11'de tork yok) (15 Ara yeniden dağıtım)
  "fiz11-tork-cubuk-ip-acik": 12,  // FİZ.12.1.2 denge (Maarif 11'de tork yok) (15 Ara yeniden dağıtım)
  // --- questions/fizik-momentum-aile5.js (iskelet) ---
  "fiz12-momentum-yapisma-hareketli-kolay": 12,  // iskelet 2026-12-06: sınıf = Maarif sınıfı; programda yoksa 0 yap, FİZ kodunu yoruma yaz
  "fiz12-momentum-yapisma-hareketli-acik": 12,  // iskelet 2026-12-06: sınıf = Maarif sınıfı; programda yoksa 0 yap, FİZ kodunu yoruma yaz
  "fiz12-momentum-itisme-kolay": 12,  // iskelet 2026-12-06: sınıf = Maarif sınıfı; programda yoksa 0 yap, FİZ kodunu yoruma yaz
  "fiz12-momentum-itisme-acik": 12,  // iskelet 2026-12-06: sınıf = Maarif sınıfı; programda yoksa 0 yap, FİZ kodunu yoruma yaz
  "fiz12-momentum-esnek-bilye-kolay": 12,  // iskelet 2026-12-06: sınıf = Maarif sınıfı; programda yoksa 0 yap, FİZ kodunu yoruma yaz
  "fiz12-momentum-esnek-bilye-acik": 12,  // iskelet 2026-12-06: sınıf = Maarif sınıfı; programda yoksa 0 yap, FİZ kodunu yoruma yaz
  // --- questions/fizik-aile4.js (iskelet) ---
  "fiz10-manyetizma-duz-tel-alan-kolay": 11,  // FİZ.11.2.5/11.2.6 (sınıf alanı 10 = TYT bankası)
  "fiz10-manyetizma-duz-tel-dunya-alani-zor": 11,  // FİZ.11.2.5/11.2.6 (sınıf alanı 10 = TYT bankası)
  "fiz10-manyetizma-bobin-alan-kolay": 11,  // FİZ.11.2.5/11.2.6 (sınıf alanı 10 = TYT bankası)
  "fiz10-manyetizma-bobin-alan-zor": 11,  // FİZ.11.2.5/11.2.6 (sınıf alanı 10 = TYT bankası)
  "fiz10-manyetizma-tel-kuvvet-kolay": 11,  // FİZ.11.2.5/11.2.6 (sınıf alanı 10 = TYT bankası)
  "fiz10-manyetizma-duz-tel-yazili": 11,  // FİZ.11.2.5/11.2.6 (sınıf alanı 10 = TYT bankası)
  "fiz10-manyetizma-bobin-yazili": 11,  // FİZ.11.2.5/11.2.6 (sınıf alanı 10 = TYT bankası)
  "fiz9-kuvvet-vagon-zinciri-zor": 11,  // FİZ.11.1.4 Newton yasaları (sınıf alanı 9 = TYT bankası)
  "fiz9-kuvvet-vagon-zinciri-yazili": 11,  // FİZ.11.1.4 Newton yasaları (sınıf alanı 9 = TYT bankası)
  "fiz9-kuvvet-iki-evre-zor": 11,  // FİZ.11.1.4 Newton yasaları (sınıf alanı 9 = TYT bankası)
  "fiz9-kuvvet-iki-evre-yazili": 11,  // FİZ.11.1.4 Newton yasaları (sınıf alanı 9 = TYT bankası)
  // --- questions/fizik-aile6.js (iskelet) ---
  "fiz9-basinc-yaz-prizma-yuzey": 9,  // FİZ.9.3.2 / 9.3.3 basınç (açık uçlu)
  "fiz9-basinc-yaz-sivi-derinlik": 9,  // FİZ.9.3.2 / 9.3.3 basınç (açık uçlu)
  "fiz9-basinc-yaz-hidrolik-is": 9,  // FİZ.9.3.2 / 9.3.3 basınç (açık uçlu)
  "fiz9-kaldirma-yaz-yuzen-blok": 9,  // FİZ.9.3.5 kaldırma kuvveti (açık uçlu)
  "fiz9-kaldirma-yaz-terazi-okuma": 9,  // FİZ.9.3.5 kaldırma kuvveti (açık uçlu)
  "fiz9-kaldirma-yaz-batirma-kuvveti": 9,  // FİZ.9.3.5 kaldırma kuvveti (açık uçlu)
  // --- questions/fizik-aile9.js (iskelet) ---
  "fiz11-elektrikalan-iki-yuk-net": 11,  // FİZ.11.2.2 elektrik alan
  "fiz11-elektrikalan-iki-yuk-ters": 11,  // FİZ.11.2.2 elektrik alan
  "fiz11-elektrikalan-denge-kuvvet": 11,  // FİZ.11.2.2 elektrik alan
  "fiz11-elektrikalan-denge-siddet": 11,  // FİZ.11.2.2 elektrik alan
  "fiz11-elektrikalan-ivme-kuvvet": 11,  // FİZ.11.2.2 elektrik alan
  "fiz11-elektrikalan-ivme-siddet": 11,  // FİZ.11.2.2 elektrik alan
  "fiz10-hareket-galilei-yol": 10,  // FİZ.10.1.2 sabit ivmeli hareket
  "fiz10-hareket-galilei-saniye-yolu": 10,  // FİZ.10.1.2 sabit ivmeli hareket
  "fiz10-hareket-xt-parabol-ivme": 10,  // FİZ.10.1.2 sabit ivmeli hareket
  "fiz10-hareket-xt-parabol-durma": 10,  // FİZ.10.1.2 sabit ivmeli hareket
  "fiz10-hareket-uzun-cisim-gecis": 10,  // FİZ.10.1.1 sabit hızlı hareket
  "fiz10-hareket-uzun-cisim-tunel": 10,  // FİZ.10.1.1 sabit hızlı hareket
  // --- questions/fizik-kutlecekim-yeni.js (iskelet) ---
  "fiz12-kc-cift-kuvvet": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kc-cift-uzaklik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kc-uc-cisim-net": 0,  // kütle çekim Maarif programında yok (AYT)
  "yazili-kc-cekim-kuvveti": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kc-kepler-hiz-oran": 0,  // kütle çekim Maarif programında yok (AYT)
  "yazili-kc-kepler-hiz": 0,  // kütle çekim Maarif programında yok (AYT)
  // --- questions/fizik-atis-yeni.js (iskelet) ---
  "fiz11-atis-iki-gecis-tepe-zamani": 11,  // FİZ.11.1.3 atışlar
  "fiz11-atis-iki-gecis-ilk-hiz": 11,  // FİZ.11.1.3 atışlar
  "fiz11-atis-iki-gecis-yukseklik": 11,  // FİZ.11.1.3 atışlar
  "yazili-atis-iki-gecis": 11,  // FİZ.11.1.3 atışlar
  "fiz11-atis-egik-ucus-suresi": 11,  // FİZ.11.1.3 atışlar (aile-22)
  "fiz11-atis-strobo-aralik": 11,  // FİZ.11.1.3 atışlar (aile-22)
  "fiz11-atis-es-zamanli-uzaklik": 11,  // FİZ.11.1.3 atışlar (aile-22)
  "fiz11-momentum-geri-tepme-kolay": 12,  // FİZ.12.1.4 momentumun korunumu: durgun sistemin ayrılması (aile-22)
  "fiz11-momentum-pt-egim-kolay": 12,  // FİZ.12.1.3 itme–momentum: p–t grafiğinin eğimi net kuvvet (aile-22)
  "fiz11-momentum-oran-kolay": 12,  // FİZ.12.1.3 momentum p = m·v, iki cismin oranı (aile-22)
  "fiz11-momentum-uc-parca-zor": 12,  // FİZ.12.1.4 momentumun korunumu, iki boyutta parçalanma (aile-22)
  "fiz11-momentum-carpisma-kayma-zor": 12,  // FİZ.12.1.4 çarpışmada korunum + sürtünmeli kayma (aile-22)
  "fiz11-momentum-ardisik-zor": 12,  // FİZ.12.1.4 ardışık etkileşimlerde korunum (aile-22)
  "fiz11-vektor-kosinus-orta": 9,  // FİZ.9.2.4 bileşke vektör, aralarında açı olan iki vektör (aile-22)
  "fiz11-vektor-izgara-bileske-orta": 9,  // FİZ.9.2.4 bileşke vektör, bileşenlerle (aile-22)
  "fiz11-vektor-hiz-degisim-orta": 9,  // FİZ.9.2.4 vektör farkı: hız değişimi (aile-22)
  "fiz11-atis-hiz-yonu-tan": 11,  // FİZ.11.1.3 atışlar
  "yazili-atis-hiz-yonu": 11,  // FİZ.11.1.3 atışlar
  // --- questions/fizik-elektrostatik-aile11.js (iskelet) ---
  "fiz11-coulomb-atomik-kolay": 11,  // FİZ.11.2.1 Coulomb yasası (Maarif 11; elektrik alan/potansiyel değil)
  "fiz11-coulomb-atomik-orta": 11,  // FİZ.11.2.1 Coulomb yasası (Maarif 11; elektrik alan/potansiyel değil)
  "fiz11-coulomb-yay-kolay": 11,  // FİZ.11.2.1 Coulomb yasası (Maarif 11; elektrik alan/potansiyel değil)
  "fiz11-coulomb-yay-orta": 11,  // FİZ.11.2.1 Coulomb yasası (Maarif 11; elektrik alan/potansiyel değil)
  "fiz11-coulomb-ivme-kolay": 11,  // FİZ.11.2.1 Coulomb yasası (Maarif 11; elektrik alan/potansiyel değil)
  "fiz11-coulomb-kose-orta": 11,  // FİZ.11.2.1 Coulomb yasası (Maarif 11; elektrik alan/potansiyel değil)
  // --- questions/fizik-momentum-aile11.js (iskelet) ---
  "fiz11-momentum-akis-kolay": 12,  // FİZ.12.1.3 itme–momentum (Maarif 12): sürekli akışın uyguladığı kuvvet
  "fiz11-momentum-akis-orta": 12,  // FİZ.12.1.3 itme–momentum (Maarif 12): sürekli akış, ters sorular
  "fiz11-momentum-sistem-kolay": 12,  // FİZ.12.1.4 momentumun korunumu (Maarif 12): sistemin toplam momentumu ve kütle merkezi hızı
  "fiz11-momentum-sistem-orta": 12,  // FİZ.12.1.4 momentumun korunumu (Maarif 12): toplam momentum / kütle merkezi, ters sorular
  "fiz11-momentum-kinetik-kolay": 12,  // FİZ.12.1.3 momentum ile kinetik enerji ilişkisi (Maarif 12)
  // --- questions/fizik-aile12.js (K14 parti 9, aile-12) ---
  "fiz11-kuvvet-surtunme-kinetik-kolay": 11,  // FİZ.11.1.6–7 kinetik sürtünme kuvveti f = μN (aile-12)
  "yazili-kuvvet-surtunme-ivme": 11,  // FİZ.11.1.6–7 kinetik sürtünme, net kuvvet ve ivme (açık uçlu)
  "fiz11-kuvvet-etki-tepki-ivme-kolay": 11,  // FİZ.11.1.4 Newton'un 3. yasası, etki-tepki çifti
  "fiz11-kuvvet-hiz-zaman-kolay": 11,  // FİZ.11.1.4–5 Newton'un ikinci yasası: net kuvvet, ivme, hız ve yol
  "fiz11-kuvvet-egik-denge-kolay": 11,  // FİZ.11.1.4–5 eğik düzlemde denge, ağırlığın bileşenleri
  "yazili-kuvvet-egik-denge-tutma": 11,  // FİZ.11.1.4–5 eğik düzlemde denge ve ivme (açık uçlu)
  "fiz9-madde-kutle-geometri-kolay": 0,  // Özkütle ve hacimden kütle: Maarif fizik programında yok (TYT)
  "yazili-madde-kutle-geometri-bilesik": 0,  // Özkütle, hacim ve kütle (açık uçlu): Maarif fizik programında yok (TYT)
  "fiz9-madde-silindir-cisim-kolay": 0,  // Özkütle, hacim ölçme: Maarif fizik programında yok (TYT)
  "fiz9-madde-buz-su-hacim-kolay": 0,  // Hal değişiminde özkütle ve hacim: Maarif fizik programında yok (TYT)
  "fiz9-madde-kap-sivi-kutle-kolay": 0,  // Özkütle ve kütle (terazi): Maarif fizik programında yok (TYT)
  "yazili-madde-silindir-cisim-ozkutle": 0,  // Özkütle, hacim ölçme (açık uçlu): Maarif fizik programında yok (TYT)
  // --- questions/fizik-aile13-tork.js (iskelet) ---
  "fiz12-tork-kutle-merkezi-acik": 12,  // FİZ.12.1.2 kütle merkezi
  "fiz12-tork-makara-ip-acik": 12,  // FİZ.12.1.5 eylemsizlik momenti (+ FİZ.12.1.1 tork)
  "fiz12-tork-acisal-momentum-acik": 12,  // FİZ.12.1.6 açısal momentumun korunumu
  // --- questions/fizik-aile13-bhh.js (iskelet) ---
  "fiz12-bhh-sarkac-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-yatay-yay-enerji-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-xt-denklem-acik": 0,  // BHH Maarif'te yok (AYT)
  // --- questions/fizik-aile13-modern.js (iskelet) ---
  "fiz12-modern-iki-metal-acik": 12,  // FİZ.12.4.2
  "fiz12-modern-foton-akim-acik": 12,  // FİZ.12.4.2
  "fiz12-modern-kara-cisim-wien-acik": 12,  // FİZ.12.4.1 Planck / kara cisim ışıması
  // --- questions/fizik-aile13-atom.js (iskelet) ---
  "fiz12-atom-hidrojen-bohr-acik": 12,  // FİZ.12.4.7 Bohr atom modeli (hidrojenimsi, h·c)
  "fiz12-atom-yari-omur-acik": 0,  // Yarı ömür Maarif 12.sınıfta yok (AYT; fiz12-yari-omur ile aynı)
  "fiz12-atom-fisyon-fuzyon-acik": 12,  // FİZ.12.4.8 Nükleer enerji (kütle kusuru, fisyon/füzyon)
  // --- questions/fizik-aile14.js (iskelet) ---
  "fiz10-kure-dokunma-sonra-topraklama": 0,  // elektriklenme Maarif programında yok (TYT)
  "fiz10-kure-topraklama-uc-adim": 0,  // elektriklenme Maarif programında yok (TYT)
  "yazili-kure-topraklama-dokunma-dizisi": 0,  // elektriklenme Maarif programında yok (TYT)
  "fiz10-etki-ayrilan-kure-dokunma": 0,  // etki ile elektriklenme Maarif programında yok (TYT)
  "fiz10-etki-ayirma-iki-asamali": 0,  // etki ile elektriklenme Maarif programında yok (TYT)
  "yazili-etki-ayirma-yuk-dagilimi": 0,  // etki ile elektriklenme Maarif programında yok (TYT)
  "fiz10-kure-dokunma-elektron-gecisi": 0,  // elektriklenme Maarif programında yok (TYT)
  "fiz10-kure-elektron-gecisi-iki-adim": 0,  // elektriklenme Maarif programında yok (TYT)
  "yazili-kure-elektron-sayisi-dokunma-topraklama": 0,  // elektriklenme Maarif programında yok (TYT)
  "yazili-isi-isitici-su-kaynama-buharlasma": 9,  // FİZ.9.4.3
  "yazili-isi-sicak-metal-soguk-su-denge": 9,  // FİZ.9.4.4
  "yazili-isi-ayni-isi-iki-cisim-ic-enerji": 9,  // FİZ.9.4.1
  // --- questions/fizik-aile15-bhh.js (iskelet) ---
  "fiz12-bhh-yay-enerji-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-sarkac-acisal-frekans-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-xt-denklem-kolay": 0,  // BHH Maarif'te yok (AYT)
  // --- questions/fizik-aile15-modern.js (iskelet) ---
  "fiz12-modern-iki-metal-kolay": 12,  // FİZ.12.4.2
  "fiz12-modern-foton-akim-kolay": 12,  // FİZ.12.4.2
  "fiz12-modern-wien-kolay": 12,  // FİZ.12.4.1
  // --- questions/fizik-aile15-cembersel.js (iskelet) ---
  "fiz12-cembersel-acisal-hiz-kolay": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri (Maarif 11)
  "fiz12-cembersel-merkezcil-ivme-kolay": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri (Maarif 11)
  "fiz12-cembersel-eksen-orani-kolay": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri (Maarif 11)
  // --- questions/fizik-aile15-tork.js (iskelet) ---
  "fiz12-tork-kutle-merkezi-kolay": 12,  // FİZ.12.1.2 kütle merkezi
  "fiz12-tork-donme-dinamigi-kolay": 12,  // FİZ.12.1.5 eylemsizlik momenti (+ FİZ.12.1.1 tork)
  "fiz12-tork-acisal-momentum-kolay": 12,  // FİZ.12.1.6 açısal momentum
  // --- questions/fizik-aile16-kaldirma.js (iskelet) ---
  "fiz10-kaldirma-terazi-okuma": 9,  // FİZ.9.3.5 kaldırma kuvvetinin kap tabanına/terazi okumasına yansıması
  "yazili-kaldirma-terazi-dinamometre": 9,  // FİZ.9.3.5 kaldırma kuvveti, dinamometre ve terazi okuması
  "fiz10-kaldirma-tasirma-olcum": 9,  // FİZ.9.3.5 taşırma kabı, yer değiştiren sıvı (Arşimet ilkesi)
  "yazili-kaldirma-tasirma-yuzer-batar": 9,  // FİZ.9.3.5 yüzen, askıda kalan ve batan cisim; taşan sıvı
  "fiz10-kaldirma-seviye-yukselmesi": 9,  // FİZ.9.3.5 yer değiştiren sıvı hacmi ve kaptaki seviye
  "yazili-kaldirma-seviye-basinc": 9,  // FİZ.9.3.6 sıvı seviyesi, basınç ve kaldırma kuvveti
  // --- questions/fizik-aile16-basinc.js (iskelet) ---
  "fiz10-basinc-atmosfer-kuvvet": 9,  // FİZ.9.3.4 açık hava basıncının yüzeye uyguladığı kuvvet
  "yazili-basinc-atmosfer-net-kuvvet": 9,  // FİZ.9.3.4 yüzeyin iki yanındaki basınç farkı ve net kuvvet
  "fiz10-basinc-piston-gaz": 9,  // FİZ.9.3.4 pistonla kapatılmış gazın basıncı
  "yazili-basinc-piston-gaz-denge": 9,  // FİZ.9.3.4 pistonlu kapta gaz basıncı ve denge
  "fiz10-basinc-derinlik-grafik": 9,  // FİZ.9.3.2 basınç–derinlik grafiği
  "yazili-basinc-derinlik-grafik-sivilar": 9,  // FİZ.9.3.2 iki sıvının basınç–derinlik grafiği
  // --- questions/fizik-vektor-k14.js (iskelet) ---
  "fiz9-vektor-gidis-donus-yer-degistirme": 9,  // FİZ.9.2.6 yer değiştirme
  "fiz9-vektor-bileske-olabilecek-deger": 9,  // FİZ.9.2.4 bileşkenin aralığı
  "fiz9-vektor-denge-bilinmeyen-kuvvet": 9,  // FİZ.9.2.3 aynı doğrultuda denge
  "fiz9-vektor-bileske-yon-aci": 9,  // FİZ.9.2.4 bileşke yönü
  "fiz9-vektor-denge-bozulma": 9,  // FİZ.9.2.4 dengede kuvvet değişimi
  "fiz9-vektor-egik-kuvvet-denge": 9,  // FİZ.9.2.4 bileşenlere ayırma + denge
  // --- questions/fizik-kaldirma-k14.js (iskelet) ---
  "fiz9-kaldirma-tasan-sivi-kutlesi": 9,  // FİZ.9.3.6 taşan sıvı
  "fiz9-kaldirma-dinamometre-hacim": 9,  // FİZ.9.3.5 dinamometreyle kaldırma
  "fiz9-kaldirma-batik-hacim-degisim": 9,  // FİZ.9.3.5 kaldırmayı etkileyenler
  "fiz9-kaldirma-ici-bos-cisim": 9,  // FİZ.9.3.5 yüzme/askıda
  "fiz9-kaldirma-serbest-birakilan-ivme": 9,  // FİZ.9.3.6 kaldırma ve net kuvvet
  "fiz9-kaldirma-dinamometre-derinlik-grafigi": 9,  // FİZ.9.3.5 derinlik grafiği
  // --- questions/fizik-aile18-sarkac.js (iskelet) ---
  "fiz11-enerji-sarkac-orta": 12,  // FİZ.12.2.5 enerjinin korunumu (ailesi enerji-sarkac 12'de) (15 Ara yeniden dağıtım)
  "fiz11-enerji-sarkac-zor": 12,  // FİZ.12.2.5 enerjinin korunumu + FİZ.11.1.10 (Maarif 11'de enerji yok) (15 Ara yeniden dağıtım)
  // --- questions/fizik-aile18-dusey-yay.js (iskelet) ---
  "fiz11-enerji-dusey-yay-orta": 12,  // --maarif elle verildi (2026-12-07)
  "fiz11-enerji-dusey-yay-zor": 12,  // --maarif elle verildi (2026-12-07)
  // --- questions/fizik-aile18-batma.js (iskelet) ---
  "fiz11-enerji-batma-orta": 12,  // --maarif elle verildi (2026-12-07)
  "fiz11-enerji-batma-zor": 12,  // --maarif elle verildi (2026-12-07)
  // --- questions/fizik-aile18-tork-destek.js (iskelet) ---
  "fiz11-tork-iki-destek-orta": 12,  // --maarif elle verildi (2026-12-07)
  "fiz11-tork-iki-destek-zor": 12,  // --maarif elle verildi (2026-12-07)
  // --- questions/fizik-aile18-tork-cubuk.js (iskelet) ---
  "fiz11-tork-agir-cubuk-orta": 12,  // --maarif elle verildi (2026-12-07)
  "fiz11-tork-agir-cubuk-zor": 12,  // --maarif elle verildi (2026-12-07)
  // --- questions/fizik-aile18-tork-merdiven.js (iskelet) ---
  "fiz11-tork-merdiven-orta": 12,  // --maarif elle verildi (2026-12-07)
  "fiz11-tork-merdiven-zor": 12,  // --maarif elle verildi (2026-12-07)
  // --- aile-21 (K14 p18, #27): 10. sınıf hareket ---
  "fiz10-hareket-ortalama-surat-kolay": 9,  // FİZ.9.2.6 ortalama sürat (fiz9-hareket-esit-yol-ortalama-surat-zor gibi) (15 Ara yeniden dağıtım)
  "fiz10-hareket-ortalama-ters-orta": 9,  // FİZ.9.2.6 ortalama sürat (fiz9-hareket-esit-yol-ortalama-surat-zor gibi) (15 Ara yeniden dağıtım)
  "fiz10-hareket-vt-egim-kolay": 10,  // FİZ.10.1.3 hız–zaman grafiğinin eğimi
  "fiz10-hareket-vt-egim-ters-orta": 10,  // FİZ.10.1.3 hız–zaman grafiğinin eğimi
  "fiz10-hareket-isaretli-hiz-kolay": 10,  // FİZ.10.1.2 sabit ivmeli hareket
  "fiz10-hareket-donus-ani-orta": 10,  // FİZ.10.1.2 sabit ivmeli hareket
  // --- aile-21 (K14 p18, #27): 10. sınıf kaldırma orta ---
  "fiz10-kaldirma-terazi-ters-orta": 9,  // FİZ.9.3.5 kaldırma kuvvetinin terazi okumasına yansıması (ters)
  "fiz10-kaldirma-tasirma-ters-orta": 9,  // FİZ.9.3.5 taşan sıvı ve kaldırma kuvveti (ters)
  "fiz10-kaldirma-seviye-ters-orta": 9,  // FİZ.9.3.5 yer değiştiren sıvı hacmi ve kaptaki seviye (ters)
  "fiz10-manyetizma-iki-tel-net-kolay": 11,      // FİZ.11.2.5 iki düz telin bileşke manyetik alanı
  "fiz10-manyetizma-tel-oran-kolay": 11,         // FİZ.11.2.5 düz telde B ∝ I / r (oran)
  "fiz10-manyetizma-bobin-oran-kolay": 11,       // FİZ.11.2.6 bobin içinde B = μ₀·N·I / L (oran)
  "fiz9-kuvvet-hiz-degisim-orta": 11,     // FİZ.11.1.4 Newton yasaları (sınıf alanı 9 = TYT bankası)
  "fiz9-kuvvet-birlesik-kutle-orta": 11,  // FİZ.11.1.4 Newton yasaları (sınıf alanı 9 = TYT bankası)
  "fiz9-kuvvet-sabit-hiz-orta": 11,       // FİZ.11.1.4 Newton yasaları (sınıf alanı 9 = TYT bankası)
  "fiz9-kuvvet-ust-uste-blok-zor": 11,    // FİZ.11.1.4 Newton yasaları (sınıf alanı 9 = TYT bankası)
  "fiz9-kuvvet-iki-deney-zor": 11,        // FİZ.11.1.4 Newton yasaları (sınıf alanı 9 = TYT bankası)
  "fiz9-kuvvet-ip-kopma-zor": 11,         // FİZ.11.1.4 Newton yasaları (sınıf alanı 9 = TYT bankası)
  "fiz9-basinc-sivi-fark-orta": 9,       // FİZ.9.3.2 sıvı basıncı: iki nokta arasındaki fark
  "fiz9-basinc-seviye-artis-orta": 9,    // FİZ.9.3.2 sıvı basıncı: eklenen hacim ve seviye artışı
  "fiz9-basinc-mutlak-orta": 9,          // FİZ.9.3.2 / 9.3.3 açık hava basıncı ve sıvı basıncı
  "fiz10-elektrik-yuk-akim-kolay": 10,     // FİZ.10.3.1 elektrik akımı, yük ve süre
  "fiz10-elektrik-tel-direnc-kolay": 10,   // FİZ.10.3.2 iletkenin direnci (boy, kesit, özdirenç)
  "fiz10-elektrik-esdeger-kolay": 10,      // FİZ.10.3.3 seri/paralel bağlamada eşdeğer direnç
  "fiz10-basinc-manometre-zor": 9,          // FİZ.9.3.4 açık hava basıncı, manometre (sınıf alanı 10 = TYT bankası)
  "fiz10-basinc-akis-debi-zor": 9,          // FİZ.9.3.7 akışkanlarda süreklilik
  "fiz10-basinc-sutun-barometre-zor": 9,    // FİZ.9.3.4 Torricelli deneyi ve sıvı sütunu
  "fiz11-kuvvet-bileske-ivme-kolay": 11,  // FİZ.11.1.4–5 bileşke kuvvet ve Newton'un ikinci yasası
  "fiz11-kuvvet-grafik-newton-kolay": 11,  // FİZ.11.1.4–5 F–a ve v–t grafiklerinden kütle, net kuvvet, μ
  "fiz11-kuvvet-masa-makara-kolay": 11,  // FİZ.11.1.4–7 masa üstünde blok ve makaradan sarkan cisim
  "fiz9-madde-oyuk-cisim-kolay": 0,  // Oyuk cisimde özkütle ve hacim: Maarif fizik programında yok (TYT)
  "fiz9-madde-dayaniklilik-oran-kolay": 0,  // Dayanıklılık (kesit/hacim): Maarif fizik programında yok (TYT)
  "fiz9-madde-esit-kutle-hacim-kolay": 0,  // Aynı kütle/hacimde özkütle karşılaştırması: Maarif fizik programında yok (TYT)
  "fiz10-kaldirma-net-kuvvet-kolay": 9,  // FİZ.9.3.6 kaldırma kuvveti: sıvıda bırakılan cismin net kuvveti
  "fiz10-kaldirma-sivi-karsilastirma-kolay": 9,  // FİZ.9.3.6 yüzen cisimle sıvı özkütlesi karşılaştırma
  "fiz10-kaldirma-ip-gerilme-kolay": 9,  // FİZ.9.3.6 kaldırma kuvveti ve ip gerilmesi
  "fiz9-vektor-yol-yer-degistirme-kolay": 9,  // FİZ.9.2.6 alınan yol ve yer değiştirme
  "fiz9-vektor-bilesen-toplam-kolay": 9,  // FİZ.9.2.4 bileşenleri verilen vektörlerin toplamı
  "fiz9-vektor-bileske-sinir-kolay": 9,  // FİZ.9.2.4 bileşkenin en büyük ve en küçük değeri
  "fiz9-vektor-cokgen-toplam-zor": 9,  // FİZ.9.2.4 çokgen üzerinde vektör toplamı
  "fiz9-vektor-dogrultu-sart-zor": 9,  // FİZ.9.2.4 bileşenlere ayırma, bileşkenin doğrultusu
  "fiz9-vektor-hiz-degisim-zor": 9,  // FİZ.9.2.5 vektörlerin farkı (hız değişimi)
  "fiz11-hareket-yavaslama-kolay": 10,  // FİZ.10.1.3 düzgün yavaşlayan hareket
  "fiz11-hareket-serbest-dusme-sure-kolay": 11,  // serbest düşme (11. sınıf atışlar ünitesi)
  "fiz11-hareket-at-grafik-kolay": 10,  // FİZ.10.1.3 ivme–zaman grafiği
  "fiz10-basinc-hidrolik-kolay": 9,  // FİZ.9.3.3 Pascal ilkesi, hidrolik sistemler
  "fiz10-basinc-sivi-kuvvet-kolay": 9,  // FİZ.9.3.2 sıvı basıncı ve yüzeye etki eden kuvvet
  "fiz10-basinc-birim-sutun-kolay": 9,  // FİZ.9.3.4 basınç birimleri, barometre sütunları
  "fiz9-basinc-kademeli-kap-zor": 9,     // FİZ.9.3.2 sıvı basıncı (kap biçimi, taban kuvveti)
  "fiz9-basinc-u-boru-seviye-zor": 9,    // FİZ.9.3.2 sıvı basıncı (U borusu, seviye değişimi)
  "fiz9-basinc-birlesik-musluk-zor": 9,  // FİZ.9.3.2 sıvı basıncı (birleşik kaplar)
  "fiz9-kuvvet-denge-bilinmeyen-kolay": 11,   // FİZ.11.1.4 Newton yasaları (sınıf alanı 9 = TYT bankası)
  "fiz9-kuvvet-tepki-yuzey-kolay": 11,        // FİZ.11.1.4 Newton yasaları (sınıf alanı 9 = TYT bankası)
  "fiz9-kuvvet-statik-surtunme-kolay": 11,    // FİZ.11.1.4 Newton yasaları (sınıf alanı 9 = TYT bankası)
  "fiz11-enerji-makara-iki-cisim-zor": 12,  // FİZ.12.2.5 enerjinin dönüşümü ve korunumu (Maarif 11'de enerji yok) (15 Ara yeniden dağıtım)
  "fiz11-enerji-egik-cikis-donus-zor": 12,  // FİZ.12.2.4 sürtünme kuvvetinin işi (Maarif 11'de enerji yok) (15 Ara yeniden dağıtım)
  "fiz11-enerji-zincir-masa-zor": 12,  // FİZ.12.2.5 enerjinin dönüşümü ve korunumu (Maarif 11'de enerji yok) (15 Ara yeniden dağıtım)
  "fiz10-hareket-ardisik-aralik-zor": 10,      // FİZ.10.1.3
  "fiz10-hareket-durak-arasi-en-kisa-zor": 10, // FİZ.10.1.3
  "fiz10-hareket-orta-nokta-hiz-zor": 10,      // FİZ.10.1.3
  "fiz10-elektrik-en-buyuk-guc-zor": 10,       // FİZ.10.3.5
  "fiz10-elektrik-kisa-devre-zor": 10,         // FİZ.10.3.4 / 10.3.5
  "fiz10-elektrik-kopru-dengesi-zor": 10,      // FİZ.10.3.4
  "fiz9-kaldirma-yuzmeye-baslama-zor": 9,      // FİZ.9.3.6
  "fiz9-kaldirma-iki-maddeli-cisim-zor": 9,    // FİZ.9.3.6
  "fiz9-kaldirma-taban-tepki-zor": 9,          // FİZ.9.3.6
  // --- aile96 (#96) ---
  "fiz11-coulomb-dielektrik-ortam-zor": 11,    // FİZ.11.2.1 Coulomb kuvveti (ortam etkisi)
  "fiz11-coulomb-simetrik-dizilim-zor": 11,    // FİZ.11.2.1 Coulomb kuvveti (bileşke)
  "fiz11-atis-egik-duzleme-yatay-atis-zor": 11, // FİZ.11.1.3 atışlar
  "fiz11-atis-ruzgar-ivmeli-zor": 11,          // FİZ.11.1.3 atışlar
  "fiz11-kuvvet-acili-cekme-kolay": 11,        // FİZ.11.1.4 Newton'un hareket yasaları
  "fiz11-kuvvet-limit-hiz-kolay": 11,          // FİZ.11.1.4 Newton'un hareket yasaları (hava direnci)
  // --- aile97 (#103) ---
  "fiz10-optik-gunes-golge-boy-kolay": 11,       // FİZ.11.3.1 ışığın doğrusal yayılması, gölge
  "fiz10-optik-sinir-acisi-kolay": 11,           // FİZ.11.3.5 kırılma, sınır açısı
  "fiz11-hareket-xt-parabol-kolay": 10,          // FİZ.10.1.3 sabit ivmeli hareket grafikleri
  "fiz11-hareket-ivmeli-uzun-cisim-kolay": 10,   // FİZ.10.1.3 sabit ivmeli hareket
  "fiz9-madde-kilcal-yukselme-kolay": 0,         // kılcallık Maarif'te yok (TYT)
  "fiz9-madde-gaz-ozkutle-degisim-kolay": 0,     // Özkütle (sabit kütleli gaz): Maarif fizik programında yok (TYT)
  // --- aile98 (#105) ---
  "fiz10-basinc-u-boru-iki-sivi-kolay": 9,       // FİZ.9.3.2 sıvı basıncı, birleşik kaplar
  "fiz10-basinc-yan-yuzey-kuvvet-kolay": 9,      // FİZ.9.3.2 sıvı basıncı ve yüzeye etki eden kuvvet
  "fiz10-kaldirma-duba-yuk-batma-kolay": 9,      // FİZ.9.3.5 yüzme şartı, batan hacim
  "fiz10-kaldirma-kuvvet-hacim-grafik-kolay": 9, // FİZ.9.3.5 kaldırma kuvveti ile batan hacim ilişkisi
  "fiz9-bilim-yuzde-hata-kolay": 0,              // yüzde hata/belirsizlik Maarif fizik programında yok (TYT)
  "fiz9-bilim-bilimsel-gosterim-us-kolay": 9,    // FİZ.9.2.1 SI birimleri, ön ekler ve dönüşüm
  // --- aile99 (#109) ---
  "fiz9-kuvvet-yay-uzama-kolay": 0,                  // Hooke yasası Maarif fizik programında ayrı kazanım değil (TYT)
  "fiz9-kuvvet-dinamometre-seri-paralel-kolay": 0,   // dinamometre bağlama (TYT)
  "fiz10-elektrik-isitici-seri-paralel-sure-zor": 10, // FİZ.10.3.x direnç bağlama, elektrik enerjisi ve güç
  "fiz10-elektrik-tel-kesme-demet-zor": 10,          // FİZ.10.3.x direnç ve direnç bağlama
  "fiz10-enerji-baraj-santral-guc-zor": 10,          // FİZ.10.2.x enerji dönüşümleri, güç ve verim
  "fiz10-enerji-verim-zinciri-zor": 10,              // FİZ.10.2.x verim
  // --- aile105 (#175) ---
  "yazili-optik-acili-aynalar-goruntu-sayisi": 11,   // FİZ.11.3.2 düzlem aynalar, açılı aynalarda görüntü (sınıf alanı 10)
  "yazili-optik-tam-golge-yari-golge": 0,            // tam gölge / yarı gölge Maarif programında yok (TYT)
  "yazili-optik-tumsek-ayna-genis-gorus": 11,        // FİZ.11.3.4 küresel aynalarda görüntü (sınıf alanı 10)
  "yazili-optik-kirilma-indisi-isik-hizi": 11,       // FİZ.11.3.5 ışığın kırılması, kırılma indisi (sınıf alanı 10)
  // --- aile106 (#182) ---
  "yazili-manyetizma-paralel-tel-kuvvet": 11,        // FİZ.11.2.8 paralel akımlı teller arası manyetik kuvvet (sınıf alanı 10)
  // --- questions/fizik-elektrostatik-aile27.js (iskelet) ---
  "fiz11-elektrostatik-levha-hiz-orta": 0,  // --maarif elle verildi (2026-12-13); _maarif.js ile doğrula, FİZ kodunu buraya yaz
  "fiz11-elektrostatik-levha-iki-bolge-zor": 0,
  "fiz11-elektrostatik-pot-enerji-orta": 0,        // potansiyel enerji programda yok (AYT)
  "fiz11-elektrostatik-sigac-esdeger-orta": 0,      // sığaç programda yok (AYT)
  "fiz11-elektrostatik-sigac-yuk-paylasim-zor": 0, // sığaç programda yok (AYT)
  "fiz11-elektrostatik-pot-enerji-serbest-zor": 0, // potansiyel enerji programda yok (AYT)  // --maarif elle verildi (2026-12-13); _maarif.js ile doğrula, FİZ kodunu buraya yaz
  // --- questions/fizik-hareket-kavram.js (aile-19) ---
  "fiz9-hareket-esit-yol-ortalama-surat-zor": 9,  // FİZ.9.2.6 ortalama sürat
  // --- questions/fizik-hareket-kavram.js (aile-19) ---
  "fiz9-hareket-dik-rota-ortalama-hiz-zor": 9,  // FİZ.9.2.6 yer değiştirme, ortalama hız
  // --- questions/fizik-hareket-kavram.js (aile-19) ---
  "fiz9-hareket-etap-ortalama-surat-zor": 9,  // FİZ.9.2.6 ortalama sürat (etaplı)
  // --- questions/fizik-basinc-gel.js (iskelet) ---
  "fiz9-basinc-sivi-dogrudan-kolay": 9,  // FİZ.9.3.2 durgun sıvılarda basınç
  "fiz9-basinc-acik-hava-torricelli-kolay": 9,  // FİZ.9.3.4 açık hava basıncı
  "fiz9-basinc-pascal-hidrolik-kolay": 9,  // FİZ.9.3.3 sıvılarda basıncın kullanıldığı hidrolik sistemler (Pascal)
  // --- questions/fizik-optik-gel2.js (iskelet) ---
  "fiz10-optik-duzlem-ayna-uzaklik-kolay": 11,  // FİZ.11.3.2 düzlem aynalar (sınıf alanı 10 = TYT bankası)
  "fiz10-optik-mercek-formul-kolay": 11,  // FİZ.11.3.10 mercekte görüntü (sınıf alanı 10 = TYT bankası)
  "fiz10-optik-kirilma-indisi-kolay": 11,  // FİZ.11.3.5/11.3.6 saydam ortamda ışık, görünür derinlik (sınıf alanı 10 = TYT bankası)
  // --- questions/fizik-manyetizma-tyt-gel.js (iskelet) ---
  "fiz10-manyetizma-tel-denge-zor": 11,  // FİZ.11.2.8 akımlı tele etkiyen kuvvet (sınıf alanı 10 = TYT bankası)
  "fiz10-manyetizma-halka-merkez-zor": 11,  // FİZ.11.2.6 akım makarasının merkez alanı (sınıf alanı 10 = TYT bankası)
  "fiz10-manyetizma-iki-tel-kuvvet-zor": 11,  // FİZ.11.2.5/11.2.8 paralel akımlı teller arası kuvvet (sınıf alanı 10 = TYT bankası)
  // --- aile-20 (#23) ---
  "fiz11-vektor-yol-yer-degistirme-2b": 9,  // FİZ.9.2.4 vektörlerin toplanması
  "fiz11-vektor-dik-kuvvet-ivme": 11,  // FİZ.11.1.4 Newton yasaları + vektör toplama
  "fiz11-manyetizma-manyetik-aki": 11,  // FİZ.11.2.10 manyetik akıya etki eden etmenler
  "fiz11-manyetizma-hareketli-iletken-emk": 11,  // FİZ.11.2.11 indüksiyon gerilimi
  "fiz11-manyetizma-faraday-ortalama-emk": 11,  // FİZ.11.2.11 indüksiyon gerilimi
  "fiz11-vektor-aci-kuvvet-yer-degistirme": 11,  // FİZ.11.1.4 Newton yasaları + vektör toplama
  "fiz11-vektor-ortalama-hiz-vektoru": 9,  // FİZ.9.2.6 hareketin temel kavramları (yer değiştirme, hız)
  "fiz11-vektor-dorduncu-kuvvet-denge": 11,  // FİZ.11.1.5 serbest cisim diyagramı, denge
  "fiz10-dalga-iki-ip-gecis-suresi": 10,  // FİZ.10.4.4 yayılma süratini etkileyen etmenler
  "fiz10-dalga-legen-kirilma-sure": 10,  // FİZ.10.4.5 su dalgalarında kırılma
  "fiz10-dalga-tepe-sayimi-hiz": 10,  // FİZ.10.4.2 dalgaların temel kavramları
  "fiz11-bagil-hiz-dik-yonler": 0,  // bağıl hız: Maarif programında yok (fiz11-bagil-hiz gibi)
  // --- questions/fizik-p31.js (K14 parti 21) ---
  "fiz10-manyetizma-duz-tel-ters-orta": 11,  // FİZ.11.2.5 düz telin manyetik alanı (ters soru)
  "fiz10-manyetizma-bobin-ters-orta": 11,  // FİZ.11.2.6 akım makarasının alanı (ters soru)
  "fiz10-manyetizma-tel-kuvvet-ters-orta": 11,  // FİZ.11.2.8 manyetik alanda tele etki eden kuvvet (ters soru)
  "fiz10-elektrostatik-yuk-kuantumu-kolay": 0,  // elektriklenme Maarif programında yok (TYT)
  "fiz10-elektrostatik-yuk-korunumu-kolay": 0,  // elektriklenme Maarif programında yok (TYT)
  "fiz10-elektrostatik-ozdes-kure-ortak-kolay": 0,  // elektriklenme Maarif programında yok (TYT)
  "fiz9-isi-ozisi-q-kolay": 9,  // FİZ.9.4.2 ısı, öz ısı, ısı sığası ve sıcaklık farkı
  "fiz9-isi-hal-degisimi-q-kolay": 9,  // FİZ.9.4.3 hâl değiştirme ısısı
  "fiz9-isi-sicaklik-olcegi-kolay": 9,  // FİZ.9.4.1 sıcaklık ölçekleri (ısı ve sıcaklık)
  "fiz9-hareket-sabit-surat-kolay": 9,  // FİZ.9.2.6 sürat, yol, süre (sabit sürat)
  "fiz9-hareket-konum-zaman-grafik-kolay": 9,  // FİZ.9.2.6 konum–zaman grafiği ve sürat
  "fiz9-hareket-konum-tablo-kolay": 9,  // FİZ.9.2.6 konum–zaman tablosu ve sürat
  // --- questions/fizik-p32.js (K14 parti 22, #32) ---
  "fiz11-coulomb-oran-kolay": 11,  // FİZ.11.2.1 Coulomb yasası
  "fiz11-coulomb-temas-kolay": 11,  // FİZ.11.2.1 Coulomb yasası
  "fiz11-coulomb-uc-yuk-kolay": 11,  // FİZ.11.2.1 Coulomb yasası
  "fiz11-enerji-guc-kolay": 10,  // FİZ.10.2.2 iş, enerji ve güç
  "fiz11-enerji-verim-kolay": 12,  // FİZ.12.2.6 mekanik sistemlerin verimi
  "fiz11-enerji-yay-grafik-kolay": 12,  // FİZ.12.2.3 yayın esneklik potansiyel enerjisi / FİZ.10.2.1 kuvvet–yer değiştirme grafiği
  "fiz11-tork-acili-kuvvet-kolay": 12,  // FİZ.12.1.1 torkun matematiksel modeli
  "fiz11-tork-net-kolay": 12,  // FİZ.12.1.1 net tork
  "fiz11-tork-kuvvet-cifti-kolay": 12,  // FİZ.12.1.1 kuvvet çiftinin torku
  "fiz11-elektrikalan-oran-kolay": 11,  // FİZ.11.2.2 elektrik alan
  "fiz11-elektrikalan-dik-bilesen-kolay": 11,  // FİZ.11.2.2 elektrik alan
  "fiz11-elektrikalan-test-yuku-kolay": 11,  // FİZ.11.2.2 elektrik alan
  "fiz12-atom-yari-omur-kolay": 0,  // Yarı ömür Maarif 12.sınıfta yok (AYT; aile açık uçlusuyla aynı)
  "fiz12-atom-yari-omur-zor": 0,  // Yarı ömür Maarif 12.sınıfta yok (AYT; aile açık uçlusuyla aynı)
  "fiz12-atom-hidrojen-bohr-kolay": 12,  // FİZ.12.4.7 Bohr atom modeli
  "fiz12-atom-hidrojen-bohr-zor": 12,  // FİZ.12.4.7 Bohr atom modeli
  "fiz12-atom-nukleer-enerji-kolay": 12,  // FİZ.12.4.8 Nükleer enerji / tepkimeler
  "fiz12-atom-nukleer-enerji-zor": 12,  // FİZ.12.4.8 Nükleer enerji / tepkimeler
  "fiz12-momentum-itisme-orta": 12,  // FİZ.12.1.4 Momentumun korunumu
  "fiz12-momentum-itisme-zor": 12,  // FİZ.12.1.4 Momentumun korunumu
  "fiz12-momentum-yapisma-hareketli-orta": 12,  // FİZ.12.1.4 Momentumun korunumu
  "fiz12-momentum-yapisma-hareketli-zor": 12,  // FİZ.12.1.4 Momentumun korunumu
  "fiz12-momentum-esnek-bilye-orta": 12,  // FİZ.12.1.4 Momentumun korunumu
  "fiz12-momentum-esnek-bilye-zor": 12,  // FİZ.12.1.4 Momentumun korunumu
  // --- aile36 ---
  "fiz11-vektor-cikarma-izgara-kolay": 9,  // FİZ.9.2.4 Vektörlerin toplanması / bileşenleri (vektör farkı)
  "fiz11-vektor-bilesen-pisagor-kolay": 9,  // FİZ.9.2.4 Bileşenlerine ayırma
  "fiz11-vektor-cember-yer-degistirme-kolay": 9,  // FİZ.9.2.6 Yer değiştirme ve yol
  "fiz11-atis-tamamlayici-aci-kolay": 11,  // FİZ.11.1.3 İki boyutta sabit ivmeli hareket
  "fiz11-atis-tepe-yuksekligi-ucus-suresi-kolay": 11,  // FİZ.11.1.3
  "fiz11-atis-tepe-kinetik-enerji-kolay": 11,  // FİZ.11.1.3
  "fiz11-manyetizma-trafo-gerilim-kolay": 11,  // FİZ.11.2.13 Transformatör
  "fiz11-manyetizma-jenerator-emk-kolay": 11,  // FİZ.11.2.12 Alternatif akım (dönen çerçeve)
  "fiz11-manyetizma-motor-cerceve-tork-kolay": 11,  // FİZ.11.2.9 Elektrik motoru
  "fiz10-manyetizma-capraz-tel-alan-zor": 11,  // FİZ.11.2.5 Düz telin manyetik alanı
  "fiz10-manyetizma-cubuk-ivme-zor": 11,  // FİZ.11.2.8 Akım taşıyan tele etkiyen kuvvet
  "fiz10-manyetizma-tel-cerceve-net-kuvvet-zor": 11,  // FİZ.11.2.8
  // --- aile28 (#40) ---
  "fiz11-enerji-durma-mesafesi-acik": 12,  // FİZ.12.2.4 sürtünme kuvvetinin işi (iş–enerji)
  "fiz11-enerji-sarkac-ip-acik": 12,  // FİZ.12.2.5 mekanik enerjinin korunumu
  "fiz11-momentum-geri-tepme-acik": 12,  // FİZ.12.1.4 momentumun korunumu (ayrılma)
  "fiz11-momentum-sekme-itme-acik": 12,  // FİZ.12.1.3 itme ve momentum değişimi
  "fiz11-tork-iki-destek-kiris-acik": 12,  // FİZ.12.1.2 dengedeki cisim (iki destek, tork + kuvvet dengesi)
  "fiz11-tork-acili-kuvvet-acik": 12,  // FİZ.12.1.1 tork (τ = F·d·sin θ)
  "fiz11-vektor-yagmur-bagil-acik": 0,  // bağıl hareket programda yok (AYT); vektör farkı
  "fiz11-vektor-iki-halat-bileske-acik": 9,  // FİZ.9.2.4 vektörlerin toplanması
  "fiz11-manyetizma-tel-kuvvet-acik": 11,  // FİZ.11.2.8 akım geçen tele etki eden kuvvet
  "fiz11-manyetizma-trafo-verim-acik": 11,  // FİZ.11.2.13 transformatör
  "fiz11-elektrostatik-levha-alan-acik": 11,  // FİZ.11.2.2 elektrik alan (levhalar arası düzgün alan)
  "fiz11-elektrostatik-sigac-enerji-acik": 0,  // sığaç programda yok (AYT)
  // --- aile29 (#44) ---
  "fiz9-hareket-hareketli-yanki-zor": 10,       // FİZ.10.1.1 düzgün doğrusal hareket (ses ve kaynak)
  "fiz9-hareket-yuruyen-bant-zor": 9,           // FİZ.9.2.3 aynı doğrultudaki vektörler (hızların toplanması)
  "fiz9-hareket-ikinci-karsilasma-zor": 10,     // FİZ.10.1.1 düzgün doğrusal hareket, karşılaşma
  "fiz11-hareket-hareketli-birakma-zor": 11,    // FİZ.11.1.1 / 11.1.2 serbest düşme, düşey atış
  "fiz11-hareket-ardisik-katman-zor": 10,       // FİZ.10.1.3 sabit ivmeli hareket
  "fiz11-hareket-fren-takip-zor": 10,           // FİZ.10.1.3 sabit ivmeli hareket, durma mesafesi
  "fiz10-elektrostatik-ici-bos-kure-zor": 0,    // elektriklenme Maarif programında yok (TYT)
  "fiz10-elektrostatik-yaricap-cikarim-zor": 0, // elektriklenme Maarif programında yok (TYT)
  "fiz10-elektrostatik-yuk-yogunlugu-zor": 0,   // elektriklenme Maarif programında yok (TYT)
  "fiz10-kaldirma-buz-erime-zor": 9,            // FİZ.9.3.5 yer değiştiren sıvı hacmi ve kaptaki seviye
  "fiz10-kaldirma-hidrometre-zor": 9,           // FİZ.9.3.6 yüzme koşulu, yüzen cisimde batan hacim
  "fiz10-kaldirma-terazi-daldirma-zor": 9,      // FİZ.9.3.5 kaldırma kuvveti ve terazi okuması
  // --- aile30 ---
  "yazili-hareket-parcali-yolda-ortalama-surat": 9,    // FİZ.9.2.6
  "yazili-hareket-karsilasma-yetisme-iki-hareketli": 10, // FİZ.10.1.1 (sınıf alanı 9)
  "yazili-kuvvet-yay-sabiti-uzama": 0,                   // yay kuvveti (Hooke) Maarif programında yok
  "yazili-kuvvet-agirlik-gok-cismi-kaldirma": 0,         // gök cisimlerinde ağırlık: Maarif programında yok
  "yazili-vektor-dik-hizlar-bileske-gecis": 9,           // FİZ.9.2.4 vektörlerin toplanması (dik bileşke)
  "yazili-vektor-egik-kuvvet-bilesen-tepki": 9,          // FİZ.9.2.4 bileşenlerine ayırma
  "yazili-manyetizma-tel-kuvvet-ivme": 11,               // FİZ.11.2.8 manyetik alanda akım taşıyan tele etki eden kuvvet (sınıf alanı 10)
  "yazili-manyetizma-iki-tel-bileske-alan": 11,          // FİZ.11.2.5 akım taşıyan düz telin manyetik alanı (sınıf alanı 10)
  "yazili-optik-duzlem-ayna-goruntu-hiz-boy": 11,        // FİZ.11.3.2 düzlem aynalar (sınıf alanı 10)
  "yazili-optik-kirilma-gorunur-derinlik-isik-dairesi": 11, // FİZ.11.3.5 / 11.3.6 ışığın kırılması, görünür derinlik (sınıf alanı 10)
  "yazili-ealan-iki-yuk-bileske-nokta": 11,              // FİZ.11.2.2 elektriksel alan
  "yazili-ealan-yuklu-parcacik-ivme-hiz": 11,            // FİZ.11.2.2 elektriksel alan, yüklü parçacığa etki eden kuvvet
  // --- aile32 ---
  "fiz11-tork-tasma-tahta-orta": 12,  // FİZ.12.1.2 denge, kütle merkezi
  "fiz11-tork-tasma-tahta-zor": 12,  // FİZ.12.1.2 denge, kütle merkezi
  "fiz11-tork-kaldirac-turu-orta": 12,  // FİZ.12.1.2 denge, kaldıraç
  "fiz11-tork-kaldirac-zinciri-zor": 12,  // FİZ.12.1.2 denge, kaldıraç
  "fiz11-tork-cikrik-orta": 12,  // FİZ.12.1.1 torkun modeli
  "fiz11-tork-cikrik-zor": 12,  // FİZ.12.1.1 torkun modeli
  "fiz10-enerji-kazik-cakma-zor": 10,  // FİZ.10.2.4 mekanik enerji
  "fiz10-enerji-su-pompasi-zor": 10,  // FİZ.10.2.2 iş, enerji, güç
  "fiz10-enerji-ziplayan-top-zor": 10,  // FİZ.10.2.4 mekanik enerji
  "fiz11-enerji-looping-orta": 12,  // FİZ.12.2.5 enerji korunumu + FİZ.11.1.10 çembersel (Maarif 11'de enerji yok) (15 Ara yeniden dağıtım)
  "fiz11-enerji-yokus-guc-orta": 10,  // FİZ.10.2.2 iş, enerji ve güç
  "fiz11-enerji-akiskan-turbin-orta": 10,  // FİZ.10.2.2 iş, enerji ve güç
  // --- aile31 ---
  "fiz9-basinc-birimler-donusum-kolay": 9,  // FİZ.9.3.1 Basınç birimleri
  "fiz9-basinc-katlari-oran-kolay": 9,  // FİZ.9.3.2 Basınç
  "fiz9-basinc-lastik-yuk-kolay": 9,  // FİZ.9.3.2 Basınç
  "fiz9-kaldirma-batar-yuzer-karar-kolay": 9,  // FİZ.9.3.6 Kaldırma kuvveti
  "fiz9-kaldirma-kismi-batma-kuvvet-kolay": 9,  // FİZ.9.3.6 Kaldırma kuvveti
  "fiz9-kaldirma-ek-yuk-tam-batma-kolay": 9,  // FİZ.9.3.6 Kaldırma kuvveti
  "fiz10-optik-isik-sure-mesafe-kolay": 11,  // FİZ.11.3.5 Işığın hızı
  "fiz10-optik-golge-nokta-kaynak-kolay": 11,  // FİZ.11.3.1 Gölge
  "fiz10-optik-mercek-guc-diyoptri-kolay": 11,  // FİZ.11.3.9 Mercek gücü
  "fiz9-bilim-olcum-ortalama-ozkutle-zor": 9,  // FİZ.9.2.1 Ölçme ve birimler
  "fiz9-bilim-birim-zinciri-hiz-sure-zor": 9,  // FİZ.9.2.1 Ölçme ve birimler
  "fiz9-bilim-olcek-buyutme-zor": 9,  // FİZ.9.2.1 Ölçme ve birimler
  // --- aile39-12 (#74) ---
  "fiz12-atom-iyonlasma-kolay": 12,  // FİZ.12.4.7 modern atom teorisi (enerji düzeyleri, iyonlaşma)
  "fiz12-atom-standart-model-kolay": 12,  // FİZ.12.4.6 standart model (kuark bileşimi, yük)
  "fiz12-atom-reaktor-guc-kolay": 12,  // FİZ.12.4.8 nükleer enerji (reaktör gücü)
  "fiz12-atom-reaktor-yakit-zor": 12,  // FİZ.12.4.8 nükleer enerji (fisyon, yakıt tüketimi)
  "fiz12-atom-fuzyon-kutle-zor": 12,  // FİZ.12.4.8 nükleer enerji (füzyon, kütle açığı)
  "fiz12-atom-lazer-foton-zor": 12,  // FİZ.12.4.7 modern atom teorisi (geçiş enerjisi, foton sayısı)
  "fiz12-modern-fotosel-akim-zor": 12,  // FİZ.12.4.3 fotoelektrik etkinin uygulamaları (fotosel akımı)
  "fiz12-modern-gunes-paneli-zor": 12,  // FİZ.12.4.3 fotoelektrik etkinin uygulamaları (güneş paneli)
  "fiz12-modern-led-bant-zor": 12,  // FİZ.12.4.4 yarı iletkenler (LED bant aralığı)
  "fiz12-kutlecekim-yuzey-g-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-sabit-uydu-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-kutle-olcumu-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  // --- aile38-12 (#66) ---
  "fiz12-dalga-young-sacak-acik": 12,  // FİZ.12.3.3 ışıkta girişim (Young deneyi, saçak aralığı)
  "fiz12-dalga-su-girisim-acik": 12,  // FİZ.12.3.2 dairesel su dalgalarında girişim
  "fiz12-dalga-tek-yarik-genislik-acik": 12,  // FİZ.12.3.4 ışıkta kırınım (tek yarık)
  "fiz12-dalga-em-anten-orta": 12,  // FİZ.12.3.7 EM dalga kullanan cihazlar (anten, c = λ·f)
  "fiz12-dalga-radar-yanki-orta": 12,  // FİZ.12.3.7 EM dalga kullanan cihazlar (radar yankısı)
  "fiz12-dalga-mikrodalga-dugum-orta": 12,  // FİZ.12.3.7 EM dalga kullanan cihazlar (mikrodalga fırın, duran dalga)
  "fiz12-kutlecekim-yorunge-degistirme-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-yukseklik-periyot-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-gezegen-sarkac-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-momentum-duvar-sekme-orta": 12,  // FİZ.12.1.3 itme ve momentum değişimi (duvardan sekme)
  "fiz12-momentum-ft-grafik-orta": 12,  // FİZ.12.1.3 itme: F–t grafiğinin alanı
  "fiz12-momentum-dik-yapisma-orta": 12,  // FİZ.12.1.4 momentumun korunumu (iki boyutta yapışma)
  // --- aile37-12 (#62) ---
  "fiz12-atom-bozunma-zinciri-acik": 0,  // radyoaktif bozunma Maarif 12. sınıfta yok (AYT)
  "fiz12-atom-uyarilma-carpisma-acik": 12,  // FİZ.12.4.7 Modern atom teorisi (enerji düzeyleri, uyarılma)
  "fiz12-modern-x-isini-tupu-acik": 0,  // X-ışını tüpü kesme dalga boyu Maarif'te yok (AYT)
  "fiz12-modern-de-broglie-acik": 0,  // de Broglie Maarif'te yok (AYT)
  "fiz12-bhh-yay-sistemi-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-sarkac-saat-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-tork-devrilme-siniri-acik": 12,  // FİZ.12.1.2 denge ve kütle merkezi (+ FİZ.12.1.1 tork)
  "fiz12-tork-serbest-cubuk-acik": 12,  // FİZ.12.1.5 eylemsizlik momenti (+ FİZ.12.1.1 tork)
  "fiz12-bhh-yay-olcum-kolay": 0,  // BHH Maarif'te yok (AYT); yay sabiti ölçümü FİZ.12.2.1
  "fiz12-bhh-grafik-okuma-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-modern-compton-kolay": 0,  // Compton saçılması Maarif'te yok (AYT)
  "fiz12-modern-foton-momentum-kolay": 0,  // foton momentumu Maarif'te yok (AYT; foton kavramı FİZ.12.4.2)
  // --- questions/fizik-kuvvet-aile42.js (iskelet) ---
  "fiz11-kuvvet-ayrilma-sonrasi-zor": 11,  // FİZ.11.1.5 Newton'un hareket yasaları, bağlı cisimlerin ayrılma sonrası hareketi
  // --- questions/fizik-kuvvet9-aile42.js (iskelet) ---
  "fiz9-kuvvet-dusey-net-kuvvet-zor": 11,  // FİZ.11.1.5 Newton yasaları, serbest cisim diyagramı (sınıf alanı 9 = TYT bankası)
  "fiz9-kuvvet-kutle-agirlik-zor": 11,  // FİZ.11.1.4 Newton yasaları, kütle ve ağırlık (sınıf alanı 9 = TYT bankası)
  "fiz9-kuvvet-kayarak-durma-zor": 11,  // FİZ.11.1.6 kinetik sürtünme (sınıf alanı 9 = TYT bankası)
  // --- questions/fizik-enerji-aile42.js (iskelet) ---
  "fiz10-enerji-guc-sure-orta": 10,  // FİZ.10.2.2 iş, enerji ve güç
  "fiz10-enerji-kinetik-oran-orta": 10,  // FİZ.10.2.4 mekanik enerji (kinetik enerji)
  "fiz10-enerji-mekanik-toplam-orta": 10,  // FİZ.10.2.4 mekanik enerji
  "fiz11-kuvvet-ivmeli-arac-zor": 11,  // FİZ.11.1.5–6 Newton yasaları, ivmeli araçta cisim (statik sürtünme sınırı)
  "fiz11-kuvvet-itisme-ayrilma-zor": 11,  // FİZ.11.1.4 Newton yasaları, etki-tepki (itişme/çekişme) + hareket denklemleri
  // --- questions/fizik-atis-aile42.js (iskelet) ---
  "fiz11-atis-tepe-menzil-orta": 11,  // FİZ.11.1.3 atışlar (eğik atış, sonuçtan başlangıca ters soru)
  "fiz11-atis-yatay-ters-orta": 11,  // FİZ.11.1.3 atışlar (yatay atış, ters soru)
  "fiz11-atis-hareketli-hedef-orta": 11,  // FİZ.11.1.3 atışlar (hareketli araç / hareketli hedef, yere göre hız)
  // --- questions/fizik-basinc-aile41.js (iskelet) ---
  "fiz10-basinc-hidrolik-seviye-farki-zor": 9,  // FİZ.9.3.3 Pascal ilkesi, hidrolik sistemler (sınıf alanı 10)
  // --- questions/fizik-momentum-aile41.js (iskelet) ---
  "fiz11-momentum-carpisma-rampa-zor": 12,  // FİZ.12.1.4 momentumun korunumu + mekanik enerji (aile41)
  "fiz11-momentum-etkilesim-kuvveti-zor": 12,  // FİZ.12.1.3 itme–momentum değişimi + korunum (aile41)
  "fiz11-momentum-yay-sikisma-zor": 12,  // FİZ.12.1.4 momentumun korunumu + yay enerjisi (aile41)
  "fiz10-basinc-ince-sutun-kuvvet-zor": 9,  // FİZ.9.3.2 durgun sıvılarda basınç ve yüzeye kuvvet; FİZ.9.3.3 (sınıf alanı 10)
  "fiz10-basinc-gaz-basinc-iletimi-zor": 9,  // FİZ.9.3.4 açık hava basıncı, kapalı gazın basıncı ve yüzeye kuvvet (sınıf alanı 10)
  // --- questions/fizik-optik-aile41.js (iskelet) ---
  "fiz10-optik-kirilma-yatay-kayma-zor": 11,  // FİZ.11.3.5 ışığın kırılması (Snell) + geometri (sınıf alanı 10, aile41)
  "fiz10-optik-gorunur-derinlik-iki-adim-zor": 11,  // FİZ.11.3.6 görünür derinlik, katmanlar / ayna (sınıf alanı 10, aile41)
  "fiz10-optik-iki-mercek-sistemi-zor": 11,  // FİZ.11.3.10 / 11.3.9 mercek sistemleri, mercek gücü (sınıf alanı 10, aile41)
  // --- questions/fizik-madde-aile41.js (iskelet) ---
  "fiz9-madde-oyuk-cisim-zor": 0,  // Oyuk cisimde boşluk hacmi ve doldurma (özkütle): Maarif fizik programında yok (TYT)
  "fiz9-madde-kaplama-zor": 0,  // Kaplama: ince katman hacmi ve özkütle; Maarif fizik programında yok (TYT)
  "fiz9-madde-bicim-degisimi-zor": 0,  // Biçim değişiminde kütle/hacim korunumu (tel, folyo, döküm, donma); Maarif fizik programında yok (TYT)
  // --- questions/fizik-elektrik-aile40.js (iskelet) ---
  "fiz10-elektrik-pil-baglama-kolay": 10,  // FİZ.10.3.5 üreteçlerin bağlanması ve potansiyel fark
  "fiz10-elektrik-gerilim-toplam-kolay": 10,  // FİZ.10.3.1 potansiyel fark (seri/paralel)
  "fiz10-elektrik-dugum-akim-kolay": 10,  // FİZ.10.3.2 elektrik akımı (düğüm, seri/paralel)
  // --- questions/fizik-elektrikalan-aile40.js (iskelet) ---
  "fiz11-elektrikalan-sifir-nokta-kolay": 11,  // FİZ.11.2.2 elektrik alan (sıfır alan noktası)
  "fiz11-elektrikalan-net-kuvvet-kolay": 11,  // FİZ.11.2.1 elektriksel kuvvet (bileşke)
  "fiz11-elektrikalan-karsilikli-ivme-kolay": 11,  // FİZ.11.2.1 elektriksel kuvvet (etki-tepki)
  // --- k1011 açık uçlu, 9. sınıf (questions/fizik-acik9-k1011.js) ---
  "yazili-hareket-k1011-esit-aralikli-kayit": 9, // FİZ.9.2.7 hareket türleri
  "yazili-hareket-k1011-ileri-geri-tablo": 9, // FİZ.9.2.6 yol, yer değiştirme, sürat, hız
  "yazili-hareket-k1011-referans-konum": 9, // FİZ.9.2.6 referans noktası ve konum
  "yazili-isi-k1011-isitma-tablosu": 9, // FİZ.9.4.2 öz ısı ve ısı sığası
  "yazili-isi-k1011-cubuk-iletim": 9, // FİZ.9.4.6 katılarda ısı iletim hızı
  // --- questions/fizik-isi-aile40.js (iskelet) ---
  "fiz9-isi-isi-sigasi-kolay": 9,  // FİZ.9.4.2 ısı sığası (C = m·c = Q/ΔT)
  "fiz9-isi-isitici-sure-kolay": 9,  // FİZ.9.4.2 ısı, öz ısı, sıcaklık farkı (ısıtıcıdan alınan ısı)
  "fiz9-isi-isil-denge-kolay": 9,  // FİZ.9.4.4 ısıl denge (verilen ısı = alınan ısı)
  // --- questions/fizik-hareket-aile40.js (iskelet) ---
  "fiz9-hareket-yer-degistirme-geometri-kolay": 9,  // FİZ.9.2.6 yol ve yer değiştirme
  "fiz9-hareket-yanki-uzaklik-kolay": 9,  // FİZ.9.2.6 sabit sürat, yol, süre (ses ve yankı)
  "fiz9-hareket-yuruyen-bant-kolay": 9,  // FİZ.9.2.3 aynı doğrultudaki vektörler (hızların toplanması)
  // --- questions/fizik-dalga-aile39.js (iskelet) ---
  "fiz10-dalga-frekans-dalgaboyu-kolay": 10,  // FİZ.10.4.4 yayılma sürati ortama bağlı, v = λ·f
  // --- questions/fizik-tork-aile39.js (iskelet) ---
  "fiz11-tork-kendi-agirlik-kolay": 12,  // FİZ.12.1.1 torkun modeli
  "fiz11-tork-gereken-kuvvet-kolay": 12,  // FİZ.12.1.1 torkun modeli
  "fiz11-tork-vucut-kaldirac-kolay": 12,  // FİZ.12.1.2 denge (vücutta kaldıraçlar)
  // --- questions/fizik-enerji-aile39.js (iskelet) ---
  "fiz11-enerji-hiz-degisimi-kolay": 10,  // FİZ.10.2.2 iş, enerji (iş–kinetik enerji)
  "fiz11-enerji-potansiyel-fark-kolay": 10,  // FİZ.10.2.4 mekanik enerji (potansiyel enerji)
  "fiz11-enerji-isi-kaybi-kolay": 12,  // FİZ.12.2.4 sürtünmenin yaptığı iş
  "fiz10-dalga-nokta-yol-genlik-kolay": 10,  // FİZ.10.4.2 dalganın temel kavramları (genlik, periyot; ortam noktasının hareketi)
  "fiz10-dalga-yarim-dalgaboyu-surat-kolay": 10,  // FİZ.10.4.2 dalganın temel kavramları (dalga boyu, tepe–çukur, sıkışma–genleşme)
  // --- k1011 açık uçlu, 9. sınıf kuvvet (questions/fizik-kuvvet9-k1011.js) ---
  "yazili-kuvvet-k1011-karsit-gruplar": 9, // FİZ.9.2.3
  "yazili-kuvvet-k1011-gok-cismi-agirlik": 9, // FİZ.9.2.5
  "yazili-kuvvet-k1011-temel-kuvvet-tablosu": 9, // FİZ.9.2.5
  "yazili-kuvvet-k1011-miknatis-kaldirma": 9, // FİZ.9.2.5
  "yazili-kuvvet-k1011-egik-cekme-bilesen": 9, // FİZ.9.2.4
  "yazili-kuvvet-k1011-izgara-uc-uca": 9, // FİZ.9.2.4
  "yazili-kuvvet-k1011-aci-bileske-tablosu": 9, // FİZ.9.2.4
  "yazili-kuvvet-k1011-iki-ip-asma": 9, // FİZ.9.2.4
  "yazili-kuvvet-k1011-bilinmeyen-kuvvet": 9, // FİZ.9.2.3
  "yazili-kuvvet-k1011-olcekli-cizim": 9, // FİZ.9.2.4
  // --- k1011 kuvvet9 sonu ---
  // --- questions/fizik-kuvvet-aile39.js (iskelet) ---
  "fiz9-kuvvet-dusey-net-kuvvet-orta": 11,  // FİZ.11.1.5 Newton yasaları, serbest cisim diyagramı (sınıf alanı 9 = TYT bankası)
  "fiz9-kuvvet-kutle-agirlik-gezegen-orta": 11,  // FİZ.11.1.4 Newton yasaları, kütle–ağırlık (sınıf alanı 9 = TYT bankası)
  "fiz9-kuvvet-kayarak-durma-orta": 11,  // FİZ.11.1.6 kinetik sürtünme, Newton yasaları (sınıf alanı 9 = TYT bankası)
  // --- questions/fizik-momentum-aile38.js (iskelet) ---
  "fiz11-momentum-ft-alan-itme-kolay": 12,  // FİZ.12.1.3 itme–momentum: F–t grafiğinin alanı (aile38)
  // --- questions/fizik-hareket-aile38.js (iskelet) ---
  "fiz10-hareket-zamansiz-son-hiz-kolay": 10,  // FİZ.10.1.2 ivme ve hız değişimi (zamansız hız denklemi)
  "fiz10-hareket-ivme-hiz-degisimi-kolay": 10,  // FİZ.10.1.2 ivme ve hız değişimi
  "fiz10-hareket-varis-farki-kolay": 10,  // FİZ.10.1.1 sabit hızlı hareket
  "fiz11-momentum-ortalama-kuvvet-kolay": 12,  // FİZ.12.1.3 itme–momentum: ortalama kuvvet = Δp/Δt (aile38)
  "fiz11-momentum-carpisma-son-hiz-kolay": 12,  // FİZ.12.1.4 momentumun korunumu: çarpışmada son hız (aile38)
  // --- questions/fizik-elektrostatik-aile38.js (iskelet) ---
  "fiz11-coulomb-denge-kuvvet-kolay": 11,  // FİZ.11.2.1 Coulomb kuvveti ile denge (aile38)
  "fiz11-coulomb-veri-grafik-kolay": 11,  // FİZ.11.2.1 Coulomb yasası: veri/grafikten model (aile38)
  "fiz11-coulomb-cembersel-kolay": 11,  // FİZ.11.2.1 Coulomb kuvveti merkezcil kuvvet (FİZ.11.1.10) (aile38)
  // --- questions/fizik-basinc-aile38.js (iskelet) ---
  "fiz9-basinc-kati-sivi-esdeger-zor": 9,  // FİZ.9.3.2 katı ve sıvı basıncı (eşdeğer derinlik)
  "fiz9-basinc-karisim-taban-zor": 9,  // FİZ.9.3.2 sıvı basıncı (karışım, taban)
  "fiz9-basinc-pascal-tipa-zor": 9,  // FİZ.9.3.3 Pascal ilkesi + sıvı basıncı
  // --- aile37 ---
  "fiz9-kaldirma-tasiyici-hacim-ters-orta": 9,  // FİZ.9.3.6 Kaldırma kuvveti
  "fiz9-kaldirma-batik-derinlik-ters-orta": 9,  // FİZ.9.3.6 Kaldırma kuvveti
  "fiz9-kaldirma-ek-yuk-ters-orta": 9,  // FİZ.9.3.6 Kaldırma kuvveti
  "fiz10-enerji-mekanik-toplam-kolay": 10,  // FİZ.10.2.4 Mekanik enerji
  "fiz10-enerji-guc-sure-kolay": 10,  // FİZ.10.2.2 İş, enerji ve güç
  "fiz10-enerji-kinetik-oran-kolay": 10,  // FİZ.10.2.4 Mekanik enerji
  "fiz9-basinc-yaz-taban-kuvvet-masa": 9,  // FİZ.9.3.2 Durgun sıvılarda basınç (açık uçlu)
  "fiz11-vektor-egik-bilesen-bileske-zor": 9,  // FİZ.9.2.4 vektörlerin toplanması, bileşenlere ayırma
  "fiz11-vektor-eksik-vektor-zor": 9,  // FİZ.9.2.4 vektörlerin toplanması, bileşenlere ayırma
  "fiz11-vektor-iki-hareketli-uzaklik-zor": 9,  // FİZ.9.2.4 vektörlerin toplanması, bileşenlere ayırma
  "yazili-dalga-iki-dalga-varis-farki": 10,  // FİZ.10.4.4 dalgaların yayılma sürati, λ = v/f (varış farkından uzaklık)
  "yazili-atis-egik-yukseklik-farki": 11,  // FİZ.11.1.3 eğik atış (farklı seviyeye iniş)
  // --- aile35 ---
  "fiz11-hareket-dusey-gecis-orta": 11,  // FİZ.11.1.1 serbest düşme / düşey atış (aynı seviyeden iki geçiş)
  "fiz11-hareket-ardisik-aralik-orta": 10,  // FİZ.10.1.3 sabit ivmeli hareket (art arda eşit sürelerde yol)
  "fiz11-hareket-dusey-karsilasma-orta": 11,  // FİZ.11.1.1 serbest düşme / düşey atış (iki cismin karşılaşması)
  // --- k11p1 (#106) ---
  "fiz11-hareket-v2-konum-grafigi-orta": 10,     // FİZ.10.1.3 sabit ivmeli hareket (v² = v₀² + 2ax)
  "fiz11-hareket-yon-degistirme-yol-orta": 10,   // FİZ.10.1.3 sabit ivmeli hareket (yol, yer değiştirme)
  "fiz11-hareket-esit-bolum-sureleri-zor": 10,   // FİZ.10.1.3 sabit ivmeli hareket
  "fiz11-hareket-aralik-gecis-zor": 11,          // FİZ.11.1.1 serbest düşme
  "fiz11-enerji-atis-carpma-surati-orta": 12,  // FİZ.12.2.5 enerji korunumu + FİZ.11.1.3 atışlar (Maarif 11'de enerji yok) (15 Ara yeniden dağıtım)
  "fiz11-enerji-kubbe-ayrilma-zor": 12,  // FİZ.12.2.5 enerji korunumu + FİZ.11.1.10 çembersel (Maarif 11'de enerji yok) (15 Ara yeniden dağıtım)
  "fiz10-kaldirma-iki-sivi-arayuz-orta": 9,  // FİZ.9.3.5 kaldırma kuvveti (iki sıvının ara yüzeyinde denge)
  "fiz10-kaldirma-iki-sivida-dinamometre-orta": 9,  // FİZ.9.3.5 kaldırma kuvveti (dinamometre okumaları)
  "fiz10-kaldirma-balon-yuk-orta": 9,  // FİZ.9.3.5 kaldırma kuvveti (gaz balonu)
  "fiz9-vektor-nehir-bilesik-hiz-orta": 9,  // FİZ.9.2.3 / 9.2.4 vektörlerin toplanması (bileşke hız)
  "fiz9-vektor-ortalama-surat-hiz-rota-orta": 9,  // FİZ.9.2.6 yol, yer değiştirme, sürat ve hız
  "fiz9-vektor-skaler-kat-izgara-orta": 9,  // FİZ.9.2.4 vektörlerin toplanması ve farkı (kareli zemin)
  "fiz10-dalga-yanki-iki-yamac-zor": 10,  // FİZ.10.4.4 yayılma süratini etkileyen etmenler (yankı)
  "fiz10-dalga-ses-iki-ortam-gecikme-zor": 10,  // FİZ.10.4.4 yayılma süratini etkileyen etmenler (ortam)
  "fiz10-dalga-atma-yansima-karsilasma-zor": 10,  // FİZ.10.4.4 ipte atma, yansıma ve üst üste binme
  // --- aile103 (#158) ---
  "yazili-enerji-referans-duzeyi-potansiyel": 10,  // FİZ.10.2.4 mekanik enerji (referans düzeyine göre potansiyel enerji, değişimi)
  "yazili-enerji-verim-iki-asamali-donusum": 10,  // FİZ.10.2.2 iş, enerji, güç (verim) / FİZ.10.2.3 enerji biçimleri (dönüşüm zinciri)
  "yazili-enerji-salinim-mekanik-kayip": 10,  // FİZ.10.2.4 mekanik enerji (salınımda potansiyel ↔ kinetik dönüşüm, sürtünmeyle kayıp)
  "yazili-enerji-is-kinetik-teorem-yatay": 10,  // FİZ.10.2.2 iş, enerji, güç (iş–kinetik enerji teoremi, işaretli iş)
  "yazili-hareket-isik-kapisi-ivme": 10,  // FİZ.10.1.2 ivme ve hız değişimi (ışık kapısıyla sürat, ivme)
  "yazili-hareket-ivme-zaman-grafigi-hiz": 10,  // FİZ.10.1.3 hareket grafikleri (a–t alanından hız, v–t biçimi, yer değiştirme)
  "yazili-hareket-konum-tablosu-model": 10,  // FİZ.10.1.1 yatay doğrultuda sabit hızlı hareket (konum tablosundan model)
  "yazili-hareket-hizlanma-yolu-yeterlilik": 10,  // FİZ.10.1.2 ivme ve hız değişimi (hızlanma yolu, gereken ivme)
  "yazili-hareket-konum-t-kare-dogrusallastirma": 10,  // FİZ.10.1.3 hareket grafiklerinden model (x–t² doğrusallaştırma)
  // --- aile33 (#21) ---
  "fiz12-dalga-kirinim-agi-kolay": 12,  // FİZ.12.3.4 ışıkta kırınım (kırınım ağı)
  "fiz12-dalga-kirinim-agi-orta": 12,  // FİZ.12.3.4 ışıkta kırınım (kırınım ağı)
  "fiz12-dalga-cift-kaynak-cizgi-kolay": 12,  // FİZ.12.3.2 dairesel su dalgalarında girişim
  "fiz12-dalga-cift-kaynak-cizgi-orta": 12,  // FİZ.12.3.2 dairesel su dalgalarında girişim
  "fiz12-dalga-tek-yarik-aci-kolay": 12,  // FİZ.12.3.4 ışıkta kırınım / FİZ.12.3.1 su dalgalarında kırınım
  "fiz12-dalga-tek-yarik-aci-orta": 12,  // FİZ.12.3.4 ışıkta kırınım / FİZ.12.3.1 su dalgalarında kırınım
  "fiz12-kc-kacis-hizi-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kc-yorunge-hizi-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kc-potansiyel-enerji-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-bhh-dusey-yay-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-ivmeli-sarkac-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-carpisma-genlik-zor": 0,  // BHH Maarif'te yok (AYT)
  // --- questions/fizik-dalga-aile47.js (iskelet) ---
  "yazili-dalga-derin-sig-gecis": 10,  // FİZ.10.4.5 su dalgalarında kırılma (derin/sığ), frekans korunur
  "yazili-dalga-atma-yansima-iletim": 10,  // FİZ.10.4.4 atmanın sürati ortama bağlı; yansıma ve iletim
  // --- questions/fizik-manyetizma-aile47.js (iskelet) ---
  "yazili-manyetizma-pusula-sapma": 11,  // FİZ.11.2.5 akımın manyetik alanı, pusula sapması (sınıf alanı 10)
  // --- questions/fizik-hareket-aile48.js (iskelet) ---
  "yazili-hareket-hedef-ortalama-surat-bilinmeyen-bolum": 9,  // FİZ.9.2.6 ortalama sürat (ters soru)
  "yazili-hareket-yol-yer-degistirme-cok-yonlu": 9,  // FİZ.9.2.6 yol, yer değiştirme, ortalama sürat ve hız
  // --- questions/fizik-isi-aile48.js (iskelet) ---
  "yazili-isi-hedef-denge-sicakligi-bilinmeyen-kutle": 9,  // FİZ.9.4.4 ısıl denge (ters soru: bilinmeyen kütle)
  // --- questions/fizik-kaldirma-aile102.js (iskelet) ---
  "fiz10-kaldirma-kesilen-blok-orta": 9,  // FİZ.9.3.6 yüzen cisimde batan oran
  "fiz10-kaldirma-havada-tartim-zor": 9,  // FİZ.9.3.5 kaldırma kuvveti (havada tartım)
  "fiz10-kaldirma-sivi-is-zor": 10,  // FİZ.10.2.2 iş (sıvı içinde kaldırma kuvvetiyle taşıma)
  // --- questions/fizik-basinc-aile102.js (iskelet) ---
  "fiz10-basinc-sensor-kutle-orta": 9,  // FİZ.9.3.2 durgun sıvı basıncı (dik kapta taban kuvveti = sıvının ağırlığı)
  "fiz10-basinc-seviye-gostergesi-orta": 9,  // FİZ.9.3.2 durgun sıvı basıncı (basınçtan seviye/derinlik)
  // --- questions/fizik-elektrostatik-aile102.js (iskelet) ---
  "fiz10-elektrostatik-akim-dokunma-zor": 10,  // FİZ.10.3.2 elektrik akımı (yük paylaşımında teldeki ortalama akım)
  "fiz10-elektrostatik-yuk-biriktirme-zor": 10,  // FİZ.10.3.2 elektrik akımı (sabit akımla yük biriktirme, q = I·t)
  // --- questions/fizik-hareket-aile102.js (iskelet) ---
  "fiz9-hareket-mekik-yol-zor": 10,  // FİZ.10.1.1 sabit hızlı hareket (gidip gelen hareketlinin yolu, yer değiştirmesi)
  "fiz9-hareket-aralik-siklik-zor": 10,  // FİZ.10.1.1 sabit hızlı hareket (aralık × sıklık ile sürat)
  // --- aile44 ---
  "yazili-kaldirma-ipli-batik-gerilme": 9,  // FİZ.9.3.5 kaldırma kuvveti, ipli batık cisim
  "yazili-kaldirma-yuzme-batik-hacim-orani": 9,  // FİZ.9.3.5 yüzen cismin batık hacmi
  "yazili-kaldirma-bagli-cisimler-batik-hacim": 9,  // FİZ.9.3.5 iki cisimli yüzme (sınıf alanı 10)
  "yazili-kaldirma-iki-sivi-arayuzde-yuzen": 9,  // FİZ.9.3.5 iki sıvı arasında yüzen cisim (sınıf alanı 10)
  "yazili-bilim-tekrarli-olcum-hata": 9,  // FİZ.9.1.4 ölçme, ölçümde hata (ortalama, mutlak/bağıl hata)
  "yazili-bilim-dogrusal-grafik-egim-okuma": 9,  // FİZ.9.1.4 grafik okuma, eğim (doğru orantı)
  "yazili-basinc-kap-taban-kuvvet-agirlik": 9,  // FİZ.9.3.2 durgun sıvılarda basınç, taban kuvveti
  "yazili-basinc-acik-manometre-gaz-basinci": 9,  // FİZ.9.3.4 açık uçlu manometre, gaz basıncı
  "yazili-elektrostatik-ozdes-kureler-dokunma-yuk": 0,  // elektriklenme Maarif programında yok (TYT)
  "yazili-elektrostatik-farkli-yaricap-kure-yuk-paylasimi": 0,  // elektriklenme Maarif programında yok (TYT)
  "yazili-elektrik-ampul-devre-akim-guc-parlaklik": 10,  // FİZ.10.3.4 dirençlerin bağlanması, eşdeğer direnç, güç
  "yazili-elektrik-pil-grubu-ampul-yanma-suresi": 10,  // FİZ.10.3.5 üreteçlerin bağlanması (seri, paralel, ters)
  // --- k11p3 (#174) ---
  "fiz11-vektor-nehir-gecis-acik": 0,                  // bağıl hareket (akıntıda karşıya geçiş), Maarif 11'de yok
  "fiz11-vektor-rampa-ip-bilesen-acik": 11,            // FİZ.11.1.5 serbest cisim diyagramı (eğik düzlem, açılı ip, sürtünme)
  "fiz11-vektor-kavsak-en-yakin-uzaklik-acik": 0,      // bağıl hız (dik yollarda iki araç)
  "fiz11-vektor-uc-boyut-yer-degistirme-acik": 9,      // FİZ.9.2.4 vektörlerle toplama (üç boyut)
  "fiz11-manyetizma-iki-paralel-tel-acik": 11,         // FİZ.11.2.5 düz telin manyetik alanı, iki tel arası kuvvet
  "fiz11-manyetizma-jenerator-etkin-guc-acik": 11,     // FİZ.11.2.12 alternatif akım (etkin değer, güç)
  // --- aile43 ---
  "fiz10-manyetizma-halka-merkez-kolay": 11,  // FİZ.11.2.6 akım makarasının merkez alanı (halka)
  "fiz10-manyetizma-bobin-tel-boyu-kolay": 11,  // FİZ.11.2.6 akım makarasının alanı (telden bobin)
  "fiz10-manyetizma-yuk-akim-alan-kolay": 11,  // FİZ.11.2.5 düz telin alanı (yük akışı → akım)
  "fiz10-manyetizma-halka-merkez-ters-orta": 11,  // FİZ.11.2.6 akım makarasının merkez alanı (ters soru)
  "fiz10-manyetizma-bobin-tel-boyu-ters-orta": 11,  // FİZ.11.2.6 akım makarasının alanı (ters soru, telden bobin)
  "fiz10-manyetizma-yuk-akim-alan-ters-orta": 11,  // FİZ.11.2.5 düz telin alanı (ters soru)
  "fiz10-dalga-ortam-gecisi-lambda-orta": 10,  // FİZ.10.4.4 yayılma süratini etkileyen etmenler (ortam değişimi)
  "fiz10-dalga-yanki-sonar-orta": 10,  // FİZ.10.4.4 ses dalgasının yayılma sürati (yankı)
  "fiz10-dalga-iki-alici-zaman-orta": 10,  // FİZ.10.4.7 depremle ilgili model (iki istasyon)
  "fiz10-hareket-kmh-ivmeli-yol-orta": 10,  // FİZ.10.1.2 sabit ivmeli hareket
  "fiz10-hareket-ivmeli-yakalama-orta": 10,  // FİZ.10.1.2 sabit ivmeli hareket
  "fiz10-hareket-tepki-fren-orta": 10,  // FİZ.10.1.2 sabit ivmeli hareket
  // --- questions/fizik-elektrik-aile104.js (iskelet) ---
  "yazili-elektrik-olcer-okumasi-bilinmeyen-direnc": 10,  // FİZ.10.3.3 Ohm yasası (ölçer okumasından bilinmeyen direnç)
  // --- questions/fizik-kaldirma-aile104.js (iskelet) ---
  "yazili-kaldirma-sac-tekne": 9,  // FİZ.9.3.5 kaldırma kuvveti: sıvıdan yoğun malzemeden kap yüzer, topak batar (sınıf alanı 10)
  "yazili-elektrik-etiketli-lamba-on-direnc": 10,  // FİZ.10.3.4 dirençlerin bağlanması (etiketli lambaya seri/paralel direnç)
  "yazili-elektrik-etiketli-ampul-gercek-guc": 10,  // FİZ.10.3.4 dirençlerin bağlanması (etiketten direnç, gerçek güç)
  "yazili-kaldirma-dipte-surukleme": 9,  // FİZ.9.3.5 kaldırma kuvveti: sıvı dibindeki cisimde tepki ve sürtünme (sınıf alanı 10)
  "yazili-elektrik-anahtar-iki-durum-olcer": 10,  // FİZ.10.3.4 dirençlerin bağlanması (anahtar açık/kapalı eşdeğer direnç)
  "yazili-kaldirma-dalma-yukselme": 9,  // FİZ.9.3.5 kaldırma kuvveti + FİZ.10.1.2 sabit ivmeli hareket: sıvıya giren/sıvıda bırakılan cisim (sınıf alanı 10)
  // --- questions/fizik-elektrostatik-aile104.js (iskelet) ---
  "yazili-elektrostatik-elektroskop-dokunma-yuk-korunumu": 0,  // elektriklenme Maarif programında yok (TYT)
  "yazili-kaldirma-samandirali-tipa": 9,  // FİZ.9.3.6 basınç kuvveti + FİZ.9.3.5 kaldırma kuvveti (sınıf alanı 10)
  "yazili-elektrostatik-yuzey-yuk-yogunlugu-karsilastirma": 0,  // elektriklenme Maarif programında yok (TYT)
  "yazili-elektrostatik-ici-bos-kure-iki-islem": 0,  // elektriklenme Maarif programında yok (TYT)
  "yazili-elektrostatik-anahtarli-ardisik-paylasim": 0,  // elektriklenme Maarif programında yok (TYT)
  "yazili-manyetizma-devre-akim-alan": 11,  // FİZ.11.2.5–11.2.8 devreden akım (Ohm), akımın manyetik alanı / kuvveti (sınıf alanı 10)
  // --- questions/fizik-optik-aile47.js (iskelet) ---
  "yazili-optik-mercek-goruntu-konum-boy": 11,  // FİZ.11.3.10 merceklerde görüntünün yeri ve boyu (sınıf alanı 10)
  "yazili-optik-aydinlanma-isik-siddeti": 11,  // FİZ.11.3.1 ışık şiddeti, ışık akısı, aydınlanma (sınıf alanı 10)
  // --- questions/fizik-elektrikalan-aile47.js (iskelet) ---
  "yazili-elektrikalan-sifir-alan-noktasi": 11,  // FİZ.11.2.2 elektrik alanın matematiksel modeli, bileşke alanın sıfır olduğu nokta
  "yazili-elektrikalan-levha-yuklu-cisim-denge": 11,  // FİZ.11.2.2
  "yazili-manyetizma-indukleme-aki": 11,  // FİZ.11.2.11
  "yazili-manyetizma-kayan-cubuk": 11,  // FİZ.11.2.11
  // --- questions/fizik-vektor-aile47.js (iskelet) ---
  "yazili-vektor-hiz-degisimi-ivme": 9,  // FİZ.9.2.4 vektörlerin toplanması (hız farkı)
  "yazili-vektor-cok-adimli-yer-degistirme": 9,  // FİZ.9.2.4 vektörlerin toplanması (yer değiştirme)
  "yazili-isi-hal-degisimi-denge-iki-adim": 9,  // FİZ.9.4.3 hâl değişimi + FİZ.9.4.4 ısıl denge
  // --- questions/fizik-kuvvet-aile48.js (iskelet) ---
  "yazili-kuvvet-iki-deneme-kutle-karsi-kuvvet": 11,  // FİZ.11.1.4 Newton yasaları: iki denemeden kütle ve sabit karşı kuvvet (açık uçlu)
  "yazili-kuvvet-hiz-degisimi-ivme-gereken-kuvvet": 11,  // FİZ.11.1.4–5 Newton yasaları: hız değişiminden ivme, serbest cisim diyagramından kuvvet (açık uçlu)
  // --- questions/fizik-madde-aile48.js (iskelet) ---
  "yazili-madde-sabit-kutle-hacim-degisimi-ozkutle": 0,  // kütle sabitken hacim değişimi ve özkütle (açık uçlu): Maarif fizik programında yok (TYT)
  "yazili-madde-karisim-bilesen-kutlesi-iki-adim": 0,  // hacim ölçümü + iki bileşenli karışımda bileşen kütlesi (açık uçlu): Maarif fizik programında yok (TYT)
  // --- questions/fizik-vektor-aile48.js (iskelet) ---
  "yazili-vektor-ayni-dogrultu-gidis-donus-hizlar": 9,  // FİZ.9.2.3 aynı doğrultudaki vektörler: gidiş–dönüş sürelerinden cismin ve ortamın hızı (açık uçlu)
  "yazili-vektor-hiz-degisimi-bilesen-ortalama-ivme": 9,  // FİZ.9.2.4 vektörlerin bileşenleri: hız değişimi vektörü bileşenlerle + ortalama ivme (açık uçlu)
  // --- questions/fizik-basinc-aile48.js (iskelet) ---
  "yazili-basinc-olculen-basinctan-derinlik-kuvvet": 9,  // FİZ.9.3.2 durgun sıvılarda basınç ve basınç kuvveti: ölçülen basınçtan derinlik, yatay yüzeye kuvvet (açık uçlu)
  "yazili-basinc-katmanli-iki-nokta-basinc-kuvvet": 9,  // FİZ.9.3.2 durgun sıvılarda basınç: üst üste sıvı/gaz/piston katmanlarıyla iki noktada basınç ve basınç kuvveti (açık uçlu)
  // --- questions/fizik-elektrostatik-aile100.js (iskelet) ---
  "fiz10-elektrostatik-farkli-yaricap-kolay": 0,  // elektriklenme Maarif programında yok (TYT); FİZ.11.2.1 öncesi
  // --- questions/fizik-vektor-aile100.js (iskelet) ---
  "fiz9-vektor-dik-denge-kolay": 9,  // FİZ.9.2.4 uç uca ekleme / bileşke; denge: bileşke sıfır
  // --- questions/fizik-enerji-aile100.js (iskelet) ---
  "fiz9-enerji-donusum-yukseklik-kolay": 10,  // FİZ.10.2.3 enerji biçimleri ve dönüşümü (E = m·g·h)
  // --- questions/fizik-dalga-aile100.js (iskelet) ---
  "fiz10-dalga-frekans-degisimi-zor": 10,  // FİZ.10.4.2 dalga kavramları (v = λ·f), FİZ.10.4.4 sürat ortama bağlı
  // --- questions/fizik-isi-aile100.js (iskelet) ---
  "fiz9-isi-ardisik-denge-zor": 9,  // FİZ.9.4.2 ısı sığası, öz ısı; FİZ.9.4.4 ısıl denge (art arda iki denge)
  // --- questions/fizik-bilim-aile100.js (iskelet) ---
  "fiz9-bilim-dolayli-olcum-zor": 9,  // FİZ.9.2.1 ölçme, birimler ve dönüşümleri (çoklu ölçümle küçük nicelik)
  // --- aile45 ---
  // --- questions/fizik-vektor-aile45.js ---
  "fiz11-vektor-bileske-aralik-orta": 9,  // FİZ.9.2.4 bileşke vektörün alabileceği değerler (aile-45)
  "fiz11-vektor-agirlik-bilesenleri-orta": 9,  // FİZ.9.2.4 ağırlığın bileşenlerine ayrılması (aile-45)
  "fiz11-vektor-ucuca-yol-orta": 9,  // FİZ.9.2.4 uç uca ekleme yöntemi, yer değiştirme (aile-45)
  // --- questions/fizik-manyetizma-aile45.js (iskelet) ---
  "fiz11-manyetizma-parcacik-yaricap-orta": 0,  // yüklü parçacığın manyetik alanda hareketi Maarif programında yok (AYT)
  "fiz11-manyetizma-sifir-alan-noktasi-orta": 11,  // FİZ.11.2.5 iki telin manyetik alanı (aile-45)
  "fiz11-manyetizma-makara-alan-orta": 11,  // FİZ.11.2.6 akım makarasının ekseninde alan (aile-45)
  // --- questions/fizik-bilim-aile45.js (iskelet) ---
  "fiz9-bilim-ortalama-mutlak-hata-orta": 9,  // FİZ.9.2.1 ölçme, ortalama ve hata (aile-45)
  "fiz9-bilim-olcu-aleti-okuma-orta": 9,  // FİZ.9.2.1 ölçü aletleri ve okuma (aile-45)
  "fiz9-bilim-dolayli-olcum-yigin-orta": 9,  // FİZ.9.2.1 dolaylı ölçme, birim dönüşümü (aile-45)
  // --- questions/fizik-basinc-aile45.js (iskelet) ---
  "fiz9-basinc-ek-kuvvet-taban-orta": 9,  // FİZ.9.3.1 katı basıncı: tabandaki basınç değişiminden ek kuvvet/yük (aile-45)
  "fiz9-basinc-tipa-kuvvet-orta": 9,  // FİZ.9.3.2 durgun sıvı basıncı: tıpa/vana kuvvetinden derinlik, özkütle, alan (aile-45)
  "fiz9-basinc-alan-grafik-orta": 9,  // FİZ.9.3.1 katı basıncı grafikleri: P–A, P–G, P–h, P–t, P–F (aile-45)
  // --- aile46 ---
  "yazili-atis-baslangic-durumu": 11,  // FİZ.11.1.3 atışlar (yatay, eğik, aşağı atış; yere çarpma)
  "yazili-atis-hareketli-platform": 11,  // FİZ.11.1.3 atışlar (hareketli araçtan atış, yere göre gözlem)
  "yazili-elektrostatik-dogrusal-uc-yuk": 11,  // FİZ.11.2.1 elektriksel kuvvet (Coulomb, doğrusal üç yük)
  "yazili-hareket-dusey-ortalama-surat": 11,  // FİZ.11.1.1 serbest düşme / düşey atış (ortalama sürat)
  "yazili-hareket-durma-mesafesi": 10,  // FİZ.10.1.3 sabit ivmeli hareket (tepki ve fren mesafesi)
  "yazili-momentum-ayrilma": 12,  // FİZ.12.1.4 momentumun korunumu (ayrılma, patlama/itişme)
  "yazili-momentum-itme-grafik": 12,  // FİZ.12.1.3 itme ve momentum (F–t grafiği)
  "yazili-tork-kaldirac-uc-yuk": 12,  // FİZ.12.1.2 denge (kaldıraç, tork dengesi)
  "yazili-tork-iki-kuvvet-aci": 12,  // FİZ.12.1.1 tork (τ = F·d·sinθ)
  "yazili-elektrostatik-asili-kure": 11,  // FİZ.11.2.1 elektriksel kuvvet / FİZ.11.2.2 elektrik alan (asılı yüklü küre)
  // --- questions/fizik-enerji-aile46.js (iskelet) ---
  "yazili-enerji-mekanik-korunum-pist": 10,  // FİZ.10.2.4 mekanik enerjiyi çözümleme (korunum: A → B, en büyük yükseklik)
  "yazili-enerji-yay-surtunme-isi": 12,  // FİZ.12.2.3 yayın esneklik potansiyel enerjisi / FİZ.12.2.4 sürtünme kuvvetinin işi / FİZ.12.2.5 enerjinin dönüşümü
  // --- questions/fizik-elektrostatik-aile49.js (iskelet) ---
  "fiz11-elektrostatik-dokunma-kuvvet-orta": 11,  // FİZ.11.2.1 Coulomb kuvveti (dokunma/telle yük paylaşımı, Faraday kafesi FİZ.11.2.3)
  "fiz11-elektrostatik-kuvvet-olcum-orta": 11,  // FİZ.11.2.1 Coulomb kuvveti (ölçüm düzeneklerinden ters soru)
  // --- questions/fizik-kuvvet-aile49.js (iskelet) ---
  "fiz11-kuvvet-ust-uste-blok-orta": 11,  // FİZ.11.1.5 Newton'un hareket yasaları (üst üste cisimler, statik sürtünme sınırı)
  "fiz11-kuvvet-dusey-ip-zinciri-orta": 11,  // FİZ.11.1.5 Newton'un hareket yasaları (seri ipler, düşey ivmeli sistem)
  // --- questions/fizik-momentum-aile49.js (iskelet) ---
  "fiz11-momentum-kutle-merkezi-yurume-orta": 12,  // FİZ.12.1.4 Momentumun korunumu (kütle merkezinin korunması, iç hareketle yer değiştirme)
  "fiz11-momentum-kutle-degisimi-orta": 12,  // FİZ.12.1.4 Momentumun korunumu (kütlesi değişen sistemler, yatay momentum)
  // --- questions/fizik-tork-aile49.js (iskelet) ---
  "fiz11-tork-asili-mobil-orta": 12,  // FİZ.12.1.2 Denge (asılı mobil, iç içe çubuklarda tork dengesi)
  // --- questions/fizik-atis-aile50.js (iskelet) ---
  "fiz11-atis-anlik-yukseklik-kolay": 11,  // FİZ.11.1.3 iki boyutta sabit ivmeli hareket (atış, t anındaki konum)
  // --- questions/fizik-manyetizma-aile50.js (iskelet) ---
  "fiz11-manyetizma-duz-tel-alan-kolay": 11,  // FİZ.11.2.5 akım geçen düz telin manyetik alanı
  // --- questions/fizik-vektor-aile50.js (iskelet) ---
  "fiz11-vektor-olcekli-cizim-kolay": 9,  // FİZ.9.2.4 vektörlerin toplanması (ölçekli çizim)
  "fiz11-manyetizma-devre-akim-kuvvet-zor": 11,  // FİZ.11.2.8 manyetik alanda akım taşıyan tele etkiyen kuvvet (devre akımı + F = B·I·L)
  // --- questions/fizik-tork-aile50.js (iskelet) ---
  "fiz11-tork-kol-aktarim-zor": 12,  // FİZ.12.1.2 dengedeki cisimde tork dengesi (+ FİZ.12.1.1 tork; ikinci adım sürtünme/Hooke/kaldırma/basınç)
  "fiz11-vektor-yonlu-bileske-zor": 9,  // FİZ.9.2.4 bileşenlerine ayırma ve toplama (bileşke doğrultusu verili)
  // --- questions/fizik-kuvvet-aile50.js (iskelet) ---
  "yazili-kuvvet-temas-itme": 11,  // FİZ.11.1.5 Newton yasaları ve serbest cisim diyagramı (temas kuvveti)
  "yazili-kuvvet-rampa-yukari-kayma": 11,  // FİZ.11.1.7 sürtünme kuvvetinin matematiksel modeli (+ FİZ.11.1.6 statik/kinetik)
  "yazili-kuvvet-statik-kinetik-esik": 11,  // FİZ.11.1.6 statik ve kinetik sürtünme kuvvetlerinin karşılaştırılması
  "yazili-kuvvet-acili-cekme-sabit-hiz": 11,  // FİZ.11.1.7 sürtünme kuvvetinin matematiksel modeli (eğik kuvvet, sabit hız)
  // --- questions/fizik-atis-aile51.js (iskelet) ---
  "yazili-atis-yatay-hedef-hizi": 11,  // FİZ.11.1.3 iki boyutta hareket (yatay atış, ters soru: atış hızı)
  "yazili-atis-egik-olcumden-hiz": 11,  // FİZ.11.1.3 iki boyutta hareket (eğik atış, ölçülen menzil/süre/yükseklikten ilk hız)
  "yazili-atis-engel-ustunden": 11,  // FİZ.11.1.3 iki boyutta hareket (eğik/yatay atış, engelin üstünden geçme)
  "yazili-atis-karsilasma-bagil": 11,  // FİZ.11.1.1 serbest düşme / FİZ.11.1.3 atışlar (iki cismin karşılaşması, bağıl hareket)
  // --- questions/fizik-elektrostatik-aile51.js (iskelet) ---
  "yazili-elektrostatik-deneme-yuku-alan": 11,  // FİZ.11.2.2 elektrik alan (deneme yükü, noktasal yükün alanı)
  "yazili-elektrostatik-damla-denge": 11,  // FİZ.11.2.2 düzgün elektrik alan (askıda yüklü parçacık, yükün kuantumlanması)
  "yazili-elektrostatik-levha-sapma": 11,  // FİZ.11.2.2 düzgün elektrik alanda yüklü parçacığın hareketi (levhalar arasında sapma)
  "yazili-elektrostatik-dusey-alan-ivme": 11,  // FİZ.11.2.2 düzgün elektrik alan / FİZ.11.1.1 düzgün hızlanan hareket (ağırlık ve elektriksel kuvvet birlikte)
  // --- questions/fizik-enerji-aile51.js (iskelet) ---
  "yazili-enerji-mekanik-kayip-yuzde": 10,  // FİZ.10.2.4 mekanik enerji (korunmayan mekanik enerji, kayıp yüzdesi)
  "yazili-enerji-yay-gerekli-sikisma": 12,  // FİZ.12.2.3 yayın esneklik potansiyel enerjisi / FİZ.12.2.5 enerji dönüşümü
  "yazili-enerji-acili-kuvvet-is": 12,  // FİZ.12.2.4 sürtünme kuvvetinin işi / FİZ.12.2.2 iş-kinetik enerji (açılı kuvvet)
  "yazili-enerji-yaya-dusme-sikisma": 12,  // FİZ.12.2.3 yayın esneklik potansiyel enerjisi / FİZ.12.2.5 enerji dönüşümü (yaya çarpma)
  // --- k1011 açık uçlu (10. sınıf dalga ve enerji, 12. sınıf enerji) ---
  "yazili-dalga-k1011-deprem-rezonans": 10,          // FİZ.10.4.6 rezonans ve deprem / FİZ.10.4.7 deprem modeli
  "yazili-dalga-k1011-kareli-olcum": 10,             // FİZ.10.4.2 dalga kavramlarının işlemsel tanımı / FİZ.10.4.3
  "yazili-enerji-k1011-kaynak-karsilastirma": 10,    // FİZ.10.2.5 yenilenebilen ve yenilenemeyen kaynaklar
  "yazili-enerji-k1011-yay-deneyi": 12,              // FİZ.12.2.2 yay sabiti / FİZ.12.2.3 esneklik potansiyel enerjisi
  "yazili-enerji-k1011-surtunme-tablosu": 12,        // FİZ.12.2.4 sürtünme kuvvetinin işi
  // --- k1011 açık uçlu, 12. sınıf vektör/denge (questions/fizik-vektor12-k1011.js) ---
  "yazili-vektor-k1011-iki-ip-dik": 12, // FİZ.12.1.2 kesişen kuvvetlerde denge
  "yazili-vektor-k1011-kuvvet-masasi": 12, // FİZ.12.1.2 kesişen kuvvetlerde denge
  "yazili-vektor-k1011-egik-ip": 12, // FİZ.12.1.2 kesişen kuvvetlerde denge
  "yazili-vektor-k1011-yatay-sarkac": 12, // FİZ.12.1.2 kesişen kuvvetlerde denge
  "yazili-vektor-k1011-cubuk-ip": 12, // FİZ.12.1.2 kesişen kuvvetlerde denge
  "yazili-vektor-k1011-kapali-ucgen": 12, // FİZ.12.1.2 kesişen kuvvetlerde denge
  "yazili-vektor-k1011-olcum-denetim": 12, // FİZ.12.1.2 kesişen kuvvetlerde denge
  "yazili-vektor-k1011-makara-sehim": 12, // FİZ.12.1.2 kesişen kuvvetlerde denge
  "yazili-vektor-k1011-uc-ip-120": 12, // FİZ.12.1.2 kesişen kuvvetlerde denge
  // --- k1011 vektor12 sonu ---
  // --- questions/fizik-hareket-aile52.js (iskelet) ---
  "yazili-hareket-iki-isaret-arasi": 10,  // FİZ.10.1.3 yatay doğrultuda sabit ivmeli hareket
  "yazili-hareket-tepe-yuksekligi": 11,  // FİZ.11.1.1 serbest düşme ivmesi; düşey yukarı atış
  "yazili-hareket-duraktan-duraga": 10,  // FİZ.10.1.3 sabit ivmeli hareket evreleri (hızlanma, sabit hız, yavaşlama)
  "yazili-hareket-itki-sonrasi-yukselme": 11,  // FİZ.11.1.1 serbest düşme ivmesi; itki sonrası düşey yukarı hareket
  // --- questions/fizik-momentum-aile52.js (iskelet) ---
  "yazili-momentum-kenetlenen-iki-cisim": 12,  // FİZ.12.1.4 momentumun korunumu
  "yazili-momentum-ustten-yuk-binmesi": 12,  // FİZ.12.1.3 itme–momentum değişimi; FİZ.12.1.4 korunum
  "yazili-momentum-ayrilan-parcalarin-kaymasi": 12,  // FİZ.12.1.4 momentumun korunumu (durgun sistemin ayrılması)
  "yazili-momentum-dik-carpisma-kayma-izi": 12,  // FİZ.12.1.4 iki boyutta momentumun korunumu (esnek olmayan çarpışma)
  // --- questions/fizik-tork-aile52.js (iskelet) ---
  "yazili-tork-cikrik-kol-tamburu": 12,  // FİZ.12.1.1 tork; FİZ.12.1.2 denge (çıkrık)
  "yazili-tork-surgulu-kantar": 12,  // FİZ.12.1.1 tork; FİZ.12.1.2 denge ve kütle merkezi (sürgülü kantar)
  "yazili-tork-merdiven-kayma-siniri": 12,  // FİZ.12.1.1 tork; FİZ.12.1.2 denge (duvara dayalı merdiven)
  "yazili-tork-kapi-mentese-kuvvetleri": 12,  // FİZ.12.1.1 tork; FİZ.12.1.2 denge (iki menteşeli kapı)
  // --- aile101 (#156) ---
  "fiz9-kaldirma-hava-kuvvet-kolay": 9,  // FİZ.9.3.6 Kaldırma kuvveti (gazlarda)
  "fiz9-kaldirma-askida-kosul-kolay": 9,  // FİZ.9.3.6 Kaldırma kuvveti (askıda kalma)
  "fiz9-kaldirma-hava-hacim-ters-orta": 9,  // FİZ.9.3.6 Kaldırma kuvveti (gazlarda, ters)
  "fiz9-kaldirma-hava-terazi-zor": 9,  // FİZ.9.3.6 Kaldırma kuvveti (gazlarda, hassas tartım)
  "fiz9-kaldirma-askida-karisim-zor": 9,  // FİZ.9.3.6 Kaldırma kuvveti (askıda kalma, karışım)
  "fiz9-vektor-iki-kuvvet-aci-ters-orta": 9,  // FİZ.9.2.4 iki vektör arasındaki açı (ters)
  "fiz9-vektor-toplam-fark-ayirma-zor": 9,  // FİZ.9.2.4 toplam ve fark vektörlerinden vektörleri bulma
  "fiz9-vektor-iki-ip-denge-zor": 9,  // FİZ.9.2.4 bileşenlere ayırma, iki iple asılı yükte denge
  "fiz9-basinc-yukseklik-acik-hava-kolay": 9,  // FİZ.9.3.4 açık hava basıncının yükseklikle değişimi
  "fiz9-basinc-su-yukselme-kolay": 9,  // FİZ.9.3.3 sıvı basıncı günlük hayatta (basınçtan yükselme yüksekliği)
  // --- questions/fizik-manyetizma-aile101.js (iskelet) ---
  "fiz10-manyetizma-yayli-cubuk-zor": 11,  // FİZ.11.2.8 akımlı tele etkiyen kuvvet, yay dengesi (sınıf alanı 10 = TYT bankası)
  // --- questions/fizik-elektrik-aile101.js (iskelet) ---
  "fiz10-elektrik-sigorta-cihaz-sayisi-orta": 10,  // FİZ.10.3.6 sigorta ile hattı koruma / FİZ.10.3.3–10.3.4 Ohm yasası, paralel kollar
  // --- k11p2 (#174) ---
  "fiz11-elektrikalan-iletken-kure-acik": 11,  // FİZ.11.2.2 elektrik alan (yüklü iletken kürenin alanı)
  "fiz11-elektrikalan-yuklu-top-atis-acik": 11,  // FİZ.11.2.2 elektrik alan (düzgün alanda yüklü cismin hareketi)
  "fiz11-elektrikalan-sigac-durum-acik": 0,  // sığaç Maarif 11'de yok (fiz11-sigac-enerji gibi)
  "fiz11-elektrikalan-isin-saptirma-ekran-acik": 0,  // levhalar arasında saptırma Maarif 11'de yok (fiz11-ealan-levha-proton-sapma gibi)
  "fiz11-manyetizma-kutle-spektrometresi-acik": 11,  // FİZ.11.2.8 manyetik alanda yüklü parçacığa etkiyen kuvvet
  "fiz11-manyetizma-makara-aki-acik": 11,  // FİZ.11.2.6 akım makarasının alanı, FİZ.11.2.10 manyetik akı
  // ht2 (#165)
  "yazili-bilim-duyarlik-okuma-bagil-hata": 9,  // FİZ.9.1.4 ölçme, alet duyarlığı ve bağıl hata
  "yazili-hareket-konum-zaman-grafik-yer-degistirme": 9,  // FİZ.9.2.6 hareketin temel kavramları (konum-zaman grafiği)
  "yazili-hareket-hareketli-ortam-yere-gore-hiz": 9,  // FİZ.9.2.6 hareketin temel kavramları (yere göre hız)
  "yazili-hareket-iki-arac-konum-tablosu-hiz-uzaklik": 9,  // FİZ.9.2.7 düzgün doğrusal hareket
  "yazili-hareket-cember-yayi-yol-yer-degistirme-tur": 9,  // FİZ.9.2.6 yol, yer değiştirme, ortalama hız
  "yazili-isi-boyca-genlesme-derz-kalan-bosluk": 0,  // genleşme Maarif programında yok (eski program 9. sınıf ısı); FİZ.9.4.2 ısı-sıcaklık ilişkisine yakın
  "yazili-isi-hal-degisimi-isi-zaman-grafigi-erime": 9,  // FİZ.9.4.3 hâl değişimi ısısı
  "yazili-isi-buz-su-karisim-kalan-buz": 9,  // FİZ.9.4.4 ısıl denge
  "yazili-isi-yalitim-isitma-suresi-verim": 9,  // FİZ.9.4.5 ısı aktarım yolları ve yalıtım
  "yazili-kaldirma-dinamometre-ozkutle-baska-sivi": 9,  // FİZ.9.3.5 kaldırma kuvveti, dinamometre ve özkütle
  "yazili-kaldirma-areometre-batma-derinligi-ozkutle": 9,  // FİZ.9.3.5 yüzme koşulu, areometre
  "yazili-kaldirma-sal-en-fazla-yuk-kisi": 9,  // FİZ.9.3.6 yüzme koşulu, en fazla yük
  // --- k1011 (11. sınıf elektrostatik ve fiber optik) ---
  "fiz11-coulomb-cift-sarkac-orta": 11, // FİZ.11.2.1 Coulomb: aynı noktadan asılı iki sarkaç
  "fiz11-coulomb-cift-sarkac-zor": 11, // FİZ.11.2.1 Coulomb: sarkaç dengesi, benzer üçgenler
  "fiz11-coulomb-dusey-denge-orta": 11, // FİZ.11.2.1 Coulomb: düşey doğrultuda denge
  "fiz11-coulomb-dusey-denge-zor": 11, // FİZ.11.2.1 Coulomb: boruda ve eğik boruda denge
  "fiz11-coulomb-eskenar-kuvvet-zor": 11, // FİZ.11.2.1 Coulomb: eşkenar üçgende bileşke kuvvet
  "yazili-elektrostatik-k1011-cift-sarkac": 11, // FİZ.11.2.1 Coulomb: çift sarkaç (açık uçlu)
  "fiz11-optik-fiber-kabul-zor": 11, // FİZ.11.3.7 fiber optik: sınır ve kabul açısı
  "yazili-optik-k1011-fiber-kablo": 11, // FİZ.11.3.7 fiber optik kablo (açık uçlu)
  // --- aile46-12 (#154) ---
  "fiz12-atom-rutherford-yaklasma-acik": 0,  // Rutherford saçılması Maarif'te yok (AYT)
  "fiz12-bhh-u-tup-sivi-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-cembersel-santrifuj-acik": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri (Maarif 11)
  "fiz12-dalga-young-sivi-icinde-acik": 12,  // FİZ.12.3.3
  "fiz12-kutlecekim-gun-uzunlugu-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-momentum-top-yer-sekme-acik": 12,  // FİZ.12.1.3 itme ve momentum değişimi
  "fiz12-modern-fotoelektron-hiz-acik": 12,  // FİZ.12.4.2
  "fiz12-modern-fotoelektrik-sensor-acik": 12,  // FİZ.12.4.3 fotoelektrik etkinin uygulamaları
  "fiz12-tork-el-arabasi-acik": 12,  // FİZ.12.1.2 denge (+ FİZ.12.1.1 tork)
  "fiz12-tork-donme-kinetik-acik": 12,  // FİZ.12.1.5 eylemsizlik momenti
  // --- aile45-12 (#144) ---
  "fiz12-bhh-iki-yay-periyot-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-modern-esik-frekans-grafik-kolay": 12,  // FİZ.12.4.2
  "fiz12-modern-fotoelektron-elektrik-alan-zor": 12,  // FİZ.12.4.2
  "fiz12-tork-asili-tabela-orta": 12,  // FİZ.12.1.2 denge (+ FİZ.12.1.1 tork)
  "fiz12-cembersel-donme-dolap-acik": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri (Maarif 11)
  "fiz12-cembersel-donen-platform-acik": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri (Maarif 11)
  "fiz12-kutlecekim-uydu-enerji-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-denge-noktasi-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-momentum-iki-boyut-carpisma-acik": 12,  // FİZ.12.1.4 Momentumun korunumu
  "fiz12-momentum-kum-arabasi-acik": 12,  // FİZ.12.1.4 Momentumun korunumu
  "fiz12-atom-iyonlasma-enerji-acik": 12,  // FİZ.12.4.7 Bohr atom modeli
  "fiz12-bhh-sarkac-gezegen-acik": 0,  // BHH Maarif'te yok (AYT)
  // --- aile44-12 (#111) ---
  "fiz12-atom-spektral-cizgi-sayisi-kolay": 12,  // FİZ.12.4.7 Bohr atom modeli (enerji düzeyleri, yayınma)
  "fiz12-atom-alfa-bozunma-enerji-orta": 12,  // FİZ.12.4.8 Nükleer enerji / tepkimeler (+ FİZ.12.1.4 momentum korunumu)
  "fiz12-atom-foton-geri-tepme-zor": 12,  // FİZ.12.4.7 Bohr atom modeli (+ FİZ.12.1.4 momentum korunumu)
  "fiz12-dalga-young-sacak-arasi-kolay": 12,  // FİZ.12.3.3
  "fiz12-dalga-iki-anten-girisim-orta": 12,  // FİZ.12.3.7 elektromanyetik dalgalar (+ FİZ.12.3.2 girişim)
  "fiz12-dalga-young-eksik-sacak-zor": 12,  // FİZ.12.3.3 (+ FİZ.12.3.4 ışıkta kırınım)
  "fiz12-momentum-ortalama-kuvvet-kolay": 12,  // FİZ.12.1.3
  "fiz12-momentum-kinetik-kayip-orta": 12,  // FİZ.12.1.4 Momentumun korunumu
  "fiz12-momentum-hareketli-rampa-zor": 12,  // FİZ.12.1.4 Momentumun korunumu
  "fiz12-kutlecekim-kuvvet-oran-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-kepler-periyot-orta": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-bhh-sarkac-uzunluk-olcum-kolay": 0,  // BHH Maarif'te yok (AYT)
  // --- aile43-12 (#95) ---
  "fiz12-cembersel-yatay-ip-gerilme-kolay": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri (Maarif 11)
  "fiz12-cembersel-duz-viraj-surtunme-kolay": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri (Maarif 11)
  "fiz12-cembersel-rotor-duvar-orta": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri (Maarif 11)
  "fiz12-cembersel-delikten-asili-kutle-orta": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri (Maarif 11)
  "fiz12-cembersel-enerji-dusey-cember-zor": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri (Maarif 11)
  "fiz12-cembersel-ip-kopma-atis-zor": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri (Maarif 11)
  "fiz12-tork-kapi-kolu-kolay": 12,  // FİZ.12.1.1 tork
  "fiz12-tork-tahterevalli-denge-kolay": 12,  // FİZ.12.1.2 denge (+ FİZ.12.1.1 tork)
  "fiz12-tork-yuvarlanan-cisim-zor": 12,  // FİZ.12.1.5 eylemsizlik momenti (+ enerji korunumu)
  "fiz12-tork-agir-makara-zor": 12,  // FİZ.12.1.5 eylemsizlik momenti (+ FİZ.12.1.1 tork)
  "fiz12-kutlecekim-ikili-yildiz-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-uydu-gezegen-yogunluk-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  // --- aile42-12 (#90) ---
  "fiz12-bhh-salinim-sayma-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-genlik-yol-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-dalga-renk-filtre-kolay": 12,  // FİZ.12.3.6 ışık ve renk (renk filtresi, renkli ışıkta cisim rengi)
  "fiz12-dalga-kirinim-belirginlik-kolay": 12,  // FİZ.12.3.1 su dalgalarında kırınım (yarık genişliği ile dalga boyu)
  "fiz12-dalga-young-ortam-zor": 12,  // FİZ.12.3.3 ışıkta girişim (Young deneyi, düzenek suya alınınca)
  "fiz12-dalga-ses-girisim-hoparlor-zor": 12,  // FİZ.12.3.2 dalgalarda girişim (iki hoparlör, yol farkı)
  "fiz12-dalga-cd-kirinim-acik": 12,  // FİZ.12.3.4 ışıkta kırınım (CD/DVD kırınım ağı gibi)
  "fiz12-dalga-gps-sinyal-acik": 12,  // FİZ.12.3.7 EM dalga kullanan cihazlar (GPS sinyali, c·Δt)
  "fiz12-modern-esik-dalgaboyu-kolay": 12,  // FİZ.12.4.2 fotoelektrik olay (eşik dalga boyu)
  "fiz12-modern-foton-enerji-renk-kolay": 12,  // FİZ.12.4.2 foton enerjisi (E = hc/λ, renkler)
  "fiz12-momentum-toplam-vektor-kolay": 12,  // FİZ.12.1.3 momentum vektörel büyüklük (toplam momentum)
  "fiz12-momentum-yuk-dusme-vagon-kolay": 12,  // FİZ.12.1.4 momentumun korunumu (yük düşen araba)
  // --- aile41-12 (#83) ---
  "fiz12-atom-spektrum-seri-acik": 12,  // FİZ.12.4.7 modern atom teorisi (spektrum serileri, çizgi sayısı)
  "fiz12-atom-gunes-kutle-kaybi-acik": 12,  // FİZ.12.4.8 nükleer enerji (E = mc², Güneş'in kütle kaybı)
  "fiz12-bhh-tunel-dunya-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-kutle-olcer-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-modern-gunes-yelkeni-acik": 0,  // foton momentumu Maarif'te yok (AYT)
  "fiz12-modern-gece-gorus-acik": 12,  // FİZ.12.4.3 fotoelektrik etkinin uygulamaları (foto-çoğaltıcı)
  "fiz12-tork-cubuk-destek-orta": 12,  // FİZ.12.1.2 denge (iki destekli kiriş)
  "fiz12-tork-anahtar-uzatma-orta": 12,  // FİZ.12.1.1 tork (anahtar ve uzatma borusu)
  "fiz12-momentum-mermi-blok-yay-zor": 12,  // FİZ.12.1.4 momentumun korunumu (+ yay enerjisi)
  "fiz12-momentum-bilardo-dik-zor": 12,  // FİZ.12.1.4 momentumun korunumu (iki boyutta esnek çarpışma)
  "fiz12-tork-merdiven-duvar-acik": 12,  // FİZ.12.1.2 denge (duvara dayalı merdiven)
  "fiz12-tork-vinc-kol-acik": 12,  // FİZ.12.1.2 denge (vinç kolu ve karşı ağırlık)
  // --- aile40-12 (#79) ---
  "fiz12-atom-spektrum-absorpsiyon-orta": 12,  // FİZ.12.4.7 modern atom teorisi (soğurma, enerji düzeyleri)
  "fiz12-atom-kaskad-foton-orta": 12,  // FİZ.12.4.7 modern atom teorisi (basamaklı geçiş, foton enerjileri)
  "fiz12-atom-baglanma-enerjisi-orta": 12,  // FİZ.12.4.8 nükleer enerji (bağlanma enerjisi)
  "fiz12-bhh-yay-enerji-hiz-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-yuzen-blok-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-temas-kaybi-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-cembersel-konik-sarkac-acik": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvet)
  "fiz12-cembersel-viraj-egim-acik": 11,  // FİZ.11.1.10 düzgün çembersel hareket (eğimli viraj)
  "fiz12-kutlecekim-kacis-enerji-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-kara-delik-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-momentum-roket-itki-acik": 12,  // FİZ.12.1.3 itme ve momentum değişimi (roket itkisi)
  "fiz12-momentum-patlama-atis-acik": 12,  // FİZ.12.1.4 momentumun korunumu (havada parçalanma)
  // --- aile34 (#50) ---
  "fiz12-momentum-itme-kolay": 12,  // FİZ.12.1.3 itme ve momentum değişimi
  "fiz12-momentum-eylemsizlik-momenti-kolay": 12,  // FİZ.12.1.5 eylemsizlik momenti
  "fiz12-momentum-acisal-korunum-kolay": 12,  // FİZ.12.1.6 açısal momentumun korunumu
  "fiz12-cembersel-kasnak-kolay": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri
  "fiz12-cembersel-dusey-tepe-kolay": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri (merkezcil kuvvet)
  "fiz12-cembersel-platform-kayma-kolay": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri (merkezcil kuvvet)
  "fiz12-cembersel-kasnak-zor": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri
  "fiz12-cembersel-dusey-tepe-zor": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri (merkezcil kuvvet)
  "fiz12-cembersel-platform-kayma-zor": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri (merkezcil kuvvet)
  "fiz12-dalga-kirinim-agi-zor": 12,  // FİZ.12.3.4 ışıkta kırınım (kırınım ağı)
  "fiz12-dalga-cift-kaynak-cizgi-zor": 12,  // FİZ.12.3.2 dairesel su dalgalarında girişim
  "fiz12-dalga-tek-yarik-aci-zor": 12,  // FİZ.12.3.4 ışıkta kırınım (tek yarık)
  // --- aile35 (#51) ---
  "fiz12-cembersel-ucak-donus-acik": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvet)
  "fiz12-cembersel-bisiklet-tekerlek-acik": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri
  "fiz12-kc-ikili-yildiz-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kc-uydu-gezegen-kutle-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-momentum-balistik-sarkac-acik": 12,  // FİZ.12.1.4 momentumun korunumu
  "fiz12-momentum-carpisma-suresi-acik": 12,  // FİZ.12.1.3 itme ve momentum değişimi
  "fiz12-tork-tahterevalli-kolay": 12,  // FİZ.12.1.2 denge (+ FİZ.12.1.1 tork)
  "fiz12-tork-levye-kolay": 12,  // FİZ.12.1.2 denge (+ FİZ.12.1.1 tork)
  "fiz12-tork-net-tork-kolay": 12,  // FİZ.12.1.1 tork
  "fiz12-tork-kutleli-makara-zor": 12,  // FİZ.12.1.5 eylemsizlik momenti (+ FİZ.12.1.1 tork)
  "fiz12-tork-yuvarlanma-egik-zor": 12,  // FİZ.12.1.5 eylemsizlik momenti
  "fiz12-tork-fren-disk-zor": 12,  // FİZ.12.1.5 eylemsizlik momenti (+ FİZ.12.1.1 tork)
  // --- k9p1 (#186) ---
  "fiz9-kuvvet-net-kuvvet-kolay": 9,  // FİZ.9.2.3 aynı doğrultudaki kuvvetlerin bileşkesi
  "fiz9-kuvvet-net-kuvvet-orta": 9,  // FİZ.9.2.3 aynı doğrultudaki kuvvetlerin bileşkesi
  "fiz9-kuvvet-net-kuvvet-zor": 9,  // FİZ.9.2.3 aynı doğrultudaki kuvvetlerin bileşkesi
  "fiz9-kuvvet-agirlik-gezegen-kolay": 9,  // FİZ.9.2.5 temel kuvvetler (kütle çekim: ağırlık)
  "fiz9-kuvvet-agirlik-gezegen-orta": 9,  // FİZ.9.2.5 temel kuvvetler (kütle çekim: ağırlık)
  "fiz9-kuvvet-agirlik-gezegen-zor": 9,  // FİZ.9.2.5 temel kuvvetler (kütle çekim: ağırlık)
  "fiz9-kuvvet-temel-kuvvet-oran-kolay": 9,  // FİZ.9.2.5 temel kuvvetleri karşılaştırma
  "fiz9-kuvvet-temel-kuvvet-oran-orta": 9,  // FİZ.9.2.5 temel kuvvetleri karşılaştırma
  "fiz9-kuvvet-temel-kuvvet-oran-zor": 9,  // FİZ.9.2.5 temel kuvvetleri karşılaştırma
  "fiz9-kuvvet-cekimi-yenme-kolay": 9,  // FİZ.9.2.5 temel kuvvetleri karşılaştırma
  "fiz9-kuvvet-cekimi-yenme-orta": 9,  // FİZ.9.2.5 temel kuvvetleri karşılaştırma
  "fiz9-kuvvet-cekimi-yenme-zor": 9,  // FİZ.9.2.5 temel kuvvetleri karşılaştırma
  // --- k1011 (11. sınıf hareket) ---
  "fiz11-hareket-vt-alan-kolay": 11,  // FİZ.11.1.1 serbest düşme ivmesi
  "fiz11-hareket-vt-eksik-deger-orta": 11,  // FİZ.11.1.2 serbest düşme (kanıt, deney)
  "fiz11-hareket-vt-iki-evre-zor": 11,  // FİZ.11.1.1 serbest düşme ivmesi
  "fiz11-hareket-cetvel-tepki-kolay": 11,  // FİZ.11.1.2 serbest düşme (kanıt, deney)
  "fiz11-hareket-cetvel-tepki-orta": 11,  // FİZ.11.1.2 serbest düşme (kanıt, deney)
  "fiz11-hareket-cetvel-tepki-zor": 11,  // FİZ.11.1.2 serbest düşme (kanıt, deney)
  "fiz11-hareket-asagi-atis-hiz-kolay": 11,  // FİZ.11.1.1 serbest düşme ivmesi
  "fiz11-hareket-asagi-atis-yol-orta": 11,  // FİZ.11.1.2 serbest düşme (kanıt, deney)
  "fiz11-hareket-asagi-atis-iki-cisim-zor": 11,  // FİZ.11.1.2 serbest düşme (kanıt, deney)
  "fiz11-hareket-damla-aralik-kolay": 11,  // FİZ.11.1.1 serbest düşme ivmesi
  "fiz11-hareket-damla-kanit-orta": 11,  // FİZ.11.1.2 serbest düşme (kanıt, deney)
  "fiz11-hareket-damla-olcum-zor": 11,  // FİZ.11.1.2 serbest düşme (kanıt, deney)
  "fiz11-hareket-g-olcum-kolay": 11,  // FİZ.11.1.1 serbest düşme ivmesi
  "fiz11-hareket-g-olcum-orta": 11,  // FİZ.11.1.2 serbest düşme (kanıt, deney)
  "fiz11-hareket-g-olcum-zor": 11,  // FİZ.11.1.2 serbest düşme (kanıt, deney)
  "fiz11-hareket-gezegen-kolay": 11,  // FİZ.11.1.1 serbest düşme ivmesi
  "yazili-hareket-k1011-yukari-atis-vt": 11,  // FİZ.11.1.1 serbest düşme ivmesi
  "yazili-hareket-k1011-tepki-suresi": 11,  // FİZ.11.1.2 serbest düşme (kanıt, deney)
  "yazili-hareket-k1011-asagi-atis-iki-cisim": 11,  // FİZ.11.1.1 serbest düşme ivmesi
  "yazili-hareket-k1011-damla-dizisi": 11,  // FİZ.11.1.1 serbest düşme ivmesi
  "yazili-hareket-k1011-isik-kapisi-g": 11,  // FİZ.11.1.2 serbest düşme (kanıt, deney)
  // --- k1011 (11. sınıf elektrik alan) ---
  "fiz11-elektrikalan-dik-yerlesim-orta": 11,  // FİZ.11.2.2 elektrik alan
  "fiz11-elektrikalan-sonda-olcum-kolay": 11,  // FİZ.11.2.2 elektrik alan
  "fiz11-elektrikalan-sonda-olcum-orta": 11,  // FİZ.11.2.2 elektrik alan
  "fiz11-elektrikalan-sonda-yuk-konumu-zor": 11,  // FİZ.11.2.2 elektrik alan
  "fiz11-elektrikalan-eskenar-bileske-zor": 11,  // FİZ.11.2.2 elektrik alan
  "fiz11-elektrikalan-kabuk-faraday-zor": 11,  // FİZ.11.2.3 elektrik alan
  "fiz11-elektrikalan-bileske-ivme-zor": 11,  // FİZ.11.2.2 elektrik alan
  "fiz11-elektrikalan-dogru-uc-yuk-zor": 11,  // FİZ.11.2.2 elektrik alan
  "fiz11-elektrikalan-ip-sapma-zor": 11,  // FİZ.11.2.2 elektrik alan (+ FİZ.11.2.1 Coulomb)
  "yazili-elektrikalan-k1011-sonda-tablosu": 11,  // FİZ.11.2.2 elektrik alan
  "yazili-elektrikalan-k1011-faraday-kabuk": 11,  // FİZ.11.2.3 elektrik alan
  "fiz9-bilim-mertebe-tahmini-zor": 9,  // FİZ.9.2.1 birim dönüşümü zinciri ve bilimsel gösterim (büyüklük mertebesi)
  "yazili-bilim-k1011-eratosthenes": 9,  // FİZ.9.1.3 bilim insanlarının deneyimleri (Eratosthenes)
  "yazili-bilim-k1011-galileo-egik-duzlem": 9,  // FİZ.9.1.3 bilim insanlarının deneyimleri (Galileo)
  "yazili-bilim-k1011-deprem-istasyonu": 9,  // FİZ.9.1.4 kariyer: jeofizik, deprem gözlem merkezi
  // ht1 (#164)
  "fiz9-bilim-ht1-ozkutle-iki-olcum-zor": 9,  // FİZ.9.2.1 ölçme, birim dönüşümü ve özkütle
  "yazili-bilim-ht1-bilimsel-gosterim-zincir": 9,  // FİZ.9.2.1 birim dönüşümü, bilimsel gösterim, anlamlı basamak
  "fiz9-vektor-ht1-fark-kareli-kolay": 9,  // FİZ.9.2.4 vektörlerin katı, farkı ve büyüklüğü (kareli zemin)
  "fiz10-elektrostatik-ht1-coulomb-oran-kolay": 0,  // elektrostatik/Coulomb Maarif programında yok (TYT)
  "fiz10-hareket-ht1-rampa-duz-yol-zor": 10,  // FİZ.10.1.2 sabit ivmeli hareket (iki evre)
  "fiz10-hareket-ht1-at-grafik-konum-zor": 10,  // FİZ.10.1.2 sabit ivmeli hareket (a–t grafiği, konum)
  "yazili-basinc-ht1-u-borusu-iki-sivi": 9,  // FİZ.9.3.2 durgun sıvılarda basınç (karışmayan iki sıvı)
  "yazili-basinc-ht1-barometre-cmhg": 9,  // FİZ.9.3.4 açık hava basıncı (cıva barometresi)
  "yazili-basinc-ht1-bilesik-kap-seviye": 9,  // FİZ.9.3.2 durgun sıvılarda basınç (bileşik kaplar)
  "yazili-basinc-ht1-kesit-aktarma-basinc-kuvvet": 9,  // FİZ.9.3.2 durgun sıvılarda basınç ve taban kuvveti
  "yazili-bilim-ht1-deney-degiskenler-sonuc": 9,  // FİZ.9.1.1 bilimsel yöntem: değişkenler, veriden sonuç
  "yazili-bilim-ht1-turetilmis-nicelik-skaler-vektor": 9,  // FİZ.9.2.1 ve FİZ.9.2.2 temel/türetilmiş nicelikler, skaler/vektörel
  // --- questions/fizik-12-atom.js (#222) ---
  "fiz12-atom-xisini-kesim-kolay": 12,  // FİZ.12.4.7 modern atom teorisi (X ışını tüpü)
  "fiz12-atom-xisini-gerilim-orta": 12,  // FİZ.12.4.7 (X ışını tüpü)
  "fiz12-atom-xisini-guc-zor": 12,  // FİZ.12.4.7 (X ışını tüpü)
  "fiz12-atom-xisini-tup-acik": 12,  // FİZ.12.4.7 (X ışını tüpü)
  "fiz12-atom-hidrojenimsi-iyonlasma-kolay": 12,  // FİZ.12.4.7 (tek elektronlu iyonlar)
  "fiz12-atom-hidrojenimsi-z-bulma-orta": 12,  // FİZ.12.4.7 (tek elektronlu iyonlar)
  "fiz12-atom-hidrojenimsi-dalgaboyu-zor": 12,  // FİZ.12.4.7 (tek elektronlu iyonlar)
  "fiz12-atom-hidrojenimsi-iyon-acik": 12,  // FİZ.12.4.7 (tek elektronlu iyonlar)
  "fiz12-atom-cekirdek-yaricap-kolay": 12,  // FİZ.12.4.7 (çekirdek boyutu)
  "fiz12-atom-cekirdek-kutle-no-orta": 12,  // FİZ.12.4.7 (çekirdek boyutu)
  "fiz12-atom-cekirdek-engel-zor": 12,  // FİZ.12.4.7 (çekirdek boyutu)
  "fiz12-atom-cekirdek-boyut-acik": 12,  // FİZ.12.4.7 (çekirdek boyutu)
  // --- questions/fizik-12-dalga.js (#222) ---
  "fiz12-dalga-doppler-frekans-kolay": 0,  // Doppler Maarif 12'de yok (AYT)
  "fiz12-dalga-doppler-hiz-orta": 0,  // Doppler Maarif 12'de yok (AYT)
  "fiz12-dalga-doppler-gecis-zor": 0,  // Doppler Maarif 12'de yok (AYT)
  "fiz12-dalga-doppler-siren-acik": 12,  // FİZ.12.3.7 dalga kullanan cihazlar (Doppler)
  "fiz12-dalga-ince-zar-kalinlik-kolay": 12,  // FİZ.12.3.3 ışıkta girişim (ince zar)
  "fiz12-dalga-ince-zar-dalgaboyu-orta": 12,  // FİZ.12.3.3 ışıkta girişim (ince zar)
  "fiz12-dalga-ince-zar-gorunur-zor": 12,  // FİZ.12.3.3 ışıkta girişim (ince zar)
  "fiz12-dalga-ince-zar-acik": 12,  // FİZ.12.3.3 ışıkta girişim (ince zar)
  "fiz12-dalga-iki-renk-sacak-no-kolay": 12,  // FİZ.12.3.3 ışıkta girişim (iki renk, çift yarık)
  "fiz12-dalga-iki-renk-konum-orta": 12,  // FİZ.12.3.3 ışıkta girişim (iki renk, çift yarık)
  "fiz12-dalga-iki-renk-bilinmeyen-zor": 12,  // FİZ.12.3.3 ışıkta girişim (iki renk, çift yarık)
  "fiz12-dalga-iki-renk-acik": 12,  // FİZ.12.3.3 ışıkta girişim (iki renk, çift yarık)
  // --- questions/fizik-12-modern.js (#222) ---
  "fiz12-modern-goreli-enerji-kolay": 0,  // özel görelilik Maarif 12'de yok (AYT)
  "fiz12-modern-goreli-hiz-orta": 0,  // özel görelilik Maarif 12'de yok (AYT)
  "fiz12-modern-goreli-omur-zor": 0,  // özel görelilik Maarif 12'de yok (AYT)
  "fiz12-modern-goreli-enerji-acik": 12,  // FİZ.12.4.1 modern fiziğin doğuşu (kütle-enerji)
  "fiz12-modern-cift-olusum-kinetik-kolay": 12,  // FİZ.12.4.6 standart model (madde-karşı madde, çift oluşumu)
  "fiz12-modern-cift-olusum-dalgaboyu-orta": 12,  // FİZ.12.4.6 standart model (madde-karşı madde, çift oluşumu)
  "fiz12-modern-cift-olusum-pet-zor": 12,  // FİZ.12.4.6 standart model (madde-karşı madde, çift oluşumu)
  "fiz12-modern-cift-olusum-acik": 12,  // FİZ.12.4.6 standart model (madde-karşı madde, çift oluşumu)
  // --- questions/fizik-12-bhh.js (#222) ---
  "fiz12-bhh-faz-zaman-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-faz-periyot-orta": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-faz-duzenek-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-faz-zaman-acik": 0,  // BHH Maarif'te yok (AYT)
  // --- questions/fizik-12-cembersel.js (#222) ---
  "fiz12-cembersel-karsilasma-ayni-kolay": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri (periyot, açısal hız)
  "fiz12-cembersel-karsilasma-periyot-orta": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri (periyot, açısal hız)
  "fiz12-cembersel-karsilasma-cozumle-zor": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri (periyot, açısal hız)
  "fiz12-cembersel-karsilasma-acik": 11,  // FİZ.11.1.10 düzgün çembersel hareketin değişkenleri (periyot, açısal hız)
  "fiz12-cembersel-kase-kolay": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-kase-orta": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-kase-zor": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-kase-acik": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-iki-kutle-kolay": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-iki-kutle-orta": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-iki-kutle-zor": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-iki-kutle-acik": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-tegetsel-ivme-kolay": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-tegetsel-ivme-orta": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-tegetsel-ivme-zor": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-tegetsel-ivme-acik": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-yapay-cekim-kolay": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-yapay-cekim-orta": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-yapay-cekim-zor": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-yapay-cekim-acik": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-acisal-momentum-kolay": 0,  // açısal momentum Maarif programında yok (AYT)
  "fiz12-cembersel-acisal-momentum-orta": 0,  // açısal momentum Maarif programında yok (AYT)
  "fiz12-cembersel-acisal-momentum-zor": 0,  // açısal momentum Maarif programında yok (AYT)
  "fiz12-cembersel-acisal-momentum-acik": 0,  // açısal momentum Maarif programında yok (AYT)
  "fiz12-cembersel-surtunmeli-viraj-kolay": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-surtunmeli-viraj-orta": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-surtunmeli-viraj-zor": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-surtunmeli-viraj-acik": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-donen-sivi-kolay": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-donen-sivi-orta": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-donen-sivi-zor": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-donen-sivi-acik": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-acisal-ivme-kolay": 0,  // açısal ivmeli dönme Maarif 12 programında yok (AYT)
  "fiz12-cembersel-acisal-ivme-orta": 0,  // açısal ivmeli dönme Maarif 12 programında yok (AYT)
  "fiz12-cembersel-acisal-ivme-zor": 0,  // açısal ivmeli dönme Maarif 12 programında yok (AYT)
  "fiz12-cembersel-acisal-ivme-acik": 0,  // açısal ivmeli dönme Maarif 12 programında yok (AYT)
  "fiz12-cembersel-zincirli-salincak-kolay": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-zincirli-salincak-orta": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-zincirli-salincak-zor": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-zincirli-salincak-acik": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-egilme-kolay": 11,  // FİZ.11.1.10 düzgün çembersel hareket (virajda sürtünme, eğilme açısı)
  "fiz12-cembersel-egilme-orta": 11,  // FİZ.11.1.10 düzgün çembersel hareket (virajda sürtünme, eğilme açısı)
  "fiz12-cembersel-egilme-zor": 11,  // FİZ.11.1.10 düzgün çembersel hareket (virajda sürtünme, eğilme açısı)
  "fiz12-cembersel-egilme-acik": 11,  // FİZ.11.1.10 düzgün çembersel hareket (virajda sürtünme, eğilme açısı)
  "fiz12-cembersel-yarim-kure-kolay": 11,  // FİZ.11.1.10 çembersel hareket (yarım küreden ayrılma, merkezcil kuvvet)
  "fiz12-cembersel-yarim-kure-orta": 11,  // FİZ.11.1.10 çembersel hareket (yarım küreden ayrılma, merkezcil kuvvet)
  "fiz12-cembersel-yarim-kure-zor": 11,  // FİZ.11.1.10 çembersel hareket (yarım küreden ayrılma, merkezcil kuvvet)
  "fiz12-cembersel-yarim-kure-acik": 11,  // FİZ.11.1.10 çembersel hareket (yarım küreden ayrılma, merkezcil kuvvet)
  "fiz12-cembersel-iki-ipli-donme-kolay": 11,  // FİZ.11.1.10 düzgün çembersel hareket (iki iple dönen top, merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-iki-ipli-donme-orta": 11,  // FİZ.11.1.10 düzgün çembersel hareket (iki iple dönen top, merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-iki-ipli-donme-zor": 11,  // FİZ.11.1.10 düzgün çembersel hareket (iki iple dönen top, merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-iki-ipli-donme-acik": 11,  // FİZ.11.1.10 düzgün çembersel hareket (iki iple dönen top, merkezcil kuvvetin kaynağı)
  "fiz12-cembersel-yuvarlanma-kolay": 12,  // FİZ.12.1.5 dönme kinetik enerjisi (kaymadan yuvarlanma)
  "fiz12-cembersel-yuvarlanma-orta": 12,  // FİZ.12.1.5 dönme kinetik enerjisi (kaymadan yuvarlanma)
  "fiz12-cembersel-yuvarlanma-zor": 12,  // FİZ.12.1.5 dönme kinetik enerjisi (kaymadan yuvarlanma)
  "fiz12-cembersel-yuvarlanma-acik": 12,  // FİZ.12.1.5 dönme kinetik enerjisi (kaymadan yuvarlanma)
  "fiz12-cembersel-yayli-donme-kolay": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvveti yay sağlar)
  "fiz12-cembersel-yayli-donme-orta": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvveti yay sağlar)
  "fiz12-cembersel-yayli-donme-zor": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvveti yay sağlar)
  "fiz12-cembersel-yayli-donme-acik": 11,  // FİZ.11.1.10 düzgün çembersel hareket (merkezcil kuvveti yay sağlar)
  "fiz12-cembersel-tumsek-kolay": 11,  // FİZ.11.1.10 düzgün çembersel hareket (tümsek ve çukurda tepki kuvveti)
  "fiz12-cembersel-tumsek-orta": 11,  // FİZ.11.1.10 düzgün çembersel hareket (tümsek ve çukurda tepki kuvveti)
  "fiz12-cembersel-tumsek-zor": 11,  // FİZ.11.1.10 düzgün çembersel hareket (tümsek ve çukurda tepki kuvveti)
  "fiz12-cembersel-tumsek-acik": 11,  // FİZ.11.1.10 düzgün çembersel hareket (tümsek ve çukurda tepki kuvveti)
  "fiz12-cembersel-vites-kolay": 11,  // FİZ.11.1.10 düzgün çembersel hareket (bisiklet vitesi, dişli ve zincir)
  "fiz12-cembersel-vites-orta": 11,  // FİZ.11.1.10 düzgün çembersel hareket (bisiklet vitesi, dişli ve zincir)
  "fiz12-cembersel-vites-zor": 11,  // FİZ.11.1.10 düzgün çembersel hareket (bisiklet vitesi, dişli ve zincir)
  "fiz12-cembersel-vites-acik": 11,  // FİZ.11.1.10 düzgün çembersel hareket (bisiklet vitesi, dişli ve zincir)
  "fiz12-cembersel-optik-disk-kolay": 11,  // FİZ.11.1.10 düzgün çembersel hareket (sabit çizgisel hızla dönen optik disk)
  "fiz12-cembersel-optik-disk-orta": 11,  // FİZ.11.1.10 düzgün çembersel hareket (sabit çizgisel hızla dönen optik disk)
  "fiz12-cembersel-optik-disk-zor": 11,  // FİZ.11.1.10 düzgün çembersel hareket (sabit çizgisel hızla dönen optik disk)
  "fiz12-cembersel-optik-disk-acik": 11,  // FİZ.11.1.10 düzgün çembersel hareket (sabit çizgisel hızla dönen optik disk)
  // --- questions/fizik-12-vektor.js (#222) ---
  "fiz12-vektor-ip-yay-kolay": 12,  // FİZ.12.1.2 denge (kesişen kuvvetler: ip, yay)
  "fiz12-vektor-ip-yay-ters-orta": 12,  // FİZ.12.1.2 denge (kesişen kuvvetler: ip, yay)
  "fiz12-vektor-ip-yay-iki-adim-zor": 12,  // FİZ.12.1.2 denge (kesişen kuvvetler: ip, yay)
  "fiz12-vektor-ip-yay-acik": 12,  // FİZ.12.1.2 denge (kesişen kuvvetler: ip, yay)
  "fiz12-vektor-romorkor-kolay": 12,  // FİZ.12.1.2 denge (sabit hızda kuvvet bileşenleri)
  "fiz12-vektor-romorkor-ters-orta": 12,  // FİZ.12.1.2 denge (sabit hızda kuvvet bileşenleri)
  "fiz12-vektor-romorkor-zor": 12,  // FİZ.12.1.2 denge (sabit hızda kuvvet bileşenleri)
  "fiz12-vektor-romorkor-acik": 12,  // FİZ.12.1.2 denge (sabit hızda kuvvet bileşenleri)
  "fiz12-vektor-halka-ip-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (ip üzerinde kayan halka)
  "fiz12-vektor-halka-ip-orta": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (ip üzerinde kayan halka)
  "fiz12-vektor-halka-ip-zor": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (ip üzerinde kayan halka)
  "fiz12-vektor-halka-ip-acik": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (ip üzerinde kayan halka)
  "fiz12-vektor-balon-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (rüzgârda ipe bağlı balon)
  "fiz12-vektor-balon-orta": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (rüzgârda ipe bağlı balon)
  "fiz12-vektor-balon-zor": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (rüzgârda ipe bağlı balon)
  "fiz12-vektor-balon-acik": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (rüzgârda ipe bağlı balon)
  "fiz12-vektor-ust-uste-boru-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (üst üste silindirler)
  "fiz12-vektor-ust-uste-boru-orta": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (üst üste silindirler)
  "fiz12-vektor-ust-uste-boru-zor": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (üst üste silindirler)
  "fiz12-vektor-ust-uste-boru-acik": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (üst üste silindirler)
  "fiz12-vektor-kuvvet-masasi-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (kuvvet masası)
  "fiz12-vektor-kuvvet-masasi-orta": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (kuvvet masası)
  "fiz12-vektor-kuvvet-masasi-zor": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (kuvvet masası)
  "fiz12-vektor-kuvvet-masasi-acik": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (kuvvet masası)
  "fiz12-vektor-avize-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (avize zincirleri, üç boyut)
  "fiz12-vektor-avize-orta": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (avize zincirleri, üç boyut)
  "fiz12-vektor-avize-zor": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (avize zincirleri, üç boyut)
  "fiz12-vektor-avize-acik": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (avize zincirleri, üç boyut)
  "fiz12-vektor-yuklu-sarkac-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (yüklü sarkaçlar)
  "fiz12-vektor-yuklu-sarkac-orta": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (yüklü sarkaçlar)
  "fiz12-vektor-yuklu-sarkac-zor": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (yüklü sarkaçlar)
  "fiz12-vektor-yuklu-sarkac-acik": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (yüklü sarkaçlar)
  "fiz12-vektor-asimetrik-ip-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (farklı boylu iki ip)
  "fiz12-vektor-asimetrik-ip-orta": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (farklı boylu iki ip)
  "fiz12-vektor-asimetrik-ip-zor": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (farklı boylu iki ip)
  "fiz12-vektor-asimetrik-ip-acik": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (farklı boylu iki ip)
  "fiz12-vektor-kayan-makara-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (ip üzerinde kayan makara)
  "fiz12-vektor-kayan-makara-orta": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (ip üzerinde kayan makara)
  "fiz12-vektor-kayan-makara-zor": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (ip üzerinde kayan makara)
  "fiz12-vektor-kayan-makara-acik": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (ip üzerinde kayan makara)
  "fiz12-vektor-ucurtma-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (uçurtma)
  "fiz12-vektor-ucurtma-orta": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (uçurtma)
  "fiz12-vektor-ucurtma-zor": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (uçurtma)
  "fiz12-vektor-ucurtma-acik": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (uçurtma)
  "fiz12-vektor-sapan-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (sapan lastikleri)
  "fiz12-vektor-sapan-orta": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (sapan lastikleri)
  "fiz12-vektor-sapan-zor": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (sapan lastikleri)
  "fiz12-vektor-sapan-acik": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (sapan lastikleri)
  "fiz12-vektor-lami-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (Lami teoremi)
  "fiz12-vektor-lami-orta": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (Lami teoremi)
  "fiz12-vektor-lami-zor": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (Lami teoremi)
  "fiz12-vektor-lami-acik": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (Lami teoremi)
  "fiz12-vektor-bom-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (bom ve halat)
  "fiz12-vektor-bom-orta": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (bom ve halat)
  "fiz12-vektor-bom-zor": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (bom ve halat)
  "fiz12-vektor-bom-acik": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (bom ve halat)
  "fiz12-vektor-yelken-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (yelkenli tekne)
  "fiz12-vektor-yelken-orta": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (yelkenli tekne)
  "fiz12-vektor-yelken-zor": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (yelkenli tekne)
  "fiz12-vektor-yelken-acik": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (yelkenli tekne)
  "fiz12-vektor-tirmanici-kolay": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (duvardaki tırmanıcı)
  "fiz12-vektor-tirmanici-orta": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (duvardaki tırmanıcı)
  "fiz12-vektor-tirmanici-zor": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (duvardaki tırmanıcı)
  "fiz12-vektor-tirmanici-acik": 12,  // FİZ.12.1.2 kesişen kuvvetlerin dengesi (duvardaki tırmanıcı)
  // --- questions/fizik-12-kutlecekim.js (#222) ---
  "fiz12-kutlecekim-yukseklik-g-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-yukseklik-g-ters-orta": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-yukseklik-g-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-yukseklik-g-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-donen-gezegen-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-donen-gezegen-orta": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-donen-gezegen-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-donen-gezegen-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-net-cekim-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-net-cekim-orta": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-net-cekim-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-net-cekim-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-gelgit-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-gelgit-orta": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-gelgit-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-gelgit-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-yorunge-enerji-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-yorunge-enerji-orta": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-yorunge-enerji-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-yorunge-enerji-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-kacis-hizi-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-kacis-hizi-orta": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-kacis-hizi-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-kacis-hizi-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-yorunge-hizalanma-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-yorunge-hizalanma-orta": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-yorunge-hizalanma-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-yorunge-hizalanma-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-kabuk-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-kabuk-orta": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-kabuk-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-kabuk-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-eliptik-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-eliptik-orta": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-eliptik-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-eliptik-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-hohmann-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-hohmann-orta": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-hohmann-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-hohmann-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-yogunluk-periyot-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-yogunluk-periyot-orta": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-yogunluk-periyot-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-yogunluk-periyot-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-roche-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-roche-orta": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-roche-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-roche-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-uzay-asansoru-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-uzay-asansoru-orta": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-uzay-asansoru-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-uzay-asansoru-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-tutulma-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-tutulma-orta": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-tutulma-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-tutulma-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-derinlik-g-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-derinlik-g-orta": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-derinlik-g-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-derinlik-g-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-sistem-enerjisi-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-sistem-enerjisi-orta": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-sistem-enerjisi-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-sistem-enerjisi-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-uzaktan-dusme-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-uzaktan-dusme-orta": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-uzaktan-dusme-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-uzaktan-dusme-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-galaksi-donme-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-galaksi-donme-orta": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-galaksi-donme-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-galaksi-donme-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-hill-kuresi-kolay": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-hill-kuresi-orta": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-hill-kuresi-zor": 0,  // kütle çekim Maarif programında yok (AYT)
  "fiz12-kutlecekim-hill-kuresi-acik": 0,  // kütle çekim Maarif programında yok (AYT)
  // --- questions/fizik-12-atom.js, ek aile (#222) ---
  "fiz12-atom-tarihleme-kolay": 12,  // FİZ.12.4.7 radyoaktivite (yarı ömür)
  "fiz12-atom-tarihleme-orta": 12,  // FİZ.12.4.7 radyoaktivite (yarı ömür)
  "fiz12-atom-tarihleme-zor": 12,  // FİZ.12.4.7 radyoaktivite (yarı ömür)
  "fiz12-atom-tarihleme-acik": 12,  // FİZ.12.4.7 radyoaktivite (yarı ömür)
  "fiz12-atom-aktivite-kolay": 12,  // FİZ.12.4.7 radyoaktivite (yarı ömür)
  "fiz12-atom-aktivite-orta": 12,  // FİZ.12.4.7 radyoaktivite (yarı ömür)
  "fiz12-atom-aktivite-zor": 12,  // FİZ.12.4.7 radyoaktivite (yarı ömür)
  "fiz12-atom-aktivite-acik": 12,  // FİZ.12.4.7 radyoaktivite (yarı ömür)
  "fiz12-atom-q-degeri-kolay": 12,  // FİZ.12.4.8 nükleer enerji / tepkimeler
  "fiz12-atom-q-degeri-orta": 12,  // FİZ.12.4.8 nükleer enerji / tepkimeler
  "fiz12-atom-q-degeri-zor": 12,  // FİZ.12.4.8 nükleer enerji / tepkimeler
  "fiz12-atom-q-degeri-acik": 12,  // FİZ.12.4.8 nükleer enerji / tepkimeler
  "fiz12-atom-elektron-dalgasi-kolay": 0,  // de Broglie Maarif programında yok (AYT)
  "fiz12-atom-elektron-dalgasi-orta": 0,  // de Broglie Maarif programında yok (AYT)
  "fiz12-atom-elektron-dalgasi-zor": 0,  // de Broglie Maarif programında yok (AYT)
  "fiz12-atom-elektron-dalgasi-acik": 0,  // de Broglie Maarif programında yok (AYT)
  "fiz12-atom-yari-kalinlik-kolay": 12,  // FİZ.12.4.7 radyoaktivite (ışınımın zırhlanması)
  "fiz12-atom-yari-kalinlik-orta": 12,  // FİZ.12.4.7 radyoaktivite (ışınımın zırhlanması)
  "fiz12-atom-yari-kalinlik-zor": 12,  // FİZ.12.4.7 radyoaktivite (ışınımın zırhlanması)
  "fiz12-atom-yari-kalinlik-acik": 12,  // FİZ.12.4.7 radyoaktivite (ışınımın zırhlanması)
  "fiz12-atom-doz-kolay": 12,  // FİZ.12.4.7 radyoaktivite (ışınımın canlılara etkisi, doz)
  "fiz12-atom-doz-orta": 12,  // FİZ.12.4.7 radyoaktivite (ışınımın canlılara etkisi, doz)
  "fiz12-atom-doz-zor": 12,  // FİZ.12.4.7 radyoaktivite (ışınımın canlılara etkisi, doz)
  "fiz12-atom-doz-acik": 12,  // FİZ.12.4.7 radyoaktivite (ışınımın canlılara etkisi, doz)
  "fiz12-atom-bragg-kolay": 0,  // Bragg kırınımı Maarif programında yok (AYT ötesi uzantı)
  "fiz12-atom-bragg-orta": 0,  // Bragg kırınımı Maarif programında yok (AYT ötesi uzantı)
  "fiz12-atom-bragg-zor": 0,  // Bragg kırınımı Maarif programında yok (AYT ötesi uzantı)
  "fiz12-atom-bragg-acik": 0,  // Bragg kırınımı Maarif programında yok (AYT ötesi uzantı)
  "fiz12-atom-franck-hertz-kolay": 12,  // FİZ.12.4.7 Modern atom teorisi (enerji düzeyleri, uyarılma)
  "fiz12-atom-franck-hertz-orta": 12,  // FİZ.12.4.7 Modern atom teorisi (enerji düzeyleri, uyarılma)
  "fiz12-atom-franck-hertz-zor": 12,  // FİZ.12.4.7 Modern atom teorisi (enerji düzeyleri, uyarılma)
  "fiz12-atom-franck-hertz-acik": 12,  // FİZ.12.4.7 Modern atom teorisi (enerji düzeyleri, uyarılma)
  "fiz12-atom-rtg-kolay": 0,  // Yarı ömür / radyoaktivite Maarif 12.sınıfta yok (AYT)
  "fiz12-atom-rtg-orta": 0,  // Yarı ömür / radyoaktivite Maarif 12.sınıfta yok (AYT)
  "fiz12-atom-rtg-zor": 0,  // Yarı ömür / radyoaktivite Maarif 12.sınıfta yok (AYT)
  "fiz12-atom-rtg-acik": 0,  // Yarı ömür / radyoaktivite Maarif 12.sınıfta yok (AYT)
  "fiz12-atom-moderator-kolay": 12,  // FİZ.12.4.8 nükleer enerji (reaktörde nötronların yavaşlatılması)
  "fiz12-atom-moderator-orta": 12,  // FİZ.12.4.8 nükleer enerji (reaktörde nötronların yavaşlatılması)
  "fiz12-atom-moderator-zor": 12,  // FİZ.12.4.8 nükleer enerji (reaktörde nötronların yavaşlatılması)
  "fiz12-atom-moderator-acik": 12,  // FİZ.12.4.8 nükleer enerji (reaktörde nötronların yavaşlatılması)
  "fiz12-atom-moseley-kolay": 12,  // FİZ.12.4.7 (karakteristik X ışınları, Moseley yasası)
  "fiz12-atom-moseley-orta": 12,  // FİZ.12.4.7 (karakteristik X ışınları, Moseley yasası)
  "fiz12-atom-moseley-zor": 12,  // FİZ.12.4.7 (karakteristik X ışınları, Moseley yasası)
  "fiz12-atom-moseley-acik": 12,  // FİZ.12.4.7 (karakteristik X ışınları, Moseley yasası)
  "fiz12-atom-zincir-denge-kolay": 12,  // FİZ.12.4.7 radyoaktivite (yarı ömür, radyoaktif denge)
  "fiz12-atom-zincir-denge-orta": 12,  // FİZ.12.4.7 radyoaktivite (yarı ömür, radyoaktif denge)
  "fiz12-atom-zincir-denge-zor": 12,  // FİZ.12.4.7 radyoaktivite (yarı ömür, radyoaktif denge)
  "fiz12-atom-zincir-denge-acik": 12,  // FİZ.12.4.7 radyoaktivite (yarı ömür, radyoaktif denge)
  "fiz12-atom-bohr-akim-kolay": 12,  // FİZ.12.4.7 Bohr atom modeli (yörünge akımı ve manyetik moment)
  "fiz12-atom-bohr-akim-orta": 12,  // FİZ.12.4.7 Bohr atom modeli (yörünge akımı ve manyetik moment)
  "fiz12-atom-bohr-akim-zor": 12,  // FİZ.12.4.7 Bohr atom modeli (yörünge akımı ve manyetik moment)
  "fiz12-atom-bohr-akim-acik": 12,  // FİZ.12.4.7 Bohr atom modeli (yörünge akımı ve manyetik moment)
  "fiz12-atom-pozitronyum-kolay": 12,  // FİZ.12.4.7 Bohr atom modeli (pozitronyum, indirgenmiş kütle)
  "fiz12-atom-pozitronyum-orta": 12,  // FİZ.12.4.7 Bohr atom modeli (pozitronyum, indirgenmiş kütle)
  "fiz12-atom-pozitronyum-zor": 12,  // FİZ.12.4.7 Bohr atom modeli (pozitronyum, indirgenmiş kütle)
  "fiz12-atom-pozitronyum-acik": 12,  // FİZ.12.4.7 Bohr atom modeli (pozitronyum, indirgenmiş kütle)
  "fiz12-atom-zeeman-kolay": 0,  // Zeeman olayı Maarif programında yok (AYT dışı)
  "fiz12-atom-zeeman-orta": 0,  // Zeeman olayı Maarif programında yok (AYT dışı)
  "fiz12-atom-zeeman-zor": 0,  // Zeeman olayı Maarif programında yok (AYT dışı)
  "fiz12-atom-zeeman-acik": 0,  // Zeeman olayı Maarif programında yok (AYT dışı)
  "fiz12-atom-hidrojen-21cm-kolay": 0,  // Aşırı ince yapı (21 cm çizgisi) Maarif programında yok (AYT dışı)
  "fiz12-atom-hidrojen-21cm-orta": 0,  // Aşırı ince yapı (21 cm çizgisi) Maarif programında yok (AYT dışı)
  "fiz12-atom-hidrojen-21cm-zor": 0,  // Aşırı ince yapı (21 cm çizgisi) Maarif programında yok (AYT dışı)
  "fiz12-atom-hidrojen-21cm-acik": 0,  // Aşırı ince yapı (21 cm çizgisi) Maarif programında yok (AYT dışı)
  "fiz12-atom-rydberg-atomu-kolay": 12,  // FİZ.12.4.7 Bohr atom modeli (yüksek uyarılmış Rydberg atomları)
  "fiz12-atom-rydberg-atomu-orta": 12,  // FİZ.12.4.7 Bohr atom modeli (yüksek uyarılmış Rydberg atomları)
  "fiz12-atom-rydberg-atomu-zor": 12,  // FİZ.12.4.7 Bohr atom modeli (yüksek uyarılmış Rydberg atomları)
  "fiz12-atom-rydberg-atomu-acik": 12,  // FİZ.12.4.7 Bohr atom modeli (yüksek uyarılmış Rydberg atomları)
  // --- questions/fizik-12-dalga.js, ek aile (#222) ---
  "fiz12-dalga-yansima-doppler-kolay": 12,  // FİZ.12.3.7 Doppler olayı (radar, ultrason, tayf kayması)
  "fiz12-dalga-yansima-doppler-orta": 12,  // FİZ.12.3.7 Doppler olayı (radar, ultrason, tayf kayması)
  "fiz12-dalga-yansima-doppler-zor": 12,  // FİZ.12.3.7 Doppler olayı (radar, ultrason, tayf kayması)
  "fiz12-dalga-yansima-doppler-acik": 12,  // FİZ.12.3.7 Doppler olayı (radar, ultrason, tayf kayması)
  "fiz12-dalga-vuru-kolay": 12,  // FİZ.12.3.7 Doppler olayı (Doppler kaymasıyla oluşan vuru)
  "fiz12-dalga-vuru-orta": 12,  // FİZ.12.3.7 Doppler olayı (Doppler kaymasıyla oluşan vuru)
  "fiz12-dalga-vuru-zor": 12,  // FİZ.12.3.7 Doppler olayı (Doppler kaymasıyla oluşan vuru)
  "fiz12-dalga-vuru-acik": 12,  // FİZ.12.3.7 Doppler olayı (Doppler kaymasıyla oluşan vuru)
  "fiz12-dalga-cozunurluk-kolay": 12,  // FİZ.12.3.4 ışıkta kırınım (dairesel açıklık, ayırma gücü)
  "fiz12-dalga-cozunurluk-orta": 12,  // FİZ.12.3.4 ışıkta kırınım (dairesel açıklık, ayırma gücü)
  "fiz12-dalga-cozunurluk-zor": 12,  // FİZ.12.3.4 ışıkta kırınım (dairesel açıklık, ayırma gücü)
  "fiz12-dalga-cozunurluk-acik": 12,  // FİZ.12.3.4 ışıkta kırınım (dairesel açıklık, ayırma gücü)
  "fiz12-dalga-polarizasyon-kolay": 0,  // kutuplanma (Malus, Brewster) Maarif 12'de nicel değil (AYT ötesi)
  "fiz12-dalga-polarizasyon-orta": 0,  // kutuplanma (Malus, Brewster) Maarif 12'de nicel değil (AYT ötesi)
  "fiz12-dalga-polarizasyon-zor": 0,  // kutuplanma (Malus, Brewster) Maarif 12'de nicel değil (AYT ötesi)
  "fiz12-dalga-polarizasyon-acik": 0,  // kutuplanma (Malus, Brewster) Maarif 12'de nicel değil (AYT ötesi)
  "fiz12-dalga-hava-kamasi-kolay": 12,  // FİZ.12.3.3 ışıkta girişim (ince zar: hava kaması)
  "fiz12-dalga-hava-kamasi-orta": 12,  // FİZ.12.3.3 ışıkta girişim (ince zar: hava kaması)
  "fiz12-dalga-hava-kamasi-zor": 12,  // FİZ.12.3.3 ışıkta girişim (ince zar: hava kaması)
  "fiz12-dalga-hava-kamasi-acik": 12,  // FİZ.12.3.3 ışıkta girişim (ince zar: hava kaması)
  "fiz12-dalga-newton-halkalari-kolay": 12,  // FİZ.12.3.3 ışıkta girişim (ince zar: Newton halkaları)
  "fiz12-dalga-newton-halkalari-orta": 12,  // FİZ.12.3.3 ışıkta girişim (ince zar: Newton halkaları)
  "fiz12-dalga-newton-halkalari-zor": 12,  // FİZ.12.3.3 ışıkta girişim (ince zar: Newton halkaları)
  "fiz12-dalga-newton-halkalari-acik": 12,  // FİZ.12.3.3 ışıkta girişim (ince zar: Newton halkaları)
  "fiz12-dalga-yarik-levha-kolay": 12,  // FİZ.12.3.2 ışıkta girişim (çift yarık, ek optik yol)
  "fiz12-dalga-yarik-levha-orta": 12,  // FİZ.12.3.2 ışıkta girişim (çift yarık, ek optik yol)
  "fiz12-dalga-yarik-levha-zor": 12,  // FİZ.12.3.2 ışıkta girişim (çift yarık, ek optik yol)
  "fiz12-dalga-yarik-levha-acik": 12,  // FİZ.12.3.2 ışıkta girişim (çift yarık, ek optik yol)
  "fiz12-dalga-michelson-kolay": 0,  // Michelson girişimölçeri Maarif programında yok
  "fiz12-dalga-michelson-orta": 0,  // Michelson girişimölçeri Maarif programında yok
  "fiz12-dalga-michelson-zor": 0,  // Michelson girişimölçeri Maarif programında yok
  "fiz12-dalga-michelson-acik": 0,  // Michelson girişimölçeri Maarif programında yok
  "fiz12-dalga-lloyd-kolay": 12,  // FİZ.12.3.3 ışıkta girişim (Lloyd aynası, yansımada faz değişimi)
  "fiz12-dalga-lloyd-orta": 12,  // FİZ.12.3.3 ışıkta girişim (Lloyd aynası, yansımada faz değişimi)
  "fiz12-dalga-lloyd-zor": 12,  // FİZ.12.3.3 ışıkta girişim (Lloyd aynası, yansımada faz değişimi)
  "fiz12-dalga-lloyd-acik": 12,  // FİZ.12.3.3 ışıkta girişim (Lloyd aynası, yansımada faz değişimi)
  "fiz12-dalga-isik-hizi-kolay": 12,  // FİZ.12.3.7 EM dalgalar (ışık hızının ölçülmesi: Fizeau, Michelson, Rømer)
  "fiz12-dalga-isik-hizi-orta": 12,  // FİZ.12.3.7 EM dalgalar (ışık hızının ölçülmesi: Fizeau, Michelson, Rømer)
  "fiz12-dalga-isik-hizi-zor": 12,  // FİZ.12.3.7 EM dalgalar (ışık hızının ölçülmesi: Fizeau, Michelson, Rømer)
  "fiz12-dalga-isik-hizi-acik": 12,  // FİZ.12.3.7 EM dalgalar (ışık hızının ölçülmesi: Fizeau, Michelson, Rømer)
  "fiz12-dalga-sok-dalgasi-kolay": 0,  // Doppler / şok dalgası Maarif 12'de yok (AYT)
  "fiz12-dalga-sok-dalgasi-orta": 0,  // Doppler / şok dalgası Maarif 12'de yok (AYT)
  "fiz12-dalga-sok-dalgasi-zor": 0,  // Doppler / şok dalgası Maarif 12'de yok (AYT)
  "fiz12-dalga-sok-dalgasi-acik": 0,  // Doppler / şok dalgası Maarif 12'de yok (AYT)
  "fiz12-dalga-faz-dizili-kolay": 12,  // FİZ.12.3.7 EM dalga kullanan cihazlar (faz dizili anten, radar)
  "fiz12-dalga-faz-dizili-orta": 12,  // FİZ.12.3.7 EM dalga kullanan cihazlar (faz dizili anten, radar)
  "fiz12-dalga-faz-dizili-zor": 12,  // FİZ.12.3.7 EM dalga kullanan cihazlar (faz dizili anten, radar)
  "fiz12-dalga-faz-dizili-acik": 12,  // FİZ.12.3.7 EM dalga kullanan cihazlar (faz dizili anten, radar)
  "fiz12-dalga-biprizma-kolay": 12,  // FİZ.12.3.3 ışıkta girişim (Fresnel çift prizması)
  "fiz12-dalga-biprizma-orta": 12,  // FİZ.12.3.3 ışıkta girişim (Fresnel çift prizması)
  "fiz12-dalga-biprizma-zor": 12,  // FİZ.12.3.3 ışıkta girişim (Fresnel çift prizması)
  "fiz12-dalga-biprizma-acik": 12,  // FİZ.12.3.3 ışıkta girişim (Fresnel çift prizması)
  "fiz12-dalga-radyo-interferometre-kolay": 12,  // FİZ.12.3.7 EM dalga kullanan cihazlar (radyo interferometresi, girişim)
  "fiz12-dalga-radyo-interferometre-orta": 12,  // FİZ.12.3.7 EM dalga kullanan cihazlar (radyo interferometresi, girişim)
  "fiz12-dalga-radyo-interferometre-zor": 12,  // FİZ.12.3.7 EM dalga kullanan cihazlar (radyo interferometresi, girişim)
  "fiz12-dalga-radyo-interferometre-acik": 12,  // FİZ.12.3.7 EM dalga kullanan cihazlar (radyo interferometresi, girişim)
  "fiz12-dalga-gurultu-kulaklik-kolay": 12,  // FİZ.12.3.3 dalgalarda girişim (gürültü önleyici kulaklık, sönümleyici girişim)
  "fiz12-dalga-gurultu-kulaklik-orta": 12,  // FİZ.12.3.3 dalgalarda girişim (gürültü önleyici kulaklık, sönümleyici girişim)
  "fiz12-dalga-gurultu-kulaklik-zor": 12,  // FİZ.12.3.3 dalgalarda girişim (gürültü önleyici kulaklık, sönümleyici girişim)
  "fiz12-dalga-gurultu-kulaklik-acik": 12,  // FİZ.12.3.3 dalgalarda girişim (gürültü önleyici kulaklık, sönümleyici girişim)
  // --- questions/fizik-12-modern.js, ek aile (#222) ---
  "fiz12-modern-compton-kayma-kolay": 12,  // FİZ.12.4.3 Compton olayı
  "fiz12-modern-compton-aci-orta": 12,  // FİZ.12.4.3 Compton olayı
  "fiz12-modern-compton-enerji-zor": 12,  // FİZ.12.4.3 Compton olayı
  "fiz12-modern-compton-acik": 12,  // FİZ.12.4.3 Compton olayı
  "fiz12-modern-uzunluk-kisalmasi-kolay": 0,  // özel görelilik Maarif 12'de yok (AYT)
  "fiz12-modern-uzunluk-kisalmasi-orta": 0,  // özel görelilik Maarif 12'de yok (AYT)
  "fiz12-modern-uzunluk-kisalmasi-zor": 0,  // özel görelilik Maarif 12'de yok (AYT)
  "fiz12-modern-uzunluk-kisalmasi-acik": 0,  // özel görelilik Maarif 12'de yok (AYT)
  "fiz12-modern-goreli-momentum-kolay": 0,  // özel görelilik Maarif 12'de yok (AYT)
  "fiz12-modern-goreli-momentum-orta": 0,  // özel görelilik Maarif 12'de yok (AYT)
  "fiz12-modern-goreli-momentum-zor": 0,  // özel görelilik Maarif 12'de yok (AYT)
  "fiz12-modern-goreli-momentum-acik": 0,  // özel görelilik Maarif 12'de yok (AYT)
  "fiz12-modern-hiz-toplama-kolay": 0,  // özel görelilik Maarif 12'de yok (AYT)
  "fiz12-modern-hiz-toplama-orta": 0,  // özel görelilik Maarif 12'de yok (AYT)
  "fiz12-modern-hiz-toplama-zor": 0,  // özel görelilik Maarif 12'de yok (AYT)
  "fiz12-modern-hiz-toplama-acik": 0,  // özel görelilik Maarif 12'de yok (AYT)
  "fiz12-modern-zaman-genislemesi-kolay": 0,  // özel görelilik Maarif 12'de yok (AYT)
  "fiz12-modern-zaman-genislemesi-orta": 0,  // özel görelilik Maarif 12'de yok (AYT)
  "fiz12-modern-zaman-genislemesi-zor": 0,  // özel görelilik Maarif 12'de yok (AYT)
  "fiz12-modern-zaman-genislemesi-acik": 0,  // özel görelilik Maarif 12'de yok (AYT)
  "fiz12-modern-goreli-doppler-kolay": 0,  // göreli Doppler Maarif programında yok (AYT dışı)
  "fiz12-modern-goreli-doppler-orta": 0,  // göreli Doppler Maarif programında yok (AYT dışı)
  "fiz12-modern-goreli-doppler-zor": 0,  // göreli Doppler Maarif programında yok (AYT dışı)
  "fiz12-modern-goreli-doppler-acik": 0,  // göreli Doppler Maarif programında yok (AYT dışı)
  "fiz12-modern-belirsizlik-kolay": 0,  // belirsizlik ilkesi Maarif programında yok (AYT dışı)
  "fiz12-modern-belirsizlik-orta": 0,  // belirsizlik ilkesi Maarif programında yok (AYT dışı)
  "fiz12-modern-belirsizlik-zor": 0,  // belirsizlik ilkesi Maarif programında yok (AYT dışı)
  "fiz12-modern-belirsizlik-acik": 0,  // belirsizlik ilkesi Maarif programında yok (AYT dışı)
  "fiz12-modern-stefan-kolay": 12,  // FİZ.12.4.1 Planck / kara cisim ışıması
  "fiz12-modern-stefan-orta": 12,  // FİZ.12.4.1 Planck / kara cisim ışıması
  "fiz12-modern-stefan-zor": 12,  // FİZ.12.4.1 Planck / kara cisim ışıması
  "fiz12-modern-stefan-acik": 12,  // FİZ.12.4.1 Planck / kara cisim ışıması
  "fiz12-modern-isinim-basinci-kolay": 0,  // ışınım basıncı Maarif'te yok (AYT; foton kavramı FİZ.12.4.2)
  "fiz12-modern-isinim-basinci-orta": 0,  // ışınım basıncı Maarif'te yok (AYT; foton kavramı FİZ.12.4.2)
  "fiz12-modern-isinim-basinci-zor": 0,  // ışınım basıncı Maarif'te yok (AYT; foton kavramı FİZ.12.4.2)
  "fiz12-modern-isinim-basinci-acik": 0,  // ışınım basıncı Maarif'te yok (AYT; foton kavramı FİZ.12.4.2)
  "fiz12-modern-cerenkov-kolay": 0,  // Çerenkov ışıması Maarif'te yok (AYT; özel görelilik γ)
  "fiz12-modern-cerenkov-orta": 0,  // Çerenkov ışıması Maarif'te yok (AYT; özel görelilik γ)
  "fiz12-modern-cerenkov-zor": 0,  // Çerenkov ışıması Maarif'te yok (AYT; özel görelilik γ)
  "fiz12-modern-cerenkov-acik": 0,  // Çerenkov ışıması Maarif'te yok (AYT; özel görelilik γ)
  "fiz12-modern-yuklenen-kure-kolay": 12,  // FİZ.12.4.2 fotoelektrik olay (ışıkla yüklenen yalıtılmış küre)
  "fiz12-modern-yuklenen-kure-orta": 12,  // FİZ.12.4.2 fotoelektrik olay (ışıkla yüklenen yalıtılmış küre)
  "fiz12-modern-yuklenen-kure-zor": 12,  // FİZ.12.4.2 fotoelektrik olay (ışıkla yüklenen yalıtılmış küre)
  "fiz12-modern-yuklenen-kure-acik": 12,  // FİZ.12.4.2 fotoelektrik olay (ışıkla yüklenen yalıtılmış küre)
  "fiz12-modern-lazer-atim-kolay": 12,  // FİZ.12.4.2 foton kavramı; FİZ.12.4.4 modern fizik uygulamaları (lazer)
  "fiz12-modern-lazer-atim-orta": 12,  // FİZ.12.4.2 foton kavramı; FİZ.12.4.4 modern fizik uygulamaları (lazer)
  "fiz12-modern-lazer-atim-zor": 12,  // FİZ.12.4.2 foton kavramı; FİZ.12.4.4 modern fizik uygulamaları (lazer)
  "fiz12-modern-lazer-atim-acik": 12,  // FİZ.12.4.2 foton kavramı; FİZ.12.4.4 modern fizik uygulamaları (lazer)
  "fiz12-modern-fe-manyetik-kolay": 12,  // FİZ.12.4.2 fotoelektrik olay (fotoelektronun manyetik alandaki yörüngesi)
  "fiz12-modern-fe-manyetik-orta": 12,  // FİZ.12.4.2 fotoelektrik olay (fotoelektronun manyetik alandaki yörüngesi)
  "fiz12-modern-fe-manyetik-zor": 12,  // FİZ.12.4.2 fotoelektrik olay (fotoelektronun manyetik alandaki yörüngesi)
  "fiz12-modern-fe-manyetik-acik": 12,  // FİZ.12.4.2 fotoelektrik olay (fotoelektronun manyetik alandaki yörüngesi)
  "fiz12-modern-kutlecekimsel-kayma-kolay": 0,  // genel görelilik Maarif programında yok (AYT dışı)
  "fiz12-modern-kutlecekimsel-kayma-orta": 0,  // genel görelilik Maarif programında yok (AYT dışı)
  "fiz12-modern-kutlecekimsel-kayma-zor": 0,  // genel görelilik Maarif programında yok (AYT dışı)
  "fiz12-modern-kutlecekimsel-kayma-acik": 0,  // genel görelilik Maarif programında yok (AYT dışı)
  // --- questions/fizik-12-bhh.js, ek aile (#222) ---
  "fiz12-bhh-ust-blok-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-ust-blok-orta": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-ust-blok-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-ust-blok-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-eslesme-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-eslesme-orta": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-eslesme-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-eslesme-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-enerji-paylasimi-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-enerji-paylasimi-orta": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-enerji-paylasimi-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-enerji-paylasimi-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-sarkac-gerilme-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-sarkac-gerilme-orta": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-sarkac-gerilme-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-sarkac-gerilme-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-yay-kesme-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-yay-kesme-orta": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-yay-kesme-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-yay-kesme-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-egik-yay-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-egik-yay-orta": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-egik-yay-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-egik-yay-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-u-boru-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-u-boru-orta": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-u-boru-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-u-boru-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-iki-parcali-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-iki-parcali-orta": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-iki-parcali-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-iki-parcali-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-iki-kutle-yay-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-iki-kutle-yay-orta": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-iki-kutle-yay-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-iki-kutle-yay-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-sarkac-hizalanma-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-sarkac-hizalanma-orta": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-sarkac-hizalanma-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-sarkac-hizalanma-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-yay-asansor-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-yay-asansor-orta": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-yay-asansor-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-yay-asansor-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-golge-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-golge-orta": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-golge-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-golge-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-etkin-g-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-etkin-g-orta": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-etkin-g-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-etkin-g-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-surtunmeli-salinim-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-surtunmeli-salinim-orta": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-surtunmeli-salinim-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-surtunmeli-salinim-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-ivmeli-arac-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-ivmeli-arac-orta": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-ivmeli-arac-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-ivmeli-arac-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-gergin-tel-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-gergin-tel-orta": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-gergin-tel-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-gergin-tel-acik": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-trambolin-kolay": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-trambolin-orta": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-trambolin-zor": 0,  // BHH Maarif'te yok (AYT)
  "fiz12-bhh-trambolin-acik": 0,  // BHH Maarif'te yok (AYT)
});
