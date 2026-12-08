import type { Lesson } from "../types";

export const lesson2: Lesson = {
  id: "m5-l2",
  num: 17,
  title: "Yunit-iqtisodiyot, talab, pitch",
  hours: 2,
  goal: "SI-mahsulot iqtisodiyotini hisoblash, talabni isbotlash va pitch-dek yigʻish.",
  outcome: "Yunit-iqtisodiyot jadvali, dalillar zinapoyasi, 10–12 slaydli pitch-dek.",
  theory: [
    {
      h: "Bu dars nima uchun: nega oʻsish zararni koʻpaytirishi mumkin",
      figure: {
        kind: "contrast",
        title: "Oddiy dastur va SI-mahsulot",
        bad: "Kutilgani",
        good: "SI-mahsulotda amalda qanday",
        rows: [
          ["Yangi mijoz deyarli bepul", "Modelga har bir soʻrov pul turadi"],
          ["Mijozlar koʻpaysa — foyda koʻpayadi", "Faol mijoz marjani yeb qoʻyishi mumkin"],
          ["Model narxi muhim emas", "Modelning bugungi narxi boʻyicha hisoblash"],
        ],
      },
      p: [
        "Agar bitta mijozda pul yoʻqotsangiz, har bir yangi mijoz zararni koʻpaytiradi. SI-mahsulot uchun bu ayniqsa xavfli: xarajatlar mijoz qancha ishlashi bilan birga oʻsadi.",
        "Dars bitta mijoz iqtisodiyotini qanday hisoblash, talabni soʻz bilan emas, ish bilan isbotlash va loyihani 3 daqiqada aytib berish haqida.",
      ],
      rule: "Avval yunit-iqtisodiyot, keyin oʻsish. Zarar keltiradigan modelni miqyoslash — pulni tezroq yoʻqotish demak.",
      example:
        "The Wall Street Journal (2023) maʼlumotlariga koʻra, oyiga 10 $ turadigan GitHub Copilot dasturchi SI-yordamchisi har bir foydalanuvchida oʻrtacha 20 $ dan ortiq zarar keltirgan, eng faollari esa 80 $ gacha tushgan. SI-mahsulotga limitsiz obuna hatto Microsoft uchun ham xavf.",
    },
    {
      h: "Yunit, COGS, marja, CAC, LTV va traction nima",
      figure: {
        kind: "formula",
        title: "Bitta mijoz iqtisodiyoti",
        parts: [
          { label: "ARPU", value: "Oyiga 25 000 ₸" },
          { label: "COGS", value: "3 000 ₸" },
          { label: "Marja", value: "88%" },
          { label: "CAC", value: "60 000 ₸" },
          { label: "LTV / CAC", value: "4,4" },
        ],
      },
      p: [
        "Darsning yangi soʻzlari bitta savolga javob beradi: har bir mijozda pul ishlayapsizmi va amalda talab bormi. Shartli kurs: 1 $ uchun 500 ₸.",
      ],
      table: {
        head: ["Tushuncha", "Oddiy soʻzlar bilan", "Nima uchun kerak"],
        rows: [
          [
            "Yunit",
            "Pul ishlanadigan birlik: oyiga bitta mijoz",
            "Iqtisodiyotni qadamma-qadam hisoblash",
          ],
          [
            "COGS",
            "Mijozga toʻgʻridan-toʻgʻri xarajatlar",
            "Modelga soʻrovlar, hosting, qoʻllab-quvvatlash",
          ],
          [
            "Yalpi marja",
            "Toʻgʻridan-toʻgʻri xarajatlardan keyin qolgan tushum ulushi",
            "Oʻsish uchun qancha qoladi",
          ],
          ["CAC / LTV", "Jalb qilish narxi / mijoz qiymati", "Jalb qilish oʻzini oqlaydimi"],
          ["Traction", "Talabning tasdiqlangan belgilari", "Talabni ish bilan isbotlash"],
          ["Moat", "Koʻchirishdan himoya", "Nega sizni dam olish kunlarida takrorlab boʻlmaydi"],
        ],
      },
    },
    {
      h: "Nimadan boshlash kerak: darsning 5 qadami",
      figure: {
        kind: "route",
        title: "Dars yoʻnalishi",
        items: [
          { title: "Xarajatlar", result: "Mijoz COGSi", tag: "10 daq" },
          { title: "Marja va LTV", result: "Faol mijozni ham hisobga olib", tag: "15 daq" },
          { title: "Talab", result: "Zinapoya pogʻonasi va keyingi qadam", tag: "5 daq" },
          { title: "Pitch-dek", result: "10–12 ta slayd", tag: "20 daq" },
          { title: "Chiqish", result: "3 daqiqa va fikr-mulohaza", tag: "10 daq" },
        ],
      },
      p: [
        "Bu darsda iqtisodiyotni hisoblaysiz, talabni tekshirasiz va pitch yigʻasiz. Butun yoʻl — 5 qadam.",
      ],
      table: {
        head: ["Qadam", "Nima qilasiz", "Vaqt", "Nima olasiz"],
        rows: [
          ["1", "Vazifa va mijoz COGSini hisoblaysiz", "10 daqiqa", "Mijozga xarajatlar"],
          [
            "2",
            "Narx belgilaysiz, marja, CAC va LTVni hisoblaysiz",
            "15 daqiqa",
            "Yunit-iqtisodiyot jadvali",
          ],
          [
            "3",
            "Talab pogʻonasini va koʻchirishdan himoyani topasiz",
            "5 daqiqa",
            "Keyingi pogʻona rejasi",
          ],
          ["4", "Pitch-dek yigʻasiz", "20 daqiqa", "10–12 ta slayd"],
          ["5", "3 daqiqada chiqish qilasiz", "10 daqiqa", "Fikr-mulohaza va tuzatishlar"],
        ],
      },
      rule: "Model narxi oʻzgaradi. Har bir soʻrov narxining manbasi va sanasini yozib qoʻying.",
    },
    {
      h: "1-qadam. Bitta mijozga xarajatlarni hisoblang",
      figure: {
        kind: "equation",
        title: "Keysdagi mijoz COGSi",
        items: [
          { value: "52", label: "oyiga toʻplam" },
          { value: "40 ₸", label: "toʻplamga modelga soʻrovlar (0,08 $)" },
          { value: "920 ₸", label: "hosting va qoʻllab-quvvatlash" },
          { value: "3 000 ₸", label: "oyiga COGS" },
        ],
        ops: ["×", "+", "="],
      },
      p: [
        "Nima uchun: yunit — siz pul ishlaydigan birlik: bu yerda oyiga bitta mijoz. Agar bitta yunitda zarar koʻrsangiz, oʻsish faqat zararni koʻpaytiradi. Shartli kurs: 1 $ uchun 500 ₸.",
      ],
      table: {
        head: ["Koʻrsatkich", "Qanday hisoblash kerak", "Oʻquv keysida"],
        rows: [
          ["Tushum (ARPU)", "Mijoz oyiga qancha toʻlaydi", "25 000 ₸"],
          [
            "COGS",
            "Oyiga mijozga toʻgʻridan-toʻgʻri xarajatlar",
            "52 ta toʻplam × 0,08 $ × 500 ₸ = 2 080 ₸, qoʻshuv hosting va qoʻllab-quvvatlash 920 ₸ = 3 000 ₸",
          ],
        ],
      },
      rule: "Soʻrov narxini provayderning bugungi narxnomasidan oling va sanasini yozing. Yarim yildan keyin u boshqacha boʻlishi mumkin.",
    },
    {
      h: "2-qadam. Marja, CAC va LTVni hisoblang",
      figure: {
        kind: "equation",
        title: "Keysning LTV / CAC nisbati (moʻljal: kamida 3)",
        items: [
          { value: "264 000 ₸", label: "LTV: 25 000 × 0,88 × 12" },
          { value: "60 000 ₸", label: "CAC" },
          { value: "4,4", label: "zaxira bilan oʻzini oqlaydi" },
        ],
        ops: ["÷", "="],
      },
      p: [
        "Nima uchun: marja har bir mijozdan qancha qolishini, LTV / CAC esa mijozni jalb qilish oʻzini oqlaydimi, shuni koʻrsatadi.",
      ],
      table: {
        head: ["Koʻrsatkich", "Qanday hisoblash kerak", "Oʻquv keysida"],
        rows: [
          ["Yalpi marja", "(tushum − COGS) / tushum", "(25 000 − 3 000) / 25 000 = 88%"],
          ["CAC", "Bitta mijozni jalb qilish xarajatlari", "60 000 ₸: uchrashuvlar, demo, reklama"],
          ["LTV", "ARPU × marja × oylardagi hayot muddati", "25 000 × 0,88 × 12 = 264 000 ₸"],
          ["LTV / CAC", "Moʻljal: kamida 3", "264 000 / 60 000 = 4,4"],
          ["CACni qoplash", "CAC / (ARPU × marja)", "60 000 / 22 000 ≈ 2,7 oy"],
        ],
      },
      rule: "Farazlarni ayting: 12 oylik hayot muddati va 60 000 ₸ lik CAC qayerdan olingan. Sotuvlar boʻlmaguncha bular faktlar emas, taxminlar.",
    },
    {
      h: "2-qadam. Eng faol mijozni tekshiring",
      figure: {
        kind: "bars",
        title: "25 000 ₸ narxdagi marja, %",
        groups: [
          {
            label: "Oyiga toʻplamlar",
            bars: [
              { label: "Oddiy: 52", value: 88 },
              { label: "Faol: 200", value: 64, accent: true },
              { label: "Chekka holat: 500", value: 16, accent: true },
            ],
          },
        ],
      },
      p: [
        "Nima uchun: oddiy dasturda yangi mijoz deyarli hech narsaga tushmaydi. Bu yerda modelning har bir chaqiruvi — oʻzgaruvchan xarajat, shuning uchun obunada marja mijoz qancha ishlashiga bogʻliq.",
      ],
      table: {
        head: ["25 000 ₸ narxdagi mijoz", "Oyiga toʻplamlar", "COGS", "Marja"],
        rows: [
          ["Oddiy", "52", "3 000 ₸", "88%"],
          ["Faol", "200", "8 920 ₸", "64%"],
          ["Chekka holat", "500", "20 920 ₸", "16%"],
        ],
      },
      rule: "Tarifga limitlar qoʻying va mijozga ketadigan xarajatlarni kuzatib boring. Kelajakdagi emas, modelning bugungi narxi boʻyicha hisoblang.",
    },
    {
      h: "3-qadam. Talab boʻyicha oʻz pogʻonangizni toping",
      figure: {
        kind: "stages",
        title: "Keysdagi talab dalillari zinapoyasi",
        here: "Keys hozir",
        current: 3,
        items: [
          { title: "Intervyu", text: "Muammo haqida gapirib berishdi" },
          { title: "Kutish roʻyxati", text: "Kontaktini qoldirishdi" },
          { title: "LOI", text: "Sinab koʻrishga yozma tayyor" },
          { title: "Pilot", text: "Foydalanishadi, pulligi kuchliroq" },
          { title: "Takroriy toʻlov", text: "Toʻlashdi va qaytib kelishdi" },
        ],
      },
      p: [
        "Nima uchun: traction — talabning tasdiqlangan belgilari. Har bir keyingi pogʻona mijozga qimmatroq tushadi, shuning uchun talab haqida kuchliroq gapiradi.",
      ],
      table: {
        head: ["Pogʻona", "Bu nima", "Signal kuchi", "Oʻquv keysida"],
        rows: [
          ["Intervyu", "Muammo haqida gapirib berishdi", "Zaif", "12 oʻqituvchi va 3 xaridor"],
          ["Kutish roʻyxati", "Kontaktini qoldirishdi", "Zaif", "30 ta ariza"],
          [
            "Niyat xati (LOI)",
            "Sinab koʻrishga yozma tayyor, odatda sotib olish majburiyatisiz",
            "Oʻrtacha",
            "3 ta maktab",
          ],
          [
            "Pilot",
            "Oʻz vazifalarida foydalanishadi, pullik pilot bepulidan kuchliroq",
            "Kuchli",
            "1 ta pullik pilot",
          ],
          [
            "Oldindan toʻlov va takroriy xarid",
            "Toʻlashdi va qaytib kelishdi",
            "Eng kuchli",
            "Bir oydan keyin uzaytirish",
          ],
        ],
      },
      rule: "Odamlar nima deganlari emas, nima qilganlari hisobga olinadi.",
    },
    {
      h: "3-qadam. Koʻchirishdan himoyani ayting",
      figure: {
        kind: "cards",
        title: "Keysda nimani koʻchirish qiyin",
        items: [
          {
            title: "Ruxsat etilgan maʼlumotlar",
            text: "Hamkorlardan anonimlashtirilgan misollar",
            note: "Boshqalarda yoʻq",
          },
          {
            title: "Soha qoidalari",
            text: "Xatolar xaritalari kutubxonasi",
            note: "Bilim va vaqt kerak",
          },
          { title: "Integratsiyalar", text: "Elektron jurnal", note: "Ketish qiyin" },
          { title: "Jamoa", text: "Jamoada oʻqituvchi bor", note: "Mijozlar ishonchi" },
        ],
      },
      p: [
        "Nima uchun: moat — sizni dam olish kunlarida koʻchirib olishga xalaqit beradigan narsa. «Bizda eng yaxshi prompt bor» — himoya emas: uni takrorlash oson, yangi model esa uni keraksiz qilib qoʻyishi mumkin.",
      ],
      table: {
        head: ["Himoya", "Nega ishlaydi", "Oʻquv keysida"],
        rows: [
          [
            "Ruxsat etilgan maʼlumotlar",
            "Boshqalarda yoʻq va ularni shunchaki yigʻib boʻlmaydi",
            "Hamkorlardan anonimlashtirilgan misollar",
          ],
          [
            "Soha qoidalari",
            "Bilim va vaqt talab qiladi",
            "Mavzular boʻyicha xatolar xaritalari kutubxonasi",
          ],
          [
            "Integratsiyalar",
            "Hammasi bogʻlangan boʻlsa, ketish qiyin",
            "Elektron jurnalga ulanish",
          ],
          ["Jamoa tajribasi", "Mijozning ishonchi va uni tushunish", "Jamoada oʻqituvchi bor"],
        ],
      },
    },
    {
      h: "4-qadam. 3 daqiqalik pitch-dek yigʻing",
      figure: {
        kind: "timeline",
        title: "180 soniyalik pitch",
        unit: "soniya",
        items: [
          { from: 0, to: 25, label: "Muammo" },
          { from: 25, to: 50, label: "Yechim va farq" },
          { from: 50, to: 75, label: "Bozor va model" },
          { from: 75, to: 110, label: "Traction" },
          { from: 110, to: 135, label: "Raqobatchilar va jamoa" },
          { from: 135, to: 165, label: "Reja" },
          { from: 165, to: 180, label: "Soʻrov" },
        ],
      },
      p: [
        "Nima uchun: himoya loyihani tushunganingizni isbotlaydi. Pitch esa unga nega sarmoya kiritishga arziydi, shuni tushuntiradi. Deyarli hamma narsa materiallaringizda allaqachon bor.",
      ],
      table: {
        head: ["Slayd", "Tinglovchining savoli", "Kursdan nimani olish kerak"],
        rows: [
          ["Muammo", "Kim qancha yoʻqotadi?", "Muammo pasporti"],
          ["Yechim", "Nima qilasiz?", "Prototip, demo"],
          ["Farq", "Nega analoglar emas?", "Yangilik haqidagi bayonot"],
          ["Bozor", "Bu qanchalik katta?", "TAM/SAM/SOM"],
          ["Model", "Qanday pul ishlaysiz?", "Canvas, yunit-iqtisodiyot"],
          ["Traction", "Amalda talab bormi?", "Dalillar zinapoyasi, aprobatsiya"],
          ["Raqobatchilar", "Sizni nima bilan solishtirishadi?", "Analoglar matritsasi"],
          ["Jamoa", "Nega aynan siz?", "Rollar va tajriba"],
          ["Reja", "Keyin nima?", "90 kunlik reja"],
          ["Soʻrov", "Qancha va nima uchun kerak?", "Smeta"],
        ],
      },
      rule: "3 daqiqaga sigʻing. Agar loyihani shu vaqtda tushuntira olmasangiz, demak undagi asosiy narsani hali hal qilmagansiz.",
    },
    {
      h: "4-qadam. Jamoada kelishib oling va qoʻllab-quvvatlash toping",
      figure: {
        kind: "outcomes",
        title: "Qoʻllab-quvvatlash uchun nima bilan toʻlanadi",
        items: [
          { title: "Grant", text: "Ulushsiz pul, lekin qatʼiy hisobot", tone: "go" },
          {
            title: "Akselerator, inkubator",
            text: "Murabbiylar va mijozlar, baʼzan ulush",
            tone: "change",
          },
          { title: "Investor", text: "Ulush va taʼsir evaziga pul va aloqalar", tone: "stop" },
        ],
      },
      p: [
        "Nima uchun: ulushlar haqidagi bahslar raqobatchilardan koʻra koʻproq jamoalarni barbod qiladi. Birinchi pulgacha yozma kelishib oling: ulushlar, rollar va kimdir ketsa nima boʻladi.",
        "Vesting — asoschining ulushni bosqichma-bosqich olishi, koʻpincha 4 yil davomida va birinchi yili hech narsa hisoblanmagan holda. U loyihani katta ulushli hamkorning ketib qolishidan himoya qiladi.",
      ],
      table: {
        head: [
          "Qoʻllab-quvvatlash",
          "Nima beradi",
          "Nima soʻraydi",
          "Qozogʻistonda qayerdan izlash kerak",
        ],
        rows: [
          [
            "Inkubator",
            "Erta bosqichda murabbiylar",
            "Vaqt, baʼzan ulush",
            "Universitet inkubatorlari",
          ],
          [
            "Akselerator",
            "Intensiv dastur, mijozlarga chiqish",
            "Koʻpincha ulush",
            "Astana Hub dasturlari",
          ],
          [
            "Texnopark",
            "Infratuzilma, maqom, imtiyozlar",
            "Mezonlarga muvofiqlik, hisobot",
            "Astana Hub",
          ],
          [
            "Grant",
            "Ulushsiz pul",
            "Qatʼiy talablar, hisobot",
            "QazInnovations, Fan fondi (18-dars)",
          ],
          [
            "Investor",
            "Pul va aloqalar",
            "Ulush va taʼsir",
            "Biznes-farishtalar, venchur fondlari",
          ],
        ],
      },
    },
    {
      h: "5-qadam. 3 daqiqada chiqish qiling va fikr-mulohaza yigʻing",
      figure: {
        kind: "chain",
        title: "Pitchni mashq qilish",
        start: "Birinchi oʻtkazish",
        end: "Pitch tayyor",
        items: [
          "3 daqiqalik taymer",
          "Tinglovchilarning savollari",
          "Zaif joy — tuzatishga",
          "Ikkinchi oʻtkazish",
        ],
      },
      p: [
        "Nima uchun: pitch faqat ovoz chiqarib tekshiriladi. Birinchi oʻtkazishda deyarli hamma vaqtga sigʻmaydi va soʻrovni unutadi.",
      ],
      list: [
        "Taymerni yoqing va 3 daqiqadan oshmang.",
        "Tinglovchilardan nimani eslab qolganlarini yozishni soʻrang. Agar asosiysini eslab qolmagan boʻlsalar, urgʻularni oʻzgartiring.",
        "Barcha savollarni yozib oling: har biri — slayd yoki zaxira javob uchun nomzod.",
        "Pitchni «skeptik investor» prompti bilan oʻtkazing va eng noqulay 3 ta savolni ishlab chiqing.",
      ],
      rule: "Oxirgi slayd — soʻrov: qancha va nima uchun kerak. Usiz pitch hech narsa bilan tugamaydi.",
    },
  ],
  terms: [
    ["Yunit", "Iqtisodiyot hisoblanadigan birlik: mijoz yoki vazifa"],
    ["ARPU", "Muayyan davr uchun bir mijozga oʻrtacha tushum"],
    ["COGS", "Birlikka toʻgʻridan-toʻgʻri xarajatlar"],
    ["Yalpi marja", "Toʻgʻridan-toʻgʻri xarajatlardan keyin qoladigan tushum ulushi"],
    ["CAC / LTV", "Jalb qilish narxi / mijoz qiymati"],
    ["Traction", "Talabning tasdiqlangan belgilari"],
    ["LOI", "Niyat xati"],
    ["Moat", "Koʻchirishdan himoya"],
    ["Vesting", "Ulushni bosqichma-bosqich olish"],
  ],
  templates: [
    {
      name: "Yunit-iqtisodiyot jadvali",
      body: "Oylik narx: [ARPU]\nMijozning oyiga vazifalari: [N]\nVazifa narxi: [summa, narx manbasi va sana]\nBoshqa toʻgʻridan-toʻgʻri xarajatlar: [summa]\nCOGS: [summa]\nMarja: (ARPU − COGS) / ARPU = [%]\nCAC: [summa va nimalardan iborat]\nMijozning hayot muddati: [oylar, taxmin qayerdan]\nLTV: ARPU × marja × muddat = [summa]\nLTV / CAC: [son]\nEng faol mijozdagi marja: [%]",
    },
    {
      name: "Talab zinapoyasi",
      body: "Intervyu → kutish roʻyxati → LOI → pilot → oldindan toʻlov va takroriy xarid",
    },
    {
      name: "Niyat xati (LOI)",
      body: "[Nomi] kompaniyasi [mahsulot]dan [vazifa] uchun foydalanishdan manfaatdor. Biz [sana]dan quyidagi shartlarda pilot oʻtkazishga tayyormiz: [shartlar]. Taxminiy narx: [summa]. Xat shartnoma emas va toʻlov majburiyatlarini yuzaga keltirmaydi.\n[Lavozim, imzo, sana]",
    },
    {
      name: "Pitch-dek (10–12 ta slayd)",
      body: "Muammo, yechim, farq, bozor, model, traction, raqobatchilar, jamoa, reja, soʻrov",
    },
    {
      name: "Prompt: skeptik investor",
      body: "Sen skeptik investorsan. Mana pitch: [tezislar] va yunit-iqtisodiyot: [jadval].\nKoʻrsatkichlarni qayta hisobla. Bozor, marja, talab va koʻchirishdan himoya haqida 10 ta noqulay savol ber. Qaysi tasdiqlar faktlar bilan tasdiqlanmaganini koʻrsat. Savollarni bittadan ber va javobimni kut.",
    },
  ],
  practice: {
    title: "Iqtisodiyot va pitch",
    minutes: 60,
    steps: [
      "1-qadam. Bitta vazifa va oyiga bitta mijoz COGSini hisoblang. (10 daq)",
      "2-qadam. Narx belgilang, marjani hisoblang, CAC va LTVni baholang. Eng faol mijozni tekshiring. (15 daq)",
      "3-qadam. Hozir talab zinapoyasining qaysi pogʻonasida ekaningizni belgilang va keyingisini rejalashtiring. (5 daq)",
      "4-qadam. 10–12 ta slayddan iborat pitch-dek yigʻing. (20 daq)",
      "5-qadam. 3 daqiqada chiqish qiling va fikr-mulohaza oling. (10 daq)",
    ],
    deliverable: "Yunit-iqtisodiyot jadvali + pitch-dek + talabning keyingi pogʻonasi rejasi.",
  },
  homework: [
    "3-qadam. Kamida 1 ta LOI yoki kutish roʻyxatiga yozilish oling. Bu sizning talab dalilingiz.",
    "4-qadam. Jamoa bilan kelishuvlarni yozib qoʻying: ulushlar, rollar, hamkor ketsa nima boʻladi.",
  ],
  checklist: [
    "Soʻrov narxining manbasi va sanasi koʻrsatilgan.",
    "Marja, CAC va LTV hisoblangan, farazlar aytilgan.",
    "Eng faol mijozdagi marja tekshirilgan.",
    "Talabning joriy pogʻonasi koʻrsatilgan, tasdiq va keyingi qadam bor.",
    "Pitch-dekda 10–12 ta slayd bor, chiqish 3 daqiqaga sigʻadi.",
    "Soʻrovda qancha va nima uchun kerakligi koʻrsatilgan.",
  ],
  mistakes: [
    "Faqat oʻrtacha mijozni hisoblash. Eng faoli zarar keltiradigan boʻlib chiqishi mumkin.",
    "Intervyu va maqtovni talab dalili deb atash.",
    "«Eng yaxshi prompt»ni raqobatchilardan himoya deb hisoblash.",
    "Mijozni jalb qilish xarajatlarini hisoblamaslik.",
    "Ulushlar haqidagi kelishuvlarni pul paydo boʻlguncha keyinga qoldirish.",
  ],
  quiz: [
    {
      q: "Tushum 10 $, COGS 2 $. Yalpi marja qancha?",
      options: ["20%", "8%", "80%"],
      correct: 2,
      why: "(10 − 2) / 10 = 80%.",
    },
    {
      q: "ARPU 25 000 ₸, marja 80%, hayot muddati 10 oy. LTV nechaga teng?",
      options: ["200 000 ₸", "250 000 ₸", "20 000 ₸"],
      correct: 0,
      why: "25 000 × 0,8 × 10 = 200 000 ₸.",
    },
    {
      q: "Obunaning oʻrtacha marjasi 88%, lekin bitta mijoz 10 baravar koʻp soʻrov yuboradi. Nima qilish kerak?",
      options: [
        "Hech narsa: faqat oʻrtacha muhim",
        "Limitlar kiritish va mijozga ketadigan xarajatlarni kuzatish",
        "Bu mijozni darhol uzib qoʻyish",
      ],
      correct: 1,
      why: "Har bir soʻrov pul turadi, shuning uchun faol mijoz butun marjani yeb qoʻyishi mumkin.",
    },
    {
      q: "Talabning qaysi dalili eng kuchli?",
      options: [
        "Intervyudagi 10 ta hayajonli fikr",
        "Kutish roʻyxatidagi 30 ta ariza",
        "Mijoz toʻladi va obunani uzaytirdi",
      ],
      correct: 2,
      why: "Odamlar nima qilgani va nima uchun toʻlagani hisobga olinadi.",
    },
    {
      q: "Bulardan qaysi biri raqobatchilardan haqiqiy himoya?",
      options: [
        "Yigʻish qiyin boʻlgan qoidalar kutubxonasi va ruxsat etilgan maʼlumotlar",
        "Bozordagi eng yaxshi prompt",
        "Yirik provayderning eng yangi modeli",
      ],
      correct: 0,
      why: "Promptni takrorlash oson, model esa hammaga ochiq. Maʼlumotlar va soha bilimini koʻchirish qiyin.",
    },
    {
      q: "Vesting nima uchun kerak?",
      options: [
        "Soliqlarni kamaytirish uchun",
        "Bir oydan keyin ketgan hamkor katta ulushni olib ketmasligi uchun",
        "Sarmoyani tezroq olish uchun",
      ],
      correct: 1,
      why: "Ulush bosqichma-bosqich hisoblanadi, shuning uchun u loyihani va qolgan asoschilarni himoya qiladi.",
    },
  ],
};
