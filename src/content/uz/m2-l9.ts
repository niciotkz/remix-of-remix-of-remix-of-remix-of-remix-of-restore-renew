import type { Lesson } from "../types";

export const lesson9: Lesson = {
  id: "m2-l9",
  num: 12,
  title: "9-bosqich. Taqdimot va himoya",
  hours: 2,
  goal: "7–10 daqiqalik himoyani va savollarga javoblarni tayyorlash.",
  outcome: "Slaydlar, mashq qilingan demo, 10 ta ehtimoliy savolga javoblar (himoya — 35 ball).",
  theory: [
    {
      h: "Bu dars nima uchun: nega yaxshi loyihani 8 daqiqada barbod qilish mumkin",
      figure: {
        kind: "stats",
        title: "Namoyishdagi bitta tekshirilmagan iboraning narxi",
        caption:
          "Manba: Bard reklama roligidan keyin Alphabet aksiyalarining tushishi (2023-yil fevral). Qolgani — kurs himoyasining formati.",
        items: [
          {
            value: "≈ 100 mlrd $",
            label:
              "Alphabet kapitallashuvi Bard reklama demosida xato qilgach, bir kunda yoʻqotildi",
            source: "Alphabet, 2023",
          },
          { value: "8–10 daq", label: "himoyaga, jonli demo bilan birga", source: "Kurs formati" },
          {
            value: "2 daq",
            label: "nosozlik yuz bersa, demoning zaxira yozuvi",
            source: "Oʻquv keysi",
          },
        ],
      },
      p: [
        "Prototip nashr qilindi, hisobotlar tayyor. Endi buni loyihani birinchi marta koʻrayotgan va 8–10 daqiqada qaror qiladigan odamlarga koʻrsatish qoldi. Himoya — kursning 35 bali, bundan tashqari, bu ish beruvchi, grant fondi yoki akselerator bilan boʻladigan suhbatga mashq.",
        "Buning uchun deyarli hamma narsa bor: himoya kursda yaratilgan artefaktlardan yigʻiladi. Dars ularni qanday tartibga solish, koʻrsatish va savollar oldida himoya qilish haqida.",
      ],
      table: {
        head: ["Tuzoq", "Nima sodir boʻladi", "Nima himoya qiladi"],
        rows: [
          ["Slaydlar matn sifatida", "Komissiya tinglash oʻrniga oʻqiydi", "Slayd qoidasi"],
          [
            "Demo «qanday chiqsa, shunday»",
            "Sahnadagi nosozlik vaqtni yeb qoʻyadi",
            "Bitta ssenariy va zaxira yozuv",
          ],
          [
            "Kodni agent yozgan, tushuntiradigan narsa yoʻq",
            "Mualliflikka shubha",
            "Jurnal va oʻz soʻzlaringiz bilan qayta aytib berish",
          ],
          [
            "Maʼlumotlar haqidagi savol kutilmaganda",
            "Xavfsizlik haqida ishonchsiz javob",
            "Arxitektura va xavfsizlik slaydi",
          ],
          [
            "Himoyadan keyin hammasi unutiladi",
            "Ishni hech kim koʻrmaydi",
            "Bir sahifalik portfolio",
          ],
        ],
      },
      rule: "Himoyada qilingan ishlar soni emas, balki nima qilganingizni va nega bunga ishonish mumkinligini qanchalik aniq tushuntirishingiz baholanadi.",
      example:
        "2023-yil fevralida Google oʻzining Bard chat-botini reklama roligida koʻrsatdi va u «Jeyms Uebb» teleskopi haqidagi faktda xato qildi. Xatoni astronomlar payqashdi va bir kun ichida Alphabet aksiyalari taxminan 100 mlrd dollarlik kapitallashuvni yoʻqotdi. Demodagi bitta tekshirilmagan ibora butun roligdan qimmatga tushdi.",
    },
    {
      h: "Himoya tuzilmasi, demo-ssenariy va portfolio nima",
      figure: {
        kind: "formula",
        title: "Himoya nimalardan yigʻiladi",
        parts: [
          { label: "Kurs artefaktlari", value: "Allaqachon tayyor" },
          { label: "Slaydlar", value: "8–10 ta, sarlavha — xulosa" },
          { label: "Demo", value: "Bitta ssenariy" },
          { label: "Javoblar", value: "10 ta savol" },
          { label: "Portfolio", value: "Bitta sahifa" },
        ],
      },
      p: [
        "Darsning yangi soʻzlari bitta savolga javob beradi: 8 daqiqada odamlarni muammo haqiqiy ekaniga, yechim ishlashiga va siz uning qanday tuzilganini tushunishingizga qanday ishontirish mumkin.",
      ],
      table: {
        head: ["Tushuncha", "Oddiy soʻzlar bilan", "Nima uchun kerak"],
        rows: [
          ["Himoya tuzilmasi", "Muammodan rejalargacha 7 qism", "Hech bir muhim narsa yoʻqolmaydi"],
          ["Xulosa-sarlavha", "Slayd sarlavhasi asosiy fikrni aytadi", "Fikr izohsiz tushunarli"],
          [
            "Demo-ssenariy",
            "Oldindan sinab koʻrilgan bitta foydalanuvchi yoʻli",
            "Demo nosozlikni tuzatishga aylanib ketmaydi",
          ],
          [
            "Zaxira yozuv",
            "Nosozlik yuz bersa, demoning videosi",
            "Nosozlik himoyani yeb qoʻymaydi",
          ],
          [
            "Mualliflik hissasi",
            "Siz nimani hal qildingiz va tekshirdingiz",
            "Agent bilan ishlash haqidagi asosiy savol",
          ],
          ["Imtihonchi-prompt", "Model noqulay savollar beradi", "Komissiyadan oldingi mashq"],
          ["Portfolio", "Hamma narsaga havolalar bor bitta sahifa", "Ish beruvchi uchun artefakt"],
        ],
      },
    },
    {
      h: "Nimadan boshlash kerak: darsning 5 qadami",
      figure: {
        kind: "route",
        title: "Dars yoʻnalishi",
        items: [
          { title: "Tuzilma va slaydlar", result: "8–10 ta slayd", tag: "25 daq" },
          { title: "Ehtimoliy savollar", result: "10 ta savol va javob", tag: "15 daq" },
          { title: "Demo va mashq", result: "Taymer bilan 8 daqiqa", tag: "15 daq" },
          { title: "Noqulay savollar", result: "Guruhdoshdan 3 ta savol", tag: "10 daq" },
          { title: "Portfolio", result: "Bitta sahifa", tag: "10 daq" },
        ],
      },
      p: [
        "Bu darsda chiqishingizni yigʻasiz va komissiya oldiga chiqishdan oldin uni mashq qilasiz. Butun yoʻl — 5 qadam.",
      ],
      table: {
        head: ["Qadam", "Nima qilasiz", "Vaqt", "Nima olasiz"],
        rows: [
          [
            "1",
            "Slaydlarni tuzilma boʻyicha yigʻasiz, har birining sarlavhasi — xulosa",
            "25 daqiqa",
            "8–10 ta slayd",
          ],
          [
            "2",
            "Ehtimoliy savollarni, jumladan maʼlumotlar va xavfsizlik haqidagilarini yozib chiqasiz",
            "15 daqiqa",
            "10 ta savol va javob",
          ],
          ["3", "Taymer va jonli demo bilan mashq qilasiz", "15 daqiqa", "8 daqiqalik chiqish"],
          [
            "4",
            "Guruhdoshning noqulay savollariga javob berasiz",
            "10 daqiqa",
            "Tuzatilgan javoblar",
          ],
          ["5", "Portfolio sahifasini yigʻasiz", "10 daqiqa", "Portfolioga havola"],
        ],
      },
      rule: "M3 modulidagi aprobatsiyadan keyin «Dalillar» slaydini toʻldirasiz va yana bir marta mashq qilasiz.",
    },
    {
      h: "1-qadam. Himoyani tuzilma boʻyicha quring",
      figure: {
        kind: "timeline",
        title: "8 daqiqalik himoya",
        unit: "daq",
        items: [
          { from: 0, to: 1, label: "Muammo" },
          { from: 1, to: 2, label: "Mavjud yechimlar" },
          { from: 2, to: 3, label: "Yangilik" },
          { from: 3, to: 5, label: "Namoyish" },
          { from: 5, to: 6, label: "Tuzilishi" },
          { from: 6, to: 7, label: "Dalillar" },
          { from: 7, to: 8, label: "Xulosalar va rejalar" },
        ],
      },
      p: [
        "Nima uchun: komissiyaning vaqti kam, loyihalari esa koʻp. Odatiy tuzilma unga fikringizni kuzatishga, sizga esa hech narsani unutmaslikka yordam beradi.",
        "Deyarli hamma narsa tayyor: himoya siz kursda yaratgan artefaktlardan yigʻiladi.",
      ],
      table: {
        head: ["Qism", "Daqiqa", "Nima deyish kerak", "Qayerdan olish kerak"],
        rows: [
          ["Muammo (raqamlar bilan)", "1", "Kim qancha yoʻqotadi", "Muammo pasporti"],
          ["Mavjud yechimlar", "1", "Analoglar nimani qilmaydi", "Analoglar matritsasi"],
          [
            "Yangilik",
            "1",
            "Nimasi bilan farq qilasiz va bu qanday tekshirilgan",
            "Yangilik haqidagi bayonot",
          ],
          ["Namoyish", "2", "Kirishdan natijagacha bitta ssenariy", "Prototip"],
          [
            "Tuzilishi (arxitektura)",
            "1",
            "Sxema, yangilik mexanizmi, maʼlumotlar qayerda saqlanadi",
            "9-dars",
          ],
          ["Dalillar", "1", "Testlar va aprobatsiya", "10- va 14-darslar"],
          [
            "Xulosalar va rejalar",
            "1",
            "Nima tasdiqlandi, cheklovlar, keyin nima",
            "M1 modulidagi gipoteza",
          ],
        ],
      },
      rule: "Aprobatsiya natijalari faqat keyingi modulda, M3 modulida paydo boʻladi. Hozir tuzilma, demo va savollarga javoblarni tayyorlang, «Dalillar» slaydini esa himoyadan oldin toʻldiring.",
    },
    {
      h: "1-qadam. Slayd sarlavhasini xulosaga aylantiring",
      figure: {
        kind: "contrast",
        title: "Sarlavha — mavzu emas, xulosa",
        bad: "Yomon sarlavha",
        good: "Yaxshi sarlavha",
        rows: [
          ["Natijalar", "Toʻplamni tahlil qilish 43 daqiqadan 28 daqiqaga qisqardi"],
          [
            "Analoglar",
            "6 ta analogning birortasi ham ismlarni tashqariga uzatmasdan xatolar xaritasi boʻyicha xato sababini aniqlamaydi",
          ],
          ["Arxitektura", "Anonimlashtirish modelga murojaat qilishdan oldin bajariladi"],
        ],
      },
      p: [
        "Nima uchun: komissiya sarlavhani bir soniyada oʻqiydi. Agar unda xulosa boʻlsa, slayd siz gapira boshlamasingizdanoq tushunarli boʻladi.",
        "Bitta slayd — bitta fikr. Raqamlar yirik. Manbalar koʻrsatilgan. Matn abzaslari yoʻq: slayd sizni tinglashga yordam beradi, sizning oʻrningizni bosmaydi. Sarlavha — mavzu nomi emas, xulosa.",
      ],
      table: {
        head: ["Yomon sarlavha", "Yaxshi sarlavha"],
        rows: [
          ["Natijalar", "Toʻplamni tahlil qilish 43 daqiqadan 28 daqiqaga qisqardi"],
          [
            "Analoglar",
            "6 ta analogning birortasi ham ismlarni tashqariga uzatmasdan xatolar xaritasi boʻyicha xato sababini aniqlamaydi",
          ],
          ["Arxitektura", "Anonimlashtirish modelga murojaat qilishdan oldin bajariladi"],
        ],
      },
    },
    {
      h: "2-qadam. Mualliflik haqidagi savollarga tayyorlaning",
      figure: {
        kind: "chain",
        title: "Agar sxema blokini tushuntira olmasangiz",
        start: "Blok tushunarsiz",
        end: "Oʻzim tushunaman",
        items: [
          "Agentdan blokni tushuntirishni soʻrash",
          "Oʻz soʻzlaringiz bilan yordamsiz qayta aytib berish",
          "Guruhdoshga bir daqiqada tushuntirish",
        ],
      },
      p: [
        "Nima uchun: bu agent bilan yaratilgan loyihaga beriladigan asosiy savol. «Hammasini agent qildi» degan javob ishni yoʻqqa chiqaradi, delegatsiya jurnali esa uni isbotlaydi.",
        "Himoya loyihangizni tushunishingizni tekshiradi. Kodni agent yozgan boʻlishi mumkin, lekin uni tushuntirish sizning zimmangizda.",
      ],
      table: {
        head: ["Savol", "Nima kutiladi", "Javob qayerdan"],
        rows: [
          ["Aynan nimani siz qildingiz, nimani agent?", "Aniq misollar", "Delegatsiya jurnali"],
          ["Nega aynan shunday arxitektura?", "Nega soddaroq emas", "Sxema va pattern tanlovi"],
          [
            "Model xato qilsa nima boʻladi?",
            "Qanday tekshiruv bor va kim qaror qiladi",
            "Xavflar xaritasi",
          ],
          [
            "Natijani qanday tekshirdingiz?",
            "Raqamlar va tanlanma hajmi",
            "Verifikatsiya hisoboti",
          ],
          ["Nima chiqmadi?", "Halol javob", "Xatolar sinflari, cheklovlar"],
        ],
      },
      rule: "Agar sxemangizdagi blokni tushuntira olmasangiz, agentdan uni tushuntirib berishni soʻrang va oʻz soʻzlaringiz bilan yordamsiz qayta aytib bering.",
    },
    {
      h: "2-qadam. Arxitektura va xavfsizlik slaydini tayyorlang",
      figure: {
        kind: "formula",
        title: "«Tuzilishi» slaydi",
        parts: [
          { label: "Uch qatlam", value: "Interfeys, server, baza" },
          { label: "Maʼlumotlar", value: "Qayerda saqlanadi" },
          { label: "Himoya", value: "Kalitlar va shaxsga doir maʼlumotlar" },
          { label: "Nosozlik", value: "Qanday orqaga qaytamiz" },
        ],
      },
      p: [
        "Nima uchun: komissiya nafaqat «nima qiladi», balki «maʼlumotlar qayerda va nosozlikda nima boʻladi» deb ham soʻraydi. Oldindan tayyorlangan bitta slayd bu savollarga xotirjam javob berishga yordam beradi.",
        "Komissiya nafaqat «nima qiladi», balki «maʼlumotlar qayerda va nosozlikda nima boʻladi» deb ham soʻraydi. Bitta slayd tayyorlang: ilovaning uchta qatlami, maʼlumotlar qayerda saqlanadi, kalitlar va shaxsga doir maʼlumotlar qanday himoyalangan, nosozlikda qanday orqaga qaytasiz.",
      ],
      table: {
        head: ["Komissiya savoli", "Kuchli javob"],
        rows: [
          [
            "Foydalanuvchilar maʼlumotlari qayerda saqlanadi?",
            "Qozogʻistondagi provayderning PostgreSQL bazasida; modelga faqat anonimlashtirilgan maʼlumotlar ketadi",
          ],
          [
            "Kalitlar qanday himoyalangan?",
            "Faqat serverda, muhit oʻzgaruvchilarida, xarajatlar limiti bilan",
          ],
          [
            "Model ishlamay qolsa nima boʻladi?",
            "Tushunarli xabar, soʻrovni takrorlash, qolgan funksiyalar ishlayveradi",
          ],
          [
            "Agent kodini xavfsizlik boʻyicha kim tekshirgan?",
            "Men: OWASP Top 10 boʻyicha audit, testlar, delegatsiya jurnali",
          ],
        ],
      },
    },
    {
      h: "3-qadam. Demoni mashq qiling",
      figure: {
        kind: "outcomes",
        title: "Demo paytida nima qilish kerak",
        items: [
          { title: "Ishlayapti", text: "Test maʼlumotlarida bitta ssenariy", tone: "go" },
          {
            title: "Sekin",
            text: "Yuklanayotganda nima boʻlayotganini aytib bering",
            tone: "change",
          },
          { title: "Buzildi", text: "Darhol zaxira yozuvni yoqing", tone: "stop" },
        ],
      },
      p: [
        "Nima uchun: jonli demo har qanday slayddan kuchliroq ishontiradi, lekin faqat ishlasa. Oʻsha texnikada mashq qilish kutilmagan holatlarning koʻpini yoʻqotadi.",
      ],
      list: [
        "Test maʼlumotlarida bitta ishonchli ssenariy. Hamma narsani ketma-ket koʻrsatmang.",
        "Kerakli yorliqlarni oldindan oching va akkauntlarga kirib qoʻying.",
        "Demoni chiqish qiladigan kompyuter va tarmoqda sinab koʻring.",
        "Ekranning zaxira yozuvini tayyor tuting. Biror narsa buzilsa, sahnada tuzatmang, darhol uni yoqing.",
      ],
      example:
        "Keysda demo — bitta yoʻl: oʻqituvchi sintetik yechimni qoʻyadi, „Tahlil qilish“ tugmasini bosadi va iqtibos hamda sababi koʻrsatilgan jadvalni koʻradi. Yorliqlar oldindan ochilgan, 2 daqiqalik ekran yozuvi ish stolida turibdi.",
    },
    {
      h: "4-qadam. Noqulay savollarga javob bering",
      figure: {
        kind: "cards",
        title: "Qiyin savol uchun toʻrtta usul",
        items: [
          { title: "Pauza", text: "Oʻylash uchun ikki soniya", note: "Bu zaiflik emas" },
          {
            title: "Avval mohiyat",
            text: "Bitta ibora bilan javob",
            note: "Tafsilotlar — soʻrashsa",
          },
          {
            title: "«Bilmayman, lekin…»",
            text: "Halol va qanday tekshirishingiz",
            note: "Toʻqib chiqarishdan yaxshiroq",
          },
          { title: "Maʼlumotlar", text: "Bahslashmang, koʻrsating", note: "Slayd yoki hisobot" },
        ],
      },
      p: [
        "Nima uchun: savollarga javoblaringizdan loyihani tushunasizmi-yoʻqmi, shu koʻrinadi. Mashqdagi noqulay savol — sovgʻa: himoyada u sizni kutilmaganda qoldirmaydi.",
        "Guruhdoshingizdan yoki «imtihonchi» promptli modeldan sizga javob bergingiz kelmaydigan 3 ta savol berishni soʻrang. Javoblarni yozib oling va eng zaiflarini yaxshilang.",
      ],
      list: [
        "Nega model bilan oddiy chat emas?",
        "Model sababni notoʻgʻri aniqlasa nima boʻladi?",
        "Oʻquvchilar maʼlumotlari tashqariga chiqmasligiga nega ishonchingiz komil?",
      ],
      rule: "Javobni toʻqib chiqarmang. «Bilmayman, lekin buni mana bunday tekshiraman» degan javob ishonch bilan aytilgan xatodan kuchliroq eshitiladi.",
      example:
        "Keysda «Nega oddiy chat emas?» degan savolga bitta ibora bilan javob beriladi: «Chat oʻqituvchining xatolar xaritasini bilmaydi va oʻquvchilar ismlarini oladi, bizning prototipimiz esa yechimni modelga yuborishdan oldin anonimlashtiradi va sababni faqat xarita boʻyicha qidiradi». Tafsilotlar — arxitektura slaydida.",
    },
    {
      h: "5-qadam. Portfolio yigʻing",
      figure: {
        kind: "route",
        title: "Portfolioga nima qoʻyish kerak",
        items: [
          { title: "Havoladagi prototip", result: "Sinab koʻrish mumkin", tag: "11-dars" },
          { title: "Repozitoriy", result: "Kod va tarix", tag: "7-dars" },
          { title: "Verifikatsiya hisoboti", result: "Sifat isboti", tag: "10-dars" },
          { title: "Delegatsiya jurnali", result: "Sizning hissangiz", tag: "8-dars" },
          { title: "Video-demo", result: "2 daqiqa", tag: "11-dars" },
        ],
      },
      p: [
        "Nima uchun: yarim yildan keyin sizdan «nimalarni qila olasiz?» deb soʻrashadi. Havolalar jamlangan bitta sahifa har qanday hikoyadan yaxshiroq javob beradi.",
        "Repozitoriy, deploy, hisobotlar, video — barchasini bitta sahifaga yigʻing. Bu ish beruvchi yoki akselerator uchun sizning artefaktingiz.",
      ],
    },
  ],
  terms: [
    ["Himoya tuzilmasi", "Muammo → yechimlar → yangilik → demo → tuzilishi → dalillar → xulosalar"],
    ["Zaxira demo", "Nosozlik yuz bersa, ekran yozuvi"],
    ["Slayd qoidasi", "Bitta slayd — bitta fikr"],
    ["Xulosa-sarlavha", "Mavzuni emas, natijani aytadigan slayd sarlavhasi"],
    ["Portfolio", "Loyihaning barcha natijalariga havolalar jamlangan bitta sahifa"],
    [
      "Arxitektura slaydi",
      "Ilova qatlamlari, maʼlumotlar saqlanadigan joy, himoya va nosozlik rejasi",
    ],
  ],
  templates: [
    {
      name: "Himoya rejasi",
      body: "1. Muammo: [kim, qancha yoʻqotadi]\n2. Yechimlar: [analoglar nimani qilmaydi]\n3. Yangilik: [farqi]\n4. Demo: [bitta ssenariy]\n5. Tuzilishi: [sxema, yangilik mexanizmi]\n6. Dalillar: [testlar + aprobatsiya]\n7. Xulosalar: [nima tasdiqlandi, cheklovlar, rejalar]",
    },
    {
      name: "Prompt: imtihonchi",
      body: "Sen qattiqqoʻl komissiya aʼzosisan. Mana mening loyiham: [muammo, sxema, test natijalari]. 10 ta noqulay savol ber: mualliflik hissasi, arxitektura, model xatolari, maʼlumotlar va xulosalar chegaralari haqida. Savollarni bittadan ber, javobimni kut va undagi zaif joylarni ayt.",
    },
  ],
  practice: {
    title: "Mashq",
    minutes: 75,
    steps: [
      "1-qadam. Tuzilma boʻyicha 8–10 ta slayd yigʻing. Har birining sarlavhasi — xulosa. (25 daq)",
      "2-qadam. 10 ta ehtimoliy savolni, jumladan maʼlumotlar va xavfsizlik haqidagi savollarni, qisqa javoblari bilan yozib chiqing. (15 daq)",
      "3-qadam. Taymer va demo bilan mashq qiling: 8 daqiqaga sigʻing. (15 daq)",
      "4-qadam. Guruhdoshingiz sizga 3 ta noqulay savol bersin. (10 daq)",
      "5-qadam. Portfolio sahifasini yigʻing. (10 daq)",
    ],
    deliverable: "Slaydlar + savollar va javoblar roʻyxati + portfolioga havola.",
  },
  homework: [
    "1-qadam. M3 modulidagi aprobatsiyadan keyin uning natijalarini «Dalillar» slaydiga qoʻshing va yana bir marta mashq qiling.",
  ],
  checklist: [
    "Chiqish demo bilan birga 7–10 daqiqaga sigʻadi.",
    "Har bir slaydda bitta fikr, sarlavha esa xulosani aytadi.",
    "Har bir raqamning manbasi koʻrsatilgan.",
    "Zaxira demo yozib olingan va internetsiz ochiladi.",
    "Sxemaning har bir blokini yordamsiz tushuntira olasiz.",
    "Mualliflik hissasi haqidagi savolga jurnaldan misollar bor.",
    "Arxitektura slaydi bor: qatlamlar, maʼlumotlar qayerda saqlanadi, kalitlar himoyasi va nosozlik rejasi.",
  ],
  mistakes: [
    "Slayddagi matnni oʻqib berish.",
    "Bitta ishonchli ssenariy oʻrniga barcha funksiyalarni koʻrsatish.",
    "Kichik tanlanmada «isbotlandi» deyish. «Tendensiya kuzatildi» deb yozing.",
    "Agent yozgan kodni tushuntira olmaslik.",
    "Chiqmagan narsani yashirish. Halol tahlil yuqoriroq baholanadi.",
  ],
  quiz: [
    {
      q: "Jonli demo buzilsa nima qilish kerak?",
      options: ["Uzr soʻrab, tugatish", "Sahnada tuzatish", "Zaxira yozuvni yoqish"],
      correct: 2,
      why: "Zaxira demo aynan shu uchun tayyorlanadi.",
    },
    {
      q: "Qaysi slayd sarlavhasi yaxshiroq?",
      options: [
        "Natijalar",
        "Tekshiruv 43 daqiqadan 28 daqiqaga qisqardi",
        "Aprobatsiyadagi yutuqlarimiz",
      ],
      correct: 1,
      why: "Sarlavha xulosani aytadi, shuning uchun asosiy fikr darhol koʻrinadi.",
    },
    {
      q: "Sizdan soʻrashdi: «Aynan nimani siz qildingiz, nimani agent?» Qanday javob berish kerak?",
      options: [
        "Aniq, delegatsiya jurnaliga tayanib",
        "«Hammasini agent qildi, men faqat ishga tushirdim»",
        "«Hammasini oʻzim yozdim», hatto bu rost boʻlmasa ham",
      ],
      correct: 0,
      why: "Siz vazifa qoʻyuvchi, tekshiruvchi va natija egasisiz. Jurnal buni faktlar bilan koʻrsatadi.",
    },
    {
      q: "Sxemangizdagi blokni tushuntira olmaysiz. Himoyagacha nima qilish kerak?",
      options: [
        "Blokni slayddan olib tashlash",
        "Bu haqda soʻrashmaydi, deb umid qilish",
        "Agentdan tushuntirib berishni soʻrash va oʻz soʻzlaringiz bilan qayta aytib berish",
      ],
      correct: 2,
      why: "Arxitekturani tushunish alohida baholanadi. Blokni slayddan olib tashlash uni tushunish degani emas.",
    },
    {
      q: "Slaydda bir abzas matn bor. Nimani tuzatish kerak?",
      options: [
        "Shriftni kichraytirish",
        "Bitta fikr va yirik raqamni qoldirish",
        "Abzasni ovoz chiqarib oʻqish",
      ],
      correct: 1,
      why: "Slayd sizni tinglashga yordam beradi, chiqishning oʻrnini bosmaydi.",
    },
    {
      q: "Aprobatsiya hali oʻtkazilmagan. «Dalillar» slaydi bilan nima qilish kerak?",
      options: [
        "Test natijalarini koʻrsatish, aprobatsiyani esa himoyadan oldin qoʻshish",
        "Kutilayotgan natijalarni fakt sifatida yozish",
        "Bu slaydni butunlay olib tashlash",
      ],
      correct: 0,
      why: "Kutilayotgan narsani natija sifatida koʻrsatib boʻlmaydi. Slayd maʼlumotlar paydo boʻlganda toʻldiriladi.",
    },
    {
      q: "Komissiya soʻraydi: «Foydalanuvchilar maʼlumotlari qayerda saqlanadi?» Qaysi javob kuchliroq?",
      options: [
        "«Bulutda»",
        "«Qozogʻistondagi provayderning PostgreSQL bazasida, modelga faqat anonimlashtirilgan maʼlumotlar ketadi»",
        "«Bu bilan agent shugʻullangan»",
      ],
      correct: 1,
      why: "Aniq javob tizimingizni va qonun talablarini tushunishingizni koʻrsatadi.",
    },
  ],
};
