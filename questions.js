const questions = [
  {
    question: "«Falsafa» so'zining lug'aviy ma'nosi to'g'ri ko'rsatilgan javobni belgilang?",
    options: [
      "Yunoncha, phileo – sevaman va sophia – donolik",
      "Yunoncha, phileo – sevaman va sophia – bilish",
      "Lotincha, philo – sevaman va sophi – donishmandlik",
      "Lotincha, phileo – sevaman va sophia – donolik"
    ],
    answer: 0
  },
  {
    question: "«Falsafa» atamasini birinchi bo'lib qaysi faylasuf o'z asarida qo'llagan?",
    options: ["Pifagor", "Platon", "Suqrot", "Aristotel"],
    answer: 0
  },
  {
    question: "Dunyoqarashning tuzilishi qanday?",
    options: [
      "Dunyoni sezish, idrok etish, tushunish",
      "Dunyoni tasavvur qilish",
      "Axloqni yuksaltirish",
      "Dunyo globallashuvi"
    ],
    answer: 0
  },
  {
    question: "Dunyoni sezish bu?",
    options: [
      "Bu o'zini qurshagan dunyoni sezgilar yordamida hissiy idrok etish",
      "Faqat ob'ektlarni anglash",
      "Inson o'zini tushunish",
      "Aql yordamida tushunish"
    ],
    answer: 0
  },
  {
    question: "Faqat insonga xos xususiyatni aniqlang?",
    options: [
      "Dunyoni tushunish",
      "Harakat qilish",
      "Dunyoni sezish (qisman)",
      "Iste'mol qilish"
    ],
    answer: 0
  },
  {
    question: "Tarixan dunyoqarashning shakllari bu?",
    options: [
      "Mif, din, falsafa, fan",
      "Mif, fan, ov",
      "Din, san'at, mehnat",
      "Fan, falsafa, ov"
    ],
    answer: 0
  },
  {
    question: "Mif atamasi qanday ma'nolarni anglatadi?",
    options: ["Rivoyat, afsona", "San'at, voqea", "O'yin, san'at", "Afsona, urush"],
    answer: 0
  },
  {
    question: "Miflar nimalar orqali ifodalanadi?",
    options: [
      "Rivoyat, ertaklar",
      "Ertaklar, qo'shiqlar",
      "Mehnat, ov",
      "Qo'shiq, kuy"
    ],
    answer: 0
  },
  {
    question: "Quyidagilarning qaysi biri dinning funksiyasi emas?",
    options: [
      "Farovonlik funksiyasi",
      "Tartibga solish funksiyasi",
      "Kommunikativ funksiyasi",
      "Dunyoqarashni shakllantirish funksiyasi"
    ],
    answer: 0
  },
  {
    question: "Dunyoqarashning qaysi shakllari e'tiqod va tuyg'ularga tayangan?",
    options: [
      "Mifologik va diniy dunyoqarash",
      "Falsafiy dunyoqarash",
      "Ilmiy dunyoqarash",
      "Kundalik dunyoqarash"
    ],
    answer: 0
  },
  {
    question: "Falsafiy dunyoqarash dunyoni nimalarga tayangan holda tushuntiradi?",
    options: [
      "Aql va bilimlarda",
      "Tuyg'ularda",
      "E'tiqodda",
      "Sezgilarda"
    ],
    answer: 0
  },
  {
    question: "Falsafada nima birinchi o'rinda turadi?",
    options: ["Savol, masala", "Obraz", "Aniq, javob", "Dalillar"],
    answer: 0
  },
  {
    question: "Kosmotsentrizmning asosiy xususiyati nimadan iborat?",
    options: [
      "Kosmos va tabiatni anglashni",
      "Yerni ilmiy va amaliy tadqiq etishni",
      "Odamni tadqiq etishni",
      "Hayotni anglashni"
    ],
    answer: 0
  },
  {
    question: "17-18-asrlarda falsafa fanlar bilan birlashib uning tadqiqotlar markazida - ...?",
    options: [
      "Bilish va ilmiy metodlar o'rin oldi",
      "Globallashuv o'rin oldi",
      "O'zlikni anglash oldi",
      "Ateizm o'rin oldi"
    ],
    answer: 0
  },
  {
    question: "Quyidagilardan qaysi biri dialektik bilimlar sohasiga tegishli?",
    options: [
      "Rivojlanish va o'zgarishlar haqidagi ta'limot",
      "Axloq haqidagi ta'limot",
      "Hayot haqidagi ta'limot",
      "Qonunlar va usullarni o'rganuvchi fan"
    ],
    answer: 0
  },
  {
    question: "Tafakkur qonunlari va usullari haqidagi fan bu?",
    options: ["Mantiq", "Dialektika", "Etika", "Tarix"],
    answer: 0
  },
  {
    question: "Materialistlar deb qaysi toifadagi kishilarni aytish mumkin?",
    options: [
      "Olamni azaldan, moddiy deb, ong bu materiyaning mahsuli deyuvchilar",
      "Ongni birinchi o'ringa qo'yuvchilar",
      "Olamning markaziga madaniyatni qo'yuvchilar",
      "Olamning asosiga dinni qo'yuvchilar"
    ],
    answer: 0
  },
  {
    question: "Antik falsafaning asosiy savoli?",
    options: [
      "Dunyo nimadan yaratilgan?",
      "Hayot yashashga arziydimi?",
      "Inson nima?",
      "Xudoning borligini qanday asoslash mumkin"
    ],
    answer: 0
  },
  {
    question: "Gnoseologik optimizm ta'limoti qanday qarashni ilgari suradi?",
    options: [
      "Dunyoni anglash va bilish mumkin",
      "Dunyoni bilib bo'lmaydi",
      "Dunyoni bilish mumkin emas",
      "Dunyoni anglamaslik"
    ],
    answer: 0
  },
  {
    question: "Agnostitsizm namoyondalarining asosiy g'oyasi qaysi javobda to'g'ri ko'rsatilgan?",
    options: [
      "Dunyoni bilib bo'lmaydi",
      "Dunyoni faqat sezgilar orqali bilish mumkin",
      "Dunyoni to'liq bilish mumkin",
      "Dunyoni aqliy bilish mumkin"
    ],
    answer: 0
  },
  {
    question: "Falsafaning qaysi funksiyasi yetakchi o'rinni egallaydi?",
    options: [
      "Dunyoqarash funksiyasi",
      "Gnoseologik funksiyasi",
      "Ontologik funksiyasi",
      "Tarbiyaviy funksiyasi"
    ],
    answer: 0
  },
  {
    question: "Pratogor, Suqrot, va Platon aytganidek falsafa bu - ...?",
    options: [
      "Ishontirish emas, to'g'ri fikrlash san'atidir",
      "Falsafa olamni bilish",
      "Umumiylikni o'rganuvchi fan",
      "Ishontirish o'rgatuvchi fan"
    ],
    answer: 0
  },
  {
    question: "\"Umumiy nisbiylik nazariyasi\" ta'limotining asoschisi kim?",
    options: ["Eynshteyn", "I.Nyuton", "N.Bor", "R.Ernest"],
    answer: 0
  },
  {
    question: "Ob'ektiv dunyoga va insonning undagi o'rniga, odamzotning o'zini qurshagan borliqqa va o'z-o'ziga bo'lgan munosabatiga nisbatan yondashuvlar tizimi, bu - ...",
    options: ["Dunyoqarash", "Tafakkur", "Idrok", "Tasavvur"],
    answer: 0
  },
  {
    question: "Tarixan dunyoqarashning dastlabki shakllari qaysi javobda to'g'ri ko'rsatilgan?",
    options: [
      "Mif va din",
      "Din va san'at",
      "San'at va mifologiya",
      "Poetika va lirika"
    ],
    answer: 0
  },
  {
    question: "Dinning asosiy funksiyalari qaysi javobda to'g'ri va to'liq ko'rsatilgan?",
    options: [
      "Dunyoqarashni shakllantirish, kommunikativ, tartibga solish, kompensatorlik funksiyalari",
      "Dunyoqarashni shakllantirish, komillikka ko'tarish, sabrga o'rgatuvchi funksiyalari",
      "Kamolotga yetkazish, kompensatorlik, kommunikativ funksiyalar",
      "Boshqaruvchi, tartibga soluvchi, dunyoqarashni kengaytiruvchi, kompensatorlik funksiyalari"
    ],
    answer: 0
  },
  {
    question: "Fan yutuqlarini tan oladigan va ijobiy baholaydigan ta'limotning nomi qaysi qatorda to'g'ri ko'rsatilgan?",
    options: ["Ssientizm", "Gnostizm", "Pragmatizm", "Antissientizm"],
    answer: 0
  },
  {
    question: "Dunyoni idrok etish bu?",
    options: [
      "Atrof borliqni ideal obrazlarda tasavvur qilishdir",
      "Bu o'zini qurshagan dunyoni sezgilar yordamida hissiy idrok etish",
      "Inson o'zini tushunish",
      "Dunyoni tasavvur qilish"
    ],
    answer: 0
  },
  {
    question: "Falsafiy tafakkur Qadimgi Sharq va G'arbda ijtimoiy ongning dastlabki shakli sifatida qanday ko'rinishda vujudga kelgan?",
    options: ["Mifologiya", "Ontologik", "Gnoseologik", "Dialektik"],
    answer: 0
  },
  {
    question: "Mifologiyada dastlab qanday masalalar qo'yilgan?",
    options: [
      "Dunyo qanday vujudga kelgan va u qanday rivojlanadi? Hayot va o'lim nima?",
      "Nega tug'ildik va nimaga o'lamiz",
      "Biz kimmiz nega tug'ildik",
      "Unday nazariya bo'lmagan"
    ],
    answer: 0
  },
  {
    question: "Antik davrda falsafa rivojlangan shaharlarni belgilang?",
    options: [
      "Ioniya, Sitsiliya, Afina",
      "Makedoniya, Samarqand, Buxoro",
      "Buxoro, Toshkent",
      "Xiva, Toshkent"
    ],
    answer: 0
  },
  {
    question: "Sharq va G'arb falsafasi nimaga qarab rivojlangan?",
    options: [
      "Umuminsoniy qadriyatlarga",
      "Davlatlarga qarab",
      "Mehnat taqsimotiga qarab",
      "Qurollarning takomillashuviga qarab"
    ],
    answer: 0
  },
  {
    question: "Markaziy Osiyoda ma'naviy-falsafiy merosning eng qadimgisi qaysi javobda to'g'ri ko'rsatilgan?",
    options: ["Avesto", "Talmut", "Injil", "Qur'oni Karim"],
    answer: 0
  },
  {
    question: "\"Ezgu fikr, ezgu so'z, ezgu amal\" g'oyasi kim tomonidan ilgari surilgan?",
    options: ["Zardusht", "G'azzoliy", "Nasafiy", "Navoiy"],
    answer: 0
  },
  {
    question: "\"O'lim qo'rqinchli emas: men ungacha mavjudman u mendan keyin mavjud\" fikr kimga tegishli?",
    options: ["Epikur", "Suqrot", "Platon", "Arastu"],
    answer: 0
  },
  {
    question: "Milet maktab asoschisi kim?",
    options: ["Fales", "Geraklit", "Demokrit", "Pifagor"],
    answer: 0
  },
  {
    question: "Milet maktabining qaysi namoyondasi olamning asosiga suvni qo'ygan?",
    options: ["Fales", "Geraklit", "Demokrit", "Pifagor"],
    answer: 0
  },
  {
    question: "Olam asosiga apeyronni qo'ygan G'arb faylasufi kim?",
    options: ["Anaksimandr", "Demokrit", "Platon", "Fales"],
    answer: 0
  },
  {
    question: "Zardushtiylikda borliqning substansional asosi nima?",
    options: ["Olov", "Suv", "Tuproq", "Havo"],
    answer: 0
  },
  {
    question: "Qaysi faylasuf davlatni boy va zodagon kishilar emas, balki ishning ko'zini biladigan oqil odamlar boshqarishi lozim, deb hisoblaydi?",
    options: ["Suqrot", "Platon", "Arastu", "Epikur"],
    answer: 0
  },
  {
    question: "\"Ayni bir daryoga ikki marta tushishi mumkin emas, ikkinchi marta tushayotgan odamga yangi suvlar oqadi\" degan fikr qaysi faylasufga tegishli?",
    options: ["Geraklit", "Suqrot", "Arastu", "Platon"],
    answer: 0
  },
  {
    question: "«Dialektika» so'zini ilk bor kim ishlatgan?",
    options: ["Suqrot", "Platon", "Empidokl", "Epikur"],
    answer: 0
  },
  {
    question: "Zenonning dialektikaga bag'ishlangan mashhur asari?",
    options: [
      "Bahslar",
      "Munozaralar dialektikasi",
      "Qarama qarshilik dialektikasi",
      "Dialektika"
    ],
    answer: 0
  },
  {
    question: "\"Kategoriyalar\" risolasi muallifi kim?",
    options: ["Aristotel", "Suqrot", "Platon", "Empidokl"],
    answer: 0
  },
  {
    question: "G'arb antik falsafasida materiyaning diskret tuzilishi haqidagi talimot qanday ataladi?",
    options: ["Atomistika", "Gumanistika", "Kategoriyalik", "Mantiqiylik"],
    answer: 0
  },
  {
    question: "Demokrit fikriga ko'ra qaysi modda yumaloq atomlardan iborat?",
    options: ["Sut", "Suv", "O't", "Tosh"],
    answer: 0
  },
  {
    question: "\"Osmon har bir insonning jamiyatdagi o'rnini belgilaydi, uni taqdirlaydi, uni jazolaydi\" bu fikr kim tegishli?",
    options: ["Konfutsiy", "Nyaya", "Lao Szi", "G'azzoliy"],
    answer: 0
  },
  {
    question: "\"Davlat\" asarini muallifi kim?",
    options: ["Platon", "Epikur", "Empidokl", "Zenon"],
    answer: 0
  },
  {
    question: "Xudoga, uning mohiyatiga dunyoning birinchi sababi va asosi sifatida yondashish o'rta asrlar falsafasiga xos bo'lib, u qanday nomlanadi?",
    options: ["Teotsentrizm", "Geleotsentrizm", "Geotsentrizm", "Monizm"],
    answer: 0
  },
  {
    question: "Konfutsiyning qaysi talimoti uning muhim talimotiga aylangan?",
    options: [
      "Osmon qonuni",
      "Tabiat - inson oshyoni",
      "Jamiyatda davlatning o'rni",
      "Ijtimoiy tabaqalanish"
    ],
    answer: 0
  },
  {
    question: "O'rta asrlar falsafasiga xos xususiyatni belgilang?",
    options: ["Teotsentrizm", "Kosmotsentrizm", "Antropotsentrizm", "Metodologizm"],
    answer: 0
  },
  {
    question: "Dunyo bo'linmas bo'lakchalar (atomlar)dan tashkil topgan, degan ta'limotni ilgari surgan yunon faylasufi kim?",
    options: ["Demokrit", "Fales", "Geraklit", "Anaksimen"],
    answer: 0
  },
  {
    question: "IX-XIII asrlarda qaysi mutafakkirlar Markaziy Osiyo hududida yashayu ijod etgan?",
    options: [
      "Al-Xorazmiy, Forobiy, Ibn Sino, Abu Rayhon Beruniy",
      "Forobiy, Ibn Rushd, Farididdin Attor",
      "Mirzo Ulug'bek, Qozizoda Rumiy, Beruniy",
      "Alisher Navoiy, Forobiy, Al-Xorazmiy, Ibn Sino"
    ],
    answer: 0
  },
  {
    question: "Qaysi alloma \"Sharq Arastusi\" – \"Muallim us-soniy\" degan yuksak nomga sazovor bo'lgan?",
    options: [
      "Abu Nasr Forobiy",
      "Abu Rayhon Beruniy",
      "Ibn Sino",
      "Ali Qushchi"
    ],
    answer: 0
  },
  {
    question: "Forobiy fikricha bilimlarni o'zlashtirish qanday usul va vositalar orqali amalga oshadi?",
    options: [
      "Sezish, idrok etish, xotira, tasavvur qilish, mantiqiy mulohaza yuritish, tafakkur",
      "Mantiqiy tafakkur, intuitsiya, e'tiqod",
      "Sezish, xotira, tasavvur, iroda, mantiqiy mulohaza, tajriba",
      "Fikriy eksperiment, sezish, his qilish, tasavvur, idrok"
    ],
    answer: 0
  },
  {
    question: "Forobiy bilishning qanday shakllarini farqlaydi?",
    options: [
      "Hissiy va oqilona",
      "Intuitiv va mantiqiy",
      "Oqilona va ilohiy",
      "Nazariy va amaliy"
    ],
    answer: 0
  },
  {
    question: "Abu Ali ibn Sino fikricha moddiy dunyo predmetlari asosan bilishning qaysi turining asosi bo'la oladi?",
    options: ["Sezgining", "Tafakkurning", "Intuitsiyaning", "O'zlikni anglashning"],
    answer: 0
  },
  {
    question: "Yangi davr falsafasida faylasuflarni qiziqtirgan asosiy masala nima edi?",
    options: [
      "Substansiya va uning xossalari",
      "Inson masalasi",
      "Borliq va inson masalasi",
      "Makon va zamon"
    ],
    answer: 0
  },
  {
    question: "«Shaxsiy bilim – bu biluvchining intellektual jonbozligi, fidokorligidir» kimning fikri?",
    options: ["M.Polani", "Popper", "Feyerabend", "Gegel"],
    answer: 0
  },
  {
    question: "Pozitivizmning asoschisi kim?",
    options: ["O.Kont", "R.Karnap", "G.Spenser", "R.Bultman"],
    answer: 0
  },
  {
    question: "Qaysi falsafiy ta'limot soxta bilimdan haqiqiy bilimni ajratishga harakat qiluvchi ijobiy bilimning falsafiy doktrinasini ilgari surdi?",
    options: ["Pozitivizm", "Ekzistensializm", "Pragmatizm", "Fenomenologiya"],
    answer: 0
  },
  {
    question: "Pozitivizmda bilimlar nechaga bo'linadi?",
    options: [
      "Soxta va haqiqiy",
      "Kundalik va ijtimoiy bilim",
      "Eski va yangi bilim",
      "Bilimlar ajratilmaydi"
    ],
    answer: 0
  },
  {
    question: "Insonning biologik evolyutsiya mahsuli sifatidagi talqin etuvchi falsafiy ta'limot bu?",
    options: [
      "Evolyutsion epistemologiya",
      "Fenomenologiya",
      "Strukturalizm",
      "Germenevtika"
    ],
    answer: 0
  },
  {
    question: "O.Kont qaysi ta'limotning asoschisi?",
    options: ["Pozitivizm", "Pragmatizm", "Ekzistensializm", "Ratsionalizm"],
    answer: 0
  },
  {
    question: "Strukturalizm so'zining lug'aviy ma'nosi nima?",
    options: [
      "Tuzilish, joylashish, tartib",
      "Qo'shilish, birikish",
      "Tartib, birikish",
      "Sabab va oqibat"
    ],
    answer: 0
  },
  {
    question: "«Ontologiya» atamasi qaysi so'zdan olingan?",
    options: [
      "Yunoncha «ontos» - borliq, «logos» - so'z, ta'limot.",
      "Lotincha «ontos» - borliq, «logos» - so'z, ta'limot.",
      "Italyancha «ontos» - borliq, «logos» - so'z, ta'limot.",
      "Arabcha «ontos» - borliq, «logos» - so'z, ta'limot"
    ],
    answer: 0
  },
  {
    question: "Borliq haqidagi tasavvurlar bizgacha qanday yetib kelgan?",
    options: [
      "Afsonalar va miflar orqali",
      "Ilmiy dalillar orqali",
      "Qadriyatlar, urf - odatlar orqali",
      "Qadriyatlar orqali"
    ],
    answer: 0
  },
  {
    question: "Upanishadalarda dunyo haqidagi qanday tasavvurlar o'z aksini topgan?",
    options: [
      "Materialistik va ateistik",
      "Deistik",
      "Ateistik",
      "Monistik va ateistik"
    ],
    answer: 0
  },
  {
    question: "«Hamma narsa yer va suvdan vujudga keladi va rivojlanadi, hatto «biz ham yer va suvdan paydo bo'lganmiz»» kimning fikri?",
    options: ["Ksenofan", "Anaksimandr", "Fales", "Pifagor"],
    answer: 0
  },
  {
    question: "«Hamma narsa sondir» kimning fikri?",
    options: ["Pifagor", "Fales", "Anaksimandr", "Ksenofan"],
    answer: 0
  },
  {
    question: "Faylasuflar orasida birinchi bo'lib, borliqni kategoriya sifatida kim tavsifladi?",
    options: ["Parmenid", "Anaksimandr", "Fales", "Pifagor"],
    answer: 0
  },
  {
    question: "Borliqni tushunishga nisbatan dialektik yondoshuvni ilk bor kim ilgari surdi?",
    options: ["Geraklit", "Fales", "Anaksimandr", "Ksenofan"],
    answer: 0
  },
  {
    question: "Sharq mutafakkirlaridan kim borliq muammosini hal qilishda «Vujudi vojib» va «Vujudi mumkin» ning o'zaro nisbatiga murojaat qiladi?",
    options: ["Forobiy", "Al Xorazmiy", "At Termiziy", "Beruniy"],
    answer: 0
  },
  {
    question: "Ibn Sino fikricha, «Vujudi vojib» qanday talqin qilingan?",
    options: ["Allohdir", "Insondir", "Makon", "Harakat"],
    answer: 0
  },
  {
    question: "Falsafada borliq va yo'qlik o'rtasidagi o'zaro aloqa qanday?",
    options: ["Dialektik", "Ziddiyatli", "Chambarchas", "Materialistik"],
    answer: 0
  },
  {
    question: "«... – falsafiy kategoriya sifatida dunyoni, uning butun rang – barangligi va turli – tuman namoyon bo'lish shakllari bilan yaxlit aks ettirish imkonini beradi», bu nima?",
    options: ["Borliq", "Yo'qlik", "Bilish", "Mazmun"],
    answer: 0
  },
  {
    question: "«... – inson va uning faoliyatidan qat'i nazar mavjud bo'lgan narsalar va jarayonlar borlig'i», bu nima?",
    options: [
      "Tabiat borlig'i",
      "Inson borlig'i",
      "Ma'naviy borliq",
      "Ijtimoiy borliq"
    ],
    answer: 0
  },
  {
    question: "Individuallashgan ma'naviy borliq - bu nima?",
    options: [
      "Insonning ichki dunyosi",
      "Insonning tashqi dunyosi.",
      "Ijtimoiy makon va vaqt.",
      "Zaruriyat va tasodif"
    ],
    answer: 0
  },
  {
    question: "«... – inson yaratgan narsalar borlig'i ko'p jihatdan insonning o'z borlig'i bilan bog'lanadi, zero, u bunyod etgan «...», avvalo, uning turli – tuman ehtiyojlarini qondirishga xizmat qiladi», bu nima?",
    options: ["Ikkilamchi tabiat", "Tabiat", "Narsa – buyum", "Fazo"],
    answer: 0
  },
  {
    question: "Falsafaning qaysi sohasida borliq va yo'qlik, mavjudlik va nomavjudlik muammolariga doir masalalar o'rganiladi?",
    options: ["Ontologiyada", "Gnoseologiyada", "Aksiologiyada", "Ijtimoiy falsafada"],
    answer: 0
  },
  {
    question: "Qadimgi Sharqda ilk marotaba qaysi manbada borliq masalalari tahlil qilingan?",
    options: [
      "Veda va Upanishadalarda",
      "Konfutsiy ta'limotida",
      "Islom falsafasida",
      "Daosizmda"
    ],
    answer: 0
  },
  {
    question: "Qadimgi yunon faylasufi Fales borliqning birinchi sababi sifatida nimani e'tirof etgan?",
    options: ["Suv", "Havo", "Olov", "Yer"],
    answer: 0
  },
  {
    question: "«Borliq bor, yo'qlik esa – yo'q», degan fikr kimga tegishli?",
    options: ["Parmenidga", "Platonga", "Suqrotga", "Zenonga"],
    answer: 0
  },
  {
    question: "Ontologiya tushunchasini falsafada birinchi bor kim qo'llagan?",
    options: ["X.Volf", "Yum", "J.Berkli", "I.Kant"],
    answer: 0
  },
  {
    question: "Har qanday jismning ajralmas xususiyati nima deb ataladi?",
    options: ["Atribut", "Qism", "Individuallik", "Materiya"],
    answer: 0
  },
  {
    question: "«Ontologiya» atamasi falsafada nechanchi asrdan boshlab qo'llanilmoqda?",
    options: ["XVII asrdan", "XX asrdan", "XVI asrdan", "XVIII asrdan"],
    answer: 0
  },
  {
    question: "Dunyoni tushunish zamirida yotuvchi, nisbatan barqaror va mustaqil holda mavjud mohiyat nima deb ataladi?",
    options: ["Substansiya", "Shakl", "Vaqt.", "Xarakat"],
    answer: 0
  },
  {
    question: "Qaysi faylasuf «haqiqiy borliq» - «ob'yektiv mavjud g'oyalar dunyosi»ni farqladi va uni «hissiy borliq»qa qarama-qarshi qo'ydi?",
    options: ["Platon", "Aristotel", "Geraklit", "Suqrot"],
    answer: 0
  },
  {
    question: "Markaziy Osiyoning eng qadimiy qaysi kitobida, borliq harakatdagi dunyo, butun jonli va jonsiz narsalarning uyg'unligidagi mavjudlik deb ifodalanadi?",
    options: ["Avestoda", "Xadisda", "Qur'onda", "Vedalarda"],
    answer: 0
  },
  {
    question: "O'z – o'zini to'liq belgilovchi borliqni xizmat qiladigan tushuncha?",
    options: ["Substansiya", "Materiya", "Reallik", "Dalil"],
    answer: 0
  },
  {
    question: "Birinchi asos sifatida ikkita substansiya olingan falsafiy yondashuv nima deb ataladi?",
    options: ["Dualizm", "Totemizm", "Fetishizm", "Deizm"],
    answer: 0
  },
  {
    question: "Dunyoning negizida ikkita emas balki undan ko'proq mohiyat borligini tan oluvchi ta'limot?",
    options: ["Plyuralizm", "Dualizm", "Deizm", "Monizm"],
    answer: 0
  },
  {
    question: "Plyuralistik ontologiyaning turlaridan biri sifatida amal qiladigan ta'limot?",
    options: [
      "Dunyoning to'rt asosi haqidagi ta'limot",
      "Monadalar haqidagi ta'limot",
      "Teleologik ta'limot",
      "Ateistik ta'limot"
    ],
    answer: 0
  },
  {
    question: "Lotinchada to'shama, negiz ma'nosini beradigan tushunchani toping?",
    options: [
      "Substansiya",
      "Materialitsik monizm",
      "Plyuralizm",
      "Idealitsik monizm"
    ],
    answer: 0
  },
  {
    question: "Materiya tushunchasini asosiy falsafiy kategoriya sifatida ilk bor ishlatgan faylasuf kim?",
    options: ["Platon", "Suqrot", "Aristotel", "Gegel"],
    answer: 0
  },
  {
    question: "Materiyaning tarkibiy darajalari – ierarxiyada asosiy o'rinni nima egallaydi?",
    options: ["Inson", "Dunyo", "Xudo", "Tabiat"],
    answer: 0
  },
  {
    question: "\"Inson hamma narsalarining o'lchovidir\" degan iborani ishlatgan faylasuf?",
    options: ["Protagor", "Spinoza", "Suqrot", "Gegel"],
    answer: 0
  },
  {
    question: "Qaysi voqeadan so'ng har zamon fani makro va mikro dunyolarni o'rganishda yanada ko'proq olg'a siljiydi?",
    options: [
      "Qudratli teleskoplar va tezlatgichlari paydo bo'lishi bilan",
      "Nisbiylik nazariyasi va kvat mexanikasining yaratilishi",
      "Cheksizlik g'oyasini asosli nazariy dalillarni ta'riflab berilishi",
      "Internet rivojlangandan so'ng"
    ],
    answer: 0
  },
  {
    question: "Cheksizlik - har narsa o'z chegarasiga ega ekanligida barham topishini ta'kidlagan faylasuf?",
    options: ["Gegel", "Suqrot", "Lametri", "Dekart"],
    answer: 0
  },
  {
    question: "Substansiyaning qaysi xususiyati hech narsaga bog'liq bo'lmagan, barqaror, o'zgarmas va mutlaqlikni ifodalaydi?",
    options: [
      "Universallik",
      "O'z – o'zini belgilash",
      "Go'zallik",
      "Yagonalik"
    ],
    answer: 0
  },
  {
    question: "\"Men fikrlayapman demak, demak men mavjudman\" iborasi muallifi kim?",
    options: ["Dekart", "Spinoza", "Kant", "F.Nitsshe"],
    answer: 0
  },
  {
    question: "Falsafada o'zining mavjudligi uchun o'zidan boshqa hech narsaga muhtoj bo'lmagan birinchi asosni nima deyiladi?",
    options: ["Substansiya", "Aksidensiya", "Reallik", "Dalil"],
    answer: 0
  },
  {
    question: "Substansiyaning ikki turga farqlanishi qanday ta'limotning kelib chiqishiga asos bo'ldi?",
    options: ["Dualizm", "Monizm", "Deizm", "Tomizm"],
    answer: 0
  },
  {
    question: "\"Avesto\"da birlamchi substansiya nima deb atalgan?",
    options: ["Olov", "Suv", "Xavo", "Yer"],
    answer: 0
  },
  {
    question: "Dualizmning lug'aviy ma'nosi qaysi qatorda to'g'ri ko'rsatilgan?",
    options: ["Ikki yoqlama", "Bir yoqlama", "Uch yoqlama", "To'rt yoqlama"],
    answer: 0
  },
  {
    question: "Konfliktologiya so'zining ma'nosini aniqlang?",
    options: ["Ziddiyat", "Yaxshilik", "Yomonlik", "Adolat"],
    answer: 0
  },
  {
    question: "Nyuton konsepsiyasiga ko'ra ...?",
    options: [
      "Makon absolyut cheksiz ko'lamga ega",
      "Makon cheksiz",
      "Makon mutlaq",
      "Makon bu - harakat"
    ],
    answer: 0
  },
  {
    question: "O'rta asrlar falsafasida nima makon va vaqtdan tashqarida deb yuritiladi?",
    options: ["Xudo", "Dunyo", "Tabiat", "Inkor"],
    answer: 0
  },
  {
    question: "Dunyoda mavjud barcha jismlar makonlar necha o'lchamga ega?",
    options: ["3", "4", "5", "2"],
    answer: 0
  },
  {
    question: "Materiya borlig'ining barcha ob'yektlar mavjudligining davomiyligini va keyingi holat o'zgarishlarini tavsiflovchi shakl sifatida qaysi falsafiy kategoriya ta'riflanadi?",
    options: ["Vaqt", "Makon", "Shakl", "Jism"],
    answer: 0
  },
  {
    question: "Miqdor va sifat o'zgarishlarini ifodalash uchun qanday kategoriyalar qo'llaniladi?",
    options: [
      "\"harakat\" va \"rivojlanish\"",
      "\"miqdor\" va \"sifat\"",
      "\"makon\" va \"zamon\"",
      "\"bahona\" va \"shart\""
    ],
    answer: 0
  },
  {
    question: "Falsafada turli jismlarning makonda mexanik siljishi, tabiiy jarayonlar va hodisalar holatlarining har qanday o'zgarishi nima deyiladi?",
    options: ["Harakat", "Rivojlanish", "Zamon", "Mohiyat"],
    answer: 0
  },
  {
    question: "«Dixotomiya», «Axill», «Stadiy» kabi mashhur aporiyalar muallifi kim?",
    options: ["Zenon", "Geraklit", "Protagor", "Parmenid"],
    answer: 0
  },
  {
    question: "«...Harakat vaqt bilan belgilangan. Harakat ibtido va intiho bilan chegaralanmagan», kimning fikri?",
    options: ["Forobiy", "Aristotel", "Ibn Sino", "Suqrot"],
    answer: 0
  },
  {
    question: "Orqaga qaytmaslik va muayyan yo'nalishga egalik xos bo'lgan harakat tipi nima deb ataladi?",
    options: ["Progress (rivojlanish)", "Regress", "Turg'unlik", "Oqibat"],
    answer: 0
  },
  {
    question: "«Xaos» nima?",
    options: ["Tartibsizlik", "Tartiblilik", "Bo'shliq", "Shakl"],
    answer: 0
  },
  {
    question: "Falsafa tarixidagi mashhur «Ayni bir daryoga ikki marta tushib bo'lmaydi» iborasi muallifi qaysi javobda to'g'ri berilgan?",
    options: ["Geraklit", "Fales", "Zenon", "Platon"],
    answer: 0
  },
  {
    question: "Tabiiy jarayonlar va hodisalar holatlarining har qanday o'zgarishi bu - ...?",
    options: ["Harakat", "Taraqqiyot", "Rivojlanish", "O'zgarish"],
    answer: 0
  },
  {
    question: "Mazkur fikr muallifi kim: «Miqdor uchun ko'payish va kamayish, sifat uchun – o'zgarish, makon uchun – ko'chib yurish, mohiyat uchun – vujudga kelish va yo'q bo'lish mavjud»?",
    options: ["Aristotel", "Platon", "Bergson", "Spinoza"],
    answer: 0
  },
  {
    question: "Inson va kishilik jamiyatining shakllanishi bu –?",
    options: ["Antroposotsiogenez", "Sotsiogenez", "Epigenez", "Noosgenez"],
    answer: 0
  },
  {
    question: "Elementar zarrachalar, maydon va atomlarning harakati qanday harakat xisoblanadi?",
    options: ["Fizik harakat", "Ximik harakat", "Biologik harakat", "Ijtimoiy harakat"],
    answer: 0
  },
  {
    question: "Atomlar va molekulalarning harakati qanday harakat xisoblanadi?",
    options: ["Ximiyaviy", "Biologik", "Fizik", "Ijtimoiy"],
    answer: 0
  },
  {
    question: "Insonning ongli faoliyati, inson tafakkuri, ijtimoiy guruhlarning faoliyati, o'zaro munosabatlari, jamiyat miqyosidagi ijtimoiy fikrlar harakatning qanday turiga kiradi?",
    options: ["Ijtimoiy harakat", "Biologik harakat", "Geologik", "Mexanik"],
    answer: 0
  },
  {
    question: "Fizik harakat deb nimaga aytiladi?",
    options: [
      "Elementar zarrachalar, maydon va atomlarning harakatiga",
      "Atomlar va molekulalarning harakatiga",
      "Insonning ongli faoliyati, inson tafakkuri, ijtimoiy guruhlarning faoliyati, o'zaro munosabatlari, jamiyat miqyosidagi ijtimoiy fikrlar harakatiga",
      "Materiklar va okeanlar harakati"
    ],
    answer: 0
  },
  {
    question: "Antroposotsiogenez nima?",
    options: [
      "Inson va kishilik jamiyatining shakllanishi haqidagi ta'limot",
      "Inson va xayvonlarning urganuvchi ta'limot",
      "Xayvon va o'simliklar bilan shug'ullanuvchi ta'limot",
      "Inson va qushlarni"
    ],
    answer: 0
  },
  {
    question: "Qaysi davrda tabiatga izzat-ikrom ko'rsatish g'oyasi ilgari surilib, tabiat bilan murosai madora qilish va uning qonunlariga muvofiq yashab, ayni shunday hayotni eng munosib va maqbul deb e'tirof etishgan?",
    options: [
      "Antik davrda",
      "Hozirgi davrda",
      "Uyg'onish davrida",
      "Ilk o'rta asrlarda"
    ],
    answer: 0
  },
  {
    question: "Yer tabiatining inson faoliyati doirasiga jalb qilingan va jamiyat mavjudligi va rivojlanishining zaruriy omili hisoblanadigan qismi, bu--...?",
    options: ["Geografik muhit", "Landshaft", "Iqlim", "Jamiyat"],
    answer: 0
  },
  {
    question: "«Geosiyosat» atamasini kim va qachon birinchi bo'lib ishlatgan?",
    options: [
      "1916 yilda R.Chellen",
      "1925 yilda Yum",
      "1945 yilda Dj.Berkli",
      "1918 yilda I.Kant"
    ],
    answer: 0
  },
  {
    question: "«Ekologiya» atamasi etimologik jihatdan yunoncha oikos va logos so'zlaridan kelib chiqqan bo'lib, oikos-bu....",
    options: ["Uy, boshpana", "Tabiat", "O'simlik", "Ta'limot"],
    answer: 0
  },
  {
    question: "Jamiyat va tabiatning o'zaro aloqasida insonning oqilona faoliyati eng muhim omilga aylanadigan holatga erishishi qanday ataladi?",
    options: ["Noosfera", "Atmosfera", "Gidrosfera", "Litosfera"],
    answer: 0
  },
  {
    question: "Vernadskiy jamiyatga qanday ta'rif berishga harakat qiladi?",
    options: [
      "Jonli va jonsiz tabiatning birligi sifatida, inson faol sub'ekt sifatida hukmronlik qiluvchi yaxlit sistema sifatida",
      "Jonli va jonsiz tabiatning birligi sifatida",
      "Inson faol sub'ekt sifatida hukmronlik qiluvchi yaxlit sistema sifatida",
      "Insonlar guruhi sifatida"
    ],
    answer: 0
  },
  {
    question: "«Noosfera» bu—?",
    options: ["Aql-idrok sohasi", "Tabiiy bilim sohasi", "Ijtimoiy soha", "Iqtisodiy rivojlanish sohasi"],
    answer: 0
  },
  {
    question: "Tabiat va jamiyat koevolyutsiyasi deb nimaga deyiladi?",
    options: [
      "Tabiat va jamiyatning mushtarak rivojlanishga",
      "Tabiatning tizimli rivojlanishi",
      "Jamiyatning tizimli rivojlanishi",
      "Iqtisodiy sakrash"
    ],
    answer: 0
  },
  {
    question: "Gumanizm so'zining ma'nosi?",
    options: ["Insonparvarlik", "Mexnatsevarlik", "Tinchliksevarlik", "Milliylik"],
    answer: 0
  },
  {
    question: "Mikrodunyo bu –?",
    options: [
      "Atom va elementar zarralar dunyosi",
      "Atom miqiyosidan katta bo'lgan dunyo",
      "Atom miqiyosidan kichik bo'lgan dunyo",
      "Atom miqiyosiga teng bo'lmagan dunyo"
    ],
    answer: 0
  },
  {
    question: "Yer tabiatining inson faoliyati doirasiga jalb qilingan va jamiyat mavjudligi va rivojlanishining zaruriy omili hisoblanadigan qismi qanday muxit xisoblanadi?",
    options: ["Geografik muhit", "Ijtimoiy muxit", "Siyosiy muxit", "Ma'naviy muxit"],
    answer: 0
  },
  {
    question: "Jon haqidagi ta'limotni birinchi bo'lib kim yaratgan?",
    options: ["Platon", "Aristotel", "Forobiy", "Kant"],
    answer: 0
  },
  {
    question: "Qaysi faylasuflar moddiy va ideal hodisalarni farqlagan?",
    options: [
      "Suqrot va Platon",
      "Suqrot va Protogor",
      "Platon va Protogor",
      "Geraklit va Suqrot"
    ],
    answer: 0
  },
  {
    question: "Qaysi faylasuf ruhiy hodisalarni tuyg'ular dunyosi va intellektga ajratgan?",
    options: ["Platon", "Pifagor", "I.Kant", "Gegel"],
    answer: 0
  },
  {
    question: "In'ikos-…",
    options: [
      "Narsa va hodisalarning o'zaro ta'sirlashuvi asosida xosil bo'ladigan hodisa, holat, jarayon va o'zgarishlarni ifodalaydi.",
      "Insonning uni qurshagan boshqa odamlar tomonidan qanday idrok etilishi, tavsiflanishi va baholanishini aks ettiruvchi ijtimoiy xodis",
      "Inson miyasining ob'ektiv borlikni ideal obrazlarda aks ettirish va bu obrazlardan fikrlash jarayonida foydalanish kobiliyati",
      "Inson miyasining ish jarayoni hisoblanadi, uning funksiyasi sifatida amal qiladi va undan ayri holda namoyon bulmaydi."
    ],
    answer: 0
  },
  {
    question: "Irratsionalizm so'zining ma'nosini toping.",
    options: [
      "Irratsionalis – nooqilona, ongsiz",
      "Irratsionalis – oqilona, ongli",
      "Irratsionalis – sezgi, his-tuyg'u",
      "Irratsionalis - materiya"
    ],
    answer: 0
  },
  {
    question: "Olovni oqil va olijanob, suvni – tuban asos deb hisoblagan faylasufni toping?",
    options: ["Geraklit", "Anaksimen", "Anaksagor", "Zenon"],
    answer: 0
  },
  {
    question: "Ong va ong osti hodisalarini ilk bor mufassal o'rgangan faylasuf – psixoanalitik kim?",
    options: ["Z.Freyd", "K.Yung", "E.Fromm", "N.Vernadskiy"],
    answer: 0
  },
  {
    question: "«O'zingni bilsang, olamni bilasan» degan ibora qaysi muallif qalamiga mansub?",
    options: ["Suqrot", "Aflotun", "Aristotel", "Demokrit"],
    answer: 0
  },
  {
    question: "\"Dialektika\" so'zining ma'nosini toping.",
    options: [
      "yun. Dialektika – suhbat ko'rish san'ati",
      "yun. Dialektika – sezgi, xis-tuyg'u",
      "yun. Dialektika – ong",
      "yun. Dialektika – ongsizlik"
    ],
    answer: 0
  },
  {
    question: "Gegel dialektikani qanday ta'riflagan?",
    options: [
      "Dunyoni quyidan oliyga qarab boruvchi umumiy rivojlanish jarayoni sifatida ta'riflagan.",
      "Odamlar ongiga diniy dunyoqarashni singdirishni tasvirlagan.",
      "Materalizmni dialektik mantiq bilan bog'lashga harakat qilgan.",
      "Tabiiy va ijtimoiy xodisalarning o'zaro aloqasi va rivojlanishi deb ta'riflagan"
    ],
    answer: 0
  },
  {
    question: "Aloqa deganda nima tushuniladi?",
    options: [
      "Makon yo vaqtda bir-biridan muayyan masofada uzoqlikda joylashgan ikki yoki bir necha hodisa yoki ob'ektning o'zaro bog'lanish jarayoni",
      "Fundamental qoida, birinchi asosni, biron-bir konsepsiya yoki nazariyaning muhim asosi",
      "Borliqning universal aloqalarini bilish shakli",
      "Dunyoda yuz beruvchi barcha jarayonlarni, ularning mazmunidan qat'iy nazar qamrab oluvchi jarayon"
    ],
    answer: 0
  },
  {
    question: "Mazmun jihatdan aloqalar qanday turlarga bo'linadi?",
    options: [
      "Genetik, funksional, strukturaviy",
      "Ichki, zaruriy, muhim",
      "Bir tomonlama va o'zaro aloqalar",
      "Katta va kichik, zaruriy"
    ],
    answer: 0
  },
  {
    question: "Aloqa tushunchasi qaysi tushunchalar orqali yoritiladi?",
    options: [
      "O'zaro aloqa, harakat",
      "Dialektik, sinergetik",
      "Sabab va oqibat",
      "Ichki, muhim, zaruriy aloqalar"
    ],
    answer: 0
  },
  {
    question: "Narsalar, hodisalarning bir holatdan boshqa holatga o'tishi bu - …?",
    options: ["O'zgarish", "Rivojlanish", "Qonun", "Sabab"],
    answer: 0
  },
  {
    question: "Qarama-qarshilik bu - …?",
    options: [
      "Predmetning bir-birini istisno etuvchi va bir-birini nazarda tutuvchi tomonlaridir",
      "Miqdor va sifat o'zgarishlarining bir-biriga o'tishi",
      "Ob'ektiv dunyoning aksariyat hodisalari va jarayonlari bo'ysunadi.",
      "Narsalar, hodisalarning bir holatdan boshqa holatga o'tishi."
    ],
    answer: 0
  },
  {
    question: "Narsa yoki hodisa qarama-qarshi tomonlarining bir-birini istisno etish va bir-biriga o'tish munosabatlari deb e'tirof etiladigan kategoriya bu - …?",
    options: ["Ziddiyat", "O'zgarish", "Qarama-qarshilik", "Aloqa"],
    answer: 0
  },
  {
    question: "Tafovut bu - …?",
    options: [
      "Avvalgi holatdan saqlanib qolgan xossalar ustunlik qilgan holda ayni bir predmet xossalarining mos kelmasligidir.",
      "Narsa yoki hodisa qarama-qarshi tomonlarining bir-birini istisno etish va bir-biriga o'tish munosabatlari",
      "Predmetni bir-birini istisno etuvchi va bir-birini nazarda tutuvchi tomonlari",
      "Narsalar, xodisalarning bir holatdan boshqa holatga o'tishi"
    ],
    answer: 0
  },
  {
    question: "Gegel g'oyalariga asoslanib ziddiyat tarqalishining qaysi bosqichlari farqlanadi?",
    options: [
      "Ayniyat, tafovut, qarama-qarshilik, ziddiyat va asos",
      "Ayniyat, munosabat aloqa, asos",
      "Ayniyat, asos, narsa",
      "Qarama-qarshilik, ziddiyat, asos, aloqa"
    ],
    answer: 0
  },
  {
    question: "Quyidagi javoblardan xossa kategoriyasi ta'rifini aniqlang?",
    options: [
      "Predmetning jihati bulib, uning boshqa predmetlardan farqi yoki ular bilan o'xshashligini belgilaydi va ular bilan o'zaro aloqada namoyon bo'ladi",
      "Predmetning bir-birini istisno etuvchi va bir-birini nazarda tutuvchi tomonlaridir.",
      "Narsalarning o'zaro mavjudlik usuli, ularda yashirin xossalarning namoyon bo'lish omili",
      "Avvalgi holatdan saqlanib qolgan xossalar ustunlik qilgan holda ayni bir predmet xossalarining mos kelmasligidir."
    ],
    answer: 0
  },
  {
    question: "Kategoriya so'zining lug'aviy ma'nosi?",
    options: ["Belgi, izohlash", "Kursatish, eshitish", "Dalillarga ishonish", "Dunyoni anglash"],
    answer: 0
  },
  {
    question: "Qaysi qatorda Aristotelning asari to'g'ri ko'rsatilgan?",
    options: ["«Kategoriyalar»", "«Axillislar»", "«Sher ustidagi gulxan»", "«Utopiya»"],
    answer: 0
  },
  {
    question: "Ikki yoki bir nechta suhbat – ...?",
    options: ["«Dialog»", "«Qissa»", "«Roman»", "«Dialog va roman»"],
    answer: 0
  },
  {
    question: "O'zgarish – bu...?",
    options: [
      "Narsalar, hodisalarning bir holatdan boshqa holatga o'tishi.",
      "Barqaror xolatda bo'lish",
      "Sokinlikka o'tish",
      "Biron bir narsa xodisalar holati"
    ],
    answer: 0
  },
  {
    question: "Eng qadimgi va keng tarqalgan falsafiy metodlardan biri dialektika bo'lsa ikkinchisi nima?",
    options: ["Metafizika", "Arifmetika", "Sinergetika", "Eklektika"],
    answer: 0
  },
  {
    question: "Predmetning bir-birini istisno etuvchi va bir-birini nazarda tutuvchi tomonlar nima deb ataladi?",
    options: ["Qarama-qarshiliklar", "Dalillar", "Isbotlar", "Bilimlar"],
    answer: 0
  },
  {
    question: "Qadimgi Yunon faylasufi Suqrot nechanchi yillarda yashab ijod etgan?",
    options: ["Mil. av 469-399", "Mil. av 459-349", "Mil. av 466-377", "Mil. av 465-395"],
    answer: 0
  },
  {
    question: "«Metafizika» so'zining lug'aviy ma'nosi?",
    options: [
      "Yunoncha fizikadan keyin",
      "Lotincha fizikadan keyin",
      "Inglizcha matematikadan keyin",
      "Arabcha matematikadan keyin"
    ],
    answer: 0
  },
  {
    question: "Narsaning ichki xususiyati, predmetni mazkur jihatdan farqlash uchun zarur va yetarli bo'lgan xossalar majmui bu–...?",
    options: ["Sifat", "Qarshilik", "Ziddiyat", "Shakl"],
    answer: 0
  },
  {
    question: "\"Sof aqlning tanqidi\" asrining muallifi kim?",
    options: ["Kant", "Fixte", "Shelling", "Gegel"],
    answer: 0
  },
  {
    question: "Dialektikani kim fanga kiritgan?",
    options: ["Gegel", "Kant", "Shelling", "Fixte"],
    answer: 0
  },
  {
    question: "Predmet borlig'ining chegarasi nima?",
    options: ["Me'yor", "Miqdor", "Mohiyat", "Hodisa"],
    answer: 0
  },
  {
    question: "Borliq hodisalari va unda hukm suruvchi munosabatlarning muhim mazmunini o'zida aks ettiruvchi falsafiy tushuncha nima?",
    options: ["Kategoriya", "G'oya", "Gipoteza", "Mulohaza"],
    answer: 0
  },
  {
    question: "Differensial, integral, kategoriyalar qaysi fan bilan bog'liq?",
    options: ["Matematika", "Biologiya", "Fizika", "Ximiya"],
    answer: 0
  },
  {
    question: "Falsafiy kategoriyalar tizimi nechta?",
    options: ["3", "4", "5", "2"],
    answer: 0
  },
  {
    question: "Narsa tushunchasining sinonimi, ya'ni borliqning nisbatan mustaqil, sifat jixatdan muayyan parchasi qaysi kategoriya?",
    options: ["Xususiylik", "Yakkalik", "Aynanlik", "Umumiylik"],
    answer: 0
  },
  {
    question: "Yakkaga nisbatan umumiy, umumiyga nisbatan yakka hodisa qaysi kategoriyani toping?",
    options: ["Xususiylik", "Umumiylik", "Yakkalik", "Ayrimlik"],
    answer: 0
  },
  {
    question: "Mantiqda mazmun tushunchasi qanday ma'noni anglatadi?",
    options: [
      "Mazmun uning muhim belgilari majmuini anglatadi",
      "Predmetning zid tomonlarini talqin qiladi",
      "Narsaning o'xshash tomonlarini ifodalaydi",
      "Shaklning aksi"
    ],
    answer: 0
  },
  {
    question: "Sistema so'zining ma'nosi qaysi javobda to'g'ri berilgan?",
    options: [
      "Yunoncha, tizim",
      "Yunoncha, harakat qilaman",
      "Yunoncha, o'rganaman",
      "Yunoncha, birlashtirish"
    ],
    answer: 0
  },
  {
    question: "Quyidagilardan qaysi biri narsaning boshqa bo'linmaydigan zarrasini anglatadi?",
    options: ["Butun", "Struktura", "Sistema", "Element"],
    answer: 3
  },
  {
    question: "Sababiyat qonunini inkor etuvchi faylasuflar qanday ataladi?",
    options: ["Indeterministlar", "Deterministlar", "Gnostiklar", "Agnostiklar"],
    answer: 0
  },
  {
    question: "Amalga oshgan borliqni tavsiflovchi falsafiy kategoriya qaysi?",
    options: ["Voqelik", "Zaruriyat", "Tasodif", "Butun"],
    answer: 0
  },
  {
    question: "Sababiyat qonunini tan oluvchi faylasuflar qanday ataladi?",
    options: ["Deterministlar", "Indeterministlar", "Gnostiklar", "Agnostiklar"],
    answer: 0
  },
  {
    question: "Struktura nima?",
    options: [
      "Narsalar va hodisalarning tarkibiy qismlari o'rtasidagi qonuniy aloqa yo'li",
      "Narsaning boshqa bo'linmaydigan qismi",
      "Narsaning eng umumiy xossalari",
      "Narsaning, predmetning yaxlit belgilari"
    ],
    answer: 0
  },
  {
    question: "Dunyo bilan o'zaro aloqa qilish tajribasini umumlashtiruvchi xodisa bu - …?",
    options: ["Fikrlash", "So'zlash", "Idrok etish", "Sezish"],
    answer: 0
  },
  {
    question: "Falsafada \"narsa o'zida\" g'oyasi kimga tegishli?",
    options: ["Kant", "Shelling", "Gegel", "Fixte"],
    answer: 0
  },
  {
    question: "Borliq hodisalari va unda hukm suruvchi munosabatlarning muhim, tipik mazmunini o'zida aks ettiradigan keng tushuncha bu - ...",
    options: ["Kategoriya", "Atama", "Xulosa", "Tushuncha"],
    answer: 0
  },
  {
    question: "Borliqning umumiy, muhim tomonlari, xossalari, aloqalari va munosabatlari haqida fikrlash uchun qo'llaniladigan o'ta keng tushunchalar majmui, bu - ...",
    options: ["Falsafiy kategoriyalar", "Fan kategoriyalari", "Umumiy kategoriyalar", "Atamalar"],
    answer: 0
  },
  {
    question: "Falsafiy kategoriyalar va formal mantiq kategoriyalari o'rtasida farqning yuzaga kelishiga qaysi faylasufning ijodi tasir qilgan?",
    options: ["Aristotel", "Spinoza", "Gegel", "Kant"],
    answer: 0
  },
  {
    question: "Bilish xaqidagi ta'limot bu - ...?",
    options: ["Gnoselogiya", "Ontologiya", "Ideologiya", "Epistemologiya"],
    answer: 0
  },
  {
    question: "Ilmiy bilish qaysi tushuncha bilan nomlanadi?",
    options: ["Epistemologiya", "Ontologiya", "Ideologiya", "Gnoselogiya"],
    answer: 0
  },
  {
    question: "O'zini qurshagan dunyodagi narsalar va xodisalarni sezgilar orqali idrok etishga nima deb ataladi?",
    options: ["Persepsiya", "Appersepsiya", "Fatalizm", "Formalizm"],
    answer: 0
  },
  {
    question: "Borliqni anglashning g'oyalarda ifodalash nima deyiladi?",
    options: ["Appersepsiya", "Persepsiya", "Fatalizm", "Formalizm"],
    answer: 0
  },
  {
    question: "Optimizm nima?",
    options: [
      "Dunyoni bilish mumkinligini ta'kidlaydi",
      "Dunyoni bilishni rad etadi",
      "Xudoni tan olmaydi",
      "Xudoni tan oladi"
    ],
    answer: 0
  },
  {
    question: "Dunyoni bilish mumkinligini rad etuvchilar kimlar?",
    options: ["Agnostiklar", "Gnostiklar", "Optimistlar", "Skeptiklar"],
    answer: 0
  },
  {
    question: "Bilim bu - ...?",
    options: [
      "Haqiqatga mos keladigan va asoslangan ishonchdir",
      "Bilim - yolg'on ma'lumot",
      "Hali asoslanmagan fikr",
      "Haqiqatga mos kelmaydigan fikr"
    ],
    answer: 0
  },
  {
    question: "\"Agar R xaqiqiy bo'lsa bu xolda S P ni biladi\". Bu shart bilimning qaysi turiga tegishli?",
    options: ["Haqiqiylik", "Ishonchlilik", "Asoslilik", "Aniqlik"],
    answer: 0
  },
  {
    question: "Sub'ektning bilish faoliyati qaratilgan narsa yoki xodisa bu ...?",
    options: ["Ob'ekt", "Makon", "Zamon", "Tushuncha"],
    answer: 0
  },
  {
    question: "Bilish faolligining manbai bu - ...?",
    options: ["Sub'ekt", "Ob'ekt", "Makon", "Hodisa"],
    answer: 0
  },
  {
    question: "O'z tafakkurini bir ob'ektga qaratish inson e'tiborini chalg'ituvchi barcha omillarni chetga chiqarish yo'li bilan idrok etish bu - ...?",
    options: ["Meditatsiya", "Adaptatsiya", "Persepsiya", "Appersepsiya"],
    answer: 0
  },
  {
    question: "Inson ongi yordamida oladigan dunyo haqidagi ma'lumotlarning eng oliy darajasi nima?",
    options: ["Bilim", "Hissiyot", "Sezgi", "Tasavvur"],
    answer: 0
  },
  {
    question: "Falsafada gnoseologiya nimani o'rganadi?",
    options: [
      "Bilish jarayonining umumiy, falsafiy mohiyati va muammolarini o'rganadi",
      "Bizning muayyan narsalar haqidagi bilimlarimiz va (yoki) e'tiqodlarimizning ishonchlilik darajasini o'rganadi",
      "Tafakkurning umumiy qonuniyatlarini o'rganadi",
      "Bilim va e'tiqodimizning ishonchlilik darajasini o'rganadi"
    ],
    answer: 0
  },
  {
    question: "«Men buning nimaligini bilmayman, biroq bilishga umid qilaman», deydigan insonning psixologik xususiyati qanday bo'ladi?",
    options: ["Optimist", "Agnostik", "Pessimist", "Gnostik"],
    answer: 0
  },
  {
    question: "Gnoseologiya bu...?",
    options: [
      "Falsafaning bilish masalalari va muammolari bilan shug'ullanuvchi maxsus soha",
      "Falsafaning borliq masalalari va muammolari bilan shug'ullanuvchi maxsus soha",
      "Falsafaning aksiologik masalalari va muammolari bilan shug'ullanuvchi maxsus soha",
      "Falsafaning praksiologik masalalari va muammolari bilan shug'ullanuvchi maxsus soha"
    ],
    answer: 0
  },
  {
    question: "Ilmiy bilish to'g'risidagi soha nima?",
    options: ["Epistemologiya", "Gnoseologiya", "Ontologiya", "Aksiologiya"],
    answer: 0
  },
  {
    question: "Epistemologiya bu...?",
    options: ["Ilmiy bilish", "Aqlish bilish", "Emperik bilish", "Hissiy bilish"],
    answer: 0
  },
  {
    question: "Gnostitsizm bu...?",
    options: [
      "Olamni bilish mumkin",
      "Olamni bilish mumkin emas",
      "Dunyoni egallash",
      "Dunyoni tushunmaslik"
    ],
    answer: 0
  },
  {
    question: "Agnostitsizm bu...?",
    options: [
      "Olamni bilish mumkin emas",
      "Olamni bilish mumkin",
      "Dunyoni egallash",
      "Dalillar asosida sh ko'rish"
    ],
    answer: 0
  },
  {
    question: "Falsafada olamni bilib bo'lmaydi deb talqin qiluvchi ta'limot?",
    options: ["Agnostitsizm", "Gnostiklar", "Ratsionalistlar", "Nominalistlar"],
    answer: 0
  },
  {
    question: "Falsafada olamni bilish mumkin deb talqin qiluvchi ta'limot?",
    options: ["Gnostiklar", "Ratsionalistlar", "Agnostitsizm", "Nominalistlar"],
    answer: 0
  },
  {
    question: "Ratsionalizm bu...",
    options: ["Aqliy bilim", "Xissiy bilim", "Emperik bilim", "Tajribaviy bilim"],
    answer: 0
  },
  {
    question: "Refleksiya so'zining lug'aviy ma'nosi?",
    options: [
      "lotincha «reflexes» - orqaga qaytish",
      "yunoncha «reflexes» - orqaga qaytish",
      "arabcha «reflexes» - orqaga qaytish",
      "forscha «reflexes» - orqaga qaytish"
    ],
    answer: 0
  },
  {
    question: "Xar xil faoliyat shakllari – jumladan ishlab chiqarish faoliyati, estetik faoliyat, siyosiy faoliyat va hokazolarning ta'sirida shakllanadigan turmush bilan bog'liq tushunchalar majmui avlodlar to'plagan jamoa kollektiv tajribasi mahsuli bu…?",
    options: ["Kundalik bilim", "Ilmiy bilim", "Tarixiy bilim", "Ijtimoiy bilim"],
    answer: 0
  },
  {
    question: "Bilishning qaysi shakli tamoyil sifatlarini birlamchi va ikkilamchiga mexanik tarzda ajratishga qarshi yo'nalgan?",
    options: ["Sezgi", "Xayol", "Xotira", "Tasavvur"],
    answer: 0
  },
  {
    question: "Empirik bilishning qaysi shakli tabiatning o'zida mavjud narsalar va hodisalarni qayd tadi?",
    options: ["Kuzatish", "Eksperiment", "Ilmiy dalillash", "Modellashtirish"],
    answer: 0
  },
  {
    question: ".... fanda – biron-bir, hodisalar, ob'ektlar, jarayonni tushuntirishda qarama-qarshi yondashuvlar ko'rinishida amal qiluvchi va uni yechish uchun muvofiq nazariyani talab etuvchi ziddiyatli holatdir?",
    options: ["Muammo", "Dalil", "Paradigma", "Gipoteza"],
    answer: 0
  },
  {
    question: "Asosiy nazariy bilim, ilmiy dalillarni tushuntirishda dasturilamal bo'lib xizmat qiluvchi rahbar g'oyalar qanday nomlanadi?",
    options: ["Tamoyillar", "Kategoriyalar", "Paradigma", "Gipoteza"],
    answer: 0
  },
  {
    question: "Narsalardagi umumiylik bu...?",
    options: [
      "Muhim xossalar va munosabatlar majmuidir",
      "Insonning narsalar muhim xossalariva munosabatlarini izchil, bilvosita va umumiy aks ettirishdir",
      "Borliqning xossalari va munosabatlarini aks ettiruvchi umumiy tushunchadir",
      "Narsani boshqa narsalardan ajratib turadigan belgilar jamlanmasi"
    ],
    answer: 0
  },
  {
    question: "Muammolar qo'yish va ularni yechishga qaratilgan faol jarayon qanday nomlanadi?",
    options: ["Tafakkur", "Izlanish", "Tasdiqlash", "Isbotlash"],
    answer: 0
  },
  {
    question: "Mantiqiy tafakkur nima?",
    options: [
      "Tafakkur qoidalari, qonunlari va tomonlariga muvofiq bir haqiqatni boshqa yanada teranroq haqiqatga intilishdir",
      "Borliq yoki uning ayrim xossalari haqida tasavvurning shakllanishiga imkoniyat yaratuvchi axborot",
      "Yechimini topish muhim amaliy yoki nazariy ahamiyatga ega bo'lgan masala yoki masalalar to'plami",
      "Muhim xossalar va munsabatlar majmui"
    ],
    answer: 0
  },
  {
    question: "Ob'yektiv borliq jarayonlarning aloqasi, ularning rivojlanishi o'ziga xos narsalar mantig'i nimani tashkil etadi?",
    options: [
      "Ob'ektiv mantiqni",
      "Nisbiy haqiqatni",
      "Ob'ektiv haqiqatni",
      "Sub'ektiv mantiqni"
    ],
    answer: 0
  },
  {
    question: "Tushuncha bu ...?",
    options: [
      "Narsalar va xodisalarning umumiy, muhim xossa va aloqalari aks etuvchi fikr",
      "Fikrning shunday bir shakli, unda tushunchalarni bog'lash yo'li bilan biror narsa haqidagi biron-bir fikr tasdiqilanadi va yoki rad etiladi",
      "Mushohadaning nisbatan tugallangan birligi",
      "Murakkab narsani oddiy narsaga aylantirish oliy darajasi"
    ],
    answer: 0
  },
  {
    question: "Haqiqatni mantiqiy dalillar yordamisiz anglab yetish qobiliyati nima deb ataladi?",
    options: ["Intuitsiya", "Xulosa", "Tafakkur", "Sezgi"],
    answer: 0
  },
  {
    question: "Ijodiy faoliyat hamda ta'lim metodlarini o'rganish haqidagi fan qanday nomlanadi?",
    options: ["Evristika", "Sinergetika", "Kibernetika", "Ginoseologiya"],
    answer: 0
  },
  {
    question: "Bilish jarayonini, inson ongini o'tmish va kelajak bilan bog'lovchi, egallangan bilimlarni saqlovchi hodisa nima deyiladi?",
    options: ["Xotira", "Tasavvur", "Xayol", "Idrok"],
    answer: 0
  },
  {
    question: "Empirik bilim qaysi metodlar yordamida shakllanadi?",
    options: [
      "Kuzatish va eksperiment",
      "Mavhumlashtirish va kuzatish",
      "Anketa va so'rovnoma",
      "Eksperiment va bayonnoma"
    ],
    answer: 0
  },
  {
    question: "Sezgi a'zolari orqali olingan bilim qanday bilim hisoblanadi?",
    options: ["Hissiy", "Aqliy", "Tanssendental", "Irratsional"],
    answer: 0
  },
  {
    question: "Bilish ob'ektining muhim xossalari va munosabatlarini aniqlash maqsadida ataylab amalga oshiriladigan izchil idrok etish bu…?",
    options: ["Kuzatish", "Eshitish", "Tushunish", "Belgilash"],
    answer: 0
  },
  {
    question: "Ob'ekt xossalarining rivojlanish darajasini tavsiflovchi kattalikni aniqlash jarayoni bu…?",
    options: ["O'lchash", "Eshitish", "Tushunish", "Belgilash"],
    answer: 0
  },
  {
    question: "Bilimining tasdiqlangan boyligiga aylangan moddiy yoki ma'naviy dunyo hodisasi, biron-bir hodisa, xossa yoki munosabatni qayd etish bu…?",
    options: ["Dalil", "O'lchash", "Kuzatish", "Xulosa"],
    answer: 0
  },
  {
    question: "Fan tarixining muayyan davrida uning rivojlanishini belgilovchi barqaror tamoyillar, umumiy me'yorlar, qonunlar, nazariyalar va metodlar majmui bu…?",
    options: ["Paradigma", "Kategoriya", "Faoliyat", "Xarakat"],
    answer: 0
  },
  {
    question: "Haqiqatni g'oyalar dunyosiga mos keluvchi g'ayritabiy ideal mohiyat sifatida tushungan faylasuf nomini aniqlang?",
    options: ["Platon", "Gegel", "Foma Akvinskiy", "Nitsshe"],
    answer: 0
  },
  {
    question: "\"Haqiqat bu Alloxni anglash\" degan fikrni ilgari surgan Sharq faylasufining nomini toping.",
    options: ["Naqshbandiy", "Abu Bakr Az-Zakkok", "Yassaviy", "Al-Buxoriy"],
    answer: 0
  },
  {
    question: "Qanday haqiqat to'g'ri, biroq noto'liq, taxminiy, vaqt va joyning ma'lum tarixiy shart-sharoitlari bilan cheklanadi?",
    options: [
      "Nisbiy haqiqat",
      "Mutloq haqiqat",
      "Sub'ektiv haqiqat",
      "Ob'ektiv haqiqat"
    ],
    answer: 0
  },
  {
    question: "Qanday haqiqat bilish taraqqiyoti jarayonida rivojlanib, o'z chegarasi bo'lgan mutloq haqiqatga yaqinlashadi?",
    options: [
      "Nisbiy haqiqat",
      "Sub'ektiv haqiqat",
      "Ob'ektiv haqiqat",
      "Noaniq haqiqat"
    ],
    answer: 0
  },
  {
    question: "Ilmiy tafakkurning muhim vositasi nima?",
    options: ["Isbotlash", "Rad etish", "Ta'riflash", "Shubha"],
    answer: 0
  },
  {
    question: "Noma'lumni ma'lumga, murakkabni soddaga bog'lash nima deb ataladi?",
    options: ["Ta'riflash", "Isbotlash", "Asoslash", "Tezis"],
    answer: 0
  },
  {
    question: "Hodisalar va holatlar ahamiyatini bevosita his etish qanday nomlanadi?",
    options: ["Emotsiya", "Ishonch", "Asos", "Shubha"],
    answer: 0
  },
  {
    question: "Kant va Fixtening fikricha, ahloqiy tamoyillarni ro'yobga chiqarish manbai va inson amaliy faoliyatining negizi nima?",
    options: ["Iroda", "Ideal", "Ishonch", "Emotsiya"],
    answer: 0
  },
  {
    question: "Bilish nazariyasidagi yagona bilish jarayonining ikki qarama-qarshi, lekin bir-biri bilan uzviy bog'liq asosiy kategoriyalarini ko'rsating?",
    options: [
      "Haqiqat va yanglishish",
      "Yaxshilik va yomonlik",
      "Haqiqat va yolg'on",
      "Ishonch va shubha"
    ],
    answer: 0
  },
  {
    question: "O'z predmeti bilan mushtarak bo'lmagan, unga mos kelmaydigan bilim bu –?",
    options: ["Yanglish", "Shubha", "Ideal", "Yolg'on"],
    answer: 0
  },
  {
    question: "G'oyaning foydaliligi, amaliy samaradorligi va ishga yaroqliligi, uning u yoki bu maqsadga erishish uchun foydaliligi mezoni qanday nomlanadi?",
    options: ["Pragmatizm", "Konvensionalizm", "Falsifikatsiya", "Verifikatsiya"],
    answer: 0
  },
  {
    question: "Odatda noto'g'riligi ayon bo'lgan tasavvurlarni bila turib haqiqat darajasiga ko'tarish sifatida tushunish?",
    options: ["Yolg'on", "Haqiqat", "Shubha", "Ishonch"],
    answer: 0
  },
  {
    question: "Bilimning mutlaq qadriyati –?",
    options: ["Haqiqat", "Shubha", "Ishonch", "Ideal"],
    answer: 0
  },
  {
    question: "Haqiqat – mulohazalar va amaldagi holat o'rtasidagi muvofiqlikdir, deya haqiqatga ta'rif bergan faylasuf kim?",
    options: ["Aristotel", "Platon", "Suqrot", "Demokrit"],
    answer: 0
  },
  {
    question: "Haqiqatning qanday shakliga shunday ta'rif beriladi: ...-bilimlarimizning inson insoniyatga bog'liq bo'lmagan mazmuni.?",
    options: [
      "Obyektiv haqiqat",
      "Subyektiv haqiqat",
      "Mutloq haqiqat",
      "Nisbiy haqiqat"
    ],
    answer: 0
  },
  {
    question: "Salbiy emotsiyalarga nimalar kiradi?",
    options: [
      "Nafrat, qo'rquv, hayiqish, qayg'u",
      "Lazzatlanish, quvonch, hayrat, muhabbat",
      "Nafrat, quvonch, hayiqish",
      "Lazzatlanish, qo'rquv, qayg'u"
    ],
    answer: 0
  },
  {
    question: "Metod so'zining ma'nosi nima?",
    options: [
      "Yun. keng ma'noda ko'l, ijodiy faoliyatning har qanday shakli",
      "Yun. anglab yetish, tubiga yetmoq",
      "Lot. o'ylamoq, aqlni charxlamoq",
      "Ing. so'zlamoq, gapirmoq"
    ],
    answer: 0
  },
  {
    question: "Metodologiya ikki mazmunga ega: bular qaysilar?",
    options: [
      "Faoliyatda qo'llaniladigan ma'lum usullar tizimi, tizim haqidagi ta'limot",
      "Bashorat usuli va san'at haqidagi",
      "Sevish usuli va san'at haqidagi",
      "Yolg'onshunoslik va kuzatish haqidagi"
    ],
    answer: 0
  },
  {
    question: "Metodning asosiy vazifasi?",
    options: [
      "Faoliyatni bilish va boshqa shakllarni boshqaruvi",
      "Tushunchalarni borliqda anglab yetish",
      "Shart-sharoitni nazorat qilish va kuzatish",
      "Tushuncha, mulohaza, fikrni o'rganishdan iborat"
    ],
    answer: 0
  },
  {
    question: "Har qanday metod nima asosida yaratiladi?",
    options: ["Nazariya", "Tushuncha", "Gipoteza", "Mulohaza"],
    answer: 0
  },
  {
    question: "Metodika nima?",
    options: [
      "Daliliy materiallarni yig'ish va saoalash vositasi, aniq faoliyat turi",
      "Dalillar uchun asos bo'lib xizmat qiladi",
      "Fanning kashfiyotlari bilan shug'ullanmaydi",
      "Hech qanday faoliyat bilan shug'ullanmaydi"
    ],
    answer: 0
  },
  {
    question: "Ilmiy bilishdagi to'g'ri metodni Bekon nimaga qiyoslagan?",
    options: [
      "Yo'lovchining yo'lini yorituvchi chiroqqa",
      "Yo'ldan adashtiruvchiga",
      "Botqoqqa botirishga",
      "Insonga yordam beruvchi kuchga"
    ],
    answer: 0
  },
  {
    question: "Falsafa metodlari qaysilar?",
    options: [
      "Dialektika, metafizika, sofistika, eklektika",
      "Tarixiy, ob'ektiv, sub'ektiv",
      "Doimiy, vaqtinchalik, mavsumiy",
      "Analiz, induksiya, deduksiya"
    ],
    answer: 0
  },
  {
    question: "Dialektika qanday metod?",
    options: [
      "Rivojlanish va taraqqiyotga asoslangan",
      "Urushlarga va to'qnashuvlarga asoslangan",
      "Yolg'on- yashiqlarga asoslangan",
      "Qarama- qarshilikka asoslangan"
    ],
    answer: 0
  },
  {
    question: "Metafizikani fanga kim kiritgan?",
    options: [
      "Arastu shogirdi Rodosskiy",
      "Platon",
      "Arastu",
      "Suqrot"
    ],
    answer: 0
  },
  {
    question: "«Sinergetika» so'zining ma'nosi?",
    options: [
      "Kelishuv, hamkorlik, o'zaro ta'sir",
      "Yurakdan, chin dildan degani",
      "O'ylamoq, hayol surmoq",
      "Kuzatish, chuqur tahlil qilish"
    ],
    answer: 0
  },
  {
    question: "Ma'lum fan tarmog'iga kiruvchi yoki fanlar tutashgan joyda vujudga kelgan muayyan fan sohasida qo'llaniladigan usullar tizimi bu –?",
    options: [
      "Fan metodlari",
      "Falsafa metodlari",
      "Ontologiya metodlari",
      "Fizika metodlari"
    ],
    answer: 0
  },
  {
    question: "Dialog nima?",
    options: [
      "Savol- javob metodi",
      "Qarama- qarshilik metodi",
      "Tortishuvlar metodi",
      "Munozara metodi"
    ],
    answer: 0
  },
  {
    question: "Ijtimoiy hodisalarni o'rganishda matematik vositalardan fydalanish bu...",
    options: [
      "Sotsiometriya metodi",
      "O'yin metodi",
      "Falsafa metodi",
      "Fan metodi"
    ],
    answer: 0
  },
  {
    question: "\"Kashf etaman, topaman\" ma'nosini anglatuvchi so'z...",
    options: ["Evristika", "Abduksiya", "Eksperiment", "Inersiya"],
    answer: 0
  },
  {
    question: "Quyidagi ta'rif qaysi metodga berilgan: \"Qarama-qarshi fikrlar asosida ixtiyoriy tanlangan foydali mulohaza bo'lib, uning yordamida har qanday narsa yoki fikrni isbotlay olish mumkin\"?",
    options: ["Sofistika", "Eklektika", "Dialektika", "Metafizika"],
    answer: 0
  },
  {
    question: "Kelishuv, hamkorlik, o'zaro ta'sir kabi ma'nolarni anglatuvchi so'z qaysi qatorda to'g'ri ko'rsatilgan?",
    options: ["Sinergetika", "Eklektika", "Germenevtika", "Praktika"],
    answer: 0
  },
  {
    question: "Qaysi olim jamiyatni gorizantal vertikal yo'nalishlar va fluktuatsiya tarzida murakkab xarakterda bo'lgan ijtimoiy madaniy tizimlarning rang-barangligini tan olish nuqtai-nazaridan tavsiflagan?",
    options: ["P.Sorokin", "O.Shpengler", "Toynbi", "Danilevskiy"],
    answer: 0
  },
  {
    question: "Jamiyatni muhim kichik tizimlarini ko'rsating?",
    options: [
      "Iqtisodiy, ijtimoiy, siyosiy, ma'naviy",
      "Oilaviy, moddiy, siyosiy",
      "Harbiy, mahalliy, iqtisodiy",
      "Siyosiy va madaniy"
    ],
    answer: 0
  },
  {
    question: "Iqtisodiy kichik tizim bu...",
    options: [
      "Ishlab chiqarish faoliyatini va kishilarning bu jarayondagi munosabatlari shakllaring majmuidir",
      "Siyosiy munosabatlar majmui",
      "Harbiy munosabatlar majmui",
      "Moddiy ishlab chiqarish va diniy munosabatlar majmui"
    ],
    answer: 0
  },
  {
    question: "Xo'jalik jabhasi iqtisodiy jabhada vujudga keladigan institut bu...",
    options: ["Mulk", "Huquq", "Oila", "Mahalla"],
    answer: 0
  },
  {
    question: "Ijtimoiy tengsizlik vujudga kelishi va rivojlainishida qaysi institutning roli muhimroq?",
    options: ["Mulk", "Oila", "Mahalla", "Urug'"],
    answer: 0
  },
  {
    question: "Ijtimoiy borliq va guruhlarni birlashtiruvchi asosiy belgini aniqlang?",
    options: [
      "Ehtiyojlar va manfaatlarning birligi",
      "Diniy ehtiyojlar",
      "Moddiy ehtiyojlar",
      "Ma'naviy va moddiy ehtiyojlar"
    ],
    answer: 0
  },
  {
    question: "Tarixiy rivojlanish jarayonida vujudga keladigan sinfiy, etnik, hududiy, ijtimoiy-siyosiy va boshqa guruhlar bu...",
    options: [
      "Katta ijtimoiy guruhlar",
      "Kichik ijtimoiy guruhlar",
      "Etnik birliklar",
      "Sinfiy birliklar"
    ],
    answer: 0
  },
  {
    question: "Etnik birliklarning ilk shaklini aniqlang?",
    options: ["Urug'", "Oila", "Individ", "Mahalla"],
    answer: 0
  },
  {
    question: "Davlat boshqaruv shakliga ko'ra …",
    options: [
      "Monarxiya va respublikaga bo'linadi",
      "Unitar",
      "Federativ",
      "Unitar va federativga bo'linadi"
    ],
    answer: 0
  },
  {
    question: "Davlat tuzilish shakliga ko'ra …",
    options: [
      "Unitar, federativ va konfederativ",
      "Monarxiya",
      "Respublika",
      "Unitar va monarxiya"
    ],
    answer: 0
  },
  {
    question: "Ijtimoiy-siyosiy hayot xususiyatiga ko'ra qanday sivilizatsiyalar farqlanadi?",
    options: [
      "An'anaviy, liberal va oraliq",
      "Neoevropacha",
      "Yevropacha",
      "Doimiy, liberal, Sharqiy"
    ],
    answer: 0
  },
  {
    question: "Shaxs jamiyat hayotining barcha jabhalarini qamrab oluvchi o'ta serqirra hodisa bu...",
    options: ["Madaniyat", "Ma'naviyat", "Qadriyat", "Oila"],
    answer: 0
  },
  {
    question: "\"Madaniyat\" so'zining ma'nosi qaysi javobda to'g'ri keltirilgan?",
    options: [
      "Arabcha \"madina\" shahar degani",
      "Davlat so'zidan olingan",
      "Inglizcha \"uy\" degani",
      "Lotincha \"kitob\" so'zidan olingan"
    ],
    answer: 0
  },
  {
    question: "Jamiyatda siyosiy munosabatlarni tartibga soluvchi davlat va siyosiy tashkilotlar, institutlar va muassasalar majmui bu?",
    options: ["Siyosiy tizim", "Diniy tizim", "Axloqiy tizim", "Ijtimoiy tizim"],
    answer: 0
  },
  {
    question: "Siyosiy sub'ektlar (shtatlar, yerlar, federatsiya sub'ektlari va sh.k.), o'z konstitutsiyalari, qonunchilik, ijro va sud organlariga ega davlatlar uyushmasi nima nima deb ataladi?",
    options: ["Federatsiya", "Konfederatsiya", "Unitar", "Monarxiya"],
    answer: 0
  },
  {
    question: "Sivilizatsiya so'zining lug'aviy ma'nosi?",
    options: [
      "lot. civilis – fuqarolik, davlatga doir",
      "yunon. civilis – fuqarolik, davlatga doir",
      "ing. civilis – fuqarolik, davlatga doir",
      "arab. civilis – fuqarolik, davlatga doir"
    ],
    answer: 0
  },
  {
    question: "Ajdodlar tomonidan yaratilgan va har bir jamiyatning ijtimoiy-madaniy jarayoniga kiritilgan qadriyatlar majmui bu...?",
    options: ["Madaniy meros", "Diniy iqtisodiy", "Huquqiy siyosiy", "Siyosiy meros"],
    answer: 0
  },
  {
    question: "Demokratiya so'zining ma'nosi?",
    options: ["Xalq xokimiyati", "Davlat xokimiyati", "Fikrlar ko'pligi", "Umumiy tenglik"],
    answer: 0
  },
  {
    question: "Ma'naviyat so'zining lug'aviy ma'nosi?",
    options: ["Arabcha ma'ni", "Lotincha ma'ni", "Yunoncha mohiyat", "Fransuzcha muloqot"],
    answer: 0
  },
  {
    question: "Qaysi faylasuf tarixga mutlaq ruh, amaliy aql taraqqiyoti sifatida yondashadi?",
    options: ["Gegel", "Kant", "Didro", "Kandorse"],
    answer: 0
  },
  {
    question: "Sotsiologiyaning fan sifatidagi asoschisini aniqlang?",
    options: ["O.Kont", "T.Kun", "Kant", "Gegel"],
    answer: 0
  },
  {
    question: "Tarixning qimmati muammosi qaysi konsepsiyada ko'rib chiqiladi?",
    options: ["Aksiologik", "Praksiologik", "Ontologik", "Gnoseologik"],
    answer: 0
  },
  {
    question: "Falsafaning tarixiy jarayon mazmuni, uning qonuniyatlari va asosiy yo'nalishlarini tushuntirish bilan shug'ullanuvchi, shuningdek uni bilish metodlarini asoslovchi bo'limi nima?",
    options: [
      "Tarix falsafasi",
      "Iqtisod falsafasi",
      "Huquq falsafasi",
      "Din falsafasi"
    ],
    answer: 0
  },
  {
    question: "Naturalistik so'zining lug'aviy ma'nosi?",
    options: [
      "lot. naturalis – tabiiy, natural",
      "yunon. naturalis – tabiiy, natural",
      "ing. naturalis – tabiiy, natural",
      "nem. naturalis – tabiiy, natural"
    ],
    answer: 0
  },
  {
    question: "Rivojlanish jarayonining quyidan yuksakka, noraso holatdan barkamol holatga o'tish bilan tavsiflanuvchi yo'nalish qanday ma'noni anglatadi?",
    options: ["Taraqqiyot", "Agressiya", "Formatsiya", "Indulgensiya"],
    answer: 0
  },
  {
    question: "Quyidagi so'zlar muallifi kim: \"Odamlar o'zlarining xos xususiyatlariga va tabiiy ehtiyojlariga ko'ra jamiyat tuzadilar. Ularning harakat va fe'llarini dastavval bora-bora odatlarga aylanadigan tabiiy qobiliyatlar belgilaydi\".",
    options: ["Forobiy", "Beruniy", "Navoiy", "Ibn Sino"],
    answer: 0
  },
  {
    question: "Sharq mutafakkiri kim jahon fanida birinchi marta inson va tabiat, odam va olam o'rtasidagi munosabatlarni dunyoviy fan nuqtai nazaridan o'rganadi?",
    options: ["Beruniy", "Ibn Sino", "Forobiy", "Navoiy"],
    answer: 0
  },
  {
    question: "Insonning alohida borliq manbai sifatida kelib chiqishi, tadrijiy rivojlanishi va mavjudligining o'ziga xos xususiyatlariga doir falsafiy qarashlarni aks ettiruvchi soha?",
    options: [
      "Falsafiy antropologiya",
      "Teologiya",
      "Praksiologiya",
      "Biositsiologiya"
    ],
    answer: 0
  },
  {
    question: "XX asrning boshida kim qadriyatlar nazariyasini ifodalash uchun aksiologiya atamasini muomalaga kiritgan?",
    options: ["P.Lapi", "Germon Kogen", "Rudolf Lotsiy", "Geynrix Rikkert"],
    answer: 0
  },
  {
    question: "Aksiologiya qanday fan?",
    options: [
      "Falsafaning qadriyatlarni o'rganish bilan shug'ullanuvchi alohida bo'limi",
      "An'analarni o'rganuvchi fan",
      "Urf - odatlarni o'rganuvchi fan",
      "Marosimlarni o'rganuvchi fan"
    ],
    answer: 0
  },
  {
    question: "Qadriyatning mohiyati va tabiatini asosiy xususiyatlari?",
    options: [
      "Mohiyatiga ko'ra ijtimoiy va ob'ekt-sub'ektli xususiyatiga ega, qadriyat insonning amaliy faoliyati jarayonida vujudga keladi, o'z tabiatiga ko'ra ob'ektivdir.",
      "Qadriyatlar shaxsga bog'liq emas.",
      "Qadriyat ob'ektivlik xususiyatini kasb etmaydi.",
      "Amaliyot faoliyatga daxldor emas"
    ],
    answer: 0
  },
  {
    question: "Qadriyatning ikki xossasini aniqlab bering?",
    options: [
      "Funksional ahamiyati va shaxsga doir mazmun bilan tavsiflanishi",
      "Shaxsga doir mazmun bilan tavsiflanishi",
      "Qadriyatning funksional ahamiyati",
      "Kishilarning ehtiyojlariga bo'lgan munosabati"
    ],
    answer: 0
  },
  {
    question: "Hozirgi zamon qadriyatlar nazariyasida baholashning funksiyalar qaysilar?",
    options: [
      "Dunyoqarashga oid funksiya, gnesologik funksiya, variativ funksiya",
      "Geologik funksiya",
      "Dunyoqarashga oid funksiya",
      "Variativ funksiya , mantiqiy funksiya"
    ],
    answer: 0
  },
  {
    question: "Qadriyatlarga munosabat nima bilan mustahkamlanadi?",
    options: [
      "Individning hayot tajribasi va shaxs kechinmalarining butun majmui bilan.",
      "Shaxsning xulq - atvori bilan",
      "Shaxsning ma'naviyati bilan.",
      "Individning xoxish istaklari bilan"
    ],
    answer: 0
  },
  {
    question: "XX - asr ikkinchi yarmida aksiologiya muammolari qaysi falsafiy yo'nalish vakillari tomonidan tadqiq etildi?",
    options: [
      "Fenomenologiya, germenevtika, ekzistensializm",
      "Fenomenologiya",
      "Ekzistensializm va sinergetika",
      "Germenevtika"
    ],
    answer: 0
  },
  {
    question: "Ijtimoiy va siyosiy xodisalar voqealar siyosiy aktlar va xarakatlarni qadriyat sifatidagi ahamiyati ijtimoiy hayotning asosiy sohalariga muvofiq qaysi guruhga taalluqli?",
    options: [
      "Ijtimoiy - siyosiy qadriyatlarga",
      "Moddiy kadriyatlarga",
      "Ma'naviy kadriyatlarga",
      "Moddiy va ma'naviy qadriyatlarga"
    ],
    answer: 0
  },
  {
    question: "Qadriyatlar to'g'risidagi fan?",
    options: ["Aksiologiya", "Teologiya", "Praktologiya", "Evtanaziya"],
    answer: 0
  },
  {
    question: "«Moziyga qaytib ish ko'rmoq xayrlidir». Ushbu fikr muallifini aniqlang?",
    options: ["A.Qodiriy", "E.Voxidov", "A.Fitrat", "Cho'lpon"],
    answer: 0
  },
  {
    question: "«Turkiy guliston yohud axloq» asarining muallifi kim?",
    options: ["A.Avloniy", "E.Voxidov", "A.Fitrat", "Cho'lpon"],
    answer: 0
  },
  {
    question: "Sub'yektnig o'z faoliyati va hayoti uchun xodisalarni ijtimoiy ahamayatni aniqlash nima deyiladi?",
    options: ["Baholash", "Ehtiyoj", "Sifat", "Kategoriya"],
    answer: 0
  },
  {
    question: "Hozirgi globallashuv jarayonlarining ilk nishonalari nechanchi asrlardan boshlab kuzatilgan?",
    options: [
      "XV asr oxirlaridan",
      "XVIII asr boshidan",
      "XVIII asr o'rtalaridan",
      "XIX asrdan"
    ],
    answer: 0
  },
  {
    question: "Globallashuv jarayonlarining amalda real shakl-shamoili qachondan boshlab ko'zga ko'ringan?",
    options: [
      "XIX asr boshida",
      "XV asr oxirida",
      "XVII asrda",
      "XVIII asrda"
    ],
    answer: 0
  },
  {
    question: "Fundamental globallashuvning ilk alomatlari qachondan kuzatilgan?",
    options: [
      "XIX asrning 2-yarimi",
      "XX asr o'rtasi",
      "XIX asr oxiri",
      "XVIII asr"
    ],
    answer: 0
  },
  {
    question: "Rim klubining birinchi majlisi nechanchi yilda bo'lib o'tgan?",
    options: ["1968-yilda", "1965-yilda", "1977-yilda", "1970-yilda"],
    answer: 0
  },
  {
    question: "Tafakkurning necha asosiy mantiqiy shakli mavjud?",
    options: ["3 ta", "4 ta", "2 ta", "5 ta"],
    answer: 0
  },
  {
    question: "Formal mantiqning nechta asosiy qonuni mavjud?",
    options: ["4 ta", "3 ta", "2 ta", "5 ta"],
    answer: 0
  },
  {
    question: "Ma'lum bir narsa yoki xodisa xaqida aytilgan ayni bir fikr bir muhokama doirasida ayni vaqtda o'z-o'ziga tengdir...",
    options: [
      "Ayniyat qonuni",
      "Yetarli asos qonuni",
      "Nozidlik qonuni",
      "Istisno qonuni"
    ],
    answer: 0
  },
  {
    question: "Korrupsiyaga qarshi kurashish to'g'risidagi O'zbekiston Respublikasining Qonuni qachon qabul qilingan?",
    options: [
      "2017 yil 3 yanvar",
      "2016 yil 23 noyabr",
      "2017 yil 25 noyabr",
      "2018 yil 19 dekabr"
    ],
    answer: 0
  },
  {
    question: "Korrupsiyaga qarshi kurashish to'g'risidagi O'zbekiston Respublikasining Qonuni necha moddadan iborat?",
    options: ["34 modda", "35 modda", "36 modda", "33 modda"],
    answer: 0
  },
  {
    question: "Estetikaning asosiy kategoriyasi nimadan iborat?",
    options: ["Go'zallik", "Muhabbat", "Nafrat", "His tuyg'u"],
    answer: 0
  },
  {
    question: "Etikaning asosiy kategoriyasi nimadan iborat?",
    options: ["Muhabbat", "Go'zallik", "Fojeaviylik", "His tuyg'u"],
    answer: 0
  },
  {
    question: "Estetik his-tuyg'ular nima?",
    options: [
      "Olamni estetik anglash asosida shakllangan his-tuyg'u, ruhiy holat",
      "Insonning botini, ichki dunyosi, qalb kechinmalari",
      "Voqelikning inson ruhiyati, kayfiyatida aks etishi",
      "Estetik ongning poydevori"
    ],
    answer: 0
  },
  {
    question: "Estetik tarbiyaning ahamiyati nimada?",
    options: [
      "Yuksak ma'naviyat, madaniyat, axloq, did-farosat egasi qilish",
      "Estetik ongni shakllantirish",
      "Ruh va tana uyg'unligiga erishish",
      "Milliy qadriyatlarni asrash"
    ],
    answer: 0
  },
  {
    question: "Etikada «vijdon» kategoriyasi qanday ta'riflanadi?",
    options: [
      "Vijdon bu – o'z xulqini muayyan axloqiy normalar nuqtai nazaridan turib baholash, nazorat va tahlil qilishdir",
      "Vijdon bu – inson ichki ma'naviy dunyosini nazorat qilish",
      "Vijdon bu – o'z-o'zini anglash va baholash",
      "Vijdon bu – inson o'z xulq-atvorini to'g'ri deb bilish"
    ],
    answer: 0
  },
  {
    question: "Qadimgi Yunonistonda etika faniga asos solgan mutafakkir kim?",
    options: ["Aristotel", "Diogen", "Sokrat", "Platon"],
    answer: 0
  },
  {
    question: "Etika fanining predmetini aniqlab bering.",
    options: [
      "Etika – axloqning kelib chiqishi, uning tabiati va rivojlanish qonunlarini o'rganuvchi fan",
      "Etika – axloq-odob to'g'risidagi ta'limotdir",
      "Etika – jamiyatning axloqiy munosabatlarini o'rganuvchi fan",
      "Etika – axloqiy qadriyatlar tizimini yaratuvchi fandir"
    ],
    answer: 0
  },
  {
    question: "Etika fani qanday qadriyatlar tizimiga asoslanadi?",
    options: [
      "Milliy va umuminsoniy",
      "Milliy va islomiy",
      "Irqiy va tabaqaviy",
      "Diniy va milliy"
    ],
    answer: 0
  },
  {
    question: "Axloqiy gedonizm nima?",
    options: [
      "Hayotdan huzurlanish, rohatlanish",
      "Hayotdan iztirob chekish",
      "Axloq qonun va qoidalari asosida yashash",
      "Hayotdan qo'rqib va vahima asosida yashash"
    ],
    answer: 0
  },
  {
    question: "Axloqiy burch deganda nimani tushunasiz?",
    options: [
      "Bu – shaxsning jamiyatga yoki kishilarga bo'lgan axloqiy majburiyatlari",
      "Bu – insonning vazifalari",
      "Bu – insonning maqsadlari",
      "Bu – insonning majburiyatlari"
    ],
    answer: 0
  },
  {
    question: "Axloqiy erkinlik deganda nimani tushunasiz?",
    options: [
      "Bu – anglab olingan axloq qonun-qoidalarini amaliyotda to'g'ri tadbiq etish",
      "Bu – xulq-atvor qonun-qoidalarini ixtiyoriy bajarish",
      "Bu – axloq normalariga rioya qilmaslik",
      "Bu – xohlagan axloqiy xatti-harakatlarni amalga oshirish"
    ],
    answer: 0
  },
  {
    question: "Axloqiy madaniyatning umuminsoniy substantsional qadriyatlar tizimini aniqlang.",
    options: [
      "Inson va uning hayoti, jamiyat manfaatlarining ustivorligi",
      "Gumanizm, adolat, qonun ustuvorligi",
      "Vatanparvarlik, jamoatchilik, haqiqat",
      "Burch, sha'n, vijdon"
    ],
    answer: 0
  },
  {
    question: "Estetika fani predmeti nima?",
    options: [
      "Insonning voqelikka estetik munosabati va san'atning umumiy qonuniyatlarini o'rganadi",
      "Nafosat olami",
      "San'at qonuniyatlarini o'rganadi",
      "Go'zallik falsafasi"
    ],
    answer: 0
  },
  {
    question: "Estetika atamasini fanga kim kiritgan?",
    options: ["A.Baumgarten", "Aristotel", "Kant", "Gegel"],
    answer: 0
  },
  {
    question: "Estetik his-tuyg'u nima?",
    options: [
      "Go'zallik va xunuklikni, ulug'vorlik va pastkashlikni, fojiaviylik va kulgililikni idrok etish va baholash qobiliyati",
      "Ma'naviy qoniqish tuyg'usi",
      "Go'zallik tuyg'usi",
      "Mehnat, san'at, axloqiy munosabatlarda go'zallikni taqozo etadi"
    ],
    answer: 0
  },
  {
    question: "Estetik munosabat bu - ...",
    options: [
      "Go'zallikni idrok etish jarayonida sodir bo'ladigan o'zaro harakatlar",
      "Estetik baholash",
      "Sub'ekt bilan ob'ekt o'rtasidagi aloqa",
      "Estetik qadriyatlarni yaratish"
    ],
    answer: 0
  },
  {
    question: "Estetik faoliyatga ta'rif bering.",
    options: [
      "Estetik ongning amalga oshirilishi va moddiylashtirilishidir",
      "Go'zallik yaratish yo'lidagi faoliyat",
      "Moddiy qadriyatlar yaratish",
      "Ma'naviy qadriyatlarni yaratish"
    ],
    answer: 0
  },
  {
    question: "Dizayn nima?",
    options: [
      "Badiiy-texnik, ilmiy faoliyat turi",
      "Ishlab chiqarish turi",
      "Ijtimoiy ong shakli",
      "San'at turi"
    ],
    answer: 0
  },
  {
    question: "«Estetika» so'zining lug'aviy ma'nosi",
    options: ["Sezish, his etish", "Go'zallik", "Bilish", "Anglash"],
    answer: 0
  },
  {
    question: "Estetik obyekt nima?",
    options: [
      "Insonning bevosita idrok etish ob'ektiga aylangan voqelikning xilma-xil ko'rinishlari",
      "Biz ko'rayotgan reallik",
      "Atrofimizni o'rab turgan dunyo",
      "Real voqelik"
    ],
    answer: 0
  },
  {
    question: "Estetik subyekt nima?",
    options: [
      "Estetik idrok qilish va baholash qobiliyatiga ega bo'lgan inson va ijtimoiy guruh",
      "San'atkor",
      "Har qanday inson",
      "Shaxs"
    ],
    answer: 0
  },
  {
    question: "San'atning voqelikni in'ikos ettirish vositasi nima?",
    options: ["Badiiy obraz", "Bo'yoqlar", "Ohanglar", "Musiqa"],
    answer: 0
  },
  {
    question: "Badiiy haqiqat nima?",
    options: [
      "San'at vositalari yordamida qayta yaratilgan hayot haqiqatidir",
      "San'at asarlarida hayotning tasvirlanishi",
      "Hayot haqiqati",
      "Asar mazmuni"
    ],
    answer: 0
  },
  {
    question: "San'at asarining syujeti nima?",
    options: [
      "Asarda tasvirlangan hodisalarning ketma-ket bayon qilinishidir",
      "San'at asarining tili va tavsifi",
      "Asarning tuzilishi va shakli",
      "Asar shakli"
    ],
    answer: 0
  },
  {
    question: "San'at asarining g'oyasi nimani anglatadi?",
    options: [
      "Asarning ijtimoiy mazmunini",
      "Asarning mavzusini",
      "Asarning shaklini",
      "Asar natijasini"
    ],
    answer: 0
  },
  {
    question: "Drama qaysi san'at turiga kiradi?",
    options: ["Teatr", "Kino", "Badiiy adabiyot", "Musiqa"],
    answer: 0
  },
  {
    question: "Tasviriy san'at tizimi",
    options: [
      "Natyurmort, portret, peyzaj",
      "Rassomlik, haykaltaroshlik, grafika",
      "Arxitektura, rassomlik",
      "Grafika, portret, peyzaj"
    ],
    answer: 1
  }
];