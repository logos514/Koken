export type Lang = 'tr' | 'en' | 'de';

export interface Word {
  id: string;
  word: string;
  lang: Lang;
  /** Kelimenin Türkçe anlamı */
  meaning: string;
  /** Kelimenin dilden dile yolculuğu, eskiden yeniye */
  path: string[];
  /** Kökenin hikâyesi */
  story: string;
}

export const LANG_LABEL: Record<Lang, string> = {
  tr: 'Türkçe',
  en: 'İngilizce',
  de: 'Almanca',
};

export const LANG_FLAG: Record<Lang, string> = {
  tr: '🇹🇷',
  en: '🇬🇧',
  de: '🇩🇪',
};

export const WORDS: Word[] = [
  // ───────────── Türkçe ─────────────
  {
    id: 'tr-kitap',
    word: 'kitap',
    lang: 'tr',
    meaning: 'Ciltlenmiş, basılı ya da yazılı eser.',
    path: ['Arapça kitāb', 'Osmanlıca kitâb', 'Türkçe kitap'],
    story:
      'Arapçada "yazmak" anlamındaki k-t-b kökünden gelir. Aynı kökten kâtip (yazan), mektup (yazılmış şey) ve mektep (yazının öğretildiği yer) de türemiştir. Yani kitap, mektup ve kâtip aslında akrabadır.',
  },
  {
    id: 'tr-pazar',
    word: 'pazar',
    lang: 'tr',
    meaning: 'Alışveriş yapılan açık yer; haftanın yedinci günü.',
    path: ['Orta Farsça wāzār', 'Farsça bāzār', 'Türkçe pazar'],
    story:
      'Farsça bāzār "çarşı, alışveriş yeri" demektir. Haftanın günü olarak "pazar", o gün kurulan pazar yerinden adını alır. Aynı kelime Avrupa dillerine de "bazaar" olarak geçti.',
  },
  {
    id: 'tr-cicek',
    word: 'çiçek',
    lang: 'tr',
    meaning: 'Bitkilerin renkli, genellikle güzel kokulu üreme organı.',
    path: ['Eski Türkçe çeçek', 'Türkçe çiçek'],
    story:
      'Eski Türkçe metinlerde "çeçek" biçiminde geçer ve öz Türkçedir. Çiçek hastalığına bu adın verilmesi, deride çıkan kabarcıkların çiçek açmış gibi görünmesindendir.',
  },
  {
    id: 'tr-bilgisayar',
    word: 'bilgisayar',
    lang: 'tr',
    meaning: 'Verileri işleyen elektronik makine.',
    path: ['bilgi + say- + -ar', 'Türkçe bilgisayar (1970\'ler)'],
    story:
      'İngilizce "computer" yerine önerilmiş yeni bir türetmedir; Prof. Aydın Köksal\'a atfedilir. "Bilgi sayan" anlamını taşır. Aynı dönemde "informatics" karşılığı olarak "bilişim" kelimesi de türetildi.',
  },
  {
    id: 'tr-okul',
    word: 'okul',
    lang: 'tr',
    meaning: 'Eğitim ve öğretim yapılan kurum.',
    path: ['oku- + -l', 'Fransızca école etkisi', 'Türkçe okul (1930\'lar)'],
    story:
      'Dil Devrimi döneminde "mektep" yerine türetildi. "Okumak" fiiline eklenen -l ekiyle yapılmıştır, ancak sesçe Fransızca "école" kelimesine benzetilerek seçildiği de bilinir. Yani hem Türkçe hem Fransızca kokan bir kelimedir.',
  },
  {
    id: 'tr-kahve',
    word: 'kahve',
    lang: 'tr',
    meaning: 'Kahve ağacının çekirdeklerinden yapılan içecek.',
    path: ['Arapça qahwa', 'Osmanlıca kahve', 'İtalyanca caffè', 'Avrupa dilleri'],
    story:
      'Arapça qahwa aslında bir tür şarap için de kullanılan bir kelimeydi. Osmanlı\'da "kahve" oldu ve Venedikli tüccarlar aracılığıyla İtalyancaya "caffè" olarak geçti. Avrupa\'daki coffee, Kaffee, café kelimelerinin hepsi bu Türkçe aracılığın torunlarıdır.',
  },
  {
    id: 'tr-yogurt',
    word: 'yoğurt',
    lang: 'tr',
    meaning: 'Sütün mayalanmasıyla elde edilen besin.',
    path: ['Türkçe yoğur- / yoğ- ', 'Türkçe yoğurt', 'Avrupa dilleri (yogurt, Joghurt)'],
    story:
      'Kökü "koyulaştırmak, yoğunlaştırmak" anlamındaki yoğ- ile bağlantılıdır; "yoğun" ve "yoğurmak" da aynı ailedendir. Türkçeden dünyanın hemen her diline geçen en ünlü kelimelerden biridir.',
  },
  {
    id: 'tr-tercuman',
    word: 'tercüman',
    lang: 'tr',
    meaning: 'Bir dilden başka dile çeviri yapan kimse.',
    path: ['Aramice targmānā', 'Arapça tarjumān', 'Osmanlıca tercümân', 'İtalyanca dragomanno'],
    story:
      'Kelime Aramiceden Arapçaya geçti, oradan Osmanlıcaya. Akdeniz ticaretinde İtalyancaya "dragomanno" olarak girdi ve İngilizcede elçiliklerin çevirmenlerine "dragoman" dendi.',
  },
  {
    id: 'tr-cay',
    word: 'çay',
    lang: 'tr',
    meaning: 'Çay bitkisinin kurutulmuş yapraklarından yapılan içecek.',
    path: ['Çince chá', 'Farsça chāy', 'Türkçe çay'],
    story:
      'Çay kelimesi dünyaya iki yoldan yayıldı: kara yoluyla giden Kuzey Çince "chá" biçimi (Türkçe çay, Rusça chai, Hintçe chāy) ve deniz yoluyla giden Min dilindeki "te" biçimi (İngilizce tea, Almanca Tee). Bir dilin "çay" mı "tea" mı dediği, çayın oraya hangi yoldan ulaştığını gösterir.',
  },
  {
    id: 'tr-deniz',
    word: 'deniz',
    lang: 'tr',
    meaning: 'Yeryüzünün büyük tuzlu su kütlesi.',
    path: ['Eski Türkçe teŋiz', 'Türkçe deniz'],
    story:
      'Eski Türkçede "teŋiz" biçimindeydi; büyük göller için de kullanılırdı. Moğolca "tenggis" ile akrabadır ve "Cengiz" (Çinggis) adının da bu kelimeyle bağlantılı olduğu, "deniz gibi geniş, evrensel" anlamına geldiği öne sürülür.',
  },
  {
    id: 'tr-otobus',
    word: 'otobüs',
    lang: 'tr',
    meaning: 'Çok sayıda yolcu taşıyan motorlu taşıt.',
    path: ['Yunanca autos + Latince omnibus', 'Fransızca autobus', 'Türkçe otobüs'],
    story:
      'Latince "omnibus" "herkes için" demektir; at arabalı toplu taşıtlara bu ad verildi. Motorlu olanlara "auto-" (Yunanca "kendi") eklenip "autobus" dendi. Bugün kullandığımız "bus" aslında Latince bir hâl ekinin (-ibus) kalıntısıdır!',
  },
  {
    id: 'tr-merhaba',
    word: 'merhaba',
    lang: 'tr',
    meaning: 'Selamlaşma sözü.',
    path: ['Arapça marḥaban', 'Türkçe merhaba'],
    story:
      'Arapça r-ḥ-b "genişlik, ferahlık" kökünden gelir. "Marḥaban" kabaca "geniş ve rahat bir yere geldin, hoş geldin" demektir. Yani birine merhaba dediğinizde ona "burada ferahsın" diyorsunuz.',
  },
  {
    id: 'tr-cakal',
    word: 'çakal',
    lang: 'tr',
    meaning: 'Köpekgillerden yabani bir hayvan; argoda kurnaz kimse.',
    path: ['Sanskritçe sṛgāla', 'Farsça šagāl', 'Türkçe çakal', 'İngilizce jackal'],
    story:
      'Sanskritçeden Farsçaya, oradan Türkçeye geçti. İngilizcedeki "jackal" kelimesi de 17. yüzyılda Türkçe "çakal" aracılığıyla Avrupa dillerine ulaştı.',
  },
  {
    id: 'tr-hamam',
    word: 'hamam',
    lang: 'tr',
    meaning: 'Yıkanmak için yapılmış sıcak sulu yapı.',
    path: ['Arapça ḥammām', 'Türkçe hamam'],
    story:
      'Arapça ḥ-m-m "ısıtmak, ısınmak" kökünden gelir. Aynı kökten "hummâ" (ateşli hastalık) da türemiştir. Hamam, kelimenin tam anlamıyla "ısınılan yer"dir.',
  },
  {
    id: 'tr-papagan',
    word: 'papağan',
    lang: 'tr',
    meaning: 'Konuşmaları taklit edebilen renkli kuş.',
    path: ['Arapça babbaghā', 'Türkçe papağan', 'Eski Fransızca papegai'],
    story:
      'Arapçadan Türkçeye ve Akdeniz ticaretiyle Avrupa dillerine yayıldı. Eski İngilizcedeki "popinjay" ve Almancadaki "Papagei" da aynı kökten gelir; muhtemelen kuşun sesini taklit eden bir kelimedir.',
  },
  {
    id: 'tr-gozluk',
    word: 'gözlük',
    lang: 'tr',
    meaning: 'Görmeyi düzeltmek ya da gözü korumak için takılan araç.',
    path: ['göz + -lük', 'Türkçe gözlük'],
    story:
      '-lık/-lük eki "bir şey için olan" anlamı katar: tuzluk tuz için, kulaklık kulak için, gözlük göz içindir. Türkçenin ek sistemiyle ne kadar şeffaf kelimeler yarattığının güzel bir örneğidir.',
  },

  // ───────────── İngilizce ─────────────
  {
    id: 'en-salary',
    word: 'salary',
    lang: 'en',
    meaning: 'Maaş.',
    path: ['Latince sal (tuz)', 'Latince salarium', 'Eski Fransızca salaire', 'İngilizce salary'],
    story:
      'Latince "salarium" tuz anlamındaki "sal" kelimesiyle bağlantılıdır. "Roma askerlerine maaş olarak tuz verilirdi" hikâyesi çok yaygındır ama tarihî kanıtı zayıftır; büyük olasılıkla tuz almak için verilen bir ödenek ya da tuz yoluyla ilgili bir ad söz konusuydu.',
  },
  {
    id: 'en-muscle',
    word: 'muscle',
    lang: 'en',
    meaning: 'Kas.',
    path: ['Latince mus (fare)', 'Latince musculus (küçük fare)', 'Fransızca muscle', 'İngilizce muscle'],
    story:
      'Latince "musculus" "küçük fare" demektir. Romalılar deri altında kasılıp gevşeyen kasları kıpırdayan küçük farelere benzetmişlerdir.',
  },
  {
    id: 'en-disaster',
    word: 'disaster',
    lang: 'en',
    meaning: 'Felaket.',
    path: ['İtalyanca dis- + astro', 'İtalyanca disastro', 'Fransızca désastre', 'İngilizce disaster'],
    story:
      'Kelimenin içinde bir yıldız saklıdır: "astro" yıldız, "dis-" kötü demektir. Felaket, astrolojide "yıldızların kötü konumu"ndan kaynaklanan talihsizlik olarak düşünülüyordu.',
  },
  {
    id: 'en-nice',
    word: 'nice',
    lang: 'en',
    meaning: 'Hoş, güzel, kibar.',
    path: ['Latince nescius (bilgisiz)', 'Eski Fransızca nice (aptal)', 'İngilizce nice'],
    story:
      'Latince "nescius" "bilmeyen, cahil" demektir. İngilizceye "aptal" anlamıyla girdi; zamanla "titiz", "ince", "hoş" anlamlarına kaydı. Yüzyıllar içinde hakaretten iltifata dönüşmüş bir kelimedir.',
  },
  {
    id: 'en-robot',
    word: 'robot',
    lang: 'en',
    meaning: 'Robot, otomatik makine.',
    path: ['Çekçe robota (angarya)', 'Çapek, R.U.R. (1920)', 'İngilizce robot'],
    story:
      'Çek yazar Karel Čapek\'in 1920 tarihli "R.U.R." oyunuyla dünyaya yayıldı; kelimeyi ona kardeşi Josef önerdi. Çekçe "robota" "zorla çalışma, angarya" demektir.',
  },
  {
    id: 'en-tulip',
    word: 'tulip',
    lang: 'en',
    meaning: 'Lale.',
    path: ['Farsça dulband', 'Türkçe tülbent', 'Yeni Latince tulipa', 'İngilizce tulip'],
    story:
      '16. yüzyılda Avrupalılar laleyi Osmanlı\'dan tanıdı. Çiçeğin şekli sarığa benzetildi ve "tülbent" kelimesinden "tulipa" adı türetildi. Yani İngilizce "tulip" aslında "sarık" demektir!',
  },
  {
    id: 'en-sabotage',
    word: 'sabotage',
    lang: 'en',
    meaning: 'Sabotaj, kasıtlı baltalama.',
    path: ['Fransızca sabot (tahta takunya)', 'Fransızca saboter', 'İngilizce sabotage'],
    story:
      'Fransızca "sabot" tahta takunyadır; "saboter" önce "takunyayla gürültüyle yürümek, işi baştan savma yapmak" anlamına geliyordu. "İşçiler makinelere takunya fırlattı" hikâyesi popülerdir ama büyük olasılıkla sonradan uydurulmuştur.',
  },
  {
    id: 'en-quarantine',
    word: 'quarantine',
    lang: 'en',
    meaning: 'Karantina.',
    path: ['Venedikçe quaranta giorni (40 gün)', 'İtalyanca quarantena', 'İngilizce quarantine'],
    story:
      '14. yüzyılda veba salgınları sırasında Venedik\'e gelen gemiler limana yanaşmadan önce 40 gün bekletilirdi. "Kırk günlük" anlamındaki bu uygulama bütün dünyaya kelimesiyle birlikte yayıldı.',
  },
  {
    id: 'en-sincere',
    word: 'sincere',
    lang: 'en',
    meaning: 'İçten, samimi.',
    path: ['Latince sincerus (saf, katışıksız)', 'Fransızca sincère', 'İngilizce sincere'],
    story:
      'Sık anlatılan bir hikâyeye göre "sine cera" yani "balmumu olmadan" demekmiş: heykeltıraşlar çatlakları mumla gizlemezmiş. Güzel ama halk etimolojisi! Gerçek kökeni Latince "sincerus" yani "saf, temiz, katışıksız"dır.',
  },
  {
    id: 'en-companion',
    word: 'companion',
    lang: 'en',
    meaning: 'Yoldaş, arkadaş.',
    path: ['Latince com- (ile) + panis (ekmek)', 'Geç Latince companio', 'İngilizce companion'],
    story:
      'Kelimenin tam anlamı "ekmeğini paylaştığın kişi"dir. "Company" (şirket) de aynı kökten gelir; yani şirket, ekmeği birlikte bölüşen insanlar topluluğudur.',
  },
  {
    id: 'en-clue',
    word: 'clue',
    lang: 'en',
    meaning: 'İpucu.',
    path: ['Eski İngilizce cliwen (yumak)', 'İngilizce clew', 'İngilizce clue'],
    story:
      '"Clew" bir iplik yumağıydı. Yunan mitolojisinde Theseus, Ariadne\'nin verdiği ip yumağı sayesinde labirentten çıkışını bulur. Yolunu bulmanı sağlayan şey anlamıyla "clue" doğdu. Türkçedeki "ipucu" da tam olarak aynı imgeyi taşır!',
  },
  {
    id: 'en-avocado',
    word: 'avocado',
    lang: 'en',
    meaning: 'Avokado.',
    path: ['Nahuatl āhuacatl', 'İspanyolca aguacate', 'İspanyolca avocado (halk etimolojisi)', 'İngilizce avocado'],
    story:
      'Aztek dili Nahuatl\'da "āhuacatl" meyvenin adıydı. İspanyollar bunu "aguacate" yaptı, sonra kulağa tanıdık gelen "avocado" (avukat) kelimesine benzettiler. Yani meyvenin avukatlarla hiçbir ilgisi yok!',
  },
  {
    id: 'en-lunatic',
    word: 'lunatic',
    lang: 'en',
    meaning: 'Deli, kaçık.',
    path: ['Latince luna (ay)', 'Geç Latince lunaticus', 'İngilizce lunatic'],
    story:
      'Eskiden akıl hastalıklarının Ay\'ın evrelerine göre arttığına inanılırdı. "Lunaticus" kabaca "Ay\'ın etkisinde kalmış" demektir. Kurt adam efsanelerinin dolunayla ilişkilendirilmesi de aynı inançtan beslenir.',
  },
  {
    id: 'en-silly',
    word: 'silly',
    lang: 'en',
    meaning: 'Saçma, aptalca.',
    path: ['Eski İngilizce sǣlig (kutsanmış, mutlu)', 'Orta İngilizce seely (masum)', 'İngilizce silly'],
    story:
      'Başlangıçta "kutsanmış, mutlu" demekti; Almanca "selig" (mübarek) ile akrabadır. Anlam "masum" → "saf" → "aptal" diye adım adım kaydı. "Nice" kelimesinin tam tersi bir yolculuk!',
  },
  {
    id: 'en-goodbye',
    word: 'goodbye',
    lang: 'en',
    meaning: 'Hoşça kal.',
    path: ['God be with ye', 'godbwye (1570\'ler)', 'İngilizce goodbye'],
    story:
      '"God be with ye" (Tanrı seninle olsun) ifadesinin kısalmasıdır. "Good day", "good night" gibi kalıpların etkisiyle "God" zamanla "good"a dönüştü. Türkçedeki "Allaha ısmarladık" ile şaşırtıcı derecede benzer!',
  },
  {
    id: 'en-kiosk',
    word: 'kiosk',
    lang: 'en',
    meaning: 'Büfe, küçük satış kulübesi.',
    path: ['Farsça kušk', 'Türkçe köşk', 'Fransızca kiosque', 'İngilizce kiosk'],
    story:
      'Osmanlı bahçelerindeki zarif, açık köşkler Avrupalıları büyüledi ve Fransızcaya "kiosque" olarak geçti. Zamanla anlamı küçüldü: saraydaki bahçe köşkünden sokak köşesindeki gazete büfesine!',
  },
  {
    id: 'en-berserk',
    word: 'berserk',
    lang: 'en',
    meaning: 'Çılgına dönmüş, gözü dönmüş.',
    path: ['Eski İskandinavca berserkr', 'İngilizce berserk (19. yy)'],
    story:
      'İskandinav sagalarında savaşta kendinden geçen korkunç savaşçılardır. Adın en yaygın açıklaması "ayı gömlekli" (ber + serkr) olmasıdır; yani ayı postu giyen savaşçılar.',
  },
  {
    id: 'en-coffee',
    word: 'coffee',
    lang: 'en',
    meaning: 'Kahve.',
    path: ['Arapça qahwa', 'Türkçe kahve', 'Felemenkçe koffie', 'İngilizce coffee'],
    story:
      'İngilizceye 1590\'larda girdi. Arapça kelime Türkçe "kahve" üzerinden Avrupa\'ya ulaştı; İngilizce biçim büyük olasılıkla Felemenkçe "koffie" aracılığıyla geldi.',
  },

  // ───────────── Almanca ─────────────
  {
    id: 'de-kindergarten',
    word: 'Kindergarten',
    lang: 'de',
    meaning: 'Anaokulu.',
    path: ['Kinder (çocuklar) + Garten (bahçe)', 'Fröbel (1840)', 'Dünya dilleri'],
    story:
      'Pedagog Friedrich Fröbel 1840\'ta kurduğu okula bu adı verdi: çocuklar, bahçıvanın özenle büyüttüğü bitkiler gibi yetişmeliydi. İngilizce dahil pek çok dile çevrilmeden geçti.',
  },
  {
    id: 'de-handschuh',
    word: 'Handschuh',
    lang: 'de',
    meaning: 'Eldiven.',
    path: ['Hand (el) + Schuh (ayakkabı)', 'Almanca Handschuh'],
    story:
      'Almancada eldiven kelimenin tam anlamıyla "el ayakkabısı"dır. Almanca karmaşık kavramları gündelik kelimeleri birleştirerek anlatmayı çok sever.',
  },
  {
    id: 'de-schadenfreude',
    word: 'Schadenfreude',
    lang: 'de',
    meaning: 'Başkasının talihsizliğinden duyulan sevinç.',
    path: ['Schaden (zarar) + Freude (sevinç)', 'Almanca Schadenfreude', 'İngilizce Schadenfreude'],
    story:
      '"Zarar sevinci" demektir. Bu duygu için tek kelimelik karşılığı olmayan İngilizce, kelimeyi olduğu gibi ödünç aldı. Türkçedeki "oh olsun!" duygusunun adıdır.',
  },
  {
    id: 'de-kartoffel',
    word: 'Kartoffel',
    lang: 'de',
    meaning: 'Patates.',
    path: ['Latince terrae tuber', 'İtalyanca tartufolo (trüf mantarı)', 'Almanca Tartoffel', 'Almanca Kartoffel'],
    story:
      'Patates Avrupa\'ya geldiğinde, toprak altında yetişen yumrusu trüf mantarına benzetildi ve İtalyanca "tartufolo" adını aldı. Almancada "Tartoffel" oldu, sonra ilk ses değişerek "Kartoffel"e dönüştü.',
  },
  {
    id: 'de-fernseher',
    word: 'Fernseher',
    lang: 'de',
    meaning: 'Televizyon.',
    path: ['fern (uzak) + sehen (görmek) + -er', 'Almanca Fernseher'],
    story:
      '"Uzağı gören" demektir. Yunanca "tele" (uzak) ve Latince "visio" (görme) birleşimi olan "Television" kelimesinin birebir Almanca çevirisidir (kalk). Telefon da Almancada bir zamanlar "Fernsprecher" (uzak konuşucu) diye anılırdı.',
  },
  {
    id: 'de-gluehbirne',
    word: 'Glühbirne',
    lang: 'de',
    meaning: 'Ampul.',
    path: ['glühen (kızmak, akkor olmak) + Birne (armut)', 'Almanca Glühbirne'],
    story:
      'Almancada ampul "kızgın armut"tur. Şekli armuda benzer ve içindeki tel akkor hâline gelerek ışık verir.',
  },
  {
    id: 'de-gift',
    word: 'Gift',
    lang: 'de',
    meaning: 'Zehir.',
    path: ['Eski Yüksek Almanca gift (verilen şey)', 'Almanca Gift'],
    story:
      'Eskiden "verilen şey, armağan" anlamındaydı; İngilizce "gift" (hediye) ile aynı köktendir. Almancada "verilen bir doz ilaç" anlamı üzerinden "zehir"e kaydı. Yani bir İngiliz\'e "gift" vermek iyidir, bir Alman\'a vermek ise hiç değil!',
  },
  {
    id: 'de-fernweh',
    word: 'Fernweh',
    lang: 'de',
    meaning: 'Uzak yerlere gitme özlemi.',
    path: ['fern (uzak) + Weh (acı)', 'Heimweh örneğinden', 'Almanca Fernweh'],
    story:
      '"Heimweh" (sıla özlemi, "ev acısı") kelimesinin tersi olarak türetildi: "uzak acısı". Hiç görmediğin yerlere duyulan özlemdir.',
  },
  {
    id: 'de-zeitgeist',
    word: 'Zeitgeist',
    lang: 'de',
    meaning: 'Bir dönemin ruhu.',
    path: ['Zeit (zaman) + Geist (ruh)', 'Herder, Hegel (18.–19. yy)', 'İngilizce zeitgeist'],
    story:
      'Bir çağın düşünce ve duygu iklimini anlatır. 18. yüzyıl sonunda Herder gibi düşünürlerle şekillendi, Hegel felsefesiyle yaygınlaştı. Bugün İngilizcede de olduğu gibi kullanılır.',
  },
  {
    id: 'de-kummerspeck',
    word: 'Kummerspeck',
    lang: 'de',
    meaning: 'Üzüntüden yemek yiyerek alınan kilolar.',
    path: ['Kummer (keder) + Speck (domuz yağı)', 'Almanca Kummerspeck'],
    story:
      'Kelimesi kelimesine "keder yağı". Ayrılık acısıyla dondurma kutusuna sarılanların kazandığı fazlalıkların esprili adıdır.',
  },
  {
    id: 'de-handy',
    word: 'Handy',
    lang: 'de',
    meaning: 'Cep telefonu.',
    path: ['İngilizce handy (kullanışlı)', 'Almanca Handy (1990\'lar)'],
    story:
      'İngilizce gibi görünür ama İngilizcede cep telefonuna "handy" denmez! Almanca konuşanların uydurduğu bir "sahte İngilizce" kelimedir. "Hand" (el) kelimesiyle bağlantı kurmak da kolaydır.',
  },
  {
    id: 'de-dolmetscher',
    word: 'Dolmetscher',
    lang: 'de',
    meaning: 'Sözlü çevirmen.',
    path: ['Eski Türkçe tılmaç', 'Macarca tolmács / Slav dilleri', 'Orta Yüksek Almanca tolmetsche', 'Almanca Dolmetscher'],
    story:
      'Kökü Türkçedir! Eski Türkçe "tılmaç" (çevirmen), Macarca ve Slav dilleri aracılığıyla Almancaya ulaştı. Türkçede bugün "dilmaç" olarak da bilinir.',
  },
  {
    id: 'de-ohrwurm',
    word: 'Ohrwurm',
    lang: 'de',
    meaning: 'Kafaya takılıp çıkmayan şarkı.',
    path: ['Ohr (kulak) + Wurm (kurt, solucan)', 'Almanca Ohrwurm', 'İngilizce earworm'],
    story:
      'Kelimenin tam anlamı "kulak kurdu"dur. İngilizcedeki "earworm" bu Almanca kelimenin birebir çevirisidir.',
  },
  {
    id: 'de-zucker',
    word: 'Zucker',
    lang: 'de',
    meaning: 'Şeker.',
    path: ['Sanskritçe śarkarā (çakıl, kum)', 'Farsça šakar', 'Arapça sukkar', 'İtalyanca zucchero', 'Almanca Zucker'],
    story:
      'Sanskritçede "çakıl, kum taneleri" anlamındaydı; şeker kristallerinin görünüşünden. Farsça "şeker" Türkçeye, Arapça "sukkar" ise İtalyanca üzerinden Almancaya geçti. Türkçe "şeker" ile Almanca "Zucker" kuzendir.',
  },
  {
    id: 'de-kitsch',
    word: 'Kitsch',
    lang: 'de',
    meaning: 'Zevksiz, ucuz, abartılı sanat; kiç.',
    path: ['Münih sanat piyasası (1860–70\'ler)', 'Almanca Kitsch', 'Türkçe kiç'],
    story:
      'İlk kez 19. yüzyılda Münih\'teki sanatçı ve satıcılar arasında ucuz tablolar için kullanıldı. Kökeni kesin değil; en çok kabul gören görüş, "sokaktaki çamuru sıvamak" anlamındaki lehçe "kitschen" fiiliyle bağlantılı olduğudur.',
  },
  {
    id: 'de-angst',
    word: 'Angst',
    lang: 'de',
    meaning: 'Korku, kaygı.',
    path: ['Hint-Avrupa *anĝh- (daraltmak)', 'Eski Yüksek Almanca angust', 'Almanca Angst'],
    story:
      '"Dar, sıkışık" anlamına gelen eski bir kökten gelir; Almanca "eng" (dar) ve Latince "angustus" (dar) ile akrabadır. Kaygı, göğsün daraldığı his olarak adlandırılmıştır. Türkçedeki "içim daraldı" ifadesine ne kadar benziyor!',
  },
  {
    id: 'de-stinktier',
    word: 'Stinktier',
    lang: 'de',
    meaning: 'Kokarca.',
    path: ['stinken (kötü kokmak) + Tier (hayvan)', 'Almanca Stinktier'],
    story:
      'Kelimesi kelimesine "kokan hayvan". Türkçedeki "kokarca" da aynı mantıkla, "kokmak" fiilinden türetilmiştir. İki dil aynı hayvana aynı gözle bakmış!',
  },
];
