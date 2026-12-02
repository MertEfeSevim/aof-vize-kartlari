import { Question } from '../types';

export const ara101uQuestions: Question[] = [
  {
    id: 'ara-1',
    courseId: 'ara101u',
    unit: '1. Ünite • Zamirler',
    question: 'Aşağıdakilerden hangisi sadece "dişil çoğul" (cem-i müennes / bayanlar "onlar") için kullanılan ayrık özne zamiridir?',
    ttsQuestion: 'Aşağıdakilerden hangisi sadece dişil çoğul, yani bayanlar için onlar anlamında kullanılan ayrık özne zamiridir?',
    options: ['هُمْ (Hüm)', 'هُمَا (Hümâ)', 'هُنَّ (Hünne)', 'أَنْتُمْ (Entüm)', 'نَحْنُ (Nahnü)'],
    correctIndex: 2,
    explanation: 'هُنَّ (Hünne) zamiri 3. çoğul dişil (bayanlar için "onlar") ayrık özne zamiridir. هُمْ (Hüm) ise eril çoğuldur.',
    ttsAnswer: 'Cevap C şıkkı: Hünne. Hünne zamiri üçüncü çoğul dişil, yani bayanlar için onlar anlamına gelir.'
  },
  {
    id: 'ara-2',
    courseId: 'ara101u',
    unit: '1. Ünite • Müzekker ve Müennes',
    question: 'Aşağıdaki Arapça kelimelerden hangisi yapı bakımından müennes (dişil) bir isimdir?',
    ttsQuestion: 'Aşağıdaki Arapça kelimelerden hangisi yapı bakımından müennes yani dişil bir isimdir?',
    options: ['كِتَابٌ (Kitâbün)', 'مُعَلِّمَةٌ (Muallimetün)', 'قَلَمٌ (Kalemün)', 'بَيْتٌ (Beytün)', 'طَالِبٌ (Tâlibün)'],
    correctIndex: 1,
    explanation: 'Sonunda kapalı te (ة / tâ-i merbûta) bulunan مُعَلِّمَةٌ (bayan öğretmen) kelimesi müennes (dişil) bir isimdir.',
    ttsAnswer: 'Cevap B şıkkı: Muallimetün. Kelimenin sonundaki kapalı te harfi onun müennes yani dişil olduğunu gösterir.'
  },
  {
    id: 'ara-3',
    courseId: 'ara101u',
    unit: '1. Ünite • Selamlaşma ve Tanışma',
    question: '« كَيْفَ حَالُكَ؟ » (Keyfe hâlüke?) sorusuna verilebilecek en uygun cevap aşağıdakilerden hangisidir?',
    ttsQuestion: 'Keyfe hâlüke sorusuna verilebilecek en uygun cevap aşağıdakilerden hangisidir?',
    options: [
      'اِسْمِي أَحْمَدُ (İsmî Ahmed)',
      'أَنَا مِنْ تُرْكِيَا (Ene min Türkiyâ)',
      'بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ (Bi-hayrin velhamdülillâh)',
      'مَعَ السَّلَامَةِ (Meas-selâme)',
      'هَذَا قَلَمٌ (Hâzâ kalemün)'
    ],
    correctIndex: 2,
    explanation: '«Keyfe hâlüke?» "Nasılsın?" demektir; cevabı «Bi-hayrin velhamdülillâh» (İyiyim, Allah’a hamdolsun) ifadesidir.',
    ttsAnswer: 'Cevap C şıkkı: Bi-hayrin velhamdülillâh. Keyfe hâlüke nasılsın demektir; cevabı iyiyim, Allah’a hamdolsun ifadesidir.'
  },
  {
    id: 'ara-4',
    courseId: 'ara101u',
    unit: '1. Ünite • İşaret İsimleri',
    question: 'Yakındaki müennes (dişil) tekil bir varlığı işaret etmek için kullanılan "Bu" anlamındaki işaret ismi hangisidir?',
    ttsQuestion: 'Yakındaki müennes tekil bir varlığı işaret etmek için kullanılan, bu anlamındaki işaret ismi hangisidir?',
    options: ['هَذَا (Hâzâ)', 'هَذِهِ (Hâzihî)', 'ذَلِكَ (Zâlike)', 'تِلْكَ (Tilke)', 'هَؤُلَاءِ (Hâülâi)'],
    correctIndex: 1,
    explanation: 'Yakın tekil dişil (müennes) için هَذِهِ (Hâzihî), yakın tekil eril için هَذَا (Hâzâ), uzak dişil için تِلْكَ (Tilke) kullanılır.',
    ttsAnswer: 'Cevap B şıkkı: Hâzihî. Yakındaki tekil dişil varlıklar için hâzihî, tekil eril varlıklar için hâzâ kullanılır.'
  },
  {
    id: 'ara-5',
    courseId: 'ara101u',
    unit: '2. Ünite • İsim Cümlesi',
    question: 'Arapça kurallı bir isim cümlesinde "Mübtedâ" ve "Haber" ile ilgili aşağıdaki ifadelerden hangisi doğrudur?',
    ttsQuestion: 'Arapça kurallı bir isim cümlesinde mübtedâ ve haber ile ilgili aşağıdaki ifadelerden hangisi doğrudur?',
    options: [
      'Mübtedâ daima mansûb (üstünlü), haber mecrûrdur.',
      'Mübtedâ genellikle ma‘rife (belirli), haber ise nekre (belirsiz) ve her ikisi de merfûdur.',
      'Haber daima cümlenin başında bulunur.',
      'Mübtedâ ile haber arasında cinsiyet uyumu aranmaz.',
      'Haber her zaman başında harf-i tarif (ال) alır.'
    ],
    correctIndex: 1,
    explanation: 'İsim cümlesinin öznesi olan Mübtedâ kural olarak belirli (ma‘rife), yüklemi olan Haber ise belirsiz (nekre) gelir ve ikisi de merfûdur (예: الْبَيْتُ جَمِيلٌ).',
    ttsAnswer: 'Cevap B şıkkı: Mübtedâ genellikle belirli, haber ise belirsizdir ve her ikisi de merfû durumda bulunur.'
  },
  {
    id: 'ara-6',
    courseId: 'ara101u',
    unit: '2. Ünite • Soru Edatları',
    question: '« ...... الْمَكْتَبَةُ؟ — الْمَكْتَبَةُ أَمَامَ الْجَامِعَةِ » diyaloğunda boşluğa "Nerede?" anlamında hangi soru edatı gelmelidir?',
    ttsQuestion: 'El-mektebetü emâmel-câmia cevabının verildiği diyalogda boşluğa nerede anlamında hangi soru edatı gelmelidir?',
    options: ['مَنْ (Men)', 'مَتَى (Metâ)', 'أَيْنَ (Eyne)', 'كَمْ (Kem)', 'مَاذَا (Mâzâ)'],
    correctIndex: 2,
    explanation: 'Cevapta "Kütüphane üniversitenin önündedir" denildiği için yer soran أَيْنَ (Eyne - Nerede?) edatı kullanılmalıdır.',
    ttsAnswer: 'Cevap C şıkkı: Eyne. Cevapta yer bildirildiği için nerede anlamına gelen eyne soru edatı kullanılır.'
  },
  {
    id: 'ara-7',
    courseId: 'ara101u',
    unit: '2. Ünite • Soru Cümlesi',
    question: '« هَلْ زَيْنَبُ طَالِبَةٌ؟ » (Zeynep öğrenci midir?) sorusunun doğru olumlu cevabı aşağıdakilerden hangisidir?',
    ttsQuestion: 'Hel Zeynebü tâlibetün, yani Zeynep öğrenci midir sorusunun doğru olumlu cevabı hangisidir?',
    options: [
      'نَعَمْ، هُوَ طَالِبٌ (Neam, hüve tâlibün)',
      'نَعَمْ، هِيَ طَالِبَةٌ (Neam, hiye tâlibetün)',
      'لَا، أَنْتَ طَالِبٌ (Lâ, ente tâlibün)',
      'نَعَمْ، هُمْ طُلَّابٌ (Neam, hüm tullâbün)',
      'نَعَمْ، نَحْنُ طَالِبَاتٌ (Neam, nahnü tâlibâtün)'
    ],
    correctIndex: 1,
    explanation: 'Zeynep müennes tekil olduğu için هِيَ (hiye) zamiri ve طَالِبَةٌ (tâlibetün) müennes haberiyle cevap verilir.',
    ttsAnswer: 'Cevap B şıkkı: Neam, hiye tâlibetün. Zeynep müennes tekil olduğu için hiye zamiriyle cevap verilir.'
  },
  {
    id: 'ara-8',
    courseId: 'ara101u',
    unit: '3. Ünite • İkil (Tesniye) İsimler',
    question: '« أَحْمَدُ وَمُحَمَّدٌ صَدِيقَانِ. هُمَا ...... فِي الْجَامِعَةِ. » cümlesinde boşluğa irâb ve sayı bakımından hangisi gelmelidir?',
    ttsQuestion: 'Ahmed ve Muhammed iki arkadaştır. Hümâ nokta nokta fil-câmia cümlesinde boşluğa hangisi gelmelidir?',
    options: [
      'طَالِبٌ (Tâlibün)',
      'طَالِبَانِ (Tâlibâni)',
      'طَالِبَيْنِ (Tâlibeyni)',
      'طَالِبَاتٌ (Tâlibâtün)',
      'طَالِبَةٌ (Tâlibetün)'
    ],
    correctIndex: 1,
    explanation: 'هُمَا (o ikisi) mübtedâsının haberi merfû ve eril ikil (tesniye) olmalıdır. İkil isimlerin ref alameti elif-nûn (-ân) ekidir: طَالِبَانِ.',
    ttsAnswer: 'Cevap B şıkkı: Tâlibâni. Hümâ ikil öznesinin haberi merfû durumda elif ve nûn eki alarak tâlibâni şeklinde gelir.'
  },
  {
    id: 'ara-9',
    courseId: 'ara101u',
    unit: '3. Ünite • Düzenli Çoğullar',
    question: 'Aşağıdakilerden hangisi "düzenli eril çoğul" (cem-i müzekker sâlim) kalıbında ve merfû durumdadır?',
    ttsQuestion: 'Aşağıdakilerden hangisi düzenli eril çoğul kalıbında ve merfû durumdadır?',
    options: [
      'مُهَنْدِسَاتٌ (Mühendisâtün)',
      'مُهَنْدِسَانِ (Mühendisâni)',
      'مُهَنْدِسُونَ (Mühendisûne)',
      'مَدَارِسُ (Medârisü)',
      'كُتُبٌ (Kütübün)'
    ],
    correctIndex: 2,
    explanation: 'Düzenli eril çoğul (cem-i müzekker sâlim) isimler merfû durumda sonlarına vâv-nûn (-ûne) alır: مُهَنْدِسُونَ (erkek mühendisler).',
    ttsAnswer: 'Cevap C şıkkı: Mühendisûne. Düzenli eril çoğul isimler merfû durumda vâv ve nûn eki alır.'
  },
  {
    id: 'ara-10',
    courseId: 'ara101u',
    unit: '3. Ünite • Düzenli Dişil Çoğul',
    question: '« طَبِيبَةٌ » (bayan doktor) kelimesinin düzenli dişil çoğulu (cem-i müennes sâlim) aşağıdakilerden hangisidir?',
    ttsQuestion: 'Tabîbetün yani bayan doktor kelimesinin düzenli dişil çoğulu aşağıdakilerden hangisidir?',
    options: [
      'طَبِيبَانِ (Tabîbâni)',
      'طَبِيبُونَ (Tabîbûne)',
      'طَبِيبَاتٌ (Tabîbâtün)',
      'أَطِبَّاءُ (Etibbâü)',
      'طَبِيبَتَانِ (Tabîbetâni)'
    ],
    correctIndex: 2,
    explanation: 'Düzenli dişil çoğul yapılırken sondaki kapalı te (ة) kaldırılıp yerine elif ve açık te (-ât) getirilir: طَبِيبَاتٌ.',
    ttsAnswer: 'Cevap C şıkkı: Tabîbâtün. Düzenli dişil çoğullar kelimenin sonuna elif ve açık te, yani ât eki getirilerek yapılır.'
  },
  {
    id: 'ara-11',
    courseId: 'ara101u',
    unit: '3. Ünite • İrâb Alametleri',
    question: 'Tekil (müfred) bir ismin "mansûb" (nesne/üstün) durumunda bulunduğunu gösteren temel hareke hangisidir?',
    ttsQuestion: 'Tekil bir ismin mansûb durumunda bulunduğunu gösteren temel hareke aşağıdakilerden hangisidir?',
    options: ['Damme (Ötre)', 'Fetha (Üstün)', 'Kesra (Esre)', 'Sükûn (Cezim)', 'Şedde'],
    correctIndex: 1,
    explanation: 'Tekil isimlerde ref (özne) alameti damme, nasb (nesne) alameti fetha, cer alameti ise kesradır.',
    ttsAnswer: 'Cevap B şıkkı: Fetha yani üstün. Tekil isimlerde mansûb olma alameti fethadır.'
  },
  {
    id: 'ara-12',
    courseId: 'ara101u',
    unit: '4. Ünite • Fiil Cümlesi ve Fâil Uyumu',
    question: 'Fiil başta kurulan bir Arapça fiil cümlesinde « ...... الْمُعَلِّمُونَ إِلَى الْمَدْرَسَةِ » boşluğuna hangi mâzi fiil gelmelidir?',
    ttsQuestion: 'Fiil başta kurulan bir Arapça fiil cümlesinde el-muallimûne ilel-medreseti boşluğuna hangi mâzi fiil gelmelidir?',
    options: [
      'ذَهَبُوا (Zehebû)',
      'ذَهَبَ (Zehebe)',
      'ذَهَبَتْ (Zehebet)',
      'ذَهَبَا (Zehebâ)',
      'ذَهَبْنَ (Zehebne)'
    ],
    correctIndex: 1,
    explanation: 'ÖNEMLİ KURAL: Fiil cümlenin başında geldiğinde fâil (الْمُعَلِّمُونَ - çoğul eril) çoğul olsa bile fiil DAİMA TEKİL (ذَهَبَ) gelir; yalnızca cinsiyet yönünden uyar!',
    ttsAnswer: 'Cevap B şıkkı: Zehebe. Arapçada fiil cümle başında bulunduğunda özne çoğul olsa bile fiil daima tekil gelir, sadece cinsiyet bakımından özneye uyar.'
  },
  {
    id: 'ara-13',
    courseId: 'ara101u',
    unit: '4. Ünite • Mâzi Fiil Çekimi',
    question: '« كَتَبَ » (yazdı) mâzi fiilinin « أَنْتَ » (sen - eril) zamirine göre çekimi aşağıdakilerden hangisidir?',
    ttsQuestion: 'Ketebe mâzi fiilinin ente, yani eril sen zamirine göre çekimi aşağıdakilerden hangisidir?',
    options: [
      'كَتَبْتُ (Ketebtü)',
      'كَتَبْتَ (Ketebte)',
      'كَتَبْتِ (Ketebti)',
      'كَتَبَتْ (Ketebet)',
      'كَتَبْنَا (Ketebnâ)'
    ],
    correctIndex: 1,
    explanation: 'Mâzi fiilde كَتَبْتَ (sen yazdın - eril), كَتَبْتِ (sen yazdın - dişil), كَتَبْتُ (ben yazdım), كَتَبْنَا (biz yazdık) şeklindedir.',
    ttsAnswer: 'Cevap B şıkkı: Ketebte. Ente zamirinde mâzi fiilin sonuna fethalı te gelerek ketebte olur.'
  },
  {
    id: 'ara-14',
    courseId: 'ara101u',
    unit: '4. Ünite • Bitişik Zamirler',
    question: '"Benim kitabım" ifadesinin Arapça doğru karşılığı aşağıdakilerden hangisidir?',
    ttsQuestion: 'Benim kitabım ifadesinin Arapça doğru karşılığı aşağıdakilerden hangisidir?',
    options: [
      'كِتَابُكَ (Kitâbüke)',
      'كِتَابُهُ (Kitâbühû)',
      'كِتَابُهَا (Kitâbühâ)',
      'كِتَابِي (Kitâbî)',
      'كِتَابُنَا (Kitâbünâ)'
    ],
    correctIndex: 3,
    explanation: 'İsimlerin sonuna bitişen mütekellim yâ’sı (ـِي) "benim" iyelik anlamı katar: كِتَابِي (Kitâbî - benim kitabım).',
    ttsAnswer: 'Cevap D şıkkı: Kitâbî. İsmin sonuna eklenen uzatmalı yâ harfi benim anlamı katar.'
  },
  {
    id: 'ara-15',
    courseId: 'ara101u',
    unit: '4. Ünite • Fiil Cümlesinde Nesne (Mef‘ûlün Bih)',
    question: '« قَرَأَ الطَّالِبُ ...... » (Öğrenci kitabı okudu) cümlesinde boşluğa gelecek "mef‘ûlün bih" (nesne) hangisidir?',
    ttsQuestion: 'Karaet-tâlibü nokta nokta, yani öğrenci kitabı okudu cümlesinde boşluğa gelecek nesne hangisidir?',
    options: [
      'الْكِتَابُ (el-Kitâbü)',
      'الْكِتَابِ (el-Kitâbi)',
      'الْكِتَابَ (el-Kitâbe)',
      'كِتَابٌ (Kitâbün)',
      'كِتَابٍ (Kitâbin)'
    ],
    correctIndex: 2,
    explanation: 'Fiil cümlesinde nesne (mef‘ûlün bih) daima mansûbdur; tekil belirli kelimede son harekesi fetha olur: الْكِتَابَ.',
    ttsAnswer: 'Cevap C şıkkı: El-Kitâbe. Fiil cümlesinde nesne yani mefûlün bih mansûb olduğu için sonu fetha alır.'
  },
  {
    id: 'ara-16',
    courseId: 'ara101u',
    unit: '5. Ünite • Harf-i Cerler',
    question: '« خَرَجَ الطَّالِبُ ...... الْبَيْتِ » cümlesinin "Öğrenci evden çıktı" anlamına gelmesi için boşluğa hangi harf-i cer gelmelidir?',
    ttsQuestion: 'Öğrenci evden çıktı anlamına gelmesi için cümledeki boşluğa hangi harf-i cer gelmelidir?',
    options: ['إِلَى (İlâ)', 'مِنْ (Min)', 'عَلَى (Alâ)', 'فِي (Fî)', 'بِـ (Bi)'],
    correctIndex: 1,
    explanation: 'مِنْ (Min) harf-i cerri "-den / -dan" ayrılma-çıkma anlamı katar ve kendisinden sonraki ismi mecrûr (kesralı) yapar.',
    ttsAnswer: 'Cevap B şıkkı: Min. Min harf-i cerri den, dan ayrılma anlamı verir ve sonraki ismi esreli yani mecrûr yapar.'
  },
  {
    id: 'ara-17',
    courseId: 'ara101u',
    unit: '5. Ünite • Yer Zarfları',
    question: 'Aşağıdaki Arapça zarflardan hangisi "üstünde" anlamına gelir?',
    ttsQuestion: 'Aşağıdaki Arapça yer zarflarından hangisi üstünde anlamına gelir?',
    options: [
      'تَحْتَ (Tahte)',
      'أَمَامَ (Emâme)',
      'خَلْفَ (Halfe)',
      'فَوْقَ (Fevka)',
      'بَيْنَ (Beyne)'
    ],
    correctIndex: 3,
    explanation: 'فَوْقَ (üstünde), تَحْتَ (altında), أَمَامَ (önünde), خَلْفَ (arkasında), بَيْنَ (arasında) anlamındadır.',
    ttsAnswer: 'Cevap D şıkkı: Fevka. Fevka üstünde, tahte altında, emâme önünde, halfe ise arkasında demektir.'
  },
  {
    id: 'ara-18',
    courseId: 'ara101u',
    unit: '5. Ünite • Muzâri Fiil',
    question: '« نَحْنُ » (Biz) zamirine göre "yazıyoruz / yazarız" anlamındaki muzâri fiil çekimi aşağıdakilerden hangisidir?',
    ttsQuestion: 'Nahnü yani biz zamirine göre yazıyoruz anlamındaki muzâri fiil çekimi aşağıdakilerden hangisidir?',
    options: [
      'أَكْتُبُ (Ektübü)',
      'يَكْتُبُ (Yektübü)',
      'تَكْتُبُ (Tektübü)',
      'نَكْتُبُ (Nektübü)',
      'يَكْتُبُونَ (Yektübûne)'
    ],
    correctIndex: 3,
    explanation: 'Muzâri fiilde «نَحْنُ» (biz) çekimi fiilin başına "nûn" (نَـ) muzâraat harfi getirilerek yapılır: نَكْتُبُ (yazıyoruz).',
    ttsAnswer: 'Cevap D şıkkı: Nektübü. Biz zamiri için muzâri fiilin başına nûn harfi gelir ve nektübü olur.'
  },
  {
    id: 'ara-19',
    courseId: 'ara101u',
    unit: '5. Ünite • Emir ve Nehiy',
    question: 'Karşımızdaki tek bir erkeğe (أَنْتَ) hitaben söylenen « اُكْتُبْ! » (Üktüb!) fiilinin kipi ve anlamı nedir?',
    ttsQuestion: 'Karşımızdaki tek bir erkeğe hitaben söylenen üktüb fiilinin kipi ve anlamı nedir?',
    options: [
      'Mâzi fiil — Yazdı',
      'Muzâri fiil — Yazıyor',
      'Emir fiil — Yaz!',
      'Nehiy fiil — Yazma!',
      'İsm-i fâil — Yazan'
    ],
    correctIndex: 2,
    explanation: '«اُكْتُبْ» (Üktüb!) ketebe-yektübü fiilinin 2. tekil eril emir kipidir ve "Yaz!" anlamına gelir.',
    ttsAnswer: 'Cevap C şıkkı: Emir fiil, Yaz demektir.'
  },
  {
    id: 'ara-20',
    courseId: 'ara101u',
    unit: '5. Ünite • Günlük İfadeler ve Yönelme',
    question: '"Üniversiteye gidiyorum." cümlesinin doğru Arapça karşılığı aşağıdakilerden hangisidir?',
    ttsQuestion: 'Üniversiteye gidiyorum cümlesinin doğru Arapça karşılığı aşağıdakilerden hangisidir?',
    options: [
      'أَذْهَبُ إِلَى الْجَامِعَةِ (Ezhebü ilel-câmiati)',
      'خَرَجْتُ مِنَ الْجَامِعَةِ (Haractü minel-câmiati)',
      'أَنَا فِي الْبَيْتِ (Ene fil-beyti)',
      'يَذْهَبُونَ إِلَى السُّوقِ (Yezhebûne iles-sûki)',
      'ذَهَبَتْ إِلَى الْمَدْرَسَةِ (Zehebet ilel-medreseti)'
    ],
    correctIndex: 0,
    explanation: 'أَذْهَبُ (gidiyorum - 1. tekil muzâri) + إِلَى (-e/-a yönelme harf-i cerri) + الْجَامِعَةِ (üniversiteye): "Üniversiteye gidiyorum."',
    ttsAnswer: 'Cevap A şıkkı: Ezhebü ilel-câmiati. Ezhebü gidiyorum, ilel-câmiati ise üniversiteye demektir.'
  },
  {
    id: 'ara-21',
    courseId: 'ara101u',
    unit: '2. Ünite • Mübtedâ-Haber Uyumu',
    question: 'Arapçada "akılsız çoğul" (gayr-i âkil cem‘) bir isim mübtedâ olduğunda —örneğin « الْأَبْوَابُ ...... » (Kapılar açıktır)— haber nasıl gelmelidir?',
    ttsQuestion: 'Arapçada akılsız çoğul bir isim mübtedâ olduğunda, örneğin el-ebvâbü nokta nokta yani kapılar açıktır cümlesinde, haber nasıl gelmelidir?',
    options: [
      'مَفْتُوحٌ (Meftûhun — Tekil eril)',
      'مَفْتُوحَةٌ (Meftûhatün — Tekil dişil)',
      'مَفْتُوحُونَ (Meftûhûne — Çoğul eril)',
      'مَفْتُوحَانِ (Meftûhâni — İkil eril)',
      'مَفْتُوحَتَانِ (Meftûhatâni — İkil dişil)'
    ],
    correctIndex: 1,
    explanation: 'ÖNEMLİ KURAL: Eşya ve hayvan gibi akılsız varlıkların çoğulları "tekil müennes (müfred müennes)" hükmündedir: الْأَبْوَابُ مَفْتُوحَةٌ.',
    ttsAnswer: 'Cevap B şıkkı: Meftûhatün. Arapçada akılsız varlıkların çoğulları tekil dişil hükmündedir, bu yüzden haber tekil dişil gelir.'
  },
  {
    id: 'ara-22',
    courseId: 'ara101u',
    unit: '1. Ünite • Ayrık Özne Zamirleri',
    question: 'Karşımızdaki erkek topluluğuna hitaben "Siz (erkekler)" anlamında kullanılan ayrık özne zamiri hangisidir?',
    ttsQuestion: 'Karşımızdaki erkek topluluğuna hitaben siz anlamında kullanılan ayrık özne zamiri hangisidir?',
    options: [
      'أَنْتُنَّ (Entünne)',
      'أَنْتُمْ (Entüm)',
      'هُمْ (Hüm)',
      'أَنْتُمَا (Entümâ)',
      'نَحْنُ (Nahnü)'
    ],
    correctIndex: 1,
    explanation: 'أَنْتُمْ (Entüm) eril çoğul "siz" zamiridir. أَنْتُنَّ (Entünne) ise bayanlar için "siz" demektir.',
    ttsAnswer: 'Cevap B şıkkı: Entüm. Entüm zamiri eril çoğul siz anlamına gelir.'
  },
  {
    id: 'ara-23',
    courseId: 'ara101u',
    unit: '1. Ünite • İkil Zamirler',
    question: '« هُمَا » (Hümâ) ayrık özne zamiri aşağıdakilerden hangisi için kullanılır?',
    ttsQuestion: 'Hümâ ayrık özne zamiri aşağıdakilerden hangisi için kullanılır?',
    options: [
      'Sadece iki erkek için "o ikisi"',
      'Hem iki erkek hem de iki bayan için ortak "o ikisi"',
      'Sadece çoğul bayanlar için "onlar"',
      'Konuşan iki kişi için "biz ikimiz"',
      'Tekil bir bayan için "o"'
    ],
    correctIndex: 1,
    explanation: 'هُمَا (o ikisi) ve أَنْتُمَا (siz ikiniz) zamirleri Arapçada hem müzekker (eril) hem müennes (dişil) ikiller için ortak kullanılır.',
    ttsAnswer: 'Cevap B şıkkı: Hümâ zamiri hem iki erkek hem de iki bayan için ortak olarak o ikisi anlamında kullanılır.'
  },
  {
    id: 'ara-24',
    courseId: 'ara101u',
    unit: '1. Ünite • Uzak İşaret İsimleri',
    question: 'Uzaktaki tekil ve eril (müzekker) bir varlığı göstermek için "Şu / O" anlamında kullanılan işaret ismi hangisidir?',
    ttsQuestion: 'Uzaktaki tekil ve eril bir varlığı göstermek için şu veya o anlamında kullanılan işaret ismi hangisidir?',
    options: [
      'هَذَا (Hâzâ)',
      'ذَلِكَ (Zâlike)',
      'تِلْكَ (Tilke)',
      'هَذِهِ (Hâzihî)',
      'هَؤُلَاءِ (Hâülâi)'
    ],
    correctIndex: 1,
    explanation: 'Uzaktaki tekil eril varlık için ذَلِكَ (Zâlike - şu/o), uzaktaki tekil dişil varlık için ise تِلْكَ (Tilke) kullanılır.',
    ttsAnswer: 'Cevap B şıkkı: Zâlike. Uzaktaki tekil eril varlıklar için zâlike, tekil dişil varlıklar için tilke kullanılır.'
  },
  {
    id: 'ara-25',
    courseId: 'ara101u',
    unit: '1. Ünite • Günlük Selamlaşma',
    question: 'Sabahleyin söylenen « صَبَاحُ الْخَيْرِ » (Sabâhu’l-hayr — Günaydın / Hayırlı sabahlar) ifadesine nasıl karşılık verilir?',
    ttsQuestion: 'Sabahleyin söylenen Sabâhul-hayr yani hayırlı sabahlar ifadesine nasıl karşılık verilir?',
    options: [
      'مَسَاءُ النُّورِ (Mesâün-nûr)',
      'صَبَاحُ النُّورِ (Sabâhun-nûr)',
      'تُصْبِحُ عَلَى خَيْرٍ (Tusbihu alâ hayr)',
      'عَفْوًا (Afven)',
      'إِلَى اللِّقَاءِ (İlel-likâ)'
    ],
    correctIndex: 1,
    explanation: '« صَبَاحُ الْخَيْرِ » (Sabâhu’l-hayr) selamına « صَبَاحُ النُّورِ » (Sabâhu’n-nûr) diyerek karşılık verilir.',
    ttsAnswer: 'Cevap B şıkkı: Sabâhun-nûr. Sabâhul-hayr ifadesine sabâhun-nûr şeklinde karşılık verilir.'
  },
  {
    id: 'ara-26',
    courseId: 'ara101u',
    unit: '2. Ünite • Belirlilik (Harf-i Tarif)',
    question: 'Belirsiz (nekre) olan « كِتَابٌ » (kitâbün) kelimesinin başına belirlilik takısı « ال » geldiğinde doğru yazılışı nasıl olur?',
    ttsQuestion: 'Belirsiz olan kitâbün kelimesinin başına el belirlilik takısı geldiğinde doğru yazılışı nasıl olur?',
    options: [
      'الْكِتَابٌ (el-Kitâbün)',
      'الْكِتَابُ (el-Kitâbü)',
      'كِتَابُ ال (Kitâbü-el)',
      'اَلْكِتَابًا (el-Kitâben)',
      'لِلْكِتَابٌ (lil-Kitâbün)'
    ],
    correctIndex: 1,
    explanation: 'Bir ismin başına harf-i tarif (ال) geldiğinde sondaki tenvin düşer ve tek hareke kalır: الْكِتَابُ. Harf-i tarif ile tenvin asla bir arada bulunmaz.',
    ttsAnswer: 'Cevap B şıkkı: El-Kitâbü. Kelimenin başına el takısı geldiğinde sondaki tenvin düşer ve tek hareke kalır.'
  },
  {
    id: 'ara-27',
    courseId: 'ara101u',
    unit: '2. Ünite • Soru Edatları',
    question: 'İnsanlar (akıllı varlıklar) hakkında "Bu kimdir?" diye sormak için kullanılan doğru soru cümlesi hangisidir?',
    ttsQuestion: 'İnsanlar hakkında bu kimdir diye sormak için kullanılan doğru soru cümlesi hangisidir?',
    options: [
      'مَا هَذَا؟ (Mâ hâzâ?)',
      'مَنْ هَذَا؟ (Men hâzâ?)',
      'أَيْنَ هَذَا؟ (Eyne hâzâ?)',
      'مَتَى هَذَا؟ (Metâ hâzâ?)',
      'كَمْ هَذَا؟ (Kem hâzâ?)'
    ],
    correctIndex: 1,
    explanation: 'Akıllı varlıkları sormak için مَنْ (Men - Kim?), cansız/akılsız nesneleri sormak için مَا (Mâ - Ne?) kullanılır.',
    ttsAnswer: 'Cevap B şıkkı: Men hâzâ. Akıllı varlıklar için kim anlamındaki men soru edatı kullanılır.'
  },
  {
    id: 'ara-28',
    courseId: 'ara101u',
    unit: '2. Ünite • Şibh-i Cümle Haber',
    question: '"Sınıfta bir öğrenci vardır." anlamındaki haberin başa geçtiği (mukaddem haber) isim cümlesi hangisidir?',
    ttsQuestion: 'Sınıfta bir öğrenci vardır anlamındaki isim cümlesi aşağıdakilerden hangisidir?',
    options: [
      'الطَّالِبُ فِي الصَّفِّ (Et-tâlibü fis-saffi)',
      'فِي الصَّفِّ طَالِبٌ (Fis-saffi tâlibün)',
      'ذَهَبَ الطَّالِبُ إِلَى الصَّفِّ (Zehebet-tâlibü iles-saffi)',
      'هَذَا صَفٌّ كَبِيرٌ (Hâzâ saffün kebîrün)',
      'خَرَجَ مِنْ الصَّفِّ (Harace mines-saffi)'
    ],
    correctIndex: 1,
    explanation: 'Mübtedâ belirsiz (طَالِبٌ) ve haber harf-i cerli (فِي الصَّفِّ) olduğunda haber başa geçer ve "...-da bir ... vardır" anlamı verir.',
    ttsAnswer: 'Cevap B şıkkı: Fis-saffi tâlibün. Harf-i cerli haber başa geçtiğinde vardır anlamı katar.'
  },
  {
    id: 'ara-29',
    courseId: 'ara101u',
    unit: '3. Ünite • İkil İsimlerin İrâbı',
    question: '« رَأَيْتُ ...... فِي الْمَكْتَبَةِ » (Kütüphanede iki öğrenci gördüm) cümlesinde boşluğa mansûb ikil olarak hangisi gelmelidir?',
    ttsQuestion: 'Kütüphanede iki öğrenci gördüm cümlesinde boşluğa mansûb ikil olarak hangisi gelmelidir?',
    options: [
      'طَالِبَانِ (Tâlibâni)',
      'طَالِبَيْنِ (Tâlibeyni)',
      'طَالِبُونَ (Tâlibûne)',
      'طَالِبٌ (Tâlibün)',
      'طُلَّابٌ (Tullâbün)'
    ],
    correctIndex: 1,
    explanation: 'İkil (tesniye) isimler merfû halde «ـَانِ» (-âni), mansûb ve mecrûr hallerde ise «ـَيْنِ» (-eyni / cezimli yâ ve nûn) eki alır: طَالِبَيْنِ.',
    ttsAnswer: 'Cevap B şıkkı: Tâlibeyni. İkil isimler nesne yani mansûb konumunda eyni eki alır.'
  },
  {
    id: 'ara-30',
    courseId: 'ara101u',
    unit: '3. Ünite • Düzenli Eril Çoğul İrâbı',
    question: '« سَلَّمْتُ عَلَى ...... » (Öğretmenlere selam verdim) cümlesinde harf-i cerden sonra gelen düzenli eril çoğul hangisidir?',
    ttsQuestion: 'Öğretmenlere selam verdim cümlesinde harf-i cerden sonra gelen mecrûr düzenli eril çoğul hangisidir?',
    options: [
      'الْمُعَلِّمُونَ (el-Muallimûne)',
      'الْمُعَلِّمِينَ (el-Muallimîne)',
      'الْمُعَلِّمَانِ (el-Muallimâni)',
      'الْمُعَلِّمُ (el-Muallimü)',
      'الْمُعَلِّمَ (el-Muallime)'
    ],
    correctIndex: 1,
    explanation: 'Düzenli eril çoğul isimler عَلَى harf-i cerrinden sonra mecrûr olur ve cer alameti «ي» (-îne) harfidir: الْمُعَلِّمِينَ.',
    ttsAnswer: 'Cevap B şıkkı: El-Muallimîne. Düzenli eril çoğullar harf-i cerden sonra yâ ve nûn yani îne ekiyle mecrûr olur.'
  },
  {
    id: 'ara-31',
    courseId: 'ara101u',
    unit: '3. Ünite • Düzenli Dişil Çoğul İrâbı',
    question: 'Düzenli dişil çoğul (cem-i müennes sâlim) kelimelerin "mansûb" (nesne) durumundaki harekesi hangisidir? (Örn: رَأَيْتُ الطَّالِبَاتِ)',
    ttsQuestion: 'Düzenli dişil çoğul kelimelerin mansûb yani nesne durumundaki harekesi aşağıdakilerden hangisidir?',
    options: [
      'Fetha (Üstün)',
      'Fetha yerine Kesra (Esre)',
      'Damme (Ötre)',
      'Cezim (Sükûn)',
      'Elif harfi'
    ],
    correctIndex: 1,
    explanation: 'ÇOK ÖNEMLİ KURAL: Düzenli dişil çoğullar (-ât ile bitenler) kesinlikle fetha almaz; hem mansûb hem mecrûr durumda KESRA alır (الطَّالِبَاتِ).',
    ttsAnswer: 'Cevap B şıkkı: Fetha yerine kesra. Düzenli dişil çoğullar asla fetha almaz, nesne olduklarında fetha yerine kesra alırlar.'
  },
  {
    id: 'ara-32',
    courseId: 'ara101u',
    unit: '3. Ünite • Kırık Çoğul (Cem-i Mükesser)',
    question: 'Aşağıdakilerden hangisi düzenli bir ekle yapılmayıp tekil kalıbı bozularak oluşturulan "kırık çoğul" (cem-i mükesser) örneğidir?',
    ttsQuestion: 'Aşağıdakilerden hangisi kırık çoğul yani cem-i mükesser örneğidir?',
    options: [
      'مُسْلِمُونَ (Müslimûne)',
      'كُتُبٌ (Kütübün)',
      'مُعَلِّمَاتٌ (Muallimâtün)',
      'مُؤْمِنِينَ (Müminîne)',
      'طَالِبَانِ (Tâlibâni)'
    ],
    correctIndex: 1,
    explanation: '«كِتَابٌ» (kitap) kelimesinin çoğulu olan «كُتُبٌ» (kitaplar) düzenli ek almadan vezin değişimiyle yapılmış kırık çoğuldur (cem-i mükesser).',
    ttsAnswer: 'Cevap B şıkkı: Kütübün. Kitâbün kelimesinin çoğulu olan kütübün kırık çoğuldur.'
  },
  {
    id: 'ara-33',
    courseId: 'ara101u',
    unit: '4. Ünite • Mâzi Fiil Çekimi',
    question: '« ذَهَبَ » (gitti) mâzi fiilinin « أَنَا » (ben) zamirine göre çekimi ("Ben gittim") aşağıdakilerden hangisidir?',
    ttsQuestion: 'Zehebe mâzi fiilinin ene yani ben zamirine göre ben gittim anlamındaki çekimi hangisidir?',
    options: [
      'ذَهَبْتَ (Zehebte)',
      'ذَهَبْتُ (Zehebtü)',
      'ذَهَبْتِ (Zehebti)',
      'ذَهَبْنَا (Zehebnâ)',
      'ذَهَبُوا (Zehebû)'
    ],
    correctIndex: 1,
    explanation: 'Mâzi fiilde 1. tekil şahıs (ben / أَنَا) çekimi sonuna ötreli te «ـْتُ» getirilerek yapılır: ذَهَبْتُ (gittim).',
    ttsAnswer: 'Cevap B şıkkı: Zehebtü. Ben zamirinde mâzi fiilin sonuna ötreli te gelir ve zehebtü olur.'
  },
  {
    id: 'ara-34',
    courseId: 'ara101u',
    unit: '4. Ünite • Mâzi Fiil Dişil Çoğul',
    question: '« كَتَبَ » (yazdı) fiilinin « هُنَّ » (onlar - bayanlar) zamirine göre mâzi çekimi aşağıdakilerden hangisidir?',
    ttsQuestion: 'Ketebe fiilinin hünne yani bayanlar onlar zamirine göre mâzi çekimi hangisidir?',
    options: [
      'كَتَبُوا (Ketebû)',
      'كَتَبْنَ (Ketebne)',
      'كَتَبَتَا (Ketebetâ)',
      'كَتَبْتُنَّ (Ketebtünne)',
      'كَتَبَتْ (Ketebet)'
    ],
    correctIndex: 1,
    explanation: 'Üçüncü çoğul dişil (هُنَّ) mâzi çekiminde fiilin sonuna "nûnu’n-nisve" (ـْنَ) eklenir: كَتَبْنَ (bayanlar yazdılar).',
    ttsAnswer: 'Cevap B şıkkı: Ketebne. Hünne zamirinde fiilin sonuna nisve nûnu eklenerek ketebne olur.'
  },
  {
    id: 'ara-35',
    courseId: 'ara101u',
    unit: '4. Ünite • Fiile Bitişen Nesne Zamirleri',
    question: '« سَمِعَهُ الطَّالِبُ » (Öğrenci onu duydu) cümlesinde fiile bitişen « ـهُ » zamirinin cümledeki öge görevi nedir?',
    ttsQuestion: 'Semiahüt-tâlibü yani öğrenci onu duydu cümlesinde fiile bitişen hü zamirinin öge görevi nedir?',
    options: [
      'Mübtedâ',
      'Mef‘ûlün bih (Nesne)',
      'Fâil (Özne)',
      'Harf-i cer',
      'Muzâfun ileyh'
    ],
    correctIndex: 1,
    explanation: 'Fiillere bitişen هُ، هَا، كَ، ـنِي gibi mansûb muttasıl zamirler daima mef‘ûlün bih (nesne) görevindedir; الطَّالِبُ ise fâildir.',
    ttsAnswer: 'Cevap B şıkkı: Mefûlün bih yani nesne. Fiile bitişen hü zamiri onu anlamında nesnedir.'
  },
  {
    id: 'ara-36',
    courseId: 'ara101u',
    unit: '5. Ünite • Muzâri Fiil Çekimi',
    question: 'Karşımızdaki tek bir bayana (أَنْتِ) hitaben "Sen yazıyorsun" anlamındaki muzâri fiil çekimi hangisidir?',
    ttsQuestion: 'Karşımızdaki tek bir bayana yani enti zamirine göre sen yazıyorsun anlamındaki muzâri fiil çekimi hangisidir?',
    options: [
      'تَكْتُبُ (Tektübü)',
      'تَكْتُبِينَ (Tektübîne)',
      'تَكْتُبَانِ (Tektübâni)',
      'يَكْتُبْنَ (Yektübne)',
      'تَكْتُبُونَ (Tektübûne)'
    ],
    correctIndex: 1,
    explanation: 'Muzâri fiilde أَنْتِ (sen - bayan) çekiminde başta "te", sonda muhataba yâ’sı ve nûn (ـِينَ) bulunur: تَكْتُبِينَ.',
    ttsAnswer: 'Cevap B şıkkı: Tektübîne. Enti zamirinde muzâri fiilin sonuna îne eki gelerek tektübîne olur.'
  },
  {
    id: 'ara-37',
    courseId: 'ara101u',
    unit: '5. Ünite • Gelecek Zaman',
    question: 'Muzâri fiilin başına gelerek cümleye "gelecek zaman" (-ecek / -acak) anlamı katan harf/edat aşağıdakilerden hangisidir?',
    ttsQuestion: 'Muzâri fiilin başına gelerek cümleye gelecek zaman anlamı katan ek aşağıdakilerden hangisidir?',
    options: [
      'قَدْ (Kad)',
      'سَـ / سَوْفَ (Se / Sevfe)',
      'لَمْ (Lem)',
      'مَا (Mâ)',
      'مِنْ (Min)'
    ],
    correctIndex: 1,
    explanation: 'Muzâri fiilin başına yakın gelecek için «سَـ» (örn. سَأَذْهَبُ - gideceğim), uzak gelecek için «سَوْفَ» getirilir.',
    ttsAnswer: 'Cevap B şıkkı: Se veya sevfe. Muzâri fiilin başına gelen se ve sevfe gelecek zaman anlamı verir.'
  },
  {
    id: 'ara-38',
    courseId: 'ara101u',
    unit: '5. Ünite • Olumsuz Emir (Nehiy)',
    question: 'Karşımızdaki bir erkeğe "Gitme!" şeklinde olumsuz emir (nehiy) vermek için hangi ifade kullanılır?',
    ttsQuestion: 'Karşımızdaki bir erkeğe gitme şeklinde olumsuz emir yani nehiy vermek için hangi ifade kullanılır?',
    options: [
      'اِذْهَبْ! (İzheb!)',
      'لَا تَذْهَبْ! (Lâ tezheb!)',
      'مَا ذَهَبَ (Mâ zehebe)',
      'لَنْ يَذْهَبَ (Len yezhebe)',
      'يَذْهَبُ (Yezhebü)'
    ],
    correctIndex: 1,
    explanation: 'Olumsuz emir (nehiy), muhatap muzâri fiilin başına nehiy lâ’sı (لَا) getirilip sonu cezm edilerek yapılır: لَا تَذْهَبْ! (Gitme!).',
    ttsAnswer: 'Cevap B şıkkı: Lâ tezheb. Nehiy lâsı muzâri fiilin sonunu cezm ederek gitme anlamı verir.'
  },
  {
    id: 'ara-39',
    courseId: 'ara101u',
    unit: '5. Ünite • Sayılar (3–10 Arası)',
    question: 'Arapçada 3 ile 10 arasındaki sayıların sayılan isimle (ma‘dûd) uyumu konusunda hangi kural geçerlidir?',
    ttsQuestion: 'Arapçada üç ile on arasındaki sayıların sayılan isimle uyumu konusunda hangi kural geçerlidir?',
    options: [
      'Sayı sayılan isimden sonra gelir ve tekil olur.',
      'Sayı ile sayılanın tekili ZIT cinsiyetli olur; sayılan isim çoğul ve mecrûr gelir.',
      'Sayı daima harekesiz yazılır.',
      'Sayılan isim daima tekil ve mansûb gelir.',
      'Eril ve dişil kelimeler için sayı değişmez.'
    ],
    correctIndex: 1,
    explanation: '3-10 arası sayılarda zıt cinsiyet kuralı vardır: Sayılanın tekili erilse sayı müennes (ثَلَاثَةُ كُتُبٍ), tekili dişilse sayı müzekker (ثَلَاثُ طَالِبَاتٍ) olur.',
    ttsAnswer: 'Cevap B şıkkı: Üç ile on arasındaki sayılarda sayı ile sayılan zıt cinsiyetli olur ve sayılan isim çoğul mecrûr gelir.'
  },
  {
    id: 'ara-40',
    courseId: 'ara101u',
    unit: '5. Ünite • Saatler',
    question: 'Arapçada saatleri söylerken « السَّاعَةُ الثَّالِثَةُ وَالنِّصْفُ » (es-Sâatüs-sâlisetü ven-nısf) ifadesi ne anlama gelir?',
    ttsQuestion: 'Arapçada saatleri söylerken es-sâatüs-sâlisetü ven-nısf ifadesi ne anlama gelir?',
    options: [
      'Saat üçü çeyrek geçiyor',
      'Saat üç buçuk',
      'Saat üçe çeyrek var',
      'Saat tam dört',
      'Saat iki buçuk'
    ],
    correctIndex: 1,
    explanation: 'الثَّالِثَةُ (üç) + وَالنِّصْفُ (buçuk) = "Saat üç buçuk". Çeyrek geçiyor için وَالرُّبْعُ, çeyrek var için إِلَّا رُبْعًا kullanılır.',
    ttsAnswer: 'Cevap B şıkkı: Saat üç buçuk. Ven-nısf buçuk, es-sâlisetü ise üç demektir.'
  }
];
