import type { Lesson } from "../types";

export const lesson2: Lesson = {
  id: "m3-l2",
  num: 14,
  title: "Halol tahlil va hisobot",
  hours: 2,
  goal: "Maʼlumotlarni moslashtirmasdan tahlil qilish va yangilik haqidagi bayonotni tekshirish.",
  outcome: "Aprobatsiya hisoboti (15 ball, 14-hafta).",
  theory: [
    {
      h: "Bu dars nima uchun: nega moslashtirilgan natija yomon natijadan ham yomonroq",
      figure: {
        kind: "contrast",
        title: "Moslashtirish va halol tahlil",
        bad: "Moslashtirish",
        good: "Halol tahlil",
        rows: [
          ["Noqulay ishtirokchini olib tashlash", "Faqat protokol qoidasi boʻyicha istisno qilish"],
          ["Metrikani omadlisiga almashtirish", "Protokoldagi asosiy metrikani qoldirish"],
          ["Faqat oʻrtachani koʻrsatish", "Oʻrtacha, tarqoqlik va yaxshilanganlar soni"],
          ["«Isbotlandi»", "«Tendensiya kuzatildi (n = 12)»"],
        ],
      },
      p: [
        "Maʼlumotlar yigʻildi. Loyihaning eng xavfli lahzasi — hozir: natija deyarli hech qachon umid bilan mos kelmaydi va uni «tuzatish» vasvasasi paydo boʻladi. Keysda maqsad 26 daqiqa edi, natija esa 28 daqiqa chiqdi.",
        "Dars maʼlumotlarni halol oʻqish haqida: hisoblash, aprobatsiyadan oldin yozib qoʻygan mezoningiz bilan solishtirish, muvaffaqiyatsizliklarni tushuntirish va maʼlumotlardan kengroq boʻlmagan xulosa yozish. Halol qisman natija chiroyli va moslashtirilgan natijadan yuqoriroq baholanadi.",
      ],
      rule: "Hukmni maʼlumotlardan keyingi kayfiyatingiz emas, maʼlumotlardan oldin yozilgan qoida chiqaradi.",
      example:
        "2018-yilda ovqatlanish xulq-atvori boʻyicha tadqiqotlari bilan mashhur professor Brayan Vansink Kornell universitetidan ketdi. Uning laboratoriyasi «qiziqarli» natija topilmaguncha tahlil variantlarini saralab chiqqani maʼlum boʻldi. Uning oʻndan ortiq maqolasi qaytarib olindi, garchi ulardagi birorta raqam ham butunlay oʻylab topilmagan boʻlsa ham — maʼlumotlar shunchaki xulosaga moslashtirilgan edi.",
    },
    {
      h: "Tarqoqlik, hukm va ehtiyotkor ifoda nima",
      figure: {
        kind: "formula",
        title: "Hisobot nimalardan iborat",
        parts: [
          { label: "Jadval", value: "Kodlar ostidagi 12 ishtirokchi" },
          { label: "Hisob-kitoblar", value: "43 → 28 daqiqa" },
          { label: "Hukm", value: "Qisman samara" },
          { label: "Sabablar", value: "Intervyu mavzulari" },
          { label: "Yangilik", value: "Qismlarga boʻlib tekshirish" },
        ],
      },
      p: [
        "Darsning yangi soʻzlari bitta savolga javob beradi: maʼlumotlar aslida nimani koʻrsatdi va bunga qanchalik ishonish mumkin.",
      ],
      table: {
        head: ["Tushuncha", "Oddiy soʻzlar bilan", "Nima uchun kerak"],
        rows: [
          [
            "Tarqoqlik",
            "Oʻrtacha yonidagi minimum va maksimum",
            "Tarqoqliksiz oʻrtacha muvaffaqiyatsizliklarni yashiradi",
          ],
          [
            "Foizdagi oʻzgarish",
            "(oldin − keyin) / oldin × 100",
            "Samaraning solishtirsa boʻladigan miqyosi",
          ],
          [
            "Hukm",
            "Tasdiqlandi, qisman samara yoki rad etildi",
            "Oldindan yozilgan qoida boʻyicha xulosa",
          ],
          ["Himoya metrikasi", "Yomonlashmasligi kerak boʻlgan narsa", "Yon zararsiz muvaffaqiyat"],
          [
            "Izlanish topilmasi",
            "Protokoldan tashqari natija",
            "Foydali, lekin alohida tekshiriladi",
          ],
          [
            "Ehtiyotkor ifoda",
            "Kichik tanlanmada «tendensiya kuzatildi»",
            "Maʼlumotlardan kengroq boʻlmagan xulosa",
          ],
          [
            "Cheklovlar",
            "Xulosani umumlashtirishga nima xalaqit beradi",
            "Unga qanchalik ishonish mumkinligini koʻrsatadi",
          ],
        ],
      },
    },
    {
      h: "Nimadan boshlash kerak: darsning 5 qadami",
      figure: {
        kind: "route",
        title: "Dars yoʻnalishi",
        items: [
          {
            title: "Maʼlumotlar jadvali",
            result: "Barcha ishtirokchilar kodlar ostida",
            tag: "10 daq",
          },
          { title: "Hisob-kitoblar", result: "Oʻrtacha, tarqoqlik, %", tag: "10 daq" },
          { title: "Hukm", result: "Rad etish mezoni boʻyicha", tag: "5 daq" },
          { title: "Intervyular", result: "Mavzular va muvaffaqiyatsizliklar", tag: "15 daq" },
          { title: "Yangilik va hisobot", result: "Boshlangan hisobot", tag: "20 daq" },
        ],
      },
      p: [
        "Bu darsda yigʻilgan maʼlumotlarni aprobatsiya hisobotiga aylantirasiz. Butun yoʻl — 5 qadam.",
      ],
      table: {
        head: ["Qadam", "Nima qilasiz", "Vaqt", "Nima olasiz"],
        rows: [
          ["1", "Maʼlumotlarni jadvalga jamlaysiz", "10 daqiqa", "Kodlar ostidagi jadval"],
          [
            "2",
            "Oʻrtacha, tarqoqlik, oʻzgarish va yaxshilanganlar sonini hisoblaysiz",
            "10 daqiqa",
            "Hisob-kitoblar",
          ],
          ["3", "Rad etish mezoni va himoya metrikalari bilan solishtirasiz", "5 daqiqa", "Hukm"],
          [
            "4",
            "Intervyular va muvaffaqiyatsiz holatlarni tahlil qilasiz",
            "15 daqiqa",
            "Iqtiboslar bilan mavzular",
          ],
          [
            "5",
            "Yangilikni qismlarga boʻlib tekshirasiz va hisobotni boshlaysiz",
            "20 daqiqa",
            "Boshlangan hisobot",
          ],
        ],
      },
      rule: "Hisobot 14-haftada topshiriladi va 15 ball keltiradi. Uning asosiy raqamlari keyin «Dalillar» slaydiga va M4 modulidagi maqolaga oʻtadi.",
    },
    {
      h: "1-qadam. Maʼlumotlarni jadvalga jamlang",
      figure: {
        kind: "formula",
        title: "Jadvalning bitta qatori — bitta ishtirokchi",
        parts: [
          { label: "Kod", value: "I1" },
          { label: "Tartib", value: "Avval yordamchi bilan" },
          { label: "Usiz", value: "40 daq" },
          { label: "Yordamchi bilan", value: "27 daq" },
          { label: "Farq", value: "13 daq" },
        ],
      },
      p: [
        "Nima uchun: jadval — barcha hisob-kitoblar uchun yagona haqiqat manbai. Har bir qator — kod ostidagi ishtirokchi. Quyida oʻquv keysining maʼlumotlari: bitta ishlar toʻplamiga ketgan vaqt, daqiqalarda.",
      ],
      table: {
        head: ["Ishtirokchi", "Yordamchisiz", "Yordamchi bilan", "Farq"],
        rows: [
          ["I1", "40", "27", "13"],
          ["I2", "37", "25", "12"],
          ["I3", "50", "29", "21"],
          ["I4", "44", "27", "17"],
          ["I5", "35", "38", "−3"],
          ["I6", "48", "26", "22"],
          ["I7", "43", "30", "13"],
          ["I8", "39", "24", "15"],
          ["I9", "53", "33", "20"],
          ["I10", "36", "26", "10"],
          ["I11", "47", "27", "20"],
          ["I12", "44", "24", "20"],
          ["Oʻrtacha", "43", "28", "15"],
        ],
      },
      rule: "Jadvalda barcha ishtirokchilar qoladi. Faqat protokoldagi qoida boʻyicha istisno qilish mumkin va istisno qilingan ishtirokchi sababi bilan koʻrsatiladi.",
    },
    {
      h: "1-qadam. Maʼlumotlarni moslashtirmang",
      figure: {
        kind: "outcomes",
        title: "Noqulay ishtirokchi bilan nima qilish kerak",
        items: [
          {
            title: "Qoldirish",
            text: "I5 yordamchi bilan sekinroq ishladi — bu maʼlumot",
            tone: "go",
          },
          {
            title: "Qoida boʻyicha istisno qilish",
            text: "Faqat protokolda shunday yozilgan boʻlsa",
            tone: "change",
          },
          {
            title: "Jimgina oʻchirish",
            text: "Bu soxtalashtirish va bahodan ayrilish",
            tone: "stop",
          },
        ],
      },
      p: [
        "Nima uchun: maʼlumotlarni soxtalashtirish — akademik etikani buzish va bahodan ayrilishning asosiy yoʻli. Baʼzan u zararsiz koʻrinadi.",
      ],
      table: {
        head: ["Vasvasa", "Qanday qilish toʻgʻri"],
        rows: [
          [
            "Hammasini yomonlashtirgan ishtirokchini olib tashlash",
            "Faqat protokoldagi qoida boʻyicha istisno qilish va bu haqda xabar berish",
          ],
          [
            "Asosiy metrikani omadliroq metrikaga almashtirish",
            "Protokoldagi asosiy metrikani qoldirish, yangi topilmani izlanish topilmasi deb belgilash",
          ],
          ["Faqat oʻrtachani koʻrsatish", "Oʻrtacha, tarqoqlik va yaxshilanganlar soni"],
          [
            "Faqat maqtov iqtiboslarini olish",
            "Tanqidni ham, muvaffaqiyatsiz holatlarni ham keltirish",
          ],
          [
            "SIdan natijalarni «yaxshilash»ni soʻrash",
            "SI hisoblash va zaif joylarni topishga yordam beradi, lekin maʼlumotlar oʻzgarmaydi",
          ],
        ],
      },
    },
    {
      h: "2-qadam. Oʻrtacha, tarqoqlik va yaxshilanganlar sonini hisoblang",
      figure: {
        kind: "equation",
        title: "Keysdagi oʻzgarish",
        items: [
          { value: "(43 − 28)", label: "daqiqa tejaldi" },
          { value: "43", label: "«oldin»ga boʻlamiz" },
          { value: "35%", label: "oʻrtacha tezroq" },
        ],
        ops: ["÷", "="],
      },
      p: [
        "Nima uchun: oʻrtacha umuman nima boʻlganini, tarqoqlik turli odamlarda qanchalik turlicha boʻlganini, yaxshilanganlar soni esa nechta odamda umuman ishlaganini aytadi.",
      ],
      list: [
        "Oʻrtacha: qiymatlar yigʻindisi / ishtirokchilar soni.",
        "Tarqoqlik: minimum va maksimum. Tarqoqliksiz oʻrtacha muvaffaqiyatsizliklarni yashiradi.",
        "Foizdagi oʻzgarish: (oldin − keyin) / oldin × 100.",
        "Nechta ishtirokchi natijasini yaxshiladi, nechtasi yoʻq.",
      ],
      rule: "Oʻrtachani tarqoqlik va yaxshilanganlar soni bilan birga koʻrsating. Agar maqola tayyorlayotgan boʻlsangiz (M4), statistik test qoʻshing: «oldin / keyin» juftliklari uchun odatda juftlangan t-mezon yoki Vilkokson mezoni olinadi.",
      example:
        "Yordamchisiz 43 daqiqa (35–53), yordamchi bilan 28 daqiqa (24–38). Oʻzgarish: (43 − 28) / 43 = 35%. 12 ishtirokchidan 11 tasi tezroq ishladi.",
    },
    {
      h: "2-qadam. Agar sinflarni solishtirsangiz: oʻsishni hisoblang",
      figure: {
        kind: "equation",
        title: "Keysning oʻquvchilar uchun varianti",
        items: [
          { value: "+17", label: "7-A oʻsishi: 54 → 71%" },
          { value: "+8", label: "7-B oʻsishi: 52 → 60%" },
          { value: "+9", label: "foiz punkti prototip foydasiga" },
        ],
        ops: ["−", "="],
      },
      p: [
        "Nima uchun: sinflar boshida deyarli hech qachon teng boʻlmaydi. Yakuniy ballarni solishtirish adolatsiz — kuchli sinf prototipsiz ham yutadi. Oʻsish solishtiriladi: har bir sinf kirish testidan yakuniy testgacha qanchalik oʻsgani.",
      ],
      table: {
        head: ["Sinf", "Kirish testi", "Yakuniy test", "Oʻsish"],
        rows: [
          ["7-A, prototip bilan (n = 25)", "54%", "71%", "+17"],
          ["7-B, prototipsiz (n = 24)", "52%", "60%", "+8"],
          ["Oʻsishlar farqi", "", "", "+9 foiz punkti"],
        ],
      },
      rule: "Bitta sinfga qarshi bitta sinf — bu tasodifiy taqsimlash emas. Xulosada «bitta sinfda kattaroq oʻsish kuzatildi» deb yozing va cheklovlarni ayting: boshqa tarkib, dars vaqti, tashqi voqealar.",
    },
    {
      h: "3-qadam. Natijani rad etish mezoni bilan solishtiring",
      figure: {
        kind: "outcomes",
        title: "Muammo pasportidagi qoida",
        items: [
          {
            title: "Tasdiqlandi",
            text: "26 daqiqa yoki kamroq, oʻtkazib yuborishlar 13% dan oshmaydi",
            tone: "go",
          },
          { title: "Qisman samara", text: "26 dan 34 daqiqagacha — keys: 28", tone: "change" },
          {
            title: "Rad etildi",
            text: "34 daqiqadan koʻp yoki oʻtkazib yuborishlar 13% dan koʻp",
            tone: "stop",
          },
        ],
      },
      p: [
        "Nima uchun: hukmni kayfiyatingiz emas, protokoldagi qoida belgilaydi. Himoya metrikalari asosiy metrika bilan teng tekshiriladi: biror narsani buzgan muvaffaqiyat — muvaffaqiyat emas.",
      ],
      table: {
        head: ["Metrika", "Yordamchisiz", "Yordamchi bilan", "Maqsad", "Natija"],
        rows: [
          [
            "Toʻplamga vaqt (asosiy)",
            "43 daq (35–53)",
            "28 daq (24–38)",
            "≤ 26 daq",
            "Maqsadga erishilmadi, 34 chegarasidan oshmadi",
          ],
          [
            "Oʻtkazib yuborilgan xato sabablari (himoya)",
            "13% (60 tadan 8 tasi)",
            "10% (60 tadan 6 tasi)",
            "≤ 13%",
            "Bajarildi",
          ],
          ["Soʻrovlardagi ismlar va sinflar (himoya)", "—", "0 holat", "0 holat", "Bajarildi"],
          [
            "Eslatmasiz yana foydalanishdi",
            "—",
            "58% (12 tadan 7 tasi)",
            "≥ 60%",
            "Maqsaddan biroz past",
          ],
          [
            "Toʻplamni tahlil qilish narxi",
            "≈ 3 600 ₸",
            "≈ 2 400 ₸",
            "≤ 2 300 ₸",
            "Maqsaddan biroz yuqori",
          ],
        ],
      },
      example:
        "M1 modulidagi qoida boʻyicha hukm: qisman samara. Maqsadga erishilmadi, lekin gipoteza rad etilmadi, chunki vaqt 34 daqiqadan oshmadi, oʻtkazib yuborishlar esa 13% dan koʻp emas.",
    },
    {
      h: "4-qadam. Intervyular va muvaffaqiyatsizliklarni tahlil qiling",
      figure: {
        kind: "bars",
        title: "Keysdagi intervyu mavzulari, ishtirokchilar % i",
        groups: [
          {
            label: "12 oʻqituvchidan tilga oldi",
            bars: [
              { label: "Iqtiboslar tekshiruvni tezlashtiradi", value: 75, accent: true },
              { label: "Soxta xavotirlar gʻashga tegadi", value: 42 },
              { label: "Jadvalga ishonch yoʻq", value: 25, accent: true },
            ],
          },
        ],
      },
      p: [
        "Nima uchun: intervyular hisobotni bezamaydi, raqamlarni tushuntiradi. Tartib oddiy: iqtiboslarni yozib chiqing → oʻxshashlarini guruhlang → mavzuni nomlang → u nechta odamda uchrashini hisoblang → boshqacha oʻylaydiganlarni toping.",
      ],
      table: {
        head: ["Mavzu", "Nechta odam tilga oldi", "Iqtibos"],
        rows: [
          [
            "Iqtiboslar tekshiruvni tezlashtiradi",
            "12 tadan 9 tasi",
            "«Qatorni qidirmayman: qayerda buzilganini darhol koʻraman»",
          ],
          [
            "Soxta xavotirlar gʻashga tegadi",
            "12 tadan 5 tasi",
            "«Belgilarning bir qismini behuda koʻrib chiqishga toʻgʻri keldi»",
          ],
          [
            "Jadvalga ishonch yoʻq",
            "12 tadan 3 tasi",
            "«Men jadvalga ishonmadim va hammasini qaytadan tekshirdim» (I5)",
          ],
        ],
      },
      rule: "Muvaffaqiyatsizliklarni alohida tahlil qiling. I5 yordamchi bilan sekinroq ishladi va uning iqtibosi nega 26 daqiqaga yetib boʻlmaganini tushuntiradi: oʻqituvchilar baribir yechimlarni qayta oʻqiydi.",
    },
    {
      h: "5-qadam. Yangilik haqidagi bayonotni qismlarga boʻlib tekshiring",
      figure: {
        kind: "matrix",
        title: "Keysning yangilik haqidagi bayonoti",
        head: ["Bayonot qismi", "Prototip", "Umumiy SI-chat"],
        rows: [
          { name: "Xatolar xaritasi boʻyicha xato sababi", cells: ["+", "±"] },
          { name: "Tashqariga faqat anonimlashtirilgan matn", cells: ["+", "−"] },
          { name: "Tahlil vaqtini qisqartiradi", cells: ["±", "?"] },
        ],
        legend:
          "+ tasdiqlandi · ± qisman · − yoʻq · ? tekshirilmagan. Umumiy SI-chat oʻsha ishlarda sinab koʻrildi: Recall 90% ga qarshi 63%.",
      },
      p: [
        "Nima uchun: yangilik haqidagi bayonot qismlardan iborat va har biri alohida tasdiqlanishi mumkin edi. Oʻsha topshiriqlarda matritsadagi eng yaqin analogni sinab koʻrish qulay.",
      ],
      table: {
        head: ["Bayonot qismi", "Qanday tekshirildi", "Natija"],
        rows: [
          [
            "Xatolar xaritasi boʻyicha xato sababini aniqlaydi",
            "Oʻsha ishlarda umumiy SI-chat: Recall 90% ga qarshi 63%",
            "Tasdiqlandi",
          ],
          [
            "Faqat anonimlashtirilgan matnni uzatadi",
            "Soʻrovlar jurnali: ismlar va sinflar bilan 0 ta holat",
            "Tasdiqlandi",
          ],
          [
            "Tahlil vaqtini qisqartiradi",
            "43 daqiqadan 28 daqiqaga, 26 daqiqalik maqsadga erishilmadi",
            "Qisman",
          ],
        ],
      },
      rule: "Agar faqat bir qismi tasdiqlangan boʻlsa, butunlay «yangilik tasdiqlandi» deb yozmang. Aynan nima tasdiqlanganini ayting.",
    },
    {
      h: "5-qadam. Xulosani maʼlumotlardan kengroq yozmang",
      figure: {
        kind: "contrast",
        title: "Ehtiyotkor ifodalar",
        bad: "Mumkin emas",
        good: "Mumkin",
        rows: [
          [
            "Yordamchi ishni 35% ga tezlashtirishi isbotlandi",
            "Vaqtning 35% ga qisqarishi tendensiyasi kuzatildi (n = 12)",
          ],
          [
            "Oʻqituvchilar prototipdan mamnun",
            "12 tadan 9 tasi iqtiboslar foydasini qayd etdi, 3 tasi jadvalga ishonmadi",
          ],
          ["Prototip joriy etishga tayyor", "Sintetik ishlarda bitta mashgʻulotda qisman samara"],
        ],
      },
      p: [
        "Nima uchun: 10–20 kishilik tanlanmada siz tabiat qonunini emas, tendensiyani koʻrasiz. Komissiya va maqola taqrizchisi birinchi navbatda xulosa maʼlumotlardan kengroq emasmi, shuni tekshiradi.",
      ],
      example:
        "«Tahlil vaqtining 43 daqiqadan 28 daqiqaga qisqarishi tendensiyasi kuzatildi (n = 12, 11 ishtirokchi tezroq ishladi). 26 daqiqalik maqsadga erishilmadi, rad etish chegarasidan oshilmadi. Tanlanma kichik, maʼlumotlar sintetik, mashgʻulot bitta».",
    },
    {
      h: "5-qadam. Cheklovlar va keyingi qadamni ayting",
      figure: {
        kind: "cards",
        title: "Keys cheklovlari",
        items: [
          { title: "Tanlanma", text: "3 maktabdan 12 oʻqituvchi", note: "Tendensiya, qonun emas" },
          {
            title: "Tanlash",
            text: "15 ta taklif qilingandan 12 tasi keldi",
            note: "Rad javoblari yozilgan",
          },
          {
            title: "Qisqalik",
            text: "Bitta mashgʻulot",
            note: "Yangilik samarasi boʻlishi mumkin",
          },
          { title: "Maʼlumotlar", text: "Sintetik yechimlar", note: "Haqiqiy sinf emas" },
        ],
      },
      p: [
        "Nima uchun: cheklovlar xulosaga qanchalik ishonish mumkinligini koʻrsatadi. Halol aytilgan cheklov ishni zaiflashtirmaydi, kuchaytiradi: uni baribir topishadi, lekin unda sizga qarshi ishlatishadi.",
      ],
      table: {
        head: ["Natija", "Keyin nima"],
        rows: [
          ["Gipoteza tasdiqlandi", "Koʻproq odamda va real ishda tekshirish"],
          ["Qisman samara", "Uzilishning asosiy sababini topish, tuzatish, takrorlash"],
          [
            "Gipoteza rad etildi",
            "Nima notoʻgʻriligini tushunish: muammo, mexanizm yoki amalga oshirish. Bu halol natija",
          ],
        ],
      },
      example:
        "Keysda uzilishning asosiy sababi — ishonchsizlik. Keyingi qadam: yechimning qaysi qadamlari va nega tekshirilganini koʻrsatish, keyin oʻlchovni takrorlash.",
    },
    {
      h: "Mahsulot metrikalari",
      p: [
        "Ular hisobot uchun majburiy emas, lekin startap yoʻnalishida (M5) asqatadi: aprobatsiyadan keyin prototipdan qanday foydalanilishini koʻrsatadi.",
      ],
      table: {
        head: ["Metrika", "Nimani koʻrsatadi", "Oʻquv keysida"],
        rows: [
          [
            "KPI",
            "Mahsulot muvaffaqiyatining asosiy koʻrsatkichi",
            "Bir haftada tahlil qilingan toʻplamlar",
          ],
          [
            "Voronka",
            "Odamlar qaysi qadamda ketib qoladi",
            "Ochdi → yukladi → jadvalni oxirigacha oʻqidi",
          ],
          ["Ushlab qolish", "Kim yana qaytib keldi", "Bir haftadan keyin 12 tadan 7 tasi"],
          ["Hodisalar", "Qaysi harakatlar jurnalga yoziladi", "Yuklash, iqtibosni koʻrish"],
          [
            "Qayta aloqa",
            "Foydalanuvchilar oʻzlari nima deydi",
            "Tahlil yonidagi «foydali / foydasiz» tugmasi",
          ],
        ],
      },
    },
  ],
  terms: [
    ["Halol tahlil", "Asosiy holat, oʻrtachalar va tarqoqlik, cheklovlar va muvaffaqiyatsizliklar"],
    ["Tarqoqlik", "Minimum va maksimum yoki standart ogʻish"],
    ["Hukm", "Tasdiqlandi, qisman samara yoki rad etildi — oldindan yozilgan mezon boʻyicha"],
    ["Ehtiyotkor ifoda", "Kichik tanlanmada «tendensiya kuzatildi»"],
    ["Izlanish topilmasi", "Protokoldan tashqari natija; alohida tekshiruvni talab qiladi"],
    ["Soxtalashtirish", "Etikani buzish — bahodan ayrilish"],
    [
      "Cheklovlar",
      "Xulosani umumlashtirishga nima xalaqit beradi: tanlanma, tanlash, qisqalik, maʼlumotlar",
    ],
    ["Voronka", "Foydalanuvchi qadamlari va keyingisiga yetib boradiganlar ulushi"],
    ["Ushlab qolish", "Qaytib kelgan foydalanuvchilar ulushi"],
    ["Oʻsish", "Sinfning yakuniy va kirish natijalari orasidagi farq"],
  ],
  templates: [
    {
      name: "Aprobatsiya hisoboti",
      body: "1. Maqsad va gipoteza: [Muammo pasportidan, rad etish mezoni bilan]\n2. Metodika: [sxema, ishtirokchilar, topshiriqlar, rad javoblari]\n3. Natijalar: [maʼlumotlar jadvali, oʻrtacha, tarqoqlik, yaxshilanganlar soni]\n4. Tahlil: [mezon bilan solishtirish, intervyu mavzulari, muvaffaqiyatsizliklar]\n5. Yangilik haqidagi bayonotni tekshirish: [qismlarga boʻlib]\n6. Cheklovlar: [tanlanma, tanlash, qisqalik, maʼlumotlar]\n7. Xulosalar va keyingi qadamlar: [hukm, nimani oʻzgartirish kerak]",
    },
    {
      name: "Jadval uchun formulalar",
      body: 'Oʻrtacha: =AVERAGE(B2:B13)\nMinimum va maksimum: =MIN(B2:B13) va =MAX(B2:B13)\nOʻzgarish: =(B14-C14)/B14\nYaxshilanganlar soni: =COUNTIF(D2:D13,">0")\nRus tilidagi interfeysda: СРЗНАЧ, МИН, МАКС, СЧЁТЕСЛИ',
    },
    {
      name: "Yangilik haqidagi bayonotni tekshirish",
      body: "Bayonot qismi | Qanday tekshirildi | Natija | Tasdiqlandi: ha / qisman / yoʻq",
    },
    {
      name: "Prompt: xulosalarni tekshirish",
      body: "Mana aprobatsiyaning anonimlashtirilgan maʼlumotlari: [jadval]. Mana rad etish mezoni: [mezon]. Mana mening xulosalarim: [xulosalar].\nOʻrtacha qiymatlar va foizlarni qayta hisobla. Xulosa qayerda maʼlumotlardan kengroq ekanini, natijani yana nima tushuntirishi mumkinligini va qaysi ifodalarni yumshatish kerakligini koʻrsat. Bu yerda yoʻq maʼlumotlarni qoʻshma.",
    },
  ],
  practice: {
    title: "Tahlil va hisobot",
    minutes: 60,
    steps: [
      "1-qadam. Maʼlumotlarni jadvalga jamlang: ishtirokchi × metrika × prototipsiz / prototip bilan. (10 daq)",
      "2-qadam. Oʻrtachalar, tarqoqlik, foizdagi oʻzgarish va yaxshilanganlar sonini hisoblang. (10 daq)",
      "3-qadam. Rad etish mezoni bilan solishtiring va hukmni yozing: tasdiqlandi, qisman samara yoki rad etildi. (5 daq)",
      "4-qadam. Intervyularni tahlil qiling: mavzular, sabablar haqida 3 ta iqtibos, muvaffaqiyatsiz holatlar alohida. (15 daq)",
      "5-qadam. Yangilik haqidagi bayonotni qismlarga boʻlib tekshiring: farq tasdiqlandimi? (5 daq)",
      "5-qadam. Hisobotni shablon boʻyicha boshlang: metodika, natijalar, hukm. (15 daq)",
    ],
    deliverable:
      "Hisob-kitoblar bilan maʼlumotlar jadvali, hukm, intervyu mavzulari va boshlangan hisobot.",
  },
  homework: [
    "5-qadam. 2–4 sahifalik hisobotni yozib tugating. Topshirish — 14-hafta.",
    "5-qadam. Asosiy natijalarni himoya uchun «Dalillar» slaydiga oʻtkazing.",
  ],
  checklist: [
    "Jadvalda barcha ishtirokchilar kodlar ostida, istisno qilinganlar esa sababi bilan koʻrsatilgan.",
    "Oʻrtacha yonida tarqoqlik va yaxshilanganlar soni koʻrsatilgan.",
    "Hukm aprobatsiyadan oldin yozilgan rad etish mezonidan kelib chiqadi.",
    "Himoya metrikalari asosiy metrika bilan teng tekshirilgan.",
    "Muvaffaqiyatsiz holatlar va tanqid alohida tahlil qilingan.",
    "Yangilik haqidagi bayonot qismlarga boʻlib tekshirilgan.",
    "Ifodalar maʼlumotlardan kengroq emas, cheklovlar aytilgan.",
  ],
  mistakes: [
    "Faqat oʻrtachani koʻrsatish. Muvaffaqiyatsizliklar yoʻqoladi, ular esa eng koʻp narsani tushuntiradi.",
    "Noqulay ishtirokchini protokoldagi qoidasiz oʻchirish.",
    "10–20 kishilik tanlanmada «isbotlandi» deb yozish.",
    "Faqat maqtov iqtiboslarini tanlash.",
    "Himoya metrikalariga qaramasdan asosiy metrika boʻyicha muvaffaqiyat eʼlon qilish.",
    "Bayonotning har bir qismini tekshirmasdan «yangilik tasdiqlandi» deb yozish.",
  ],
  quiz: [
    {
      q: "12 ishtirokchi, vaqt 30% ga qisqardi. Qanday yozish kerak?",
      options: [
        "30% ga qisqarish isbotlandi",
        "Agent ishni doim 1,5 baravar tezlashtiradi",
        "Vaqtning taxminan 30% ga qisqarishi tendensiyasi kuzatildi",
      ],
      correct: 2,
      why: "Kichik tanlanma umumlashtirishga haq bermaydi.",
    },
    {
      q: "Oʻrtacha 40 daqiqa edi, 30 daqiqa boʻldi. Oʻzgarish nechaga teng?",
      options: ["25%", "10%", "33%"],
      correct: 0,
      why: "(40 − 30) / 40 = 25%. «Oldin» qiymatiga boʻlamiz.",
    },
    {
      q: "Maqsad 26 daqiqa, rad etish chegarasi 34, natija 28, oʻtkazib yuborishlar meʼyorda. Hukm qanday?",
      options: [
        "Gipoteza tasdiqlandi",
        "Gipoteza rad etildi",
        "Qisman samara: maqsadga erishilmadi, lekin gipoteza rad etilmadi",
      ],
      correct: 2,
      why: "Natija maqsad va chegara orasida. Aynan shu qoida oldindan yozilgan.",
    },
    {
      q: "Bitta ishtirokchi prototip bilan sekinroq ishladi. Nima qilish kerak?",
      options: [
        "Istisno qilish: u oʻrtachani buzadi",
        "Maʼlumotlarda qoldirish va sababini aniqlash",
        "Oʻrtachada hisobga olish, lekin tilga olmaslik",
      ],
      correct: 1,
      why: "Muvaffaqiyatsizliklar koʻpincha natijani eng yaxshi tushuntiradi. Faqat protokoldagi qoida boʻyicha istisno qilish mumkin.",
    },
    {
      q: "Raqamlar bor ekan, intervyu nima uchun kerak?",
      options: [
        "Raqamlar nima boʻlganini koʻrsatadi, intervyular esa nega shunday boʻlganini tushuntiradi",
        "Hisobot uchun maqtov yigʻish uchun",
        "Vaqt oʻlchovlari oʻrnini bosish uchun",
      ],
      correct: 0,
      why: "Sabablarsiz nimani tuzatish kerakligi va raqamga ishonish mumkinmi, noaniq.",
    },
    {
      q: "Maʼlumotlarda protokolda boʻlmagan qiziqarli samarani payqadingiz. Uni qanday tasvirlash kerak?",
      options: [
        "Ishning asosiy natijasi sifatida",
        "Hech qanday: bu protokolni buzadi",
        "Alohida tekshirish kerak boʻlgan izlanish topilmasi sifatida",
      ],
      correct: 2,
      why: "Topilma foydali, lekin uni oldindan eʼlon qilingan tekshiruv sifatida koʻrsatib boʻlmaydi.",
    },
    {
      q: "Cheklovlar boʻlimida nima boʻlishi kerak?",
      options: [
        "Faqat boshqa odamlarga bogʻliq narsalar",
        "Tanlanma hajmi, ishtirokchilarni tanlash, qisqalik, yangilik samarasi",
        "Hech narsa: bu ishni zaiflashtiradi",
      ],
      correct: 1,
      why: "Aytilgan cheklovlar xulosaga qanchalik ishonish mumkinligini koʻrsatadi.",
    },
  ],
};
