import type { Lesson } from "../types";

export const lesson3: Lesson = {
  id: "m5-l3",
  num: 18,
  title: "Tijoratlashtirish, ishga tushirish va 90 kunlik reja",
  hours: 2,
  goal: "Modeldan harakatga oʻtish: tijoratlashtirish, huquqlar, ariza, demo, reja.",
  outcome:
    "Loyihani Qozogʻistondagi tijoratlashtirish mezonlari boʻyicha baholash, huquqlar reyestri, ariza pasporti va toʻxtash mezonlari bilan 90 kunlik reja.",
  theory: [
    {
      h: "Bu dars nima uchun: nega prototipdan bozorgacha reja kerak",
      figure: {
        kind: "stages",
        title: "Keys texnologiyasining tayyorlik darajasi",
        here: "Keys hozir",
        current: 2,
        items: [
          { title: "TRL 1–2", text: "Gʻoya va konsepsiya" },
          { title: "TRL 3–5", text: "Maket va MVP" },
          { title: "TRL 6", text: "Prototip aprobatsiyadan oʻtdi" },
          { title: "TRL 7", text: "Mijozda pilot" },
          { title: "TRL 8–9", text: "Mijozlardagi mahsulot" },
        ],
      },
      p: [
        "Model hisoblandi, pitch yigʻildi. Endi natija bozorga aynan qanday chiqishini hal qilish kerak: litsenziya, startap yoki joriy etish, huquqlar kimga tegishli, qaysi qoʻllab-quvvatlash dasturlari mos keladi va keyingi 90 kunda nima qilish kerak.",
        "Quyida 2026-yil noyabr holatiga koʻra Qozogʻiston meʼyorlari keltirilgan. Bu yuridik maslahat emas, moʻljal: dasturlar shartlari oʻzgaradi, har birini rasmiy sahifa bilan solishtiring.",
      ],
      rule: "Tayyorlik darajasini oshirib koʻrsatmang: u ekspertizada tekshiriladi. Nashrlar, muhofaza hujjatlari va hujjatlar tasdiq boʻlib xizmat qiladi.",
      example:
        "TRL shkalasini 1970-yillarda NASA laboratoriyada ishlaydigan texnologiyani parvozga yuborish mumkin boʻlganidan farqlash uchun oʻylab topgan. Endi u boʻyicha butun dunyoda, jumladan Qozogʻistonda ham loyihalar va grantlar baholanadi.",
    },
    {
      h: "Tijoratlashtirish, TRL, huquqlar reyestri va ariza pasporti nima",
      figure: {
        kind: "formula",
        title: "Ishga tushirish pasporti",
        parts: [
          { label: "Yoʻl", value: "Litsenziya, startap, joriy etish" },
          { label: "TRL", value: "Tasdiq bilan" },
          { label: "Mezonlar", value: "1 dan 9 gacha 8 ta baho" },
          { label: "Huquqlar", value: "Reyestr" },
          { label: "Reja", value: "Toʻxtash sharti bilan 90 kun" },
        ],
      },
      p: [
        "Darsning yangi soʻzlari bitta savolga javob beradi: natija bozorga qonuniy va real chiqishi uchun nimani hal qilish va rasmiylashtirish kerak.",
      ],
      table: {
        head: ["Tushuncha", "Oddiy soʻzlar bilan", "Nima uchun kerak"],
        rows: [
          [
            "Tijoratlashtirish",
            "Daromad olish maqsadida ilmiy natijalarni bozorga chiqarish uchun qoʻllash",
            "Bozorga chiqish yoʻlini tanlash",
          ],
          [
            "TRL",
            "Texnologiya tayyorlik darajasi, 1 dan 9 gacha shkala",
            "Grantlar va ekspertizalar talabi",
          ],
          [
            "Tijoratlashtirish markazi",
            "Bu bilan shugʻullanadigan universitet boʻlinmasi",
            "Huquqlar haqidagi savollar bilan birinchi manzil",
          ],
          [
            "Huquqlar reyestri",
            "Nima sizniki, nima begona va qaysi asosda",
            "Uni hamkor ham, dastur ham soʻraydi",
          ],
          [
            "Ariza pasporti",
            "Bitta metrika — bitta versiya — bitta manba",
            "Raqamlar hujjatlar orasida farq qilmaydi",
          ],
          [
            "Toʻxtash mezoni",
            "Rejani qayta koʻrib chiqish sharti",
            "Ishlamaydigan narsaga oylarni sarflamaslik",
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
          { title: "Qarorlar", result: "Hozir nima kerak", tag: "5 daq" },
          { title: "Yoʻl va TRL", result: "Usul va daraja", tag: "10 daq" },
          { title: "Mezonlar", result: "Tasdiqli 8 ta baho", tag: "15 daq" },
          { title: "Huquqlar", result: "Huquqlar reyestri", tag: "10 daq" },
          { title: "Dastur va reja", result: "Ariza pasporti, 90 kun", tag: "20 daq" },
        ],
      },
      p: ["Bu darsda ishga tushirish pasportini yigʻasiz. Butun yoʻl — 5 qadam."],
      table: {
        head: ["Qadam", "Nima qilasiz", "Vaqt", "Nima olasiz"],
        rows: [
          [
            "1",
            "Roʻyxatdan oʻtish, maqom va dastur hozir kerakmi, hal qilasiz",
            "5 daqiqa",
            "Qarorlar roʻyxati",
          ],
          [
            "2",
            "Tijoratlashtirish usulini tanlaysiz va TRLni aniqlaysiz",
            "10 daqiqa",
            "Yoʻl va daraja",
          ],
          [
            "3",
            "Loyihani ekspertizaning 8 ta mezoni boʻyicha baholaysiz",
            "15 daqiqa",
            "Oʻz-oʻzini baholash",
          ],
          ["4", "Huquqlar reyestrini tuzasiz", "10 daqiqa", "Reyestr"],
          [
            "5",
            "Dastur tanlaysiz va 90 kunlik reja yozasiz",
            "20 daqiqa",
            "Ariza pasporti va reja",
          ],
        ],
      },
      rule: "Eng zaif mezondan boshlang: 90 kunlik reja aynan uni yopishi kerak.",
    },
    {
      h: "1-qadam. Uchta qarorni ajrating",
      figure: {
        kind: "cards",
        title: "Uchta turli qaror",
        items: [
          { title: "Roʻyxatdan oʻtish", text: "ИП yoki ТОО", note: "Pul paydo boʻlganda" },
          {
            title: "Maqom",
            text: "Masalan, Astana Hub ishtirokchisi",
            note: "Daromad ITdan kelganda",
          },
          {
            title: "Dastur",
            text: "Akselerator yoki grant",
            note: "Murabbiylar yoki pul kerak boʻlganda",
          },
        ],
      },
      p: [
        "Nima uchun: ularni koʻpincha aralashtirib yuborishadi, garchi har birining oʻz talablari boʻlsa va biri ikkinchisining oʻrnini bosmasa ham.",
      ],
      table: {
        head: ["Qaror", "Bu nima", "Qachon kerak"],
        rows: [
          [
            "Biznesni roʻyxatdan oʻtkazish",
            "ИП (yakka tartibdagi tadbirkor) yoki ТОО (masʼuliyati cheklangan shirkat)",
            "Pul va shartnomalar paydo boʻlganda",
          ],
          [
            "Maqom",
            "Masalan, Astana Hub ishtirokchisi: daromadining kamida 90% i ustuvor faoliyat turlaridan keladigan Qozogʻiston kompaniyasi",
            "Asosiy daromad IT-mahsulotdan kelganda",
          ],
          [
            "Dasturda ishtirok etish",
            "Akselerator, grant",
            "Murabbiylar, mijozlar yoki pul kerak boʻlganda",
          ],
        ],
      },
    },
    {
      h: "1-qadam. Qachon va qanday roʻyxatdan oʻtishni hal qiling",
      figure: {
        kind: "contrast",
        title: "ИП va ТОО",
        bad: "ИП",
        good: "ТОО",
        rows: [
          ["Yuritish osonroq va arzonroq", "Hisobot koʻproq"],
          ["Shaxsiy mol-mulkingiz bilan javob berasiz", "Alohida yuridik shaxs"],
          ["Ulushlarni boʻlish qiyin", "Ulushlarni boʻlish mumkin"],
          ["Bir kishi, kichik shartnomalar", "Hamkorlar, investorlar, kompaniya-mijozlar"],
        ],
      },
      p: [
        "Nima uchun: juda erta roʻyxatdan oʻtish — ortiqcha hisobot, juda kech — barbod boʻlgan shartnoma.",
        "Triggerlar: pullik pilot, tashkilot bilan shartnoma, grant, ishga yollash, investitsiya. Ulargacha roʻyxatdan oʻtish shart emas. Roʻyxatdan oʻtish eGov.kz orqali amalga oshiriladi.",
        "2026-yil 1-yanvardan yangi Soliq kodeksi amal qilmoqda, shuning uchun soliqlar haqidagi eski maqolalar eskirgan boʻlishi mumkin. Soliq rejimini buxgalter bilan birga tanlang.",
      ],
    },
    {
      h: "2-qadam. Tijoratlashtirish usulini tanlang",
      figure: {
        kind: "cards",
        title: "Toʻrtta usul (№ 103-VIII qonun, 42-modda)",
        items: [
          { title: "Litsenziya", text: "Pullik foydalanish huquqi", note: "Huquqlar sizda qoladi" },
          {
            title: "Huquqlarni berish",
            text: "Huquqlarni butunlay sotish",
            note: "Oʻzingiz rivojlantirmasangiz",
          },
          { title: "Startap", text: "Yangi kompaniya", note: "Jamoa va talab" },
          {
            title: "Oʻz ishlab chiqarishi",
            text: "Universitet oʻzi qoʻllaydi",
            note: "Natija oʻziga kerak",
          },
        ],
      },
      p: [
        "Nima uchun: usulga kim bilan kelishish, nimani rasmiylashtirish va muallif qancha olishi bogʻliq.",
        "Tijoratlashtirish — yangi yoki takomillashtirilgan tovarlar, jarayonlar va xizmatlarni bozorga chiqarish va daromad olish uchun fan natijalarini amalda qoʻllash. Asosiy hujjat — Qozogʻiston Respublikasining «Fan va texnologik siyosat toʻgʻrisida»gi № 103-VIII qonuni (2024). U tijoratlashtirish toʻgʻrisidagi alohida № 381-V qonunning oʻrnini egalladi: eski qonunga havola qilingan materiallar eskirgan boʻlishi mumkin.",
      ],
      table: {
        head: ["Usul (42-modda)", "Bu nima", "Qachon mos keladi"],
        rows: [
          [
            "Litsenziya",
            "Natijadan pullik foydalanish huquqi, huquqlarning oʻzi sizda qoladi",
            "Joriy etishga tayyor kompaniya bor",
          ],
          [
            "Huquqlarni berish",
            "Mutlaq huquqlarni butunlay sotish",
            "Mahsulotni oʻzingiz rivojlantirishni rejalashtirmaysiz",
          ],
          ["Startap", "Natija asosidagi yangi kompaniya", "Jamoa va tasdiqlangan talab bor"],
          [
            "Oʻz ishlab chiqarishi",
            "Tashkilot natijani oʻzi qoʻllaydi",
            "Natija universitet yoki kompaniyaning oʻziga kerak",
          ],
        ],
      },
      example:
        "Yechimlarni tahlil qiluvchi agentni maktablar tarmogʻiga litsenziyalash yoki oʻz startapingizda obuna sifatida rivojlantirish mumkin.",
    },
    {
      h: "2-qadam. TRLni halol aniqlang",
      figure: {
        kind: "outcomes",
        title: "Daraja qanday tasdiqlanadi",
        items: [
          { title: "Tasdiqlangan", text: "Aprobatsiya hisoboti, nashr, hujjatlar", tone: "go" },
          { title: "Qisman", text: "Faqat oʻz maʼlumotlarida ishlaydi", tone: "change" },
          {
            title: "Oshirib koʻrsatilgan",
            text: "Daraja bajarilgan mezonlardan yuqori",
            tone: "stop",
          },
        ],
      },
      p: [
        "Nima uchun: TRL ishlanma bozorga qanchalik yaqinligini koʻrsatadi. Qozogʻistonda u 2025-yil 10-yanvardagi № 8 buyruqdagi metodika boʻyicha aniqlanadi. Unda ijtimoiy va gumanitar fanlar, taʼlim va sanʼat uchun alohida 2-jadval bor. Daraja faqat uning mezonlari toʻliq bajarilgandagina erishilgan hisoblanadi.",
      ],
      table: {
        head: ["TRL", "Bu nimani anglatadi", "Oʻquv keysida (moʻljal)"],
        rows: [
          [
            "1–2",
            "Gʻoya va konsepsiya ifodalangan, qoʻllash sohalari tushunarli",
            "Muammo pasporti",
          ],
          [
            "3–4",
            "Maket yaratilgan, asosiy xususiyatlar va ishga yaroqlilik tekshirilgan",
            "Oʻrinbosarli boshidan oxirigacha ssenariy, birinchi testlar",
          ],
          [
            "5",
            "Ishga yaroqlilik real sharoitga yaqin sharoitda batafsil maketda koʻrsatilgan",
            "Oltin toʻplamdagi MVP",
          ],
          [
            "6",
            "Ishga yaroqlilik real sharoitda toʻliq miqyosli prototipda koʻrsatilgan",
            "Yakuniy prototip oʻqituvchilar bilan aprobatsiyadan oʻtgan",
          ],
          [
            "7",
            "Prototip real sharoitda amaldagi tizimlar tarkibida ishlaydi",
            "Xususiy maktabda pilot",
          ],
          [
            "8",
            "Haqiqiy mahsulot kutilgan foydalanish sharoitida sinovdan oʻtkazilgan",
            "Birinchi mijozlardagi tayyor versiya",
          ],
          [
            "9",
            "Texnologiya tugallangan koʻrinishda koʻrsatilgan, chiqarish haqida qaror qabul qilinmoqda",
            "Mahsulot sotuvga tayyor",
          ],
        ],
      },
      rule: "Darajani oshirib koʻrsatmang: u davlat ekspertizasida tekshiriladi. Nashrlar, muhofaza hujjatlari va hujjatlar tasdiq boʻlib xizmat qiladi.",
    },
    {
      h: "3-qadam. Loyihani ekspertiza mezonlari boʻyicha baholang",
      figure: {
        kind: "scores",
        title: "Keysni oʻz-oʻzini baholash (shartli), 1 dan 9 gacha",
        max: 9,
        mark: 5,
        markLabel: "Ariza uchun moʻljal",
        items: [
          { name: "Dolzarblik", score: 6, verdict: "Muammo pasporti, bozor", pass: true },
          {
            name: "Ilmiy-texnik salohiyat",
            score: 6,
            verdict: "Yangilik M3 modulida tasdiqlangan",
            pass: true,
          },
          { name: "Tijoratlashtirishga tayyorlik", score: 4, verdict: "Mijozda pilot yoʻq" },
          { name: "Xavflar", score: 5, verdict: "Xavflar xaritasi bor", pass: true },
          { name: "Marketing tadqiqotlari", score: 4, verdict: "Xaridorlar bilan 3 ta intervyu" },
          {
            name: "Iqtisodiy koʻrsatkichlar",
            score: 5,
            verdict: "Yunit-iqtisodiyot hisoblangan",
            pass: true,
          },
          { name: "Moliyaviy reja", score: 3, verdict: "Smeta yoʻq" },
          { name: "Hammoliyalashtirish", score: 1, verdict: "Hamkor yoʻq" },
        ],
      },
      p: [
        "Nima uchun: davlat granti uchun loyihalar 2024-yil 7-noyabrdagi № 517 buyruq boʻyicha texnologik va iqtisodiy (marketing) ekspertizalardan oʻtadi. Har bir band 1 dan 9 gacha baholanadi. Moliyalashtirish haqidagi qarorni Milliy ilmiy kengash qabul qiladi.",
        "Bu mezonlar grantsiz ham foydali: bu har qanday loyihaga tayyor savollar roʻyxati. Eng past baholar keyingi 90 kunda nima qilish kerakligini koʻrsatadi.",
      ],
      table: {
        head: ["Ekspertiza", "Mezon", "Nima tekshiriladi", "Kursdan nimani olish kerak"],
        rows: [
          [
            "Texnologik",
            "Dolzarblik",
            "Jahon va milliy iqtisodiyot uchun ahamiyati, ustuvorliklarga muvofiqligi",
            "Muammo pasporti, bozor hisobi",
          ],
          [
            "Texnologik",
            "Ilmiy-texnik salohiyat",
            "Yangilik, analoglar bilan solishtirish, amalga oshirish mumkinligi",
            "Analoglar matritsasi, yangilik haqidagi bayonot",
          ],
          [
            "Texnologik",
            "Tijoratlashtirishga tayyorlik",
            "Maqsadga erishish mumkinligi, jamoa malakasi, moddiy baza",
            "Aprobatsiya hisoboti, prototip, jamoa tarkibi",
          ],
          ["Texnologik", "Xavflar", "Texnik va ishlab chiqarish xavflari", "Xavflar xaritasi"],
          [
            "Iqtisodiy",
            "Marketing tadqiqotlari",
            "Biznes talabi, isteʼmolchilar, maqsadli bozor, tasdiqlangan bozor hajmi, afzalliklar",
            "Intervyular, TAM/SAM/SOM, niyat xatlari",
          ],
          [
            "Iqtisodiy",
            "Iqtisodiy koʻrsatkichlar",
            "Biznes-model, tannarx va narx, jamoa soni, xomashyo va materiallar",
            "Lean Canvas, yunit-iqtisodiyot",
          ],
          [
            "Iqtisodiy",
            "Moliyaviy reja",
            "Soʻralayotgan summa va smetaning asoslanganligi",
            "90 kunlik reja, smeta",
          ],
          [
            "Iqtisodiy",
            "Hammoliyalashtirish",
            "Hammoliyalashtirishning har 3% i uchun 1 ball, koʻpi bilan 9",
            "Hamkor bilan shartnoma",
          ],
        ],
      },
    },
    {
      h: "4-qadam. Huquqlar kimga tegishli ekanini aniqlang",
      figure: {
        kind: "equation",
        title: "Litsenziya boʻyicha muallifga minimum (№ 103-VIII qonun, 49-modda)",
        items: [
          { value: "Shartnoma summasi", label: "royaltini qoʻshib" },
          { value: "30%", label: "kamida" },
          { value: "Muallifga", label: "agar huquqlar ish beruvchida boʻlsa" },
        ],
        ops: ["×", "="],
      },
      p: [
        "Nima uchun: haq miqdori huquqlar kimda ekaniga bogʻliq, shuning uchun bu masalani loyiha boshida hal qiling. Quyidagi moddalar № 103-VIII qonundan olingan.",
      ],
      table: {
        head: ["Vaziyat", "Nima belgilangan", "Modda"],
        rows: [
          [
            "Natija byudjet hisobidan yaratilgan",
            "Agar muallif bilan shartnomada boshqacha koʻrsatilmagan boʻlsa, huquqlar ilmiy tashkilotda",
            "33-modda",
          ],
          [
            "Natija biznes bilan birgalikda yaratilgan",
            "Agar shartnomada boshqacha koʻrsatilmagan boʻlsa, huquqlar taraflarda birgalikda",
            "33-modda",
          ],
          [
            "Natija yaratilgan, huquqlar ish beruvchida",
            "Agar shartnomada boshqacha koʻrsatilmagan boʻlsa, muallifga kamida bitta oʻrtacha oylik ish haqi",
            "49-modda",
          ],
          [
            "Oʻz ishlab chiqarishida joriy etish",
            "Muhofaza hujjati amal qiladigan muddatga muallifga yiliga kamida 100 OHK (2026-yildagi OHK boʻyicha 432 500 ₸)",
            "49-modda",
          ],
          [
            "Litsenziya yoki huquqlarni berish",
            "Muallifga royaltini qoʻshgan holda shartnoma summasining kamida 30% i",
            "49-modda",
          ],
          [
            "Muallif — startap muassisi",
            "Muallifning ustav kapitalidagi ulushi kamida 15%",
            "49-modda",
          ],
        ],
      },
      rule: "Universitet yoki ilmiy tashkilotda tijoratlashtirish markazidan (ofisidan) boshlang: bu uning ishi. Huquqlar haqidagi shartnomani loyiha boshlanishidan oldin imzolagan maʼqul.",
    },
    {
      h: "4-qadam. Huquqlar reyestrini tuzing",
      figure: {
        kind: "matrix",
        title: "Keysning huquqlar reyestri",
        head: ["Material", "Huquqlar muallifda", "Asos bor", "Dalil bor"],
        rows: [
          { name: "Prototip kodi", cells: ["+", "+", "+"] },
          { name: "React kutubxonasi", cells: ["−", "+", "+"] },
          { name: "API orqali model", cells: ["−", "+", "±"] },
          { name: "Sintetik ishlar", cells: ["+", "+", "+"] },
          { name: "Maktabning xatolar xaritasi", cells: ["−", "+", "+"] },
        ],
        legend:
          "+ ha · ± qisman · − yoʻq. Agar asos boʻlsa, begona narsadan foydalanish mumkin: litsenziya, servis shartlari yoki shartnoma.",
      },
      p: [
        "Nima uchun: reyestr loyihada nima sizniki, nima begona va undan qaysi asosda foydalanayotganingizni koʻrsatadi. Uni hamkor ham, qoʻllab-quvvatlash dasturi ham soʻraydi.",
      ],
      table: {
        head: ["Material", "Egasi", "Asos", "Cheklovlar", "Dalil"],
        rows: [
          [
            "Prototip kodi",
            "Muallif",
            "Muallif tomonidan agent bilan yaratilgan",
            "Xizmat topshirigʻi yoʻq",
            "Git tarixi, jurnal",
          ],
          [
            "React kutubxonasi",
            "Kutubxona mualliflari",
            "MIT litsenziyasi",
            "Eslatmani saqlash",
            "Litsenziyalar jadvali",
          ],
          [
            "API orqali model",
            "Provayder",
            "Servis shartlari",
            "Nimani uzatish mumkin",
            "Havola va sana",
          ],
          ["Sintetik ishlar", "Muallif", "Loyiha uchun yaratilgan", "Yoʻq", "Jurnal"],
          [
            "Maktabning xatolar xaritasi",
            "Mijoz",
            "Pilot shartnomasi",
            "Faqat shu mijoz uchun",
            "Shartnoma",
          ],
        ],
      },
    },
    {
      h: "5-qadam. Dasturni real shartlari boʻyicha tanlang",
      figure: {
        kind: "route",
        title: "Kursdan keyingi real yoʻl",
        items: [
          {
            title: "Prototip va aprobatsiya",
            result: "Huquqlar va birinchi pilot",
            tag: "Tijoratlashtirish markazi",
          },
          {
            title: "Kompaniya joriy etishga tayyor",
            result: "Litsenziya shartnomasi",
            tag: "Yurist",
          },
          {
            title: "Jamoa va mijozlar",
            result: "Akseleratsiya, startapga grant",
            tag: "Astana Hub, QazInnovations",
          },
          { title: "Patent, hamkor, TRL 6+", result: "Davlat granti", tag: "Fan fondi" },
        ],
      },
      p: [
        "Nima uchun: eng koʻp uchraydigan xato — darhol katta grantni moʻljalga olish. Oʻquv prototipiga odatda patent, hamkor va sotuvlar yetishmaydi, bular esa keyingi bosqichlarning maqsadlari.",
        "Tijoratlashtirish grantlarini «Fan fondi» AJ beradi, ekspertizani Davlat ilmiy-texnik ekspertizasi milliy markazi oʻtkazadi. Quyida 2026–2028-yillar tanlovining shartlari keltirilgan; har bir yangi tanlovda ular boshqacha boʻlishi mumkin. Agar natijangiz dastur boʻlsa, muhofaza masalasini oldindan aniqlang: tanlov patent talab qiladi, dasturlarning oʻzi esa ixtiro hisoblanmaydi (Patent qonuni, 6-modda).",
      ],
      table: {
        head: ["2026–2028-yillar davlat granti talabi", "Shart"],
        rows: [
          ["Tayyorlik darajasi", "Ariza berish paytida TRL 6 yoki undan yuqori"],
          ["Natijani himoya qilish", "Ariza berish sanasida huquqlar tasdiqlangan amaldagi patent"],
          [
            "Roʻyxatga olish",
            "Tugallangan tadqiqotlar Ekspertiza markazidagi natijalar davlat reyestriga kiritilgan",
          ],
          [
            "Arizachi",
            "Akkreditatsiyalangan ilmiy faoliyat subyekti yoki avtonom taʼlim tashkiloti",
          ],
          [
            "Grant oluvchi",
            "Amaldagi kompaniya (3 yillik faoliyat, yiliga 10 mln ₸ dan soliqlar yoki 50 mln ₸ dan aylanma) yoki gʻalabadan keyin tuzilgan startap",
          ],
          [
            "Hammoliyalashtirish",
            "Pul bilan: universitetlar va davlat ilmiy tashkilotlari uchun 25% dan, startap uchun 30% dan, boshqa kompaniyalar uchun 45% dan",
          ],
          ["Summa", "Loyiha uchun 250 mln ₸ gacha"],
          [
            "Jamoa",
            "Oliy maʼlumotli 3–5 kishi, jumladan kamida 3 yillik tajribaga ega marketolog va buxgalter",
          ],
          [
            "Natija",
            "Loyiha davomidagi daromadlar grant summasining kamida 15% i, keyin 3 yil hisobot",
          ],
          [
            "Yoʻnalishlar",
            "10 ta ustuvorlik, ular orasida AKT va SI, sifatli taʼlim va oʻqitishdagi raqamli texnologiyalar, turizm",
          ],
        ],
      },
      rule: "Dasturlar shartlari oʻzgaradi. Har bir talabni dasturning rasmiy sahifasi bilan solishtiring va havola hamda sanani ariza pasportiga yozing.",
    },
    {
      h: "5-qadam. Ariza pasportini yigʻing",
      figure: {
        kind: "chain",
        title: "Har bir talab — hujjatga",
        start: "Dastur talabi",
        end: "Paketdagi hujjat",
        items: ["Rasmiy sahifa va sana", "Bitta metrika — bitta versiya", "Bitta manba"],
      },
      p: [
        "Nima uchun: agar turli hujjatlarda tahlil vaqti turlicha boʻlsa, sizga ishonmay qoʻyishadi. Ariza pasporti barcha raqamlarni bir joyda saqlaydi.",
      ],
      list: [
        "Har bir dastur talabi → rasmiy sahifa → hujjat.",
        "Ariza pasporti: bitta metrika — bitta versiya — bitta manba. Agar turli hujjatlarda vaqt turlicha boʻlsa, sizga ishonmay qoʻyishadi.",
        "Demo: xavfsiz maʼlumotlardagi bitta ishonchli ssenariy va zaxira yozuv.",
      ],
    },
    {
      h: "5-qadam. Toʻxtash mezonlari bilan 90 kunlik reja yozing",
      figure: {
        kind: "timeline",
        title: "Keysning 90 kunlik rejasi",
        unit: "kun",
        items: [
          { from: 0, to: 30, label: "3 ta niyat xati" },
          { from: 30, to: 60, label: "1 ta pullik pilot" },
          { from: 60, to: 90, label: "3 ta obuna" },
        ],
      },
      p: [
        "Nima uchun: toʻxtash mezonisiz reja ishlamaydigan narsa ustida oylab ishlashga aylanadi. Uchta davr. Har biri uchun: maqsad, boshlangʻich qiymat, maqsadli metrika, byudjet va toʻxtash mezoni — reja qayta koʻrib chiqiladigan shart. U M1 modulidagi gipotezaning rad etish mezoni kabi oldindan yoziladi.",
      ],
      table: {
        head: ["Kunlar", "Maqsad", "Metrika", "Byudjet", "Toʻxtash mezoni"],
        rows: [
          [
            "1–30",
            "Xaridorlar talabini tasdiqlash",
            "0 → 3 ta niyat xati",
            "100 000 ₸",
            "Bitta ham xat yoʻq: segmentni qayta koʻrib chiqish",
          ],
          [
            "31–60",
            "Pullik pilotni ishga tushirish",
            "0 → 1 ta pilot",
            "200 000 ₸",
            "Hech kim toʻlashga tayyor emas: qiymatni qayta koʻrib chiqish",
          ],
          [
            "61–90",
            "Birinchi mijozlarni olish",
            "0 → 3 ta obuna",
            "300 000 ₸",
            "Mijozlar uzaytirmaydi: sabablarini tahlil qilish",
          ],
        ],
      },
      rule: "Rejani oʻz-oʻzini baholashdagi eng zaif mezondan boshlang. Keysda bu hammoliyalashtirish va moliyaviy reja, shuning uchun birinchi 30 kun — niyat xatlari va smeta.",
    },
  ],
  terms: [
    [
      "Roʻyxatdan oʻtish triggerlari",
      "Pullik pilot, shartnoma, grant, ishga yollash, investitsiya",
    ],
    [
      "Tijoratlashtirish",
      "Daromad olish maqsadida tovarlar, jarayonlar va xizmatlarni bozorga chiqarish uchun ilmiy natijalarni qoʻllash",
    ],
    ["TRL", "Texnologiya tayyorlik darajasi, 1 dan 9 gacha shkala"],
    ["Litsenziya shartnomasi", "Natijadan pullik foydalanish huquqi, huquqlar egasida qoladi"],
    [
      "Tijoratlashtirish markazi",
      "Natijalarni tijoratlashtirish bilan shugʻullanadigan tashkilot yoki universitet boʻlinmasi",
    ],
    ["Fan fondi", "Tijoratlashtirish grantlarini beradigan aksiyadorlik jamiyati"],
    [
      "Hammoliyalashtirish",
      "Grant bilan birga loyihaga kiritiladigan arizachi yoki hamkor mablagʻlari",
    ],
    ["Huquqlar reyestri", "Material, egasi, asos, cheklovlar, dalil"],
    ["Ariza pasporti", "Bitta metrika — bitta versiya — bitta manba"],
    ["Toʻxtash mezoni", "Rejani qayta koʻrib chiqish sharti"],
  ],
  templates: [
    {
      name: "90 kunlik reja",
      body: "1–30, 31–60, 61–90 davrlari: maqsad, boshlangʻich qiymat, maqsadli metrika, byudjet, toʻxtash mezoni",
    },
    {
      name: "Ekspertiza mezonlari boʻyicha oʻz-oʻzini baholash",
      body: "Mezon | Baho 1–9 | Nima bilan tasdiqlangan | Nimani kuchaytirish kerak\nDolzarblik\nIlmiy-texnik salohiyat\nTijoratlashtirishga tayyorlik\nXavflar\nMarketing tadqiqotlari\nIqtisodiy koʻrsatkichlar\nMoliyaviy reja\nHammoliyalashtirish",
    },
    {
      name: "Tijoratlashtirish markaziga savollar",
      body: "1. Natijamga huquqlar kimga tegishli?\n2. Qaysi muhofaza hujjati mos keladi va ariza berishdan oldin nimani nashr qilmasligim kerak?\n3. Qaysi TRLni tasdiqlagan boʻlardingiz va keyingi darajagacha nima yetishmaydi?\n4. Qaysi usul real: litsenziya, startap yoki universitetda joriy etish?\n5. Hozir qaysi dasturlar va hamkorlar mos keladi?",
    },
    {
      name: "Huquqlar reyestri",
      body: "Material | Egasi | Foydalanish asosi | Cheklovlar | Dalil",
    },
  ],
  practice: {
    title: "Ishga tushirish pasporti",
    minutes: 60,
    steps: [
      "1-qadam. 3 ta qarordan qaysilari sizga hozir kerakligini aniqlang. (5 daq)",
      "2-qadam. Tijoratlashtirish usulini tanlang va jadval boʻyicha loyihaning TRLini aniqlang. (10 daq)",
      "3-qadam. Loyihani 8 ta mezon boʻyicha 1 dan 9 gacha baholang va har bir baho nima bilan tasdiqlanganini koʻrsating. (15 daq)",
      "4-qadam. Loyihaning barcha materiallari boʻyicha huquqlar reyestrini tuzing. (10 daq)",
      "5-qadam. Dastur tanlang (akselerator yoki grant), talablarni rasmiy sahifalarga havolalar bilan yozib chiqing va metrikalarni ariza pasportiga jamlang. (10 daq)",
      "5-qadam. Eng zaif mezondan boshlab, toʻxtash mezonlari bilan 90 kunlik reja yozing. (10 daq)",
    ],
    deliverable:
      "Ishga tushirish pasporti: mezonlar boʻyicha baho + huquqlar reyestri + ariza pasporti + 90 kunlik reja.",
  },
  homework: [
    "5-qadam. Ekspertga 3 daqiqalik demo koʻrsating va fikr-mulohazani yozib oling.",
    "4-qadam. Shablondagi savollar bilan universitetning tijoratlashtirish markaziga murojaat qiling va javoblarni 90 kunlik rejaga kiriting.",
  ],
  checklist: [
    "Tijoratlashtirish usuli tanlangan va nega ekani tushunarli.",
    "TRL va u nima bilan tasdiqlangani koʻrsatilgan.",
    "8 ta mezonning har biri boʻyicha baho va tasdiq bor.",
    "Natijaga va begona komponentlarga huquqlar kimga tegishli ekani tushunarli.",
    "Dasturning har bir talabida rasmiy sahifaga havola va tekshirilgan sana bor.",
    "90 kunlik rejada toʻxtash mezonlari bor.",
  ],
  mistakes: [
    "№ 381-V qonunga tayanish: u kuchini yoʻqotgan, endi № 103-VIII qonun amal qiladi.",
    "TRLni oshirib koʻrsatish. Oʻz maʼlumotlaringizdagi namoyish hali real sharoitda ishlash degani emas.",
    "Muhofaza masalasini hal qilmasdan natijani nashr qilish.",
    "Oʻtgan tanlov shartlarini olish: ular oʻzgaradi, joriy tanlov hujjatlarini oʻqing.",
    "Davlat grantini yagona yoʻl deb hisoblash. Koʻpincha litsenziya yoki pilotdan boshlash realroq.",
  ],
  quiz: [
    {
      q: "Bulardan qaysi biri biznesni roʻyxatdan oʻtkazish triggeri?",
      options: ["Birinchi intervyu", "Pullik pilot", "Deployni nashr qilish"],
      correct: 1,
      why: "Shartnoma boʻyicha pul olish yuridik shaxs yoki ИП ni talab qiladi.",
    },
    {
      q: "Loyihada hamkor va investor paydo boʻldi, mijozlar — kompaniyalar. Odatda qaysi shakl qulayroq?",
      options: ["ТОО", "ИП", "Roʻyxatdan oʻtmasdan"],
      correct: 0,
      why: "ТОО da ulushlarni boʻlish mumkin, bu alohida yuridik shaxs va kompaniyalarga u bilan ishlash osonroq.",
    },
    {
      q: "Hozir Qozogʻistonda ilmiy natijalarni tijoratlashtirishni qaysi qonun tartibga soladi?",
      options: [
        "Tijoratlashtirish toʻgʻrisidagi № 381-V qonun",
        "Fuqarolik kodeksi, alohida normalar yoʻq",
        "«Fan va texnologik siyosat toʻgʻrisida»gi № 103-VIII qonun",
      ],
      correct: 2,
      why: "2024-yil 1-iyuldagi № 103-VIII qonun avvalgi № 381-V qonunning oʻrnini egalladi.",
    },
    {
      q: "2026–2028-yillar tanlovida ariza berish paytida qanday tayyorlik darajasi talab qilingan?",
      options: ["TRL 3 yoki undan yuqori", "TRL 6 yoki undan yuqori", "Faqat TRL 9"],
      correct: 1,
      why: "Metodika va tanlov hujjatlari boshlangʻich daraja TRL 6 dan past boʻlmasligini talab qiladi.",
    },
    {
      q: "Huquqlar ish beruvchida va natija litsenziya boʻyicha berilgan. Muallifga qancha tegishli?",
      options: [
        "Shartnoma summasining kamida 30% i",
        "Hech narsa: huquqlar unda emas",
        "Aynan bitta oʻrtacha oylik ish haqi",
      ],
      correct: 0,
      why: "Bu № 103-VIII qonunning 49-moddasida belgilangan va yuqori chegarasi yoʻq.",
    },
    {
      q: "Iqtisodiy ekspertizada hammoliyalashtirish qanday baholanadi?",
      options: [
        "Hamkor borligi darhol 9 ball beradi",
        "U bahoga taʼsir qilmaydi",
        "Har 3% uchun 1 ball, koʻpi bilan 9",
      ],
      correct: 2,
      why: "Bunday shkalani № 517 buyruq belgilaydi. Minimal miqdor tanlov hujjatlarida alohida koʻrsatilgan.",
    },
    {
      q: "Sizda aprobatsiyadan keyingi prototip bor, patent va hamkor yoʻq. Qaysi qadam real?",
      options: [
        "Darhol davlat grantiga ariza berish",
        "Tijoratlashtirish markaziga murojaat qilish va birinchi buyurtmachini izlash",
        "Arizada TRLni oshirib koʻrsatish",
      ],
      correct: 1,
      why: "Patent va hamkorsiz tanlov shartlari bajarilmagan. Huquqlar va birinchi pilotdan boshlang.",
    },
  ],
};
