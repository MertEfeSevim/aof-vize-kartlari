import { Question } from '../types';

export const tur201uQuestions: Question[] = [
  {
    id: 'tur-1',
    courseId: 'tur201u',
    unit: '1. Ünite • Dil Nedir?',
    question: 'Dildeki ses birleşimi (gösteren) ile kavram (gösterilen) arasında zorunlu bir bağ olmamasına —örneğin "ağaç" kavramına her dilde farklı seslerle ad verilmesine— ne denir?',
    options: [
      'Dilin yansımalılığı',
      'Dilin nedensizliği (uzlaşımsallığı)',
      'Dilin değişmezliği',
      'Dilin yapaylığı',
      'Dilin bireyselliği'
    ],
    correctIndex: 1,
    explanation: 'Ferdinand de Saussure’ün de vurguladığı gibi dil göstergesi "nedensizdir" (keyfî/uzlaşımsaldır); toplumun ortak uzlaşısına dayanır.'
  },
  {
    id: 'tur-2',
    courseId: 'tur201u',
    unit: '1. Ünite • Dünya Dilleri (Yapı Bakımından)',
    question: 'Türkçe, dünya dillerinin "yapı (biçim) bakımından" sınıflandırılmasında aşağıdaki gruplardan hangisinde yer alır?',
    options: [
      'Yalınlayan (tek heceli) diller',
      'Sondan eklemeli (bitişken) diller',
      'Kök bükümlü (çekimli) diller',
      'Önden eklemeli diller',
      'Gövde bükümlü diller'
    ],
    correctIndex: 1,
    explanation: 'Türkçe yapı bakımından "eklemeli (bitişken)" diller grubundadır; kelime kökleri değişmez ve yapım/çekim ekleri kökün sonuna eklenir.'
  },
  {
    id: 'tur-3',
    courseId: 'tur201u',
    unit: '1. Ünite • Dünya Dilleri (Köken Bakımından)',
    question: 'Köken (akrabalık) bakımından sınıflandırmada Türkçe ile birlikte "Altay Dil Ailesi" teorisi içinde değerlendirilen diller hangileridir?',
    options: [
      'Arapça, İbranice, Habeşçe',
      'Moğolca, Mançu-Tunguzca (ve geniş teoride Korece, Japonca)',
      'Almanca, İngilizce, Fransızca',
      'Çince, Tibetçe, Birmanca',
      'Rusça, Lehçe, Bulgarca'
    ],
    correctIndex: 1,
    explanation: 'Altay dil ailesi kuramında Türkçe; Moğolca ve Mançu-Tunguzca (geniş anlamda Korece ve Japonca) ile ilişkilendirilir. Fince ve Macarca ise Ural kolundadır.'
  },
  {
    id: 'tur-4',
    courseId: 'tur201u',
    unit: '1. Ünite • Dil Aileleri',
    question: 'Aşağıdaki dillerden hangisi "Hint-Avrupa Dil Ailesi" içinde YER ALMAZ?',
    options: ['Farsça', 'İngilizce', 'Macarca', 'Almanca', 'Rusça'],
    correctIndex: 2,
    explanation: 'Macarca (ve Fince, Estonca) Hint-Avrupa değil, "Ural Dil Ailesi"nin Fin-Ugor kolunda yer alır. Farsça ise Hint-Avrupa’nın Asya (Hint-İran) kolundadır.'
  },
  {
    id: 'tur-5',
    courseId: 'tur201u',
    unit: '2. Ünite • Dil ve Kültür İlişkisi',
    question: 'Bir dilin tarihi gelişimi içinde, yazılı metinlerle takip edilemeyen çok eski (karanlık) dönemlerde ana dilden ayrılmış ve ses/şekilce büyük farklar oluşmuş kollarına ne denir?',
    options: ['Ağız', 'Şive', 'Lehçe', 'Argo', 'Jargon'],
    correctIndex: 2,
    explanation: 'Karanlık dönemlerde ayrılıp anlaşma güçlüğü olacak kadar farklılaşan kollara "Lehçe" denir. Türkçenin iki uzak lehçesi Çuvaşça ve Yakutça (Sahaca)’dır.'
  },
  {
    id: 'tur-6',
    courseId: 'tur201u',
    unit: '2. Ünite • Lehçe, Şive, Ağız',
    question: 'Aynı ülke sınırları içinde aynı yazı diline bağlı olduğu halde bölgelere göre yalnızca "söyleyiş (telaffuz)" farklılıkları gösteren konuşma biçimine ne ad verilir?',
    options: ['Lehçe', 'Ağız', 'Ana dil', 'Ortak dil', 'Yapma dil'],
    correctIndex: 1,
    explanation: 'Karadeniz ağzı, Ege ağzı, Erzurum ağzı gibi aynı ülke içindeki yöresel söyleyiş farklılıklarına "Ağız" denir.'
  },
  {
    id: 'tur-7',
    courseId: 'tur201u',
    unit: '2. Ünite • Standart Dil ve Özel Diller',
    question: 'Aynı meslek veya uzmanlık grubundaki kişilerin (örneğin doktorların veya denizcilerin) kendi aralarında kullandıkları özel terim ve dil birliğine ne ad verilir?',
    options: ['Standart dil', 'Jargon', 'Lehçe', 'Anadil', 'İzole dil'],
    correctIndex: 1,
    explanation: 'Meslek gruplarının kendi aralarında geliştirdiği özel dile "Jargon" (örn. tıp jargonu: eks olmak), toplumun belli kesimlerinin farklı anlam yükleyerek oluşturduğu özel konuşmaya ise "Argo" denir.'
  },
  {
    id: 'tur-8',
    courseId: 'tur201u',
    unit: '2. Ünite • Standart Türkiye Türkçesi',
    question: 'Bugünkü Türkiye Türkçesinin standart (ölçünlü) yazı dili hangi ağız temel alınarak oluşmuştur?',
    options: ['Konya ağzı', 'Ankara ağzı', 'İstanbul ağzı', 'Erzurum ağzı', 'Bursa ağzı'],
    correctIndex: 2,
    explanation: 'Türkiye Türkçesi yazı ve kültür dili, tarihî ve kültürel merkez olan "İstanbul ağzı" esas alınarak şekillenmiştir.'
  },
  {
    id: 'tur-9',
    courseId: 'tur201u',
    unit: '3. Ünite • Türk Dilinin Tarihsel Dönemleri',
    question: 'Türk adının geçtiği ve Türkçenin bilinen en eski kapsamlı yazılı belgeleri olan 8. yüzyıla ait "Orhon (Köktürk) Yazıtları" kimler adına dikilmiştir?',
    options: [
      'Mete Han, Attila ve Bumin Kağan',
      'Tonyukuk, Köl Tigin (Kültigin) ve Bilge Kağan',
      'Kaşgarlı Mahmud, Yusuf Has Hacib ve Ahmed Yesevî',
      'Uygur Bögü Kağan ve Alp Er Tunga',
      'Satuk Buğra Han ve Alp Arslan'
    ],
    correctIndex: 1,
    explanation: 'Moğolistan’daki Orhon Yazıtları; Vezir Tonyukuk (720-725 civarı), Köl Tigin (732) ve Bilge Kağan (735) adına dikilmiştir.'
  },
  {
    id: 'tur-10',
    courseId: 'tur201u',
    unit: '3. Ünite • Orhon Alfabesinin Çözümü',
    question: '1893 yılında Köktürk (Orhon) alfabesini çözerek bilim dünyasına duyuran Danimarkalı dilbilimci kimdir?',
    options: [
      'Vilhelm Thomsen',
      'Max Müller',
      'Ferdinand de Saussure',
      'Noam Chomsky',
      'Şemseddin Sami'
    ],
    correctIndex: 0,
    explanation: 'Orhon Yazıtları’ndaki Köktürk harflerini ilk kez 1893’te Danimarkalı bilgin Vilhelm Thomsen ("Tengri" ve "Türk" kelimelerinden hareketle) çözmüştür.'
  },
  {
    id: 'tur-11',
    courseId: 'tur201u',
    unit: '3. Ünite • Karahanlı Dönemi Eserleri',
    question: 'Araplara Türkçeyi öğretmek amacıyla 1072-1074 yıllarında Kaşgarlı Mahmud tarafından yazılan ilk büyük Türkçe sözlük ve dilbilgisi eseri hangisidir?',
    options: [
      'Kutadgu Bilig',
      'Dîvânu Lugâti’t-Türk',
      'Atabetü’l-Hakâyık',
      'Muhâkemetü’l-Lugateyn',
      'Dede Korkut Kitabı'
    ],
    correctIndex: 1,
    explanation: 'Kaşgarlı Mahmud’un yazdığı "Dîvânu Lugâti’t-Türk", Türk dilinin ilk ansiklopedik sözlüğü, gramer ve halk edebiyatı hazinesidir.'
  },
  {
    id: 'tur-12',
    courseId: 'tur201u',
    unit: '3. Ünite • Karahanlı Dönemi Eserleri',
    question: '1069 yılında Yusuf Has Hacib tarafından mesnevi nazım biçimiyle yazılan ve "Mutluluk Veren Bilgi" anlamına gelen ilk İslami Türkçe siyasetname hangisidir?',
    options: [
      'Altun Yaruk',
      'Sekiz Yükmek',
      'Kutadgu Bilig',
      'Dîvân-ı Hikmet',
      'Codex Cumanicus'
    ],
    correctIndex: 2,
    explanation: 'Karahanlı Türkçesinin ilk büyük eseri olan "Kutadgu Bilig", Yusuf Has Hacib tarafından yazılmış alegorik bir siyasetname ve ahlak kitabıdır.'
  },
  {
    id: 'tur-13',
    courseId: 'tur201u',
    unit: '3. Ünite • Uygur ve Çağatay Dönemi',
    question: '15. yüzyıl Çağatay Türkçesinin en büyük şairi olan ve Türkçenin Farsçadan üstün olduğunu kanıtlamak için "Muhâkemetü’l-Lugateyn" adlı eseri yazan kimdir?',
    ttsQuestion: 'On beşinci yüzyıl Çağatay Türkçesinin en büyük şairi olan ve Muhâkemetül-Lugateyn adlı eseri yazan kimdir?',
    options: [
      'Ali Şîr Nevâyî',
      'Yunus Emre',
      'Fuzûlî',
      'Bâkî',
      'Edib Ahmed Yüknekî'
    ],
    correctIndex: 0,
    explanation: 'Ali Şîr Nevâyî, "Muhâkemetü’l-Lugateyn" (İki Dilin Karşılaştırılması) adlı eserinde Türkçenin ifade zenginliğini Farsça ile karşılaştırarak savunmuştur.'
  },
  {
    id: 'tur-14',
    courseId: 'tur201u',
    unit: '4. Ünite • Ses Bilgisi (Ünlüler)',
    question: 'Türkiye Türkçesindeki aşağıdaki ünlülerden hangisi "kalın, yuvarlak ve dar" bir ünlüdür?',
    options: ['a', 'o', 'u', 'ü', 'ı'],
    correctIndex: 2,
    explanation: 'Türkçede kalın ünlüler (a, ı, o, u) içinde yuvarlak olanlar (o, u)’dur; bunlardan "o" geniş, "u" ise dar ünlüdür. ("ü" ince-yuvarlak-dardır.)'
  },
  {
    id: 'tur-15',
    courseId: 'tur201u',
    unit: '4. Ünite • Büyük Ünlü Uyumu',
    question: 'Aşağıdaki sözcüklerden hangisi "Büyük Ünlü Uyumu" (kalınlık-incelik uyumu) kuralına UYAR?',
    options: ['kardeş', 'elma', 'anne', 'kelebek', 'kitap'],
    correctIndex: 3,
    explanation: '"kelebek" sözcüğündeki tüm ünlüler (e-e-e) incedir ve büyük ünlü uyumuna uyar. Kardeş (a-e), elma (e-a), anne (a-e), kitap (i-a) uymaz.'
  },
  {
    id: 'tur-16',
    courseId: 'tur201u',
    unit: '4. Ünite • Küçük Ünlü Uyumu',
    question: 'Aşağıdaki Türkçe ya da alıntı kelimelerden hangisi "Küçük Ünlü Uyumu" (düzlük-yuvarlaklık uyumu) kuralına UYMAZ?',
    options: ['çocukluk', 'yağmur', 'oduncu', 'gözlükçü', 'bilezik'],
    correctIndex: 1,
    explanation: 'Küçük ünlü uyumuna göre düz ünlüden (a, e, ı, i) sonra düz ünlü gelmelidir; "yağmur" sözcüğünde düz "a"dan sonra yuvarlak "u" geldiği için kurala uymaz.'
  },
  {
    id: 'tur-17',
    courseId: 'tur201u',
    unit: '4. Ünite • Ünlü Düşmesi',
    question: 'Aşağıdaki kelimelerden hangisinin türetilmesi veya çekimlenmesi sırasında "ünlü düşmesi (hece düşmesi)" meydana gelmiştir?',
    options: [
      'gözlükçü',
      'yalnız (yalın-ız)',
      'kitapta',
      'bekliyor',
      'ağacı'
    ],
    correctIndex: 1,
    explanation: '"yalın" kelimesine "-ız" yapım eki geldiğinde ikinci hecedeki dar "ı" ünlüsü düşmüş ve "yalnız" olmuştur (benzer şekilde: yanıl-ış > yanlış, oyun-a > oyna-).'
  },
  {
    id: 'tur-18',
    courseId: 'tur201u',
    unit: '4. Ünite • Ünlü Daralması',
    question: 'Aşağıdaki sözcüklerin hangisinde "-yor" şimdiki zaman ekinin etkisiyle bir "ünlü daralması" gerçekleşmiştir?',
    options: [
      'geliyor',
      'koşuyor',
      'izliyor (izle-yor)',
      'bakıyor',
      'gülüyor'
    ],
    correctIndex: 2,
    explanation: 'Sonu düz-geniş ünlü (-a, -e) ile biten "izle-" fiiline "-yor" eki geldiğinde geniş "e" ünlüsü daralarak "i"ye dönüşmüştür: izle-yor > izliyor.'
  },
  {
    id: 'tur-19',
    courseId: 'tur201u',
    unit: '4. Ünite • Ünsüz Benzeşmesi (Sertleşmesi)',
    question: '"Çalışkan Sınıfta Seçkin Kitapçı" ifadesindeki altı çizilebilecek eklerin tümünde ortak olarak görülen ses olayı hangisidir?',
    options: [
      'Ünsüz yumuşaması',
      'Ünsüz benzeşmesi (sertleşmesi)',
      'Ünlü türemesi',
      'Dudak ünsüzlerinin benzeşmesi (n > m)',
      'Kaynaştırma'
    ],
    correctIndex: 1,
    explanation: 'Sert ünsüzle (f, s, t, k, ç, ş, h, p) biten kelimelere gelen -gan > -kan, -da > -ta, -gin > -kin, -cı > -çı eklerinde "ünsüz benzeşmesi (sertleşmesi)" olmuştur.'
  },
  {
    id: 'tur-20',
    courseId: 'tur201u',
    unit: '4. Ünite • Ünsüz Yumuşaması',
    question: 'Sonunda süreksiz sert ünsüzlerden (p, ç, t, k) biri bulunan "yürek" kelimesine ünlüyle başlayan "-im" eki geldiğinde "yüreğim" olması hangi ses olayıdır?',
    options: [
      'Ünsüz türemesi',
      'Ünsüz yumuşaması (ötümlüleşme)',
      'Ünsüz düşmesi',
      'Göçüşme (metatez)',
      'Ulama'
    ],
    correctIndex: 1,
    explanation: 'Kelime sonundaki p, ç, t, k sert ünsüzlerinin iki ünlü arasında kalarak b, c, d, g/ğ yumuşak (ötümlü) ünsüzlerine dönüşmesine "ünsüz yumuşaması" denir.'
  },
  {
    id: 'tur-21',
    courseId: 'tur201u',
    unit: '1. Ünite • Dilin Doğuşu Kuramları',
    question: 'İnsan dilinin doğadaki hayvan seslerinin ve nesnelerin çıkardığı seslerin taklit edilmesiyle (şırıl şırıl, miyav, gürül vb.) ortaya çıktığını savunan kuram hangisidir?',
    options: [
      'Yansıma Kuramı (Bow-Wow)',
      'Güneş-Dil Kuramı',
      'Üretici Dönüşümlü Dilbilgisi',
      'Yapısalcılık Kuramı',
      'Mekanik Kuram'
    ],
    correctIndex: 0,
    explanation: 'Doğadaki seslerin taklidine dayanan dil doğuş görüşüne "Yansıma Kuramı" denir; duygu ünlemlerine dayanan kurama "Ünlem Kuramı", birlikte çalışırken çıkarılan ritmik seslere dayanan kurama ise "İş Kuramı" denir.'
  },
  {
    id: 'tur-22',
    courseId: 'tur201u',
    unit: '1. Ünite • Dilin Doğuşu Kuramları',
    question: 'İlk insanların birlikte ağır bedensel işler yaparken uyum sağlamak için çıkardıkları ritmik nefes ve seslerden dilin doğduğunu ileri süren kuram hangisidir?',
    options: [
      'İş / Emek Kuramı (Yo-He-Ho)',
      'Yansıma Kuramı',
      'Ünlem Kuramı',
      'İlahi Köken Kuramı',
      'Bilişsel Gelişim Kuramı'
    ],
    correctIndex: 0,
    explanation: 'Ortak fiziksel çalışma sırasındaki ritmik seslenmeleri dilin başlangıcı sayan görüş "İş (Yo-He-Ho) Kuramı"dır.'
  },
  {
    id: 'tur-23',
    courseId: 'tur201u',
    unit: '1. Ünite • Yapı Bakımından Dünya Dilleri',
    question: 'Çince ve Tibetçe gibi kelimelerin yapım veya çekim eki almadığı, anlamın kelimenin cümledeki yeri ile vurgu/tonlamadan belirlendiği diller hangi gruba girer?',
    options: [
      'Yalınlayan (Tek Heceli / Ayrımleyen) Diller',
      'Sondan Eklemeli Diller',
      'Kök Bükümlü Diller',
      'Gövde Bükümlü Diller',
      'Kaynaştıran Diller'
    ],
    correctIndex: 0,
    explanation: 'Ek almayan, tek heceli değişmez kelimelerden kurulu Çince, Tibetçe ve Vietnamca gibi diller yapıca "yalınlayan (tek heceli)" dillerdir.'
  },
  {
    id: 'tur-24',
    courseId: 'tur201u',
    unit: '1. Ünite • Bükümlü Diller ve Dil Aileleri',
    question: 'Kelime türetilirken ve çekimlenirken ünsüz kökün içindeki seslerin değiştiği (örn. k-t-b kökünden kitâb, kâtib, mektûb) Arapça, yapı ve köken bakımından hangi gruptadır?',
    options: [
      'Kök bükümlü (çekimli) dil — Hami-Sami Dil Ailesi',
      'Sondan eklemeli dil — Altay Dil Ailesi',
      'Tek heceli dil — Çin-Tibet Dil Ailesi',
      'Eklemeli dil — Ural Dil Ailesi',
      'Yalınlayan dil — Bantu Dil Ailesi'
    ],
    correctIndex: 0,
    explanation: 'Arapça ve İbranice köken bakımından Hami-Sami dil ailesinde, yapı bakımından ise "kök bükümlü (çekimli)" diller grubunda yer alır.'
  },
  {
    id: 'tur-25',
    courseId: 'tur201u',
    unit: '2. Ünite • Dil, Düşünce ve Kültür',
    question: 'İnsanın konuştuğu ana dilin onun dünyayı algılama, sınıflandırma ve düşünme biçimini doğrudan şekillendirdiğini savunan "dilsel görelilik" görüşü hangi adla bilinir?',
    options: [
      'Sapir-Whorf Hipotezi',
      'Grimm Yasası',
      'Thomsen Kuralı',
      'Büyük Ünlü Uyumu',
      'Yansıma Hipotezi'
    ],
    correctIndex: 0,
    explanation: 'Edward Sapir ve Benjamin Lee Whorf’un geliştirdiği "Sapir-Whorf Hipotezi", her dilin kendine özgü bir dünya görüşü barındırdığını ve düşünceyi yönlendirdiğini savunur.'
  },
  {
    id: 'tur-26',
    courseId: 'tur201u',
    unit: '2. Ünite • Maddi ve Manevi Kültür',
    question: 'Toplumun ürettiği mimari, giyim ve aletler "maddi kültür" sayılırken; dil, din, ahlak, gelenek, görenek ve dünya görüşü kültürün hangi boyutunu oluşturur?',
    options: [
      'Manevi Kültür',
      'Endüstriyel Kültür',
      'Tarımsal Kültür',
      'Fiziksel Coğrafya',
      'Biyolojik Miras'
    ],
    correctIndex: 0,
    explanation: 'Bir milletin duygu, düşünce, inanç, değer yargıları ve hepsinin taşıyıcısı olan dil "manevi kültür" unsurlarını oluşturur.'
  },
  {
    id: 'tur-27',
    courseId: 'tur201u',
    unit: '2. Ünite • Özel Diller: Argo',
    question: 'Toplumun belli kesimlerince ortak dildeki sözcüklere özel/mecaz anlamlar yüklenerek oluşturulan "papel (para), çuvallamak (başarısız olmak), araklamak" gibi ifadeler neye örnektir?',
    options: ['Argo', 'Lehçe', 'Resmî dil', 'Ana dil', 'Ölçünlü dil'],
    correctIndex: 0,
    explanation: 'Ortak dilin kelimelerine farklı ve nükteli/gizli anlamlar yüklenerek oluşturulan özel konuşma biçimine "Argo" denir (meslek terimlerine ise Jargon denir).'
  },
  {
    id: 'tur-28',
    courseId: 'tur201u',
    unit: '2. Ünite • Şive / Çağdaş Yazı Dilleri',
    question: 'Türk dilinin yazılı belgelerle izlenebilen yakın dönemlerinde ayrılmış; Azerbaycan, Özbek, Türkmen ve Kazak Türkçeleri gibi ses/şekil farkları sınırlı kollarına Türkiye Türkolojisinde ne denir?',
    options: [
      'Şive (Çağdaş Türk Yazı Dilleri)',
      'Argo',
      'Jargon',
      'Yapay Dil',
      'İzole Dil'
    ],
    correctIndex: 0,
    explanation: 'Tarihî dönemde ayrılıp büyük oranda anlaşılabilirliği koruyan kollara Türkiye’deki geleneksel tasnifte "Şive" (modern dilbilimde yakın lehçe / yazı dili) denir.'
  },
  {
    id: 'tur-29',
    courseId: 'tur201u',
    unit: '3. Ünite • Uzak Türk Lehçeleri',
    question: 'Genel Türkçedeki "z > r" (dokuz > tăhăr) ve "ş > l" (taş > çul) ses denklikleriyle İlk Türkçe döneminde ana dilden ayrılan Bulgar Türkçesinin günümüzdeki tek temsilcisi olan uzak lehçe hangisidir?',
    options: [
      'Çuvaşça',
      'Azerbaycan Türkçesi',
      'Gagavuz Türkçesi',
      'Kırım Tatar Türkçesi',
      'Uygur Türkçesi'
    ],
    correctIndex: 0,
    explanation: 'Çuvaşça, r-l (lir/ogur) grubunu temsil eden ve Ana Türkçeden en erken kopan uzak Türk lehçesidir.'
  },
  {
    id: 'tur-30',
    courseId: 'tur201u',
    unit: '3. Ünite • Uzak Türk Lehçeleri',
    question: 'Kuzeydoğu Sibirya’da konuşulan ve Çuvaşça ile birlikte Türkçenin "iki uzak lehçesinden biri" kabul edilen kol aşağıdakilerden hangisidir?',
    options: [
      'Yakutça (Sahaca)',
      'Türkmen Türkçesi',
      'Kırgız Türkçesi',
      'Özbek Türkçesi',
      'Başkurt Türkçesi'
    ],
    correctIndex: 0,
    explanation: 'Kuzeydoğu Sibirya’daki Saha Cumhuriyeti’nde konuşulan Yakutça (Sahaca), karanlık dönemde ana koldan ayrılan ikinci uzak Türk lehçesidir.'
  },
  {
    id: 'tur-31',
    courseId: 'tur201u',
    unit: '3. Ünite • Eski Türkçe: Uygur Dönemi',
    question: 'Maniheizm ve Budizm’in etkisiyle tercüme edilen "Altun Yaruk" (Altın Işık), "Sekiz Yükmek" ve "Kalyanamkara ve Papamkara" adlı eserler Türk dilinin hangi dönemine aittir?',
    options: [
      'Eski Türkçe — Uygur Dönemi',
      'Türkiye Türkçesi Dönemi',
      'Kıpçak Türkçesi Dönemi',
      'Eski Anadolu Türkçesi Dönemi',
      'Tanzimat Dönemi'
    ],
    correctIndex: 0,
    explanation: 'Eski Türkçe (6-11. yy); Köktürk, Uygur ve (geçiş özelliğiyle) Karahanlı dönemlerini kapsar. Altun Yaruk ve Sekiz Yükmek Uygur döneminin en ünlü Budist eserleridir.'
  },
  {
    id: 'tur-32',
    courseId: 'tur201u',
    unit: '3. Ünite • Uygur Dönemi Eserleri',
    question: 'Uygur dönemine (10. yüzyıl başı) ait bir fal kitabı olmasına rağmen kağıt üzerine "Köktürk (Orhon) harfleriyle" yazılmış olan önemli eser hangisidir?',
    options: [
      'Irk Bitig',
      'Kutadgu Bilig',
      'Codex Cumanicus',
      'Mecâlisü’n-Nefâis',
      'Garipnâme'
    ],
    correctIndex: 0,
    explanation: 'Doğu Türkistan’da (Dunhuang) bulunan "Irk Bitig", 65 paragraftan oluşan bir fal kitabı olup Uygur çağında Köktürk alfabesiyle kağıda yazılmış eşsiz bir metindir.'
  },
  {
    id: 'tur-33',
    courseId: 'tur201u',
    unit: '3. Ünite • Karahanlı Dönemi Eserleri',
    question: 'Karahanlı Türkçesiyle 12. yüzyılda Edib Ahmed Yüknekî tarafından kaleme alınan ve "Hakikatlerin Eşiği" anlamına gelen ahlaki-didaktik eser hangisidir?',
    options: [
      'Atabetü’l-Hakâyık',
      'Altun Yaruk',
      'Nehcü’l-Ferâdîs',
      'Süheyl ü Nevbahar',
      'Kâmûs-ı Türkî'
    ],
    correctIndex: 0,
    explanation: 'Edib Ahmed Yüknekî’nin yazdığı "Atabetü’l-Hakâyık", Karahanlı (Hakaniye) Türkçesinin dört büyük İslami eserinden biridir.'
  },
  {
    id: 'tur-34',
    courseId: 'tur201u',
    unit: '3. Ünite • Türklerin Kullandığı Alfabeler',
    question: 'Tarih boyunca Türk topluluklarının geniş ölçekte ve uzun süreli kullandıkları alfabeler kronolojik sırayla hangisinde doğru verilmiştir?',
    options: [
      'Köktürk → Uygur → Arap → Kiril ve Latin Alfabeleri',
      'Latin → Arap → Uygur → Köktürk Alfabesi',
      'Çin → Yunan → Köktürk → Hiyeroglif Alfabesi',
      'Kiril → Köktürk → Latin → Uygur Alfabesi',
      'İbrani → Süryani → Latin → Köktürk Alfabesi'
    ],
    correctIndex: 0,
    explanation: 'Türkler tarih sırasıyla en yaygın olarak Köktürk (Orhon), Uygur, İslamiyet sonrası Arap ve 20. yüzyılda Latin ile Kiril alfabelerini kullanmıştır.'
  },
  {
    id: 'tur-35',
    courseId: 'tur201u',
    unit: '4. Ünite • Kaynaştırma Ünsüzleri',
    question: 'Türkçede iki ünlünün yan yana gelmemesi kuralı gereği ünlüyle biten kelimelere ünlüyle başlayan ek geldiğinde araya giren "y, ş, s, n" (yaşasın) seslerine ne ad verilir?',
    options: [
      'Kaynaştırma (Yardımcı) Ünsüzleri',
      'Sert Süreksiz Ünsüzler',
      'Geniz Ünsüzleri',
      'Gırtlak Ünsüzleri',
      'Çift Dudak Ünsüzleri'
    ],
    correctIndex: 0,
    explanation: '"oda-y-ı, iki-ş-er, anne-s-i, pencere-n-in" örneklerinde iki ünlü arasına giren y, ş, s, n harflerine "kaynaştırma ünsüzleri" denir.'
  },
  {
    id: 'tur-36',
    courseId: 'tur201u',
    unit: '4. Ünite • Ses Bilgisi: Ulama',
    question: 'Ünsüzle biten bir kelimeden sonra ünlüyle başlayan bir kelime geldiğinde (arada noktalama işareti yoksa) iki kelimenin bitişik gibi okunmasına (örn. dün akşam → dü-nak-şam) ne denir?',
    options: [
      'Ulama',
      'Ünsüz benzeşmesi',
      'Ünlü daralması',
      'Hece düşmesi',
      'Göçüşme'
    ],
    correctIndex: 0,
    explanation: 'Söz sonundaki ünsüzün müteakip kelimenin ilk ünlüsüne bağlanarak okunması ses olayına "Ulama" (vasıl) denir.'
  },
  {
    id: 'tur-37',
    courseId: 'tur201u',
    unit: '4. Ünite • Ünlü Türemesi',
    question: '"az-cık → azıcık", "dar-cık → darıcık", "bir-cik → biricik", "genç-cik → gencecik" örneklerinde "-cık/-cik" eki gelirken görülen ortak ses olayı nedir?',
    options: [
      'Ünlü türemesi',
      'Ünlü düşmesi',
      'Ünlü daralması',
      'Büyük ünlü uyumu bozulması',
      'Ünsüz ikizleşmesi'
    ],
    correctIndex: 0,
    explanation: 'Tek heceli bazı kelimelere "-cık/-cik" küçültme eki (veya "sapasağlam, güpegündüz" gibi pekiştirmeler) geldiğinde asılda olmayan bir ünlünün ortaya çıkmasına "ünlü türemesi" denir.'
  },
  {
    id: 'tur-38',
    courseId: 'tur201u',
    unit: '4. Ünite • Ünsüz Türemesi (İkizleşmesi)',
    question: '"hak-ım → hakkım", "sır-ı → sırrı", "af etmek → affetmek", "his etmek → hissetmek" örneklerinde görülen ses olayı aşağıdakilerden hangisidir?',
    options: [
      'Ünsüz türemesi (ikizleşmesi)',
      'Ünsüz düşmesi',
      'Ünsüz yumuşaması',
      'Ünlü daralması',
      'Dudak benzeşmesi'
    ],
    correctIndex: 0,
    explanation: 'Arapçadan gelen ve aslında şeddeli (çift ünsüzlü) olan tek heceli kelimelere ünlüyle başlayan ek veya yardımcı fiil geldiğinde ikinci ünsüzün ortaya çıkmasına "ünsüz türemesi" denir.'
  },
  {
    id: 'tur-39',
    courseId: 'tur201u',
    unit: '4. Ünite • Dudak Ünsüzlerinin Benzeşmesi',
    question: '"saklan-baç → saklambaç", "tenbel → tembel", "çenber → çember", "penç-şenbe → perşembe" sözcüklerinde "b" sesinin kendisinden önceki "n"yi "m"ye çevirmesi hangi ses olayıdır?',
    options: [
      'Dudak ünsüzlerinin benzeşmesi (n > m değişimi)',
      'Ünsüz sertleşmesi',
      'Ünsüz düşmesi',
      'Ünlü türemesi',
      'Kaynaştırma'
    ],
    correctIndex: 0,
    explanation: 'Çift dudak ünsüzü olan "b", kendinden önce gelen diş-damak ünsüzü "n"yi gerileyici benzeşmeyle kendi boğumlanma noktasına çekerek çift dudak ünsüzü "m"ye dönüştürür.'
  },
  {
    id: 'tur-40',
    courseId: 'tur201u',
    unit: '4. Ünite • Ünsüz Düşmesi',
    question: '"ufak-cık → ufacık", "minik-cik → minicik", "sıcak-cık → sıcacık", "yüksek-cek → yüksecek" örneklerinde "-cık/-cek" eki geldiğinde kök sonundaki "k" sesinin yitirilmesi nedir?',
    options: [
      'Ünsüz düşmesi',
      'Ünsüz türemesi',
      'Ünsüz benzeşmesi',
      'Ünlü daralması',
      'Ulama'
    ],
    correctIndex: 0,
    explanation: 'Sonunda "k" ünsüzü bulunan bazı sıfatlara "-cık/-cik, -cek, -l" ekleri geldiğinde (ufacık, küçücük, yüksel-, alçal-) kök sonundaki "k" ünsüzü düşer; buna "ünsüz düşmesi" denir.'
  }
];
